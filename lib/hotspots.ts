/**
 * Pontos clicáveis sobre a foto lateral da moto (public/bikes/bike-*.webp, 2300×1380).
 * As 4 cores têm o mesmo enquadramento, então uma posição serve para todas.
 * x e y em % da imagem.
 */
export type HotspotId = "led" | "cluster" | "usb" | "engine" | "clutch" | "suspension";

export const HOTSPOTS: { id: HotspotId; x: number; y: number }[] = [
  { id: "led", x: 73.9, y: 29.3 },
  { id: "cluster", x: 71.3, y: 18.2 },
  { id: "usb", x: 65.5, y: 24.5 },
  { id: "engine", x: 54.8, y: 46.7 },
  { id: "clutch", x: 50.4, y: 61.2 },
  { id: "suspension", x: 27.4, y: 49 },
];
