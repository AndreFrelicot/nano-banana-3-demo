import "./style.css";
import { compile, loadImage, texture } from "./gl";
import { mountDevlog } from "../../../shared/devlog";
import { i18n, t } from "../../../shared/i18n";
import { MESSAGES } from "./messages";
import { FRAG, OVERLAY_FRAG, VERT } from "./shaders";

interface Manifest {
  size: [number, number];
  horizon: number;
  scene: string;
  plate: string;
  nightPlate: string;
  night: string;
  normals: string;
  depth: string;
  plateDepth: string;
  seg: string;
  emissive: string;
  layers: { file: string; name: string; depth: [number, number, number] }[];
  lighthouse: [number, number];
}

const IMG_ASPECT = 16 / 9;
const OVERSCAN = 1.06;
const DAY_SECONDS = 40; // a full 24 h cycle in autoplay
const $ = <T extends HTMLElement>(sel: string) =>
  document.querySelector(sel) as T;
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix3 = (a: number[], b: number[], t: number) =>
  a.map((v, i) => v + (b[i] - v) * t);

/** Everything the shaders need for a given hour (0..24). */
function sky(hour: number, horizon: number) {
  const phi = ((hour - 6) / 12) * Math.PI; // 0 at sunrise, π at sunset
  const elev = Math.sin(phi);
  const day = smooth(-0.12, 0.2, elev);
  const low = 1 - smooth(0.0, 0.45, elev);
  const sunColor = mix3([1.0, 0.97, 0.9], [1.0, 0.48, 0.2], low).map(
    (v) => v * smooth(-0.08, 0.1, elev),
  );
  const sunX = 0.08 + 0.84 * (phi / Math.PI);
  const sunDir = [
    (sunX - 0.5) * 1.6,
    Math.max(elev, -0.2) * 1.3 + 0.05,
    0.8 * elev - 0.25,
  ];
  const len = Math.hypot(...sunDir);
  return {
    day,
    elev,
    lamps: 1 - smooth(-0.04, 0.14, elev),
    fog: smooth(4.8, 6.2, hour) * (1 - smooth(7.0, 9.5, hour)) * 0.75,
    sunColor,
    sunDir: sunDir.map((v) => v / len),
    sunScreen: [sunX, horizon - Math.max(elev, -0.1) * 0.42],
    sunVis: smooth(-0.04, 0.04, elev),
    ambient: mix3([0.45, 0.5, 0.62], [0.55, 0.45, 0.5], low).map(
      (v) => v * (0.35 + 0.5 * day),
    ),
    skyTint: mix3([1.0, 1.0, 1.02], [1.25, 0.72, 0.62], low).map(
      (v) => v * (0.35 + 0.65 * smooth(-0.1, 0.25, elev)),
    ),
  };
}

/** Show a translated error in place of the loading screen (re-rendered on language change). */
let failure: { key: string; vars?: Record<string, string> } | null = null;
function showError(key: string, vars?: Record<string, string>) {
  failure = { key, vars };
  $("#loading").textContent = t(key, vars);
}

/** Hour marks under the slider, in the current locale's format. */
function renderMarks() {
  $("#marks")
    .querySelectorAll("span")
    .forEach((el, i) => {
      el.textContent = t("hour.mark", { h: String(i * 6).padStart(2, "0") });
    });
}

