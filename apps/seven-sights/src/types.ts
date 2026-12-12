export interface SegClass {
  key: string;
  label: string;
  rgb: [number, number, number];
}

export interface LayerInfo {
  file: string;
  name: string;
  /** median, p10, p90 of the full-scene depth inside the layer's alpha */
  depth: [number, number, number];
}

export interface Secret {
  id: string;
  mode: number;
  x: number;
  y: number;
  r: number;
  title: string;
  text: string;
  /** riddle shown in the notebook: where to look, not which sight */
  clue: string;
  /** for diorama secrets: index of the layer the secret is painted on */
  layer?: number;
  status: "live" | "pending";
}

export interface Manifest {
  id: string;
  title: string;
  size: [number, number];
  plate: string;
  plateDepth: string;
  depth: string;
  normals: string;
  seg: string;
  segLegend: SegClass[];
  layers: LayerInfo[];
  secrets: Secret[];
  night_plate?: string;
  night_scene?: string;
  /** depth maps with the depth secrets, read only by the sonar and relief sights */
  secret_depth?: string;
  secret_plate_depth?: string;
}

export interface Sight {
  key: string;
  name: string;
  channel: string;
  hint: string;
}

export const SIGHTS: Sight[] = [
  {
    key: "0",
    name: "Œil nu",
    channel: "image",
    hint: "Le tableau tel quel. Bougez : il a de la profondeur.",
  },
  {
    key: "1",
    name: "Lanterne",
    channel: "normales",
    hint: "Vous tenez une lanterne. La lumière rasante révèle les reliefs.",
  },
  {
    key: "2",
    name: "Sonar",
    channel: "profondeur",
    hint: "Cliquez : l'écho se propage dans la profondeur.",
  },
  {
    key: "3",
    name: "Œil de l'IA",
    channel: "segmentation",
    hint: "Ce que la machine comprend de la scène.",
  },
  {
    key: "4",
    name: "Spectre",
    channel: "plate",
    hint: "Voir derrière les choses.",
  },
  {
    key: "5",
    name: "Nuit",
    channel: "rééclairage",
    hint: "Éteindre les lanternes.",
  },
  {
    key: "6",
    name: "Relief",
    channel: "profondeur fine",
    hint: "Une lumière rasante sur la profondeur : ce qui est gravé ressort.",
  },
  {
    key: "7",
    name: "Diorama",
    channel: "calques",
    hint: "Le tableau se déplie en couches. Bougez pour tourner autour.",
  },
];
