export type ColorId = "brazil-white" | "tokyo-black" | "grey" | "graphite-grey";

export type BikeColor = {
  id: ColorId;
  name: string;
  tier: "Mid" | "Top" | "Premium";
  price: string;
  image: string;
  thumb: string;
};

export const COLORS: BikeColor[] = [
  { id: "brazil-white", name: "Brazil White", tier: "Mid", price: "R$ 19.990,00*", image: "/bikes/bike-brazil-white.webp", thumb: "/bikes/bike-brazil-white-thumb.webp" },
  { id: "tokyo-black", name: "Tokyo Black", tier: "Top", price: "R$ 20.990,00*", image: "/bikes/bike-tokyo-black.webp", thumb: "/bikes/bike-tokyo-black-thumb.webp" },
  { id: "grey", name: "Grey", tier: "Premium", price: "R$ 20.490,00*", image: "/bikes/bike-grey.webp", thumb: "/bikes/bike-grey-thumb.webp" },
  { id: "graphite-grey", name: "Graphite Grey", tier: "Premium", price: "R$ 20.490,00*", image: "/bikes/bike-graphite-grey.webp", thumb: "/bikes/bike-graphite-grey-thumb.webp" },
];

export const DEFAULT_COLOR: ColorId = "brazil-white";

export function findColor(id: string | null | undefined): BikeColor {
  return COLORS.find((c) => c.id === id) ?? COLORS[0];
}