async function boot() {
  const canvas = $<HTMLCanvasElement>("#view");
  const gl = canvas.getContext("webgl2", { alpha: false });
  if (!gl) {
    showError("error.webgl2");
    return;
  }
  const m: Manifest = await (await fetch("scene/manifest.json")).json();
  const files = [
    m.scene,
    m.plate,
    m.nightPlate,
    m.night,
    m.normals,
    m.depth,
    m.plateDepth,
    m.seg,
    m.emissive,
    ...m.layers.map((l) => l.file),
  ];
  let done = 0;
  const img = Object.fromEntries(
    await Promise.all(
      files.map(async (f) => {
        const im = await loadImage(`scene/${f}`);
        $("#loading-bar").style.width = `${(++done / files.length) * 100}%`;
        return [f, im] as const;
      }),
    ),
  );
  const T = (f: string, nearest = false) => texture(gl, img[f], nearest);
  const tex = {
    scene: T(m.scene),
    plate: T(m.plate),
    nightPlate: T(m.nightPlate),
    night: T(m.night),
    normals: T(m.normals),
    depth: T(m.depth),
    plateDepth: T(m.plateDepth),
    seg: T(m.seg, true),
    emissive: T(m.emissive),
    layers: m.layers.map((l) => T(l.file)),
  };

  const prog = compile(gl, VERT, FRAG);
  const overlay = compile(gl, VERT, OVERLAY_FRAG);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  for (const p of [prog, overlay]) {
    const loc = gl.getAttribLocation(p, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  }
  const cache = new Map<string, WebGLUniformLocation | null>();
  const U = (p: WebGLProgram, n: string) => {
    const k = `${p === prog ? "a" : "b"}:${n}`;
    if (!cache.has(k)) cache.set(k, gl.getUniformLocation(p, n));
    return cache.get(k)!;
  };
  gl.useProgram(prog);
  [
    "uColor",
    "uNightTex",
    "uNormal",
    "uDepth",
    "uPlateDepth",
    "uSeg",
    "uEmissive",
  ].forEach((n, i) => gl.uniform1i(U(prog, n), i));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  // ---------- state & UI ----------
  const params = new URLSearchParams(location.hash.slice(1));
  const state = {
    hour: params.has("h") ? Number(params.get("h")) : 6.2,
    playing: !params.has("h"),
    view: params.has("gbuffer") ? 1 : 0,
    target: [0.5, 0.5],
    mouse: [0.5, 0.5],
    fit: [1, 1],
  };
  const slider = $<HTMLInputElement>("#hour");
  const label = $("#clock");
  const playBtn = $<HTMLButtonElement>("#play");
  const syncUI = () => {
    slider.value = String(state.hour);
    const h = Math.floor(state.hour);
    const min = Math.floor((state.hour - h) * 60);
    label.textContent = `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
    playBtn.textContent = state.playing ? "❚❚" : "▶";
    playBtn.setAttribute(
      "aria-label",
      t(state.playing ? "play.pause" : "play.play"),
    );
    $("#gbuffer").classList.toggle("on", state.view === 1);
  };
  slider.addEventListener("input", () => {
    state.hour = Number(slider.value);
    state.playing = false;
    syncUI();
  });
  playBtn.addEventListener("click", () => {
    state.playing = !state.playing;
    syncUI();
  });
  $("#gbuffer").addEventListener("click", () => {
    state.view = state.view ? 0 : 1;
    syncUI();
  });
  addEventListener("keydown", (e) => {
    if (e.key === " ") {
      e.preventDefault();
      state.playing = !state.playing;
    } else if (e.key === "ArrowRight") state.hour = (state.hour + 0.5) % 24;
    else if (e.key === "ArrowLeft") state.hour = (state.hour + 23.5) % 24;
    else if (e.key === "g" || e.key === "G") state.view = state.view ? 0 : 1;
    syncUI();
  });
  addEventListener("pointermove", (e) => {
    state.target = [e.clientX / innerWidth, e.clientY / innerHeight];
  });
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    const sa = innerWidth / innerHeight;
    state.fit = [
      Math.max(1, IMG_ASPECT / sa) * OVERSCAN,
      Math.max(1, sa / IMG_ASPECT) * OVERSCAN,
    ];
  };
  addEventListener("resize", resize);
  resize();
  syncUI();
  i18n.onChange(syncUI);

  const bind = (unit: number, t: WebGLTexture) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
  };

  let last = performance.now();
  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (state.playing) {
      state.hour = (state.hour + (dt * 24) / DAY_SECONDS) % 24;
      syncUI();
    }
    const k = 1 - Math.pow(0.002, dt);
    state.mouse[0] += (state.target[0] - state.mouse[0]) * k;
    state.mouse[1] += (state.target[1] - state.mouse[1]) * k;
    const s = sky(state.hour, m.horizon);
    document.body.style.setProperty("--night", String(1 - s.day));

    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0.02, 0.025, 0.04, 1);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.useProgram(prog);
    const P = (n: string) => U(prog, n);
    gl!.uniform2f(P("uFit"), state.fit[0], state.fit[1]);
    gl!.uniform2f(
      P("uOff"),
      (state.mouse[0] - 0.5) * -0.06,
      (state.mouse[1] - 0.5) * -0.03,
    );
    gl!.uniform1f(P("uTime"), now / 1000);
    gl!.uniform1f(P("uImgAspect"), IMG_ASPECT);
    gl!.uniform1f(P("uHorizon"), m.horizon);
    gl!.uniform1f(P("uDay"), s.day);
    gl!.uniform1f(P("uLamps"), s.lamps);
    gl!.uniform1f(P("uFog"), s.fog);
    gl!.uniform1f(P("uSunVis"), s.sunVis);
    gl!.uniform3fv(P("uSunDir"), s.sunDir);
    gl!.uniform3fv(P("uSunColor"), s.sunColor);
    gl!.uniform3fv(P("uAmbient"), s.ambient);
    gl!.uniform3fv(P("uSkyTint"), s.skyTint);
    gl!.uniform2fv(P("uSunScreen"), s.sunScreen);
    gl!.uniform1i(P("uView"), state.view);
    bind(2, tex.normals);
    bind(3, tex.depth);
    bind(4, tex.plateDepth);
    bind(5, tex.seg);
    bind(6, tex.emissive);

    bind(0, state.view === 1 ? tex.scene : tex.plate);
    bind(1, tex.nightPlate);
    gl!.uniform1i(P("uIsPlate"), 1);
    gl!.uniform3f(P("uStat"), 0.5, 0, 1);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    if (state.view === 0) {
      gl!.uniform1i(P("uIsPlate"), 0);
      m.layers.forEach((l, i) => {
        bind(0, tex.layers[i]);
        bind(1, tex.night);
        gl!.uniform3f(P("uStat"), l.depth[0], l.depth[1], l.depth[2]);
        gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      });
      // overlay: lighthouse beam + sun glare
      gl!.useProgram(overlay);
      const O = (n: string) => U(overlay, n);
      gl!.uniform2f(O("uFit"), state.fit[0], state.fit[1]);
      gl!.uniform1f(O("uTime"), now / 1000);
      gl!.uniform1f(O("uImgAspect"), IMG_ASPECT);
      gl!.uniform1f(O("uLamps"), s.lamps);
      gl!.uniform1f(O("uSunVis"), s.sunVis);
      gl!.uniform2fv(O("uLighthouse"), m.lighthouse);
      gl!.uniform2fv(O("uSunScreen"), s.sunScreen);
      gl!.uniform3fv(O("uSunColor"), s.sunColor);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(frame);
  }
  document.body.classList.add("ready");
  requestAnimationFrame(frame);
}

i18n.init(MESSAGES);
mountDevlog(i18n);
i18n.mountSwitch($("#lang"));
renderMarks();
i18n.onChange(() => {
  renderMarks();
  if (failure) showError(failure.key, failure.vars);
});

boot().catch((e: unknown) => {
  console.error(e);
  showError("error.generic", {
    message: e instanceof Error ? e.message : String(e),
  });
});
