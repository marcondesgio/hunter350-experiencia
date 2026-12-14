import type { SceneId } from "./scenes";

export type Lang = "pt" | "en" | "es";

export const LANGS: { id: Lang; short: string; name: string; htmlLang: string }[] = [
  { id: "pt", short: "PT", name: "Português", htmlLang: "pt-BR" },
  { id: "en", short: "EN", name: "English", htmlLang: "en" },
  { id: "es", short: "ES", name: "Español", htmlLang: "es" },
];

export const DEFAULT_LANG: Lang = "pt";

export function isLang(v: string | null | undefined): v is Lang {
  return v === "pt" || v === "en" || v === "es";
}

export type Dict = {
  title: string;
  langGroup: string;
  chooseColor: string;
  bikeAlt: (color: string) => string;
  illustrative: string;
  colors: string;
  suggestedPrice: string;
  start: string;
  scrollToStart: string;
  experience: string;
  restart: string;
  restartAria: string;
  yourHunter: string;
  scrollToAdvance: string;
  step: (n: number, total: number) => string;
  specs: string;
  from: string;
  changeColor: string;
  legal: string[];
  scenes: Record<SceneId, string>;
};

export const DICT: Record<Lang, Dict> = {
  pt: {
    title: "Hunter 350 — Experiência imersiva",
    langGroup: "Idioma",
    chooseColor: "Escolha a sua cor",
    bikeAlt: (c) => `Royal Enfield Hunter 350 na cor ${c}`,
    illustrative: "Imagens meramente ilustrativas.",
    colors: "Cores",
    suggestedPrice: "*Preço público sugerido.",
    start: "Iniciar experiência",
    scrollToStart: "ou role para começar",
    experience: "experiência",
    restart: "Reiniciar",
    restartAria: "Reiniciar experiência",
    yourHunter: "Sua Hunter",
    scrollToAdvance: "Role para avançar",
    step: (n, t) => `Etapa ${n} de ${t}`,
    specs: "Ficha técnica",
    from: "A partir de",
    changeColor: "Trocar cor",
    legal: [
      "*Preço público sugerido. Os preços informados são sugeridos pela fábrica e podem variar conforme região e custo do frete. Sujeito a disponibilidade de estoque.",
      "As especificações técnicas estão sujeitas a alterações sem aviso prévio. Consulte uma concessionária Royal Enfield.",
      "Projeto conceitual de portfólio, sem vínculo oficial com a Royal Enfield.",
    ],
    scenes: { capacete: "Visão do capacete", campo: "Campo", pedregulho: "Pedregulho", asfalto: "Asfalto" },
  },
  en: {
    title: "Hunter 350 — Immersive experience",
    langGroup: "Language",
    chooseColor: "Choose your color",
    bikeAlt: (c) => `Royal Enfield Hunter 350 in ${c}`,
    illustrative: "Images for illustration only.",
    colors: "Colors",
    suggestedPrice: "*Suggested retail price.",
    start: "Start experience",
    scrollToStart: "or scroll to begin",
    experience: "experience",
    restart: "Restart",
    restartAria: "Restart experience",
    yourHunter: "Your Hunter",
    scrollToAdvance: "Scroll to continue",
    step: (n, t) => `Step ${n} of ${t}`,
    specs: "Specifications",
    from: "Starting at",
    changeColor: "Change color",
    legal: [
      "*Suggested retail price. Prices are suggested by the manufacturer and may vary by region and shipping cost. Subject to stock availability.",
      "Technical specifications are subject to change without notice. Please contact a Royal Enfield dealer.",
      "Conceptual portfolio project, not officially affiliated with Royal Enfield.",
    ],
    scenes: { capacete: "Helmet view", campo: "Countryside", pedregulho: "Gravel", asfalto: "Asphalt" },
  },
  es: {
    title: "Hunter 350 — Experiencia inmersiva",
    langGroup: "Idioma",
    chooseColor: "Elige tu color",
    bikeAlt: (c) => `Royal Enfield Hunter 350 en color ${c}`,
    illustrative: "Imágenes solo ilustrativas.",
    colors: "Colores",
    suggestedPrice: "*Precio público sugerido.",
    start: "Iniciar experiencia",
    scrollToStart: "o desplázate para comenzar",
    experience: "experiencia",
    restart: "Reiniciar",
    restartAria: "Reiniciar experiencia",
    yourHunter: "Tu Hunter",
    scrollToAdvance: "Desplázate para avanzar",
    step: (n, t) => `Etapa ${n} de ${t}`,
    specs: "Ficha técnica",
    from: "Desde",
    changeColor: "Cambiar color",
    legal: [
      "*Precio público sugerido. Los precios informados son sugeridos por el fabricante y pueden variar según la región y el costo del flete. Sujeto a disponibilidad de stock.",
      "Las especificaciones técnicas están sujetas a cambios sin previo aviso. Consulte a un concesionario Royal Enfield.",
      "Proyecto conceptual de portafolio, sin vínculo oficial con Royal Enfield.",
    ],
    scenes: { capacete: "Vista del casco", campo: "Campo", pedregulho: "Ripio", asfalto: "Asfalto" },
  },
};
