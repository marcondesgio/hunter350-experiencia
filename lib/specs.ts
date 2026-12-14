export type SpecGroup = { title: string; rows: [string, string][] };

/** Ficha técnica oficial — copiar literalmente (revisar o torque: ver README). */
export const SPECS: SpecGroup[][] = [
  [
    {
      title: "Motor",
      rows: [
        ["Número de cilindros", "1"],
        ["Diâmetro x curso", "72 x 85,8 mm"],
        ["Sistema de refrigeração", "Por ar/óleo"],
        ["Cilindrada", "349,24 cc"],
        ["Sistema de injeção", "Controlado por ECU"],
        ["Válvulas por cilindro", "2"],
        ["Taxa de compressão", "9,5:1"],
        ["Potência máxima", "20,2 cv @ 6.100 rpm"],
        ["Torque máximo", "27 Kgfm @ 4.000 rpm"],
        ["Marcha lenta (rpm)", "1.050 ± 100"],
        ["Embreagem", "Hidráulica deslizante e assistida"],
        ["Transmissão secundária", "Corrente"],
        ["Caixa de velocidades", "5 velocidades"],
        ["Sistema de partida", "Elétrico"],
        ["Óleo do motor", "SAE 15W50 API SL JASO MA2 semissintético"],
      ],
    },
  ],
  [
    { title: "Quadro", rows: [["Tipo de quadro", "Quadro de duplo tubo inferior"]] },
    {
      title: "Peso e dimensões",
      rows: [
        ["Peso em ordem de marcha", "181 kg"],
        ["Distância entre-eixos", "1.370 mm"],
        ["Altura do assento", "790 mm"],
        ["Distância do solo", "160 mm"],
        ["Comprimento x largura x altura", "2.100 x 800 x 1.055 mm"],
      ],
    },
    {
      title: "Capacidade",
      rows: [
        ["Depósito de combustível", "13 ± 0,5 litro"],
        ["Aviso de combustível baixo", "4 ± 0,5 litro"],
      ],
    },
  ],
  [
    {
      title: "Ciclística",
      rows: [
        ["Roda dianteira", '110/70 - 17" - 54P'],
        ["Roda traseira", '140/70 - 17" - 66P'],
        ["Suspensão dianteira", "Telescópica, garfo de 41 mm, curso de suspensão dianteira de 130 mm"],
        ["Suspensão traseira", "Amortecedores de emulsão duplos com ajuste de pré-carga de 6 etapas, curso de suspensão traseira de 90 mm"],
        ["ABS", "Duplo canal"],
        ["Freio dianteiro", "Disco de 300 mm com pinça flutuante e pistão duplo"],
        ["Freio traseiro", "Disco de 270 mm com pinça flutuante e pistão único"],
      ],
    },
    {
      title: "Equipamento",
      rows: [
        ["Painel de instrumentos", "LCD digital com velocímetro analógico"],
        ["Navegação", "GPS Tripper"],
        ["Interruptor de emergência", "Sim"],
        ["Descanso central e lateral", "Sim"],
        ["Kit de ferramentas", "Fornecido sob a tampa lateral direita"],
        ["Interruptor do descanso", "Sim"],
        ["Farol", "LED"],
        ["Carregador", "USB tipo C com fast charging"],
      ],
    },
  ],
];
