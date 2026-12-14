import type { ColorId } from "./colors";

export type SceneId = "capacete" | "campo" | "pedregulho" | "asfalto";

export type Scene = {
  id: SceneId;
  label: string;
  /** object-position do poster/vídeo */
  focus: string;
};

export const SCENES: Scene[] = [
  { id: "capacete", label: "Visão do capacete", focus: "50% 30%" },
  { id: "campo", label: "Campo", focus: "50% 50%" },
  // Pedregulho desativado por enquanto (sem vídeo). Para reativar, descomente:
  // { id: "pedregulho", label: "Pedregulho", focus: "50% 50%" },
  { id: "asfalto", label: "Asfalto", focus: "50% 50%" },
];

/** Vídeos gerados no Google Flow (ver docs/FLOW.md). */
export function videoSrc(color: ColorId, scene: SceneId, mobile: boolean) {
  // a cena do capacete não mostra a moto: um vídeo só, compartilhado por todas as cores
  const folder = scene === "capacete" ? "shared" : color;
  return `/videos/${folder}/${scene}${mobile ? "-mobile" : ""}.mp4`;
}

/** Primeiro frame do vídeo. Sem poster nem vídeo, o palco fica preto. */
export function posterSrc(color: ColorId, scene: SceneId, mobile = false) {
  const folder = scene === "capacete" ? "shared" : color;
  return `/videos/${folder}/${scene}${mobile ? "-mobile" : ""}.jpg`;
}
