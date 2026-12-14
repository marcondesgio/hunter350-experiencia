import type { Lang } from "./i18n";

export type SpecGroup = { title: string; rows: [string, string][] };

/** Texto nos 3 idiomas: [pt, en, es]. Uma string só vale para todos. */
type T = string | [string, string, string];
type RawGroup = { title: T; rows: [T, T][] };

const YES: T = ["Sim", "Yes", "Sí"];

/** Ficha técnica oficial (revisar o torque: ver README). Números no formato de cada idioma. */
const RAW: RawGroup[][] = [
  [
    {
      title: "Motor",
      rows: [
        [["Número de cilindros", "Number of cylinders", "Número de cilindros"], "1"],
        [["Diâmetro x curso", "Bore x stroke", "Diámetro x carrera"], ["72 x 85,8 mm", "72 x 85.8 mm", "72 x 85,8 mm"]],
        [["Sistema de refrigeração", "Cooling system", "Sistema de refrigeración"], ["Por ar/óleo", "Air/oil-cooled", "Por aire/aceite"]],
        [["Cilindrada", "Displacement", "Cilindrada"], ["349,24 cc", "349.24 cc", "349,24 cc"]],
        [["Sistema de injeção", "Fuel injection", "Sistema de inyección"], ["Controlado por ECU", "ECU-controlled", "Controlado por ECU"]],
        [["Válvulas por cilindro", "Valves per cylinder", "Válvulas por cilindro"], "2"],
        [["Taxa de compressão", "Compression ratio", "Relación de compresión"], ["9,5:1", "9.5:1", "9,5:1"]],
        [["Potência máxima", "Max power", "Potencia máxima"], ["20,2 cv @ 6.100 rpm", "20.2 hp @ 6,100 rpm", "20,2 CV @ 6.100 rpm"]],
        [["Torque máximo", "Max torque", "Torque máximo"], ["27 Kgfm @ 4.000 rpm", "27 Kgfm @ 4,000 rpm", "27 Kgfm @ 4.000 rpm"]],
        [["Marcha lenta (rpm)", "Idle speed (rpm)", "Ralentí (rpm)"], ["1.050 ± 100", "1,050 ± 100", "1.050 ± 100"]],
        [["Embreagem", "Clutch", "Embrague"], ["Hidráulica deslizante e assistida", "Hydraulic slip-and-assist", "Hidráulico antirrebote y asistido"]],
        [["Transmissão secundária", "Final drive", "Transmisión secundaria"], ["Corrente", "Chain", "Cadena"]],
        [["Caixa de velocidades", "Gearbox", "Caja de cambios"], ["5 velocidades", "5-speed", "5 velocidades"]],
        [["Sistema de partida", "Starting system", "Sistema de arranque"], ["Elétrico", "Electric", "Eléctrico"]],
        [
          ["Óleo do motor", "Engine oil", "Aceite del motor"],
          ["SAE 15W50 API SL JASO MA2 semissintético", "SAE 15W50 API SL JASO MA2 semi-synthetic", "SAE 15W50 API SL JASO MA2 semisintético"],
        ],
      ],
    },
  ],
  [
    {
      title: ["Quadro", "Frame", "Chasis"],
      rows: [[["Tipo de quadro", "Frame type", "Tipo de chasis"], ["Quadro de duplo tubo inferior", "Twin downtube frame", "Chasis de doble tubo inferior"]]],
    },
    {
      title: ["Peso e dimensões", "Weight and dimensions", "Peso y dimensiones"],
      rows: [
        [["Peso em ordem de marcha", "Kerb weight", "Peso en orden de marcha"], "181 kg"],
        [["Distância entre-eixos", "Wheelbase", "Distancia entre ejes"], ["1.370 mm", "1,370 mm", "1.370 mm"]],
        [["Altura do assento", "Seat height", "Altura del asiento"], "790 mm"],
        [["Distância do solo", "Ground clearance", "Distancia al suelo"], "160 mm"],
        [["Comprimento x largura x altura", "Length x width x height", "Largo x ancho x alto"], ["2.100 x 800 x 1.055 mm", "2,100 x 800 x 1,055 mm", "2.100 x 800 x 1.055 mm"]],
      ],
    },
    {
      title: ["Capacidade", "Capacity", "Capacidad"],
      rows: [
        [["Depósito de combustível", "Fuel tank", "Depósito de combustible"], ["13 ± 0,5 litro", "13 ± 0.5 L", "13 ± 0,5 litros"]],
        [["Aviso de combustível baixo", "Low fuel warning", "Aviso de reserva"], ["4 ± 0,5 litro", "4 ± 0.5 L", "4 ± 0,5 litros"]],
      ],
    },
  ],
  [
    {
      title: ["Ciclística", "Chassis", "Parte ciclo"],
      rows: [
        [["Roda dianteira", "Front tyre", "Neumático delantero"], '110/70 - 17" - 54P'],
        [["Roda traseira", "Rear tyre", "Neumático trasero"], '140/70 - 17" - 66P'],
        [
          ["Suspensão dianteira", "Front suspension", "Suspensión delantera"],
          [
            "Telescópica, garfo de 41 mm, curso de suspensão dianteira de 130 mm",
            "Telescopic, 41 mm forks, 130 mm travel",
            "Telescópica, horquilla de 41 mm, recorrido de 130 mm",
          ],
        ],
        [
          ["Suspensão traseira", "Rear suspension", "Suspensión trasera"],
          [
            "Amortecedores de emulsão duplos com ajuste de pré-carga de 6 etapas, curso de suspensão traseira de 90 mm",
            "Twin emulsion shock absorbers with 6-step preload adjustment, 90 mm travel",
            "Amortiguadores dobles de emulsión con ajuste de precarga en 6 posiciones, recorrido de 90 mm",
          ],
        ],
        ["ABS", ["Duplo canal", "Dual channel", "Doble canal"]],
        [
          ["Freio dianteiro", "Front brake", "Freno delantero"],
          ["Disco de 300 mm com pinça flutuante e pistão duplo", "300 mm disc, twin-piston floating caliper", "Disco de 300 mm con pinza flotante de doble pistón"],
        ],
        [
          ["Freio traseiro", "Rear brake", "Freno trasero"],
          ["Disco de 270 mm com pinça flutuante e pistão único", "270 mm disc, single-piston floating caliper", "Disco de 270 mm con pinza flotante de un pistón"],
        ],
      ],
    },
    {
      title: ["Equipamento", "Equipment", "Equipamiento"],
      rows: [
        [
          ["Painel de instrumentos", "Instrument cluster", "Panel de instrumentos"],
          ["LCD digital com velocímetro analógico", "Digital LCD with analogue speedometer", "LCD digital con velocímetro analógico"],
        ],
        [["Navegação", "Navigation", "Navegación"], ["GPS Tripper", "Tripper GPS", "GPS Tripper"]],
        [["Interruptor de emergência", "Engine kill switch", "Interruptor de emergencia"], YES],
        [["Descanso central e lateral", "Centre and side stand", "Caballete central y lateral"], YES],
        [
          ["Kit de ferramentas", "Tool kit", "Kit de herramientas"],
          ["Fornecido sob a tampa lateral direita", "Under the right side panel", "Bajo la tapa lateral derecha"],
        ],
        [["Interruptor do descanso", "Side stand switch", "Interruptor del caballete"], YES],
        [["Farol", "Headlamp", "Faro"], "LED"],
        [["Carregador", "Charger", "Cargador"], ["USB tipo C com fast charging", "USB Type-C fast charging", "USB tipo C con carga rápida"]],
      ],
    },
  ],
];

const IDX: Record<Lang, number> = { pt: 0, en: 1, es: 2 };

function pick(t: T, lang: Lang): string {
  return Array.isArray(t) ? t[IDX[lang]] : t;
}

export function getSpecs(lang: Lang): SpecGroup[][] {
  return RAW.map((col) =>
    col.map((g) => ({ title: pick(g.title, lang), rows: g.rows.map(([k, v]) => [pick(k, lang), pick(v, lang)] as [string, string]) }))
  );
}
