# Hunter 350 — Experiência imersiva

Site conceitual da Royal Enfield Hunter 350: o usuário escolhe a cor, "veste o capacete" e, a cada scroll, pisca os olhos e acorda num terreno diferente (Campo e Asfalto). No fim, a ficha técnica sobe por cima da última cena.

> Projeto conceitual de portfólio, sem vínculo oficial com a Royal Enfield.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Requer Node 20+. Deploy: importe o repositório na Vercel (sem configuração extra). Métricas de acesso: Vercel Web Analytics (`@vercel/analytics`), ativado em Analytics no painel do projeto na Vercel.

## Estrutura

```
app/
  layout.tsx          fontes (Big Shoulders Display nos títulos, Inter Tight no texto), metadados
  icon.png, apple-icon.png, favicon.ico   ícone do site (símbolo branco sobre o vermelho)
  page.tsx
  globals.css         tokens (vermelho só em detalhes), todas as animações
components/
  Experience.tsx      máquina de estados: escolha → experiência; wheel/touch/teclado, travas, piscar
  ColorSelect.tsx     header vermelho com o símbolo, moto com zoom sutil no hover, 4 cores, CTA
  MagneticButton.tsx  efeito magnético sutil do CTA (desligado no toque e em reduced motion)
  LangSwitch.tsx      seletor PT / EN / ES no header; LangContext.tsx distribui os textos
  Stage.tsx           palco em tela cheia: vídeo em loop + poster, HUD, progresso
  Blink.tsx           pálpebras (1,8 s) ou fade (prefers-reduced-motion)
  SpecsPanel.tsx      painel que sobe sobre o Asfalto: seção comercial, ficha técnica e rodapé
  Possibilities.tsx   seção comercial: frase de impacto, as 4 cores em largura total com zoom magnético (ciclo + toque no celular)
  Intro.tsx           abertura: tela vermelha → logo → HUNTER / 350 com fotos soltas sobre as letras (rolagem) → tela de cores sobe
  Hotspots.tsx        pontos clicáveis sobre a moto da cor escolhida (farol, painel, USB-C, motor, embreagem, suspensão)
  Tagline.tsx         frase em caixa alta que se monta ao abrir e explode ao rolar
lib/
  colors.ts  scenes.ts  specs.ts (ficha nos 3 idiomas)  i18n.ts (textos PT, EN, ES)
public/
  bikes/              4 cores padronizadas (2300×1380, mesma escala e chão) + miniaturas
  brand/              símbolo Royal Enfield
  intro/              fotos da abertura em versão leve (originais em source/gallery)
  perspective/        fundo + cada moto recortada (desktop e mobile), gerados pelo script abaixo
  videos/<pasta>/     vídeos do Flow já processados (ver docs/FLOW.md)
scripts/
  process-videos.mjs  `npm run videos`: recorte, compressão, loop sem emenda, posters
docs/
  FLOW.md             guia completo do Google Flow: configurações, ingredientes e os 13 prompts
  ESPECIFICACAO.md    especificação de comportamento e design
```

## Imagens das 4 cores

As fotos originais ficam em `source/perspective/` (fora do site). Para gerar o fundo e os recortes de cada moto em `public/perspective/` e o mapa de toque em `lib/perspective.json`:

```
node scripts/split-perspective.mjs
```

Precisa do ffmpeg. Os recortes garantem que o zoom pegue só a moto sob o cursor.

## Comportamento

- **Abertura:** a página abre toda vermelha. A rolagem (roda, toque ou setas) revela o logo, depois HUNTER 350; as 7 fotos pousam soltas sobre letras sorteadas, em tamanhos variados, uma de cada vez e sem repetir e, no fim, a tela de cores sobe por cima. "Pular" vai direto ao fim; com movimento reduzido a abertura não aparece.

- **Idioma:** português, inglês ou espanhol pelo seletor do header. Vale `?lang=en` na URL, depois o último escolhido e, por fim, o idioma do navegador. Os preços continuam em reais.
- **Cor padrão:** Brazil White. A cor escolhida vai para a URL (`?cor=tokyo-black`).
- **Início:** botão "Iniciar experiência" **ou** scroll para baixo no fim da página (swipe no celular).
- **Etapas:** Capacete → Campo → Asfalto (o Pedregulho está desativado até ter vídeo; reative em `lib/scenes.ts`). Cada gesto (wheel, swipe > 40 px, ↓/PageDown/espaço) avança uma etapa; para cima volta. Toda troca acontece com o piscar de olhos (1,8 s) e há uma trava de 2 s para trackpads não pularem cenas. A página nunca rola durante a experiência. A seta "Reiniciar", no canto superior direito, volta à escolha de cor.
- **Som:** os vídeos começam mudos; o ícone de equalizador (no header e no canto superior esquerdo dos vídeos) liga o som, que desliza de volume e some enquanto a ficha técnica está aberta.
- **Fim:** no Asfalto, o próximo scroll faz subir o painel com a frase "Uma Hunter. Várias possibilidades.", as 4 cores, os pontos clicáveis sobre a moto e a ficha técnica (1,2 s, sem piscar). Ela rola por dentro, sem barra visível; rolando para cima a partir do topo, o painel desce de volta.
- **Vídeos:** `public/videos/<cor>/<cena>.mp4` (desktop) e `<cena>-mobile.mp4` (≤ 640 px); a cena do capacete fica em `public/videos/shared/`. Enquanto um vídeo não existe, o site mostra o poster `.jpg` (no celular, cai para a versão de desktop) e, por último, fundo preto.
- **Acessibilidade:** `prefers-reduced-motion` troca o piscar por um fade curto e desliga zoom e vídeos; o nome da cena é anunciado para leitores de tela.

## Pendências

- [ ] Gerar no Google Flow (`docs/FLOW.md`) os vídeos do Pedregulho e as versões 9:16 (celular) e rodar `npm run videos`.
- [ ] **Torque:** o site oficial informa "27 Kgfm @ 4.000 rpm", mas o valor correto da Hunter 350 é 27 Nm (≈ 2,75 kgfm). Confirmar e ajustar em `lib/specs.ts`.
