import "./style.css";
import { mountDevlog } from "../../../shared/devlog";
import { i18n, t } from "../../../shared/i18n";
import { MESSAGES } from "./messages";

i18n.init(MESSAGES);
mountDevlog(i18n);

type Version = "native" | "legacy";
interface Recording {
  audio: string;
  check: string;
  gain: number;
}

interface Creature {
  id: string;
  name: string;
  latin: string;
  sound: string;
  duration: number;
  fmin: number;
  fmax: number;
  sheet: string;
  strip: string;
  native: Recording;
  legacy: Recording;
  prompt: string[];
}

const $ = <T extends HTMLElement>(sel: string) => document.querySelector(sel) as T;
const CELL = 320;

/** Message lookup with a fallback to the manifest's own (French) text. */
const tr = (key: string, fallback: string) => {
  const v = t(key);
  return v === key ? fallback : v;
};
const num = (x: number, digits = 0) =>
  new Intl.NumberFormat(i18n.lang, { minimumFractionDigits: digits, maximumFractionDigits: Math.max(digits, 1) }).format(x);
const nameOf = (c: Creature) => tr(`creature.${c.id}.name`, c.name);

const ctx = new AudioContext();
const sprite = $<HTMLCanvasElement>("#sprite").getContext("2d")!;
sprite.imageSmoothingEnabled = false;

interface Loaded {
  c: Creature;
  sheet: HTMLImageElement;
  buffers: Partial<Record<Version, AudioBuffer>>;
}

