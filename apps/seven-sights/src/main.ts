import "./style.css";
import { compile, loadImage, PixelMap, texture } from "./gl";
import { FRAG, VERT } from "./shaders";
import { mountDevlog } from "../../../shared/devlog";
import { i18n, t } from "../../../shared/i18n";
import { MESSAGES } from "./messages";
import { SIGHTS, type Manifest, type Secret } from "./types";

i18n.init(MESSAGES);
const embedded = window.self !== window.top && new URLSearchParams(location.search).has("embed");
document.body.classList.toggle("embedded", embedded);
if (!embedded) mountDevlog(i18n);

/** Sight i in the current language (key stays the keyboard shortcut). */
const sight = (i: number) => ({
  key: SIGHTS[i].key,
  name: t(`sight.${i}.name`),
  channel: t(`sight.${i}.channel`),
  hint: t(`sight.${i}.hint`),
});
/** Translated text of a secret, falling back to the scene data. */
const secretText = (s: Secret, f: "title" | "text" | "clue") => {
  const k = `secret.${s.id}.${f}`;
  const v = t(k);
  return v === k ? s[f] : v;
};

const SCENE = new URLSearchParams(location.search).get("scene") ?? "atelier";
const BASE = `scenes/${SCENE}/`;
const IMG_ASPECT = 16 / 9;
const OVERSCAN = 1.05;
const DWELL = 0.9; // seconds the cursor must rest on a secret
/** parallax amplitude per sight: the tool sights keep the scene calmer */
const PARALLAX = [0.09, 0.035, 0.035, 0.03, 0.03, 0.05, 0.05, 0];
const DIORAMA = 7; // index of the diorama sight

const $ = <T extends HTMLElement>(sel: string) =>
  document.querySelector(sel) as T;

