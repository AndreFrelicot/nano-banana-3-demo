/// <reference types="vite/client" />
import { mountDevlog } from "./devlog";
import { i18n, type Lang } from "./i18n";

const fr = {
  "meta.title": "Nano Banana 3 · Démos",
  "meta.description": "Nano Banana 3 pour le game design. Quatre démos interactives en 2D, en 3D et en audio.",
  language: "Langue", projects: "Projets", kicker: "Game design · Démos interactives",
  model: "Dossier 3D et comparaison des quatre textures",
  sights: "Normales, profondeur et segmentation",
  paintingTitle: "Tableau Vivant", painting: "Cycle jour-nuit sur une illustration 2D",
  audioTitle: "Bestiaire spectral", audio: "Effets sonores à partir de spectrogrammes",
};

const messages: Record<Lang, typeof fr> = {
  fr,
  en: {
    "meta.title": "Nano Banana 3 · Demos",
    "meta.description": "Nano Banana 3 for game design. Four interactive demos covering 2D, 3D and audio.",
    language: "Language", projects: "Projects", kicker: "Game design · Interactive demos",
    model: "3D breakdown and four texture variants",
    sights: "Normals, depth and segmentation",
    paintingTitle: "Living Painting", painting: "A day-night cycle in a 2D illustration",
    audioTitle: "Spectral Bestiary", audio: "Sound effects from spectrograms",
  },
  es: {
    "meta.title": "Nano Banana 3 · Demos",
    "meta.description": "Nano Banana 3 para el diseño de juegos. Cuatro demos interactivas de 2D, 3D y sonido.",
    language: "Idioma", projects: "Proyectos", kicker: "Diseño de juegos · Demos interactivas",
    model: "Proceso 3D y comparación de cuatro texturas",
    sights: "Normales, profundidad y segmentación",
    paintingTitle: "Pintura Viva", painting: "Ciclo de día y noche en una ilustración 2D",
    audioTitle: "Bestiario espectral", audio: "Efectos de sonido a partir de espectrogramas",
  },
  "pt-BR": {
    "meta.title": "Nano Banana 3 · Demos",
    "meta.description": "Nano Banana 3 para o design de jogos. Quatro demos interativas de 2D, 3D e áudio.",
    language: "Idioma", projects: "Projetos", kicker: "Design de jogos · Demos interativas",
    model: "Processo 3D e comparação de quatro texturas",
    sights: "Normais, profundidade e segmentação",
    paintingTitle: "Pintura Viva", painting: "Ciclo de dia e noite em uma ilustração 2D",
    audioTitle: "Bestiário espectral", audio: "Efeitos sonoros a partir de espectrogramas",
  },
};

i18n.init(messages);
mountDevlog(i18n);
i18n.mountSwitch(document.querySelector("#lang")!);
function syncLinks() {
  for (const link of document.querySelectorAll<HTMLAnchorElement>("nav a")) {
    const url = new URL(link.href);
    url.searchParams.set("lang", i18n.lang);
    link.href = url.href;
  }
}
i18n.onChange(syncLinks);
syncLinks();
