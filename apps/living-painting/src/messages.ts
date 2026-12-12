import type { Lang } from "../../../shared/i18n";

// Every user-visible string of the app, same keys in the four languages.
export const MESSAGES: Record<Lang, Record<string, string>> = {
  fr: {
    "meta.title": "Tableau Vivant — une peinture, vingt-quatre heures",
    "meta.description":
      "Une seule illustration Nano Banana 3, rééclairée en temps réel du lever au coucher du soleil grâce à ses normales, sa profondeur, sa segmentation et ses calques.",
    "app.title": "Tableau Vivant",
    "app.subtitle": "une peinture · vingt-quatre heures",
    "canvas.aria": "Tableau vivant",
    "gbuffer.title": "Raccourci : G",
    "lang.aria": "Langue",
    "hour.aria": "Heure",
    "hour.mark": "{h}h",
    "play.play": "Lecture",
    "play.pause": "Pause",
    "error.webgl2": "WebGL2 est nécessaire.",
    "error.generic": "Erreur : {message}",
  },
  en: {
    "meta.title": "Living Painting — one painting, twenty-four hours",
    "meta.description":
      "A single Nano Banana 3 illustration, relit in real time from sunrise to sunset using its normals, depth, segmentation and layers.",
    "app.title": "Living Painting",
    "app.subtitle": "one painting · twenty-four hours",
    "canvas.aria": "Living painting",
    "gbuffer.title": "Shortcut: G",
    "lang.aria": "Language",
    "hour.aria": "Time of day",
    "hour.mark": "{h}:00",
    "play.play": "Play",
    "play.pause": "Pause",
    "error.webgl2": "WebGL2 is required.",
    "error.generic": "Error: {message}",
  },
  es: {
    "meta.title": "Pintura Viva — una pintura, veinticuatro horas",
    "meta.description":
      "Una sola ilustración de Nano Banana 3, reiluminada en tiempo real del amanecer al atardecer gracias a sus normales, su profundidad, su segmentación y sus capas.",
    "app.title": "Pintura Viva",
    "app.subtitle": "una pintura · veinticuatro horas",
    "canvas.aria": "Pintura viva",
    "gbuffer.title": "Atajo: G",
    "lang.aria": "Idioma",
    "hour.aria": "Hora",
    "hour.mark": "{h}:00",
    "play.play": "Reproducir",
    "play.pause": "Pausa",
    "error.webgl2": "Se necesita WebGL2.",
    "error.generic": "Error: {message}",
  },
  "pt-BR": {
    "meta.title": "Pintura Viva — uma pintura, vinte e quatro horas",
    "meta.description":
      "Uma única ilustração do Nano Banana 3, reiluminada em tempo real do nascer ao pôr do sol graças às suas normais, profundidade, segmentação e camadas.",
    "app.title": "Pintura Viva",
    "app.subtitle": "uma pintura · vinte e quatro horas",
    "canvas.aria": "Pintura viva",
    "gbuffer.title": "Atalho: G",
    "lang.aria": "Idioma",
    "hour.aria": "Hora do dia",
    "hour.mark": "{h}h",
    "play.play": "Reproduzir",
    "play.pause": "Pausar",
    "error.webgl2": "É necessário WebGL2.",
    "error.generic": "Erro: {message}",
  },
};