async function boot() {
  const canvas = $<HTMLCanvasElement>("#view");
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
  if (!gl) {
    $("#loading").textContent = t("err.webgl");
    return;
  }
  const manifest: Manifest = await (await fetch(BASE + "manifest.json")).json();
  const sceneTitle = () => {
    const k = `scene.${SCENE}.title`;
    const v = t(k);
    $("#scene-title").textContent = v === k ? manifest.title : v;
  };
  sceneTitle();
  i18n.mountSwitch($("#lang"));
  i18n.mountSwitch($("#intro-lang"));

  const files = [
    manifest.plate,
    manifest.plateDepth,
    manifest.depth,
    manifest.normals,
    manifest.seg,
    ...manifest.layers.map((l) => l.file),
    ...(manifest.night_plate ? [manifest.night_plate] : []),
    ...(manifest.night_scene ? [manifest.night_scene] : []),
    ...(manifest.secret_depth ? [manifest.secret_depth] : []),
    ...(manifest.secret_plate_depth ? [manifest.secret_plate_depth] : []),
  ];
  let done = 0;
  const images = await Promise.all(
    files.map(async (f) => {
      const im = await loadImage(BASE + f);
      $("#loading-bar").style.width = `${(++done / files.length) * 100}%`;
      return [f, im] as const;
    }),
  );
  const img = Object.fromEntries(images);

  const tex = {
    plate: texture(gl, img[manifest.plate]),
    plateDepth: texture(gl, img[manifest.plateDepth]),
    depth: texture(gl, img[manifest.depth]),
    normals: texture(gl, img[manifest.normals]),
    seg: texture(gl, img[manifest.seg], true),
    layers: manifest.layers.map((l) => texture(gl, img[l.file])),
    nightPlate: manifest.night_plate
      ? texture(gl, img[manifest.night_plate])
      : null,
    nightScene: manifest.night_scene
      ? texture(gl, img[manifest.night_scene])
      : null,
  };
  const depthS = manifest.secret_depth
    ? texture(gl, img[manifest.secret_depth])
    : tex.depth;
  const plateDepthS = manifest.secret_plate_depth
    ? texture(gl, img[manifest.secret_plate_depth])
    : tex.plateDepth;
  const segMap = new PixelMap(img[manifest.seg]);
  // the sonar's echo starts from the depth the sonar shows: the one with the secrets
  const depthMap = new PixelMap(
    img[manifest.secret_depth ?? manifest.depth],
  );

  const prog = compile(gl, VERT, FRAG);
  gl.useProgram(prog);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  const U = (n: string) => {
    if (!uniforms.has(n)) uniforms.set(n, gl.getUniformLocation(prog, n));
    return uniforms.get(n)!;
  };
  [
    "uColor",
    "uDepth",
    "uPlateDepth",
    "uNormal",
    "uSeg",
    "uNight",
    "uDepthS",
    "uPlateDepthS",
  ].forEach(
    (n, i) => gl.uniform1i(U(n), i),
  );
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  // ---------- state ----------
  const state = {
    mode: 0,
    target: [0.5, 0.45] as [number, number],
    mouse: [0.5, 0.45] as [number, number],
    screen: [innerWidth / 2, innerHeight / 2] as [number, number],
    explode: 0,
    diorama: false,
    ping: { x: 0, y: 0, d: 0, t0: -1 },
    fit: [1, 1] as [number, number],
    found: new Set<string>(
      JSON.parse(localStorage.getItem(`sevensights:${SCENE}`) ?? "[]"),
    ),
    dwell: new Map<string, number>(),
  };
  const liveSecrets = manifest.secrets.filter((s) => s.status === "live");

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    const sa = innerWidth / innerHeight;
    // Keep every clue reachable, including the seal at the far left on mobile.
    const inset = innerWidth <= 760 ? 96 : 72;
    const height = Math.min(innerWidth / IMG_ASPECT, Math.max(1, innerHeight - 2 * inset));
    state.fit = embedded ? [height * IMG_ASPECT / innerWidth, height / innerHeight] : [
      Math.max(1, IMG_ASPECT / sa) * OVERSCAN,
      Math.max(1, sa / IMG_ASPECT) * OVERSCAN,
    ];
    placeMarkers();
  }

  const toImage = (sx: number, sy: number): [number, number] => {
    const nx = (sx / innerWidth) * 2 - 1;
    const ny = 1 - (sy / innerHeight) * 2;
    return [(nx / state.fit[0]) * 0.5 + 0.5, 0.5 - (ny / state.fit[1]) * 0.5];
  };
  const toScreen = (u: number, v: number): [number, number] => [
    ((u - 0.5) * 2 * state.fit[0] * 0.5 + 0.5) * innerWidth,
    ((v - 0.5) * 2 * state.fit[1] * 0.5 + 0.5) * innerHeight,
  ];

  // ---------- HUD ----------
  const bar = $("#sights");
  SIGHTS.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "sight";
    b.dataset.mode = String(i);
    b.addEventListener("click", () => setMode(i));
    bar.appendChild(b);
  });
  function renderSights() {
    bar.querySelectorAll<HTMLButtonElement>(".sight").forEach((b, i) => {
      const s = sight(i);
      b.innerHTML = `<kbd>${s.key}</kbd><span class="name">${s.name}</span><span class="channel">${s.channel}</span>`;
    });
  }
  renderSights();

  function setMode(m: number) {
    state.mode = m;
    // the 7th sight unfolds the layers: diorama is a sight, not a toggle
    state.diorama = m === DIORAMA;
    document
      .querySelectorAll<HTMLButtonElement>(".sight")
      .forEach((b) => b.classList.toggle("on", +b.dataset.mode! === m));
    $("#hint").textContent = sight(m).hint;
    if (m === 2) ping(state.mouse[0], state.mouse[1]);
  }

  function updateCounter() {
    const total = liveSecrets.length;
    const found = liveSecrets.filter((s) => state.found.has(s.id)).length;
    $("#counter").textContent = t("ui.counter", { found, total });
    renderJournal();
  }

  const markers = $("#markers");
  function placeMarkers() {
    markers.innerHTML = "";
    for (const s of liveSecrets) {
      if (!state.found.has(s.id)) continue;
      const [x, y] = toScreen(s.x, s.y);
      const m = document.createElement("div");
      m.className = "marker";
      m.style.left = `${x}px`;
      m.style.top = `${y}px`;
      m.title = secretText(s, "title");
      markers.appendChild(m);
    }
  }

  let toastTimer = 0;
  function reveal(s: Secret) {
    state.found.add(s.id);
    localStorage.setItem(
      `sevensights:${SCENE}`,
      JSON.stringify([...state.found]),
    );
    $("#toast-sight").textContent =
      `${sight(s.mode).name} · ${sight(s.mode).channel}`;
    $("#toast-title").textContent = secretText(s, "title");
    $("#toast-text").textContent = secretText(s, "text");
    $("#toast").classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(
      () => $("#toast").classList.remove("show"),
      4200,
    );
    updateCounter();
    placeMarkers();
  }

  function ping(u: number, v: number) {
    state.ping = {
      x: u,
      y: v,
      d: depthMap.at(u, v)[0] / 255,
      t0: performance.now(),
    };
  }

  // ---------- secrets: distance from the cursor ----------
  /** Screen position of an image point drawn on layer z, mirroring VERT. */
  function projectOnLayer(u: number, v: number, z: number): [number, number] {
    const e = state.explode;
    let P = [(2 * u - 1) * IMG_ASPECT, 1 - 2 * v, (z - 0.5) * 1.9 * e];
    const ry = (state.mouse[0] - 0.5) * 1.1 * e;
    const rx = (state.mouse[1] - 0.5) * 0.7 * e;
    P = [
      Math.cos(ry) * P[0] + Math.sin(ry) * P[2],
      P[1],
      -Math.sin(ry) * P[0] + Math.cos(ry) * P[2],
    ];
    P = [
      P[0],
      Math.cos(rx) * P[1] - Math.sin(rx) * P[2],
      Math.sin(rx) * P[1] + Math.cos(rx) * P[2],
    ];
    const cam = 3.4;
    const f = cam * (1 - 0.38 * e);
    const w = cam - P[2];
    const nx = ((P[0] / IMG_ASPECT) * f * state.fit[0]) / w;
    const ny = (P[1] * f * state.fit[1]) / w;
    return [(nx * 0.5 + 0.5) * innerWidth, (0.5 - ny * 0.5) * innerHeight];
  }

  /** Distance cursor -> secret, in image heights. Diorama secrets live on a layer. */
  function secretDistance(s: Secret): number {
    if (s.layer !== undefined && state.diorama) {
      const [x, y] = projectOnLayer(s.x, s.y, manifest.layers[s.layer].depth[0]);
      const imageHeightPx = innerHeight * state.fit[1] * (1 - 0.38 * state.explode);
      return Math.hypot(state.screen[0] - x, state.screen[1] - y) / imageHeightPx;
    }
    const dx = (state.mouse[0] - s.x) * IMG_ASPECT;
    const dy = state.mouse[1] - s.y;
    return Math.hypot(dx, dy);
  }

  // ---------- notebook (carnet) ----------
  const seek = $("#seek");
  const hints = new Set<string>(
    JSON.parse(localStorage.getItem(`sevensights:${SCENE}:hints`) ?? "[]"),
  );
  const journal = $("#journal-list");
  function renderJournal() {
    const ordered = [...liveSecrets].sort((a, b) => a.mode - b.mode);
    journal.innerHTML = "";
    ordered.forEach((s, i) => {
      const li = document.createElement("li");
      const found = state.found.has(s.id);
      li.className = found ? "found" : "";
      const sg = sight(s.mode);
      li.innerHTML = found
        ? `<span class="n">✓</span><div><div class="t">${secretText(s, "title")}</div><div class="c">${secretText(s, "text")}</div><div class="s">${sg.name} · ${sg.channel}</div></div>`
        : `<span class="n">${i + 1}</span><div><div class="c">${secretText(s, "clue")}</div>${
            hints.has(s.id)
              ? `<div class="s">${t("journal.sight", { name: sg.name, key: sg.key })}</div>`
              : `<button class="hint-btn" data-id="${s.id}">${t("journal.hint")}</button>`
          }</div>`;
      journal.appendChild(li);
    });
    journal.querySelectorAll<HTMLButtonElement>(".hint-btn").forEach((b) =>
      b.addEventListener("click", () => {
        hints.add(b.dataset.id!);
        localStorage.setItem(
          `sevensights:${SCENE}:hints`,
          JSON.stringify([...hints]),
        );
        renderJournal();
      }),
    );
  }
  function toggleJournal(open?: boolean) {
    const on = open ?? !document.body.classList.contains("journal-open");
    document.body.classList.toggle("journal-open", on);
    $("#journal").inert = !on;
  }
  toggleJournal(false);
  $("#counter").addEventListener("click", () => toggleJournal());
  $("#journal-close").addEventListener("click", () => toggleJournal(false));

  // ---------- first visit ----------
  const introKey = `sevensights:intro`;
  function showIntro(on: boolean) {
    $("#intro").inert = !on;
    if (on) {
      $(".intro-card").scrollTop = 0;
      $("#intro-go").focus({ preventScroll: true });
    }
    document.body.classList.toggle("intro-open", on);
  }
  showIntro(false);
  $("#intro-go").addEventListener("click", () => {
    localStorage.setItem(introKey, "1");
    showIntro(false);
    toggleJournal(!embedded);
  });
  $("#help").addEventListener("click", () => showIntro(true));

  // ---------- input ----------
  function point(e: PointerEvent) {
    if (embedded && e.target !== canvas) return;
    state.target = toImage(e.clientX, e.clientY);
    state.screen = [e.clientX, e.clientY];
    seek.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  }
  addEventListener("pointermove", point);
  canvas.addEventListener("pointerdown", (e) => {
    point(e);
    if (state.mode === 2) ping(state.target[0], state.target[1]);
  });
  addEventListener("keydown", (e) => {
    const n = Number(e.key);
    if (e.key.length === 1 && n >= 0 && n <= 7) setMode(n);
    else if (e.key === "d" || e.key === "D")
      setMode(state.mode === DIORAMA ? 0 : DIORAMA);
    else if (e.key === "j" || e.key === "J") toggleJournal();
    else if (e.key === "Escape") {
      if (document.body.classList.contains("journal-open")) toggleJournal(false);
      else setMode(0);
    }
  });
  $("#reset").addEventListener("click", () => {
    state.found.clear();
    hints.clear();
    localStorage.removeItem(`sevensights:${SCENE}`);
    localStorage.removeItem(`sevensights:${SCENE}:hints`);
    updateCounter();
    placeMarkers();
  });
  addEventListener("resize", resize);

  // ---------- frame ----------
  let last = performance.now();
  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    const k = 1 - Math.pow(0.001, dt);
    state.mouse[0] += (state.target[0] - state.mouse[0]) * k;
    state.mouse[1] += (state.target[1] - state.mouse[1]) * k;
    state.explode +=
      ((state.diorama ? 1 : 0) - state.explode) * (1 - Math.pow(0.02, dt));

    // secrets: rest the cursor on one, in the right sight. The halo warms up
    // as the cursor gets close, and fills while it rests on the secret.
    let heat = 0;
    let fill = 0;
    for (const s of liveSecrets) {
      if (state.found.has(s.id) || s.mode !== state.mode) continue;
      const dist = secretDistance(s); // in image heights
      const inside = dist < s.r;
      const t = inside ? (state.dwell.get(s.id) ?? 0) + dt : 0;
      state.dwell.set(s.id, t);
      heat = Math.max(heat, 1 - Math.min(Math.max((dist - s.r) / (s.r * 3), 0), 1));
      fill = Math.max(fill, t / DWELL);
      if (t > DWELL) reveal(s);
    }
    seek.style.setProperty("--heat", heat.toFixed(3));
    seek.style.setProperty("--fill", Math.min(fill, 1).toFixed(3));

    // AI eye: name what the cursor points at
    let hover: [number, number, number] = [-1, 0, 0];
    if (state.mode === 3) {
      const c = segMap.at(state.mouse[0], state.mouse[1]);
      const cls = manifest.segLegend.reduce(
        (best, s) => (dist(s.rgb, c) < dist(best.rgb, c) ? s : best),
        manifest.segLegend[0],
      );
      hover = [cls.rgb[0] / 255, cls.rgb[1] / 255, cls.rgb[2] / 255];
      $("#hint").textContent = t("ai.hover", { label: t(`seg.${cls.key}`) });
    }

    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0.035, 0.03, 0.028, 1);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    const amp = PARALLAX[state.mode] * (1 - state.explode);
    gl!.uniform2f(
      U("uOff"),
      (state.mouse[0] - 0.5) * -amp,
      (state.mouse[1] - 0.5) * -amp * 0.6,
    );
    gl!.uniform2f(
      U("uRot"),
      (state.mouse[0] - 0.5) * 1.1 * state.explode,
      (state.mouse[1] - 0.5) * 0.7 * state.explode,
    );
    gl!.uniform2f(U("uFit"), state.fit[0], state.fit[1]);
    gl!.uniform1f(U("uExplode"), state.explode);
    gl!.uniform1f(U("uImgAspect"), IMG_ASPECT);
    gl!.uniform1i(U("uMode"), state.mode === DIORAMA ? 0 : state.mode);
    gl!.uniform2f(U("uMouse"), state.mouse[0], state.mouse[1]);
    gl!.uniform1f(U("uTime"), now / 1000);
    gl!.uniform1f(U("uSpectre"), 0.16);
    gl!.uniform1f(U("uHasNight"), tex.nightPlate ? 1 : 0);
    const age = state.ping.t0 < 0 ? -1 : (now - state.ping.t0) / 1000;
    gl!.uniform4f(
      U("uPing"),
      state.ping.x,
      state.ping.y,
      state.ping.d,
      age > 4 ? -1 : age,
    );
    gl!.uniform3f(U("uHover"), hover[0], hover[1], hover[2]);

    const bind = (unit: number, t: WebGLTexture) => {
      gl!.activeTexture(gl!.TEXTURE0 + unit);
      gl!.bindTexture(gl!.TEXTURE_2D, t);
    };
    bind(1, tex.depth);
    bind(2, tex.plateDepth);
    bind(3, tex.normals);
    bind(4, tex.seg);
    bind(6, depthS);
    bind(7, plateDepthS);

    // plate first, then layers far → near
    bind(0, tex.plate);
    bind(5, tex.nightPlate ?? tex.plate);
    gl!.uniform1i(U("uIsPlate"), 1);
    gl!.uniform1f(U("uZ"), 0.12);
    gl!.uniform3f(U("uStat"), 0.5, 0, 1);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    gl!.uniform1i(U("uIsPlate"), 0);
    manifest.layers.forEach((l, i) => {
      bind(0, tex.layers[i]);
      bind(5, tex.nightScene ?? tex.layers[i]);
      gl!.uniform1f(U("uZ"), l.depth[0]);
      gl!.uniform3f(U("uStat"), l.depth[0], l.depth[1], l.depth[2]);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    });

    markers.style.opacity = state.explode > 0.05 ? "0" : "1";
    requestAnimationFrame(frame);
  }

  resize();
  updateCounter();
  setMode(0);
  // deep link for captures: #mode=4&mx=0.3&my=0.5&diorama
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.has("mode")) setMode(Number(h.get("mode")));
  if (h.has("mx")) state.target[0] = state.mouse[0] = Number(h.get("mx"));
  if (h.has("my")) state.target[1] = state.mouse[1] = Number(h.get("my"));
  if (h.has("diorama")) setMode(DIORAMA);
  if (state.diorama) state.explode = 1;
  i18n.onChange(() => {
    sceneTitle();
    renderSights();
    $("#hint").textContent = sight(state.mode).hint;
    updateCounter();
    placeMarkers();
  });
  document.body.classList.add("ready");
  if (embedded) setMode(1);
  else if (!localStorage.getItem(introKey) && !h.has("mode")) showIntro(true);
  requestAnimationFrame(frame);
}

function dist(a: number[], b: number[]) {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
}

boot().catch((e) => {
  console.error(e);
  $("#loading").textContent = t("err.generic", { msg: e.message });
});
