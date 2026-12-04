import { heroCuts } from "./heroCuts";

/** What each scene of the hero film is about: the caption under it ("Lám. 02 Sombra") */
export const heroWords: { word: string; shots: string[] }[] = [
  { word: "Trazo", shots: ["cuerda", "estallido"] },
  { word: "Sombra", shots: ["escalera"] },
  { word: "Luz", shots: ["luz"] },
  { word: "Peso", shots: ["arco"] },
  { word: "Escala", shots: ["espalda"] },
  { word: "Umbral", shots: ["sabanas"] },
  { word: "Materia", shots: ["lana"] },
  { word: "Vacío", shots: ["tinta", "nave", "cupula"] },
  { word: "Habitar", shots: ["perfil"] },
  { word: "Tierra", shots: ["polvo"] },
  { word: "Oficio", shots: ["mano"] },
  { word: "Cal", shots: ["cal"] },
];

/** Index in heroWords of the scene on screen at a given time */
export function wordAt(time: number) {
  let name: string = heroCuts[0].name;
  for (const c of heroCuts) if (time >= c.t - 0.02) name = c.name;
  return heroWords.findIndex((w) => w.shots.includes(name));
}