async function main() {
  const creatures: Creature[] = await (await fetch("creatures/manifest.json")).json();
  const loaded = creatures.map((c): Loaded => {
    const sheet = new Image();
    sheet.src = c.sheet;
    return { c, sheet, buffers: {} };
  });
  let version: Version = "native";
  let request = 0;
  const versions = document.querySelectorAll<HTMLButtonElement>("[data-version]");
  const gain = ctx.createGain();
  gain.connect(ctx.destination);
  let current = 0;
  let source: AudioBufferSourceNode | null = null;
  let startedAt = 0;

  // roster: every creature idles in its card
  const roster = $("#roster");
  const cards = loaded.map((_, i) => {
    const b = document.createElement("button");
    b.className = "card";
    b.innerHTML = `<canvas width="160" height="160"></canvas><span></span>`;
    b.addEventListener("click", () => select(i, true));
    roster.appendChild(b);
    const cv = b.querySelector("canvas")!.getContext("2d")!;
    cv.imageSmoothingEnabled = false;
    return { b, cv, label: b.querySelector("span")! };
  });

  // frame ticks under the painted strip: one per animation frame
  const ticks = $("#frames");
  for (let i = 0; i < 9; i++) ticks.appendChild(document.createElement("span"));

  function drawFrame(target: CanvasRenderingContext2D, l: Loaded, frame: number, size: number) {
    target.clearRect(0, 0, size, size);
    if (!l.sheet.complete) return;
    const cell = l.sheet.naturalWidth / 3;
    target.drawImage(l.sheet, (frame % 3) * cell, Math.floor(frame / 3) * cell, cell, cell, 0, 0, size, size);
  }

  /** All language-dependent text of the current creature, the roster and the play button. */
  function renderText() {
    const { c } = loaded[current];
    cards.forEach((k, j) => (k.label.textContent = nameOf(loaded[j].c)));
    const pad = (n: number) => String(n).padStart(2, "0");
    $("#index").textContent = t("specimen.index", { n: pad(current + 1), total: pad(loaded.length) });
    $("#name").textContent = nameOf(c);
    $("#latin").textContent = c.latin;
    $("#sound").textContent = tr(`creature.${c.id}.sound`, c.sound);
    $("#range").textContent = t("recipe.range", {
      duration: num(c.duration, 1),
      fmin: c.fmin,
      fmax: c.fmax >= 1000 ? `${num(c.fmax / 1000)} kHz` : `${c.fmax} Hz`,
    });
    const recipe = $("#recipe");
    recipe.innerHTML = "";
    c.prompt.forEach((line, n) => {
      const li = document.createElement("li");
      li.textContent = tr(`creature.${c.id}.recipe.${n}`, line);
      // time range for the live highlight comes from the original prompt line
      const m = line.match(/^(\d+)-(\d+)%/);
      if (m) {
        li.dataset.from = m[1];
        li.dataset.to = m[2];
      }
      recipe.appendChild(li);
    });
    renderPlay();
  }

  function renderPlay() {
    const play = $("#play");
    play.textContent = t(source ? "play.stop" : "play.listen");
    play.setAttribute("aria-label", t(source ? "play.aria.stop" : "play.aria.listen"));
  }

  function select(i: number, play: boolean) {
    stop();
    current = (i + loaded.length) % loaded.length;
    const { c } = loaded[current];
    cards.forEach((k, j) => k.b.classList.toggle("on", j === current));
    $<HTMLImageElement>("#strip").src = c.strip;
    $<HTMLImageElement>("#check").src = c[version].check;
    const link = $<HTMLAnchorElement>("#download");
    link.href = c.native.audio;
    link.download = c.id + "-48k-24bit.wav";
    $("#audio-error").hidden = true;
    renderText();
    $("#recipe").closest("details")!.toggleAttribute("hidden", c.prompt.length === 0);
    history.replaceState(null, "", `#${c.id}`);
    if (play) void start();
  }

  versions.forEach((button) => button.addEventListener("click", () => {
    version = button.dataset.version as Version;
    versions.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    $<HTMLImageElement>("#check").src = loaded[current].c[version].check;
    void start();
  }));

  async function start() {
    stop();
    const ticket = request;
    const item = loaded[current];
    const key = version;
    const recording = item.c[key];
    $("#audio-error").hidden = true;
    try {
      await ctx.resume();
      if (!item.buffers[key]) {
        const response = await fetch(recording.audio);
        if (!response.ok) throw new Error(String(response.status));
        item.buffers[key] = await ctx.decodeAudioData(await response.arrayBuffer());
      }
      // A newer selection or a stop always wins over a slow download.
      if (ticket !== request) return;
      source = ctx.createBufferSource();
      source.buffer = item.buffers[key];
      gain.gain.value = recording.gain;
      source.connect(gain);
      source.onended = () => {
        if (ticket !== request) return;
        if ($<HTMLInputElement>("#loop").checked) void start();
        else stop();
      };
      startedAt = ctx.currentTime;
      source.start();
      renderPlay();
      document.body.classList.add("playing");
    } catch (error) {
      if (ticket !== request) return;
      stop();
      console.error(error);
      $("#audio-error").hidden = false;
    }
  }

  function stop() {
    request++;
    if (source) {
      source.onended = null;
      try {
        source.stop();
      } catch {
        /* already stopped */
      }
    }
    source = null;
    renderPlay();
    document.body.classList.remove("playing");
  }

  $("#play").addEventListener("click", () => (source ? stop() : void start()));
  addEventListener("keydown", (e) => {
    if (e.key === " " && e.target instanceof Element && e.target.closest("button, input, summary")) return;
    if (e.key === " ") {
      e.preventDefault();
      if (source) stop();
      else void start();
    } else if (e.key === "ArrowRight") select(current + 1, true);
    else if (e.key === "ArrowLeft") select(current - 1, true);
  });

  function frame(now: number) {
    const l = loaded[current];
    let p = -1;
    if (source?.buffer) p = Math.min((ctx.currentTime - startedAt) / source.buffer.duration, 1);
    const f = p >= 0 ? Math.min(8, Math.floor(p * 9)) : Math.floor(now / 260) % 9;
    drawFrame(sprite, l, f, CELL);
    document.querySelectorAll<HTMLElement>(".playhead").forEach((ph) => {
      ph.style.left = `${Math.max(p, 0) * 100}%`;
      ph.style.opacity = p >= 0 ? "1" : "0";
    });
    ticks.querySelectorAll("span").forEach((s, i) => s.classList.toggle("on", i === f && p >= 0));
    const pct = p * 100;
    document.querySelectorAll<HTMLElement>("#recipe li").forEach((li) => {
      const on = p >= 0 && li.dataset.from !== undefined && pct >= +li.dataset.from! && pct < +li.dataset.to!;
      li.classList.toggle("now", on);
    });
    // idle animation in the roster (slow, silent)
    cards.forEach((k, i) => drawFrame(k.cv, loaded[i], Math.floor(now / 330 + i * 2) % 9, 160));
    requestAnimationFrame(frame);
  }

  i18n.onChange(renderText);

  const fromHash = creatures.findIndex((c) => `#${c.id}` === location.hash);
  select(fromHash >= 0 ? fromHash : 0, false);
  requestAnimationFrame(frame);
}

i18n.mountSwitch($("#lang"));

main().catch((e) => {
  console.error(e);
  const p = document.createElement("p");
  p.className = "error";
  p.textContent = t("error.prefix", { message: e instanceof Error ? e.message : String(e) });
  document.body.prepend(p);
});
