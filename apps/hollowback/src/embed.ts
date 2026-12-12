import "@fontsource-variable/inter";
import "./style.css";
import { i18n, t } from "../../../shared/i18n";
import { MESSAGES } from "./messages";
import { Viewer, type Look } from "./viewer";

i18n.init(MESSAGES);

const host = document.querySelector<HTMLElement>("#model")!;
const controls = document.querySelector("fieldset")!;
const looks = controls.querySelectorAll<HTMLButtonElement>("[data-look]");
const normal = controls.querySelector<HTMLButtonElement>("#normal")!;
const wire = controls.querySelector<HTMLButtonElement>("#wire")!;
const spin = controls.querySelector<HTMLButtonElement>("#spin")!;

async function start() {
  const viewer = new Viewer(host, [], { look: "realistic" });
  viewer.renderer.domElement.setAttribute("aria-label", t("hero.hint"));
  await viewer.ready;
  controls.disabled = false;
  let wireframe = false;

  function sync() {
    for (const button of looks) {
      button.setAttribute("aria-pressed", String(button.dataset.look === viewer.look));
    }
    normal.disabled = viewer.look !== "realistic";
    normal.setAttribute("aria-pressed", String(!normal.disabled && viewer.normalMapOn));
    wire.setAttribute("aria-pressed", String(wireframe));
    spin.setAttribute("aria-pressed", String(viewer.controls.autoRotate));
  }

  viewer.onChange = sync;
  for (const button of looks) {
    button.onclick = () => viewer.setLook(button.dataset.look as Look);
  }
  normal.onclick = () => viewer.setNormalMap(!viewer.normalMapOn);
  wire.onclick = () => {
    wireframe = !wireframe;
    viewer.setWireframe(wireframe);
    sync();
  };
  function rotate(on: boolean) {
    viewer.setAutoRotate(on);
    sync();
  }
  spin.onclick = () => rotate(!viewer.controls.autoRotate);
  host.addEventListener("pointerdown", () => rotate(false));
  controls.querySelector<HTMLButtonElement>("#reset")!.onclick = () => {
    rotate(false);
    viewer.home();
  };
  sync();
}

void start().catch((error) => {
  console.error(error);
  host.classList.remove("is-ready");
  host.querySelector(".loading")!.textContent = t("hero.unavailable");
});
