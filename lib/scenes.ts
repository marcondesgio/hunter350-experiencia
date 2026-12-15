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

/**
 * Há versões 9:16 (-mobile) em public/videos? Enquanto não houver, o celular usa direto os vídeos
 * 16:9 (recortados pelo CSS): pedir um arquivo que não existe atrasa cada cena e anula o pré-carregamento.
 * Ao gerar os vídeos verticais com `npm run videos`, troque para true.
 */
export const HAS_MOBILE_MEDIA = false;

/** Vídeos gerados no Google Flow (ver docs/FLOW.md). */
export function videoSrc(color: ColorId, scene: SceneId, mobile: boolean) {
  // a cena do capacete não mostra a moto: um vídeo só, compartilhado por todas as cores
  const folder = scene === "capacete" ? "shared" : color;
  return `/videos/${folder}/${scene}${mobile && HAS_MOBILE_MEDIA ? "-mobile" : ""}.mp4`;
}

/** Primeiro frame do vídeo. Sem poster nem vídeo, o palco fica preto. */
export function posterSrc(color: ColorId, scene: SceneId, mobile = false) {
  const folder = scene === "capacete" ? "shared" : color;
  return `/videos/${folder}/${scene}${mobile && HAS_MOBILE_MEDIA ? "-mobile" : ""}.jpg`;
}
