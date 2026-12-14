# Hunter 350 — Experiência imersiva · Especificação de desenvolvimento

Documento para o Claude Code implementar o site. Referência visual aprovada: canvas "Hunter 350 — Experiência imersiva" (artboards **Site — desktop** e **Site — mobile**). Inspiração de interação: https://www.arunnm.com/ (narrativa em primeira pessoa, troca de cena por scroll). Paleta e tipografia seguem o site oficial: https://royalenfield.com.br/motocicletas/hunter-350.

> Projeto conceitual de portfólio, sem vínculo oficial com a Royal Enfield. Manter o aviso no rodapé. O símbolo Royal Enfield aparece só no header da tela de escolha.

---

## 1. Regras de conteúdo (não negociáveis)

- Preservar **exatamente** a Hunter 350 e suas 4 cores: Brazil White, Tokyo Black, Grey, Graphite Grey. Não adicionar acessórios, não alterar equipamentos, grafismos, rodas, painel ou guidão.
- Preços (preço público sugerido): Brazil White R$ 19.990,00 (Mid) · Tokyo Black R$ 20.990,00 (Top) · Grey R$ 20.490,00 (Premium) · Graphite Grey R$ 20.490,00 (Premium).
- Ficha técnica: copiar literalmente da seção 7. Os textos legais do rodapé vêm do anexo do site oficial (preços sugeridos, especificações sujeitas a alteração).

## 2. Stack sugerida

- **Next.js 15 (App Router) + TypeScript** — implementado no repositório `hunter350-experiencia`.
- **CSS puro** (`app/globals.css`) com os tokens da seção 3 como variáveis CSS.
- Animações em CSS (keyframes e transitions), sem bibliotecas; a troca de etapas é uma máquina de estados própria (`components/Experience.tsx`) com listeners de `wheel`, `touch` e `keydown`.
- Fonte **Inter Tight** via Google Fonts.
- Deploy: Vercel.

## 3. Design tokens

| Token | Valor | Uso |
|---|---|---|
| `--re-red` | `#D52B1E` | **Só detalhes**: traços de 14–20 px antes dos rótulos, barra da cor selecionada, seta do CTA, asterisco do preço, ponto do selo |
| `--ink` | `#111111` | Texto, botão primário (fundo) |
| `--ink-muted` | `#6B6B6B` | Rótulos, legendas, preços dos cards |
| `--line` | `#ECECEC` | Divisores (1 px) |
| `--bg` | `#FFFFFF` | Fundo das seções de conteúdo |
| `--footer` | `#0D0D0D` | Rodapé |

Tipografia: **Inter Tight** (300 / 400 / 500 / 600). Títulos em 300 com `letter-spacing: -0.02em` (h1 `clamp(32px, 4.4vw, 52px)`); rótulos em 12 px, 500, caixa alta, `letter-spacing: 0.24em`; corpo 14–15 px. Nada de títulos grandes sobre os vídeos.

Header: fundo branco, 76 px, linha inferior de 1 px, **apenas o símbolo Royal Enfield** centralizado (`Hunter 350\symbol.png`, recortado, 34 px de altura). Sem menu. O header só existe na tela de escolha de cor; na experiência não há header.

## 4. Estrutura de pastas

```
/app
  page.tsx
  layout.tsx
/components
  Header.tsx
  ColorPicker.tsx
  ImmersiveRide.tsx      # controla capacete + 3 cenas
  Scene.tsx              # vídeo em loop + overlay de texto
  SpecSheet.tsx
  Footer.tsx
/lib
  colors.ts              # dados das 4 cores
  scenes.ts              # dados das 5 cenas
  specs.ts               # ficha técnica
/public
  /bikes/{brazil-white,tokyo-black,grey,graphite-grey}.png
  /videos/{cor}/{capacete,campo,pedregulho,asfalto}.mp4 (+ .webm)
  /posters/{cor}/{cena}.jpg       # 1º frame de cada vídeo
```

