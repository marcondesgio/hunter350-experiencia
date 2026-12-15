import type { SceneId } from "./scenes";
import type { HotspotId } from "./hotspots";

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
  colors: string;
  suggestedPrice: string;
  start: string;
  scrollToStart: string;
  experience: string;
  restart: string;
  restartAria: string;
  soundOn: string;
  introLabel: string;
  socialLabel: string;
  loadingVideo: string;
  devBy: string;
  newTab: string;
  introHint: string;
  introSkip: string;
  soundOff: string;
  yourHunter: string;
  scrollToAdvance: string;
  step: (n: number, total: number) => string;
  specs: string;
  from: string;
  changeColor: string;
  legal: string[];
  scenes: Record<SceneId, string>;
  /** frase de impacto da seção das 4 motos, uma linha por item */
  tagline: string[];
  perspectiveAlt: string;
  /** Seção de pontos clicáveis sobre a moto. */
  hotspots: { title: string; point: string; items: Record<HotspotId, { title: string; text: string }> };
};

export const DICT: Record<Lang, Dict> = {
  pt: {
    title: "Hunter 350 — Experiência imersiva",
    langGroup: "Idioma",
    chooseColor: "Escolha a sua cor",
    bikeAlt: (c) => `Royal Enfield Hunter 350 na cor ${c}`,
    colors: "Cores",
    suggestedPrice: "*Preço público sugerido.",
    start: "Iniciar experiência",
    scrollToStart: "ou role para começar",
    experience: "experiência",
    restart: "Reiniciar",
    restartAria: "Reiniciar experiência",
    soundOn: "Ligar o som",
    introLabel: "Abertura Hunter 350",
    socialLabel: "Royal Enfield Brasil nas redes sociais",
    loadingVideo: "Carregando vídeo",
    devBy: "Desenvolvido por",
    newTab: "abre em nova aba",
    introHint: "Role para descobrir",
    introSkip: "Pular",
    soundOff: "Desligar o som",
    yourHunter: "Sua Hunter 350",
    scrollToAdvance: "Role para avançar",
    step: (n, t) => `Etapa ${n} de ${t}`,
    specs: "Ficha técnica",
    from: "A partir de",
    changeColor: "Trocar cor",
    legal: [
      "*Preço público sugerido. Os preços informados são sugeridos pela fábrica e podem variar conforme região e custo do frete. Sujeito a disponibilidade de estoque.",
      "As especificações técnicas estão sujeitas a alterações sem aviso prévio. Consulte uma concessionária Royal Enfield.",
      "Imagens meramente ilustrativas.",
      "Projeto conceitual de portfólio, sem vínculo oficial com a Royal Enfield.",
    ],
    scenes: { capacete: "Visão do capacete", campo: "Campo", pedregulho: "Pedregulho", asfalto: "Asfalto" },
    tagline: ["Uma Hunter.", "Várias possibilidades."],
    perspectiveAlt: "As quatro cores da Hunter 350 ao redor de um piloto de capacete",
    hotspots: {
      title: "Cada detalhe conta",
      point: "Ver detalhe",
      items: {
        led: { title: "Farol de LED", text: "Luz mais branca e de maior alcance para encarar a cidade depois que o sol se põe." },
        cluster: { title: "Painel digital e Tripper Pod", text: "Velocímetro analógico com tela digital e navegação curva a curva conectada ao celular." },
        usb: { title: "Entrada USB-C", text: "Carregamento rápido no guidão: o celular chega ao destino com bateria." },
        engine: { title: "Motor 349 cc", text: "Monocilíndrico arrefecido a ar e óleo, com 27 Nm a 4.000 rpm para sair na frente no sinal." },
        clutch: { title: "Embreagem assistida e deslizante", text: "Manete mais leve no anda e para do trânsito e reduções sem travar a roda traseira." },
        suspension: { title: "Suspensão e assento", text: "Molas traseiras progressivas e banco mais acolchoado: a rua esburacada não estraga o passeio." },
      },
    },
  },
  en: {
    title: "Hunter 350 — Immersive experience",
    langGroup: "Language",
    chooseColor: "Choose your color",
    bikeAlt: (c) => `Royal Enfield Hunter 350 in ${c}`,
    colors: "Colors",
    suggestedPrice: "*Suggested retail price.",
    start: "Start experience",
    scrollToStart: "or scroll to begin",
    experience: "experience",
    restart: "Restart",
    restartAria: "Restart experience",
    soundOn: "Turn sound on",
    introLabel: "Hunter 350 intro",
    socialLabel: "Royal Enfield Brazil on social media",
    loadingVideo: "Loading video",
    devBy: "Developed by",
    newTab: "opens in a new tab",
    introHint: "Scroll to discover",
    introSkip: "Skip",
    soundOff: "Turn sound off",
    yourHunter: "Your Hunter 350",
    scrollToAdvance: "Scroll to continue",
    step: (n, t) => `Step ${n} of ${t}`,
    specs: "Specifications",
    from: "Starting at",
    changeColor: "Change color",
    legal: [
      "*Suggested retail price. Prices are suggested by the manufacturer and may vary by region and shipping cost. Subject to stock availability.",
      "Technical specifications are subject to change without notice. Please contact a Royal Enfield dealer.",
      "Images for illustration only.",
      "Conceptual portfolio project, not officially affiliated with Royal Enfield.",
    ],
    scenes: { capacete: "Helmet view", campo: "Countryside", pedregulho: "Gravel", asfalto: "Asphalt" },
    tagline: ["One Hunter.", "Endless possibilities."],
    perspectiveAlt: "The four Hunter 350 colors around a rider in a helmet",
    hotspots: {
      title: "Every detail counts",
      point: "See detail",
      items: {
        led: { title: "LED headlamp", text: "Whiter light with a longer reach, to take on the city after the sun goes down." },
        cluster: { title: "Digital cluster and Tripper Pod", text: "Analog speedometer with a digital display and turn-by-turn navigation linked to your phone." },
        usb: { title: "USB-C port", text: "Fast charging on the handlebar: your phone arrives with battery to spare." },
        engine: { title: "349 cc engine", text: "Air-oil cooled single with 27 Nm at 4,000 rpm to be first off the line." },
        clutch: { title: "Slip and assist clutch", text: "A lighter lever in stop-and-go traffic and downshifts that don't lock the rear wheel." },
        suspension: { title: "Suspension and seat", text: "Progressive rear springs and a plusher seat: potholes won't ruin the ride." },
      },
    },
  },
  es: {
    title: "Hunter 350 — Experiencia inmersiva",
    langGroup: "Idioma",
    chooseColor: "Elige tu color",
    bikeAlt: (c) => `Royal Enfield Hunter 350 en color ${c}`,
    colors: "Colores",
    suggestedPrice: "*Precio público sugerido.",
    start: "Iniciar experiencia",
    scrollToStart: "o desplázate para comenzar",
    experience: "experiencia",
    restart: "Reiniciar",
    restartAria: "Reiniciar experiencia",
    soundOn: "Activar el sonido",
    introLabel: "Apertura Hunter 350",
    socialLabel: "Royal Enfield Brasil en redes sociales",
    loadingVideo: "Cargando video",
    devBy: "Desarrollado por",
    newTab: "se abre en una pestaña nueva",
    introHint: "Desplázate para descubrir",
    introSkip: "Saltar",
    soundOff: "Desactivar el sonido",
    yourHunter: "Tu Hunter 350",
    scrollToAdvance: "Desplázate para avanzar",
    step: (n, t) => `Etapa ${n} de ${t}`,
    specs: "Ficha técnica",
    from: "Desde",
    changeColor: "Cambiar color",
    legal: [
      "*Precio público sugerido. Los precios informados son sugeridos por el fabricante y pueden variar según la región y el costo del flete. Sujeto a disponibilidad de stock.",
      "Las especificaciones técnicas están sujetas a cambios sin previo aviso. Consulte a un concesionario Royal Enfield.",
      "Imágenes solo ilustrativas.",
      "Proyecto conceptual de portafolio, sin vínculo oficial con Royal Enfield.",
    ],
    scenes: { capacete: "Vista del casco", campo: "Campo", pedregulho: "Ripio", asfalto: "Asfalto" },
    tagline: ["Una Hunter.", "Muchas posibilidades."],
    perspectiveAlt: "Los cuatro colores de la Hunter 350 alrededor de un piloto con casco",
    hotspots: {
      title: "Cada detalle cuenta",
      point: "Ver detalle",
      items: {
        led: { title: "Faro LED", text: "Luz más blanca y de mayor alcance para recorrer la ciudad cuando se pone el sol." },
        cluster: { title: "Tablero digital y Tripper Pod", text: "Velocímetro analógico con pantalla digital y navegación giro a giro conectada al celular." },
        usb: { title: "Puerto USB-C", text: "Carga rápida en el manillar: el celular llega al destino con batería." },
        engine: { title: "Motor 349 cc", text: "Monocilíndrico refrigerado por aire y aceite, con 27 Nm a 4.000 rpm para salir primero en el semáforo." },
        clutch: { title: "Embrague asistido y deslizante", text: "Maneta más liviana en el tráfico y reducciones sin bloquear la rueda trasera." },
        suspension: { title: "Suspensión y asiento", text: "Resortes traseros progresivos y asiento más acolchado: los baches no arruinan el paseo." },
      },
    },
  },
};
