import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "./style.css";
import { mountDevlog } from "../../../shared/devlog";
import { i18n, t } from "../../../shared/i18n";
import { MESSAGES } from "./messages";
import { Viewer, type CamView, type Look, type TileSheet } from "./viewer";

interface AlignRow {
  view: number;
  iou: number;
  dx: number;
  dy: number;
}
interface Data {
  views: CamView[];
  align: Record<"realistic" | "delft" | "tin" | "alebrije" | "normals", AlignRow[]>;
}

const $ = <T extends Element>(sel: string, root: ParentNode = document): T => {
  const el = root.querySelector<T>(sel);
  if (!el) throw new Error(`missing ${sel}`);
  return el;
};

const AZIMUTHS = [
  "view.front",
  "view.frontLeft",
  "view.left",
  "view.backLeft",
  "view.back",
  "view.backRight",
  "view.right",
  "view.frontRight",
];

function viewLabel(v: CamView): string {
  const side = t(AZIMUTHS[Math.round((((v.az % 360) + 360) % 360) / 45) % 8]);
  return `${side} · ${v.el > 0 ? "+" : ""}${v.el}°`;
}

/** Fixed-decimals number in the page language (decimal comma in fr, es, pt-BR). */
const num = (n: number, digits: number): string =>
  n.toLocaleString(i18n.lang, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

i18n.init(MESSAGES);
mountDevlog(i18n);
i18n.mountSwitch($<HTMLElement>("#lang"));

async function main(): Promise<void> {
  const data: Data = await (await fetch("./assets/data.json")).json();

  // ---------------------------------------------------------------- hero viewer
  const hero = new Viewer($("#hero-canvas"), data.views, {
    look: "realistic",
    autoRotate: true,
  });
  const caption = $("#look-caption");
  const lookButtons = [
    ...document.querySelectorAll<HTMLButtonElement>("[data-look]"),
  ];
  const tNormal = $<HTMLButtonElement>("#t-normal");
  const tWire = $<HTMLButtonElement>("#t-wire");
  const tRig = $<HTMLButtonElement>("#t-rig");
  const tSpin = $<HTMLButtonElement>("#t-spin");
  let wire = false;

  const sync = (): void => {
    lookButtons.forEach((b) =>
      b.classList.toggle("on", b.dataset.look === hero.look),
    );
    caption.textContent = t(`cap.${hero.look}`);
    tNormal.disabled = hero.look !== "realistic";
    tNormal.classList.toggle(
      "on",
      hero.normalMapOn && hero.look === "realistic",
    );
    tSpin.classList.toggle("on", hero.controls.autoRotate);
    tRig.classList.toggle("on", hero.rigVisible);
    tWire.classList.toggle("on", wire);
  };
  hero.onChange = sync;

  const setLook = (l: Look): void => {
    hero.setLook(l);
    if (l !== "coverage" && l !== "bestview") void hero.setTiles(l);
  };
  lookButtons.forEach((b) =>
    b.addEventListener("click", () => setLook(b.dataset.look as Look)),
  );
  tNormal.addEventListener("click", () => {
    hero.setNormalMap(!hero.normalMapOn);
    sync();
  });
  tWire.addEventListener("click", () => {
    wire = !wire;
    hero.setWireframe(wire);
    sync();
  });
  tRig.addEventListener("click", () => {
    hero.setRig(!hero.rigVisible);
    sync();
  });
  tSpin.addEventListener("click", () => {
    hero.setAutoRotate(!hero.controls.autoRotate);
    sync();
  });
  $("#t-home").addEventListener("click", () => hero.home());
  // the first interaction stops the turntable so the user is in control
  hero.renderer.domElement.addEventListener(
    "pointerdown",
    () => {
      hero.setAutoRotate(false);
      sync();
    },
    { once: true },
  );

  addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey) return;
    const k = e.key.toLowerCase();
    const looks: Record<string, Look> = {
      "1": "clay",
      "2": "realistic",
      "3": "delft",
      "4": "tin",
      "5": "alebrije",
      "6": "coverage",
      "7": "bestview",
    };
    if (looks[k]) setLook(looks[k]);
    else if (k === "n") tNormal.click();
    else if (k === "w") tWire.click();
    else if (k === "c") tRig.click();
    else if (k === "r") tSpin.click();
    else if (k === "f") hero.home();
  });
  sync();

  // ------------------------------------------------------------------ rig viewer
  const rig = new Viewer($("#rig-canvas"), data.views, {
    look: "clay",
    showRig: true,
    distance: 10,
    autoRotate: true,
  });
  rig.renderer.domElement.addEventListener(
    "pointerdown",
    () => rig.setAutoRotate(false),
    { once: true },
  );
  const tileButtons = [
    ...document.querySelectorAll<HTMLButtonElement>("[data-tiles]"),
  ];
  tileButtons.forEach((b) =>
    b.addEventListener("click", () => {
      const t = b.dataset.tiles as TileSheet;
      void rig.setTiles(t);
      rig.setLook(t === "normals" ? "realistic" : t);
      tileButtons.forEach((x) => x.classList.toggle("on", x === b));
    }),
  );

  // ------------------------------------------------------------ before / after
  const cmp = $<HTMLElement>("#compare");
  const over = $<HTMLImageElement>(".over", cmp);
  const range = $<HTMLInputElement>("input", cmp);
  const setSplit = (): void =>
    cmp.style.setProperty("--split", `${range.value}%`);
  range.addEventListener("input", setSplit);
  setSplit();
  const sheetButtons = [
    ...document.querySelectorAll<HTMLButtonElement>("[data-sheet]"),
  ];
  sheetButtons.forEach((b) =>
    b.addEventListener("click", () => {
      over.src = `./assets/sheet_${b.dataset.sheet}.jpg`;
      sheetButtons.forEach((x) => x.classList.toggle("on", x === b));
    }),
  );

  // ----------------------------------------------------------- alignment table
  const tbody = $("#align-table tbody");
  const cell = (r: AlignRow): string => {
    const off = num(Math.hypot(r.dx, r.dy), 1);
    return `<td><span class="iou">${num(r.iou, 3)}</span><span class="off">${off} px</span></td>`;
  };
  const renderTable = (): void => {
    tbody.innerHTML = data.views
      .map(
        (v, k) =>
          `<tr><td class="mono">${String(k).padStart(2, "0")}</td><td>${viewLabel(v)}</td>` +
          cell(data.align.realistic[k]) +
          cell(data.align.delft[k]) +
          cell(data.align.tin[k]) +
          cell(data.align.alebrije[k]) +
          cell(data.align.normals[k]) +
          "</tr>",
      )
      .join("");
  };
  renderTable();

  // ------------------------------------------------------------------ language
  i18n.onChange(() => {
    sync();
    renderTable();
  });
}

void main();