Imagens da moto: usar as 4 versões **padronizadas** `bike-{brazil-white,tokyo-black,grey,graphite-grey}.png`, todas de 1500 × 900 px com fundo branco. Nelas a moto tem a mesma largura (1260 px), fica centralizada e as rodas apoiam na mesma linha (y = 780). Foram geradas a partir dos recortes "Screenshot ... - Copia.png" de cada cor (aumentadas cerca de 2,15× com nitidez leve). Para nitidez máxima, trocar por originais em alta resolução mantendo o mesmo enquadramento. Exibir sempre com `aspect-ratio: 5 / 3; object-fit: contain`.

## 5. Fluxo e comportamento

1. **Escolha da cor** (`#cor`): rótulo "— HUNTER 350 —", título "Escolha a sua cor", moto grande centralizada, 4 opções em linha (miniatura, nome, tier · preço). A opção selecionada ganha uma barra vermelha de 32 × 2 px embaixo e `aria-pressed="true"`. A cor fica em estado global (Context ou Zustand) e em `?cor=tokyo-black` na URL. CTA preto "Iniciar experiência" com seta vermelha.
   - **Hover com zoom sutil (desktop):** a foto da moto fica num container `overflow: hidden` (`aspect-ratio: 5 / 3`). No `mousemove`, o `transform-origin` vai para a posição do cursor (em %) e a imagem recebe `scale(1.07)`. As transições são `transform 900ms` e `transform-origin 1100ms`, ambas com `cubic-bezier(.22,.61,.36,1)`, então o zoom "persegue" o mouse com suavidade. No `mouseleave`, volta para `scale(1)`. A imagem é sempre a original (sem canvas), então a resolução não cai. Sem efeito em touch e com `prefers-reduced-motion`.
2. **Início da experiência:** clique em "Iniciar experiência" **ou** scroll para baixo quando a página de escolha já estiver no fim (no celular, swipe para cima). Sem clique em nenhuma cor, a moto é a **Brazil White** (padrão).
3. **Navegação por etapas (scroll-jacking):** a experiência é um palco em tela cheia (`100svh`, `overflow: hidden`), sem rolagem nativa. Cada gesto de scroll (`wheel`) ou swipe (> 40 px) avança **uma** etapa; para cima volta uma. Etapas: 0 Capacete → 1 Campo → 2 Pedregulho → 3 Asfalto. **O Asfalto encerra a experiência**: o próximo scroll faz a Ficha técnica **subir como um painel** por cima da cena, **sem piscar** e sem barra de rolagem na página.
   - **Cada troca de etapa acontece com um piscar de olhos lento e suave** (1,8 s no total, pensado para não causar enjoo). Duas pálpebras pretas (`position: fixed`, 62% da altura cada, com degradê nos últimos 28% para a borda ficar macia) fecham com `scaleY 0→1` em ~750 ms usando `cubic-bezier(.45,0,.55,1)`, ficam fechadas ~300 ms e abrem em ~750 ms. Junto, um véu preto a 55% faz fade in/out no mesmo ritmo.
   - Com o olho fechado (~860 ms): trocar o vídeo e fazer `scrollTo(0,0)`. Ao abrir, a cena entra com `filter: blur(6px) brightness(.55) → none` em 1,4 s (acordar suave, sem desfoque forte).
   - **Trava** de ~2 s depois de cada gesto: ignorar wheel/swipe nesse tempo e acumular `deltaY` com limiar (|Δ| ≥ 8) para trackpads não pularem várias cenas.
   - A tela de escolha e o header desmontam no primeiro piscar; o usuário não os vê mais.
   - Indicador de progresso no canto inferior direito: 5 traços de 2 px; o ativo tem 28 px e é vermelho, os outros têm 12 px e são brancos a 60%. Canto inferior esquerdo: "Sua Hunter · {cor}" e "Role para avançar".
   - **Painel da Ficha técnica:** fica dentro do palco (`position: absolute; inset: 0`), fundo branco, `overflow-y: auto` com a barra de rolagem escondida (`scrollbar-width: none` e `::-webkit-scrollbar { display: none }`) e `overscroll-behavior: contain`. Fechado: `translateY(102%)` + `visibility: hidden`. Ao abrir: `translateY(0)` em 1,2 s com `cubic-bezier(.22,.61,.36,1)` e sombra no topo (`0 -30px 80px rgba(0,0,0,.35)`); ao mesmo tempo, o vídeo do Asfalto ao fundo faz `scale(1.06)` e escurece para `brightness(.45)`. Dentro do painel, o scroll é nativo. Com o painel no topo (`scrollTop = 0`), rolar para cima faz ele descer de volta para o Asfalto; rolar para cima de novo volta ao Pedregulho, com piscar. A página nunca rola (`html, body { overflow: hidden }` durante a experiência). "Trocar cor", no rodapé do painel, volta à escolha.
   - Teclado: setas ↑/↓, PageUp/PageDown e espaço fazem o mesmo que o scroll.
   - `prefers-reduced-motion`: trocar o piscar por um fade preto de 300 ms.
   - Opcional: som curto de respiração ou viseira, só se o usuário ligar o som.
4. **Vídeos:** cada etapa é um vídeo em loop (`autoplay muted loop playsinline`), sem texto por cima; só o selo de progresso descrito acima. Pré-carregar a etapa seguinte; as outras com `preload="metadata"` e `poster`.
5. **Ficha técnica** (`#ficha`): grade `repeat(auto-fit, minmax(min(100%, 340px), 1fr))` com Motor | Quadro + Peso e dimensões + Capacidade | Ciclística + Equipamento. Cada grupo com título de 12 px em caixa alta precedido por um traço vermelho de 14 × 2 px; linhas `dt/dd` de 14 px com separador `--line`.
6. **Rodapé** preto: "a partir de R$ 19.990,00*", botão "Trocar cor" (volta à tela de escolha), aviso de projeto conceitual e textos legais.

```ts
// lib/scenes.ts
export const scenes = [
  { id: 'capacete',   label: 'Visão do capacete' },
  { id: 'campo',      label: 'Campo' },
  { id: 'pedregulho', label: 'Pedregulho' },
  { id: 'asfalto',    label: 'Asfalto' },
]; // label só para sr-only e indicador de progresso
```

Caminho do vídeo: `/videos/${cor}/${cena}.mp4` e `${cena}-mobile.mp4`; a cena do capacete é única para todas as cores (`/videos/shared/capacete.mp4`). Quando a cor muda, todos os `src` são trocados e a experiência reinicia na cena 0.

## 6. Responsivo (mobile)

- Breakpoints Tailwind padrão; layout fluido com `flex-wrap` e `clamp()`.
- Escolha da cor: moto ocupa 100% da largura; cards em 2 colunas abaixo.
- Cenas: usar `100svh` (não `100vh`) por causa da barra do navegador. Gerar no Flow também uma versão **9:16** de cada vídeo e servir com `<source media="(max-width: 640px)">`.
- Ficha: 1 coluna; o rótulo à esquerda pode quebrar em 2 linhas, o valor alinhado à direita.
- Alvos de toque ≥ 44 px; testar em 390 × 844 e 360 × 800.

## 7. Ficha técnica (copiar literalmente)

**QUADRO** — Tipo de Quadro: Quadro de duplo tubo inferior

**PESO E DIMENSÕES** — Peso em ordem de marcha: 181 kg · Distância entre-eixos: 1.370 mm · Altura do assento: 790 mm · Distância do solo: 160 mm · Comprimento x largura x altura: 2.100 x 800 x 1.055 mm

**MOTOR** — Número de cilindros: 1 · Diâmetro x curso: 72 x 85,8 mm · Sistema de refrigeração: Por Ar/óleo · Cilindrada: 349,24 cc · Sistema de injeção: controlado por ecu · Válvulas por cilindro: 2 · Taxa de compressão: 9,5:1 · Potência máxima: 20,2 Cv @ 6.100 rpm · Torque máximo: 27 Kgfm @ 4.000 rpm · Marcha lenta (rpm): 1.050 ± 100 · Embreagem: Embreagem hidráulica deslizante e assistida · Transmissão secundária: Corrente · Caixa de velocidades: 5 Velocidades · Sistema de partida: Elétrico · Óleo do motor: Sae 15w50 Api Sl Jaso Ma2 semissintético

**CICLÍSTICA** — Roda dianteira: 110/70 - 17" - 54p · Roda traseira: 140/70 - 17" - 66p · Suspensão dianteira: Telescopic, garfo de 41 mm, curso de suspensão dianteira de 130 mm · Suspensão traseira: Amortecedores de emulsão duplos com ajuste de pré-carga de 6 etapas, curso de suspensão traseira de 90 mm · ABS: Duplo canal · Freio dianteiro: Disco de 300 mm com pinça flutuante e pistão duplo · Freio traseiro: Disco de 270 mm com pinça flutuante e pistão único

**CAPACIDADE** — Depósito de combustível: 13 ± 0,5 litro · Aviso de combustível baixo: 4 ± 0,5 litro

**EQUIPAMENTO** — Painel de instrumentos: Lcd digital com velocímetro analógico · Navegação: Gps tripper · Interruptor de emergência: Sim · Descanso central e lateral: Sim · Kit de ferramentas: Fornecido sob a tampa lateral direita · Interruptor do descanso: Sim · Farol: Led · Carregador: Tipo c usb com fast charging

> Atenção: o torque de "27 Kgfm" está como no site oficial, mas o valor correto da Hunter 350 é 27 Nm (≈ 2,75 kgfm). Confirmar antes de publicar.

## 8. Vídeos — Google Flow

**Total:** 13 vídeos (capacete único + 3 terrenos × 4 cores) × 2 formatos (16:9 e 9:16) = 26 arquivos. O Flow gera clipes de 8 s; o script `npm run videos` transforma cada um em loop sem emenda de 7 s. **O guia completo, com todos os prompts prontos, está em `docs/FLOW.md`.**

### 8.1 Como montar cada geração

Use o modo de referências de imagem (Ingredients / Frames to Video) e anexe:

1. **Moto na cor escolhida:** `Hunter 350\<cor>\Screenshot ... - Copia.png`.
2. **Painel e guidão:** `Hunter 350\Guidao\5654105a-eve08092023tm008.jpg` (o painel). A foto `images.jpg` mostra a vista do guidão, mas o tanque azul e a marca d'água "AutoToday" **não** podem ir para o vídeo. Use-a só para geometria do guidão e espelhos.
3. **Capacete** (só na cena 0): `Hunter 350\Capacete\helmet.jpg`.
4. **Composição da cena:** o print correspondente em `Print Site\` (campo, pedregulho, asfalto). Use-o apenas para enquadramento, luz e ambiente. O tanque cromado/creme e o velocímetro de ponteiro do print são de outra moto e **não** devem aparecer.

Para o loop: gere o vídeo, extraia o último frame e use-o como frame final de uma segunda geração com o 1º frame igual, ou peça "seamless loop, first and last frame identical".

### 8.2 Descrição fixa da moto (colar em todos os prompts)

```
Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar with black risers and black bar-end weights, round black mirrors on black stalks, single round instrument cluster with a dark-grey analog speedometer face (white numerals 20–160 km/h, red needle) around a central monochrome LCD showing gear, trip and clock, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges.
```

### 8.3 Descrição da cor (trocar `{COR}`)

| Cor | Texto para `{COR}` |
|---|---|
| Brazil White | `Brazil White edition: off-white fuel tank with a curved stripe graphic in green, yellow and blue and a large dark-navy "RO" monogram; black frame, engine and side panels; black seat; black alloy wheels with thin green and blue rim stripes.` |
| Tokyo Black | `Tokyo Black edition: two-tone fuel tank, light silver-grey on the front half and gloss black on the rear, with black brush-script lettering and a round red badge; black frame, engine and side panels with a red badge; black seat; black alloy wheels with thin red rim stripes.` |
| Grey | `Grey edition: matte medium-grey fuel tank with a large dark-grey "RO" monogram and a small red "Royal Enfield" script; black frame and engine; black side panel with a red-trimmed "Hunter 350" badge; black seat; black alloy wheels with thin red rim stripes.` |
| Graphite Grey | `Graphite Grey edition: matte dark-graphite fuel tank with a large black "RO" monogram and a small neon-yellow "Royal Enfield" script; black frame and engine; black side panel with a neon-yellow "Hunter 350" badge; black seat; black alloy wheels with thin neon-yellow rim stripes.` |

### 8.4 Prompts por cena

Estrutura: **[cena] + [descrição fixa 8.2] + [cor 8.3] + [regras finais]**.

Regras finais (colar no fim de todos):
```
Photorealistic, cinematic, natural motion blur, 24 fps, shot on a POV action camera mounted on the rider's helmet, 16:9 (or 9:16 for mobile). Duration 10 seconds, seamless loop. No text, no logos added, no watermark, no other vehicles' parts. Keep the motorcycle identical in every frame.
```

**Cena 0 — Visão do capacete (loop)**
Composição igual ao print `visao capacete.png`: piloto **de frente para a câmera**, enquadrado do peito para cima, câmera baixa olhando para cima, céu de pôr do sol ocupando o fundo.
```
Front-facing low-angle portrait of a motorcycle rider seated on the bike, facing the camera, framed from the chest up against an open golden-hour sky that fades from soft blue at the top to warm orange near the horizon, with a few low clouds. The rider wears a plain dark-green crew-neck t-shirt and the cream-and-black Royal Enfield retro full-face helmet from the reference image, exactly as shown: cream shell, gloss black lower half, thin gold pinstripes, gold side accents, dark smoked visor closed, "Royal Enfield" script on the forehead. Camera slightly below the chin, centered on the helmet, the rider's shoulders filling the bottom of the frame. The rider slowly tilts and turns the head a little to one side and back, breathing calmly; the sky and clouds drift gently. Left third of the frame is open sky (space for website text).
```
(Anexe só `helmet.jpg` e o print como referência de composição; a moto não aparece.)

**Cena 1 — Campo**
```
First-person POV from the rider riding a Royal Enfield Hunter 350 on a narrow dirt track through a misty green mountain meadow at dawn. Wild horses gallop alongside on both sides, clouds rolling over the peaks, warm sun breaking through on the right. The rider's hands grip the black handlebar; the suspension visibly absorbs small bumps. Mirrors reflect the valley behind.
```

**Cena 2 — Pedregulho**
```
First-person POV from the rider riding a Royal Enfield Hunter 350 on a rocky, loose-gravel path that descends into a green alpine valley with low clouds on the peaks. The front wheel rolls over stones, the handlebar makes small steering corrections, light dust kicks up. Overcast diffused light.
```

**Cena 3 — Asfalto**
```
First-person POV from the rider riding a Royal Enfield Hunter 350 on a smooth winding two-lane asphalt road through rolling hills at sunset. The rider leans gently into a long curve, then accelerates on a straight. Warm orange sky, long shadows, lone trees beside the road.
```

### 8.5 Checklist de aprovação de cada vídeo

- [ ] Painel redondo com LCD central e Tripper ao lado (sem velocímetro de ponteiro cromado da referência).
- [ ] Guidão, espelhos e manoplas pretos; interruptor vermelho à direita.
- [ ] Tanque e grafismos iguais à cor escolhida (comparar com o "Screenshot ... - Copia.png").
- [ ] Nenhum acessório, texto ou marca d'água adicionado.
- [ ] Loop sem salto visível; ≤ 10 s.

### 8.6 Exportação

- MP4 H.264 (CRF 23) + WebM VP9, 1920×1080 e 1080×1920, sem áudio ou com trilha separada.
- Meta: ≤ 4 MB por vídeo desktop e ≤ 2,5 MB mobile.
- Poster JPG do 1º frame (qualidade 80).

## 9. Acessibilidade e desempenho

- `alt` em todas as imagens; vídeos decorativos com `aria-hidden="true"`, e o texto da cena fica no HTML.
- Contraste mínimo 4.5:1 em qualquer texto sobre vídeo (cena 0).
- Lighthouse ≥ 90 em performance no mobile: lazy-load dos vídeos fora da cena atual, `fetchpriority="high"` na moto da escolha de cor.

## 10. Critérios de pronto

- Seleção de cor persiste na jornada e muda todos os vídeos.
- Brazil White como padrão; experiência inicia por clique ou scroll.
- Um gesto de scroll/swipe = uma etapa, sempre com piscar de 1,8 s; trava impede pular cenas.
- Do Asfalto para a Ficha técnica não há piscar: a ficha sobe como um painel em 1,2 s, sem barra de rolagem na página.
- Zoom sutil no hover da moto, seguindo o cursor, sem perda de resolução.
- Layout validado em 1440, 1280, 768, 390 e 360 px.
- Cenas 01–03 sem texto sobreposto.
- Ficha técnica idêntica à seção 7.
- Aviso de projeto conceitual no rodapé.
