# Google Flow — guia de geração dos vídeos

Este guia tem **tudo** o que você precisa colar e configurar no Google Flow para gerar os vídeos do site da Hunter 350. Os nomes de menus podem mudar um pouco conforme a versão do Flow.

## Resumo

| | |
|---|---|
| Vídeos | **13 cenas × 2 formatos = 26 arquivos**: 1 cena de capacete (vale para todas as cores) + 3 terrenos × 4 cores |
| Duração | **8 s** (o Flow gera 4, 6 ou 8 s; o modo com ingredientes só faz 8 s). O script transforma em loop contínuo de 7 s |
| Formatos | **16:9** (desktop) e **9:16** (celular) |
| Ordem sugerida | Faça **Brazil White completo primeiro** (capacete + 3 terrenos, 16:9), teste no site e só então siga para as outras cores e para o 9:16 |

## Fluxo de trabalho para cada vídeo (2 etapas)

**Etapa 1 — Imagem-chave (frame inicial).** Gerar primeiro uma imagem parada permite aprovar a moto (cor, guidão, painel) **antes** de gastar créditos de vídeo.

1. No Flow, crie um projeto "Hunter 350" → **Imagem**.
2. Modelo: **Nano Banana Pro** (padrão de imagem do Flow).
3. Proporção: **16:9** (depois repita em **9:16**).
4. **Ingredientes** (anexar): os arquivos listados no bloco do vídeo.
5. Cole o **Prompt da imagem-chave**. Gere 2–4 variações e escolha a que passar no checklist.

**Etapa 2 — Vídeo.**

1. **Vídeo** → **Frames to Video → First frame** (só frame inicial) → selecione a imagem-chave aprovada.
2. Modelo: **Veo 3.1 – Fast** para testar; **Veo 3.1 – Quality** (ou o melhor disponível no seu plano) para a versão final.
3. Duração: **8 s** · Proporção: igual à da imagem-chave · Resolução: **1080p** · Saídas: **2**.
4. Cole o **Prompt de movimento**. Gere, escolha a melhor e **baixe em MP4 (1080p)**.

> Alternativa mais rápida (menos controle): **Ingredients to Video** com os mesmos ingredientes e o prompt da imagem-chave + o de movimento juntos. Esse modo só gera 8 s.

## Onde salvar e como processar

1. Renomeie cada download exatamente como indicado em **Arquivo** e salve em `flow-raw/` dentro do projeto do site:

```
flow-raw/
  shared/capacete-16x9.mp4      shared/capacete-9x16.mp4
  brazil-white/campo-16x9.mp4   brazil-white/campo-9x16.mp4   ... pedregulho, asfalto
  tokyo-black/...   grey/...   graphite-grey/...
```

2. No terminal, na pasta do projeto, rode **um comando**:

```bash
npm run videos
```

O script (precisa do **ffmpeg**: no Windows, `winget install Gyan.FFmpeg`):
- recorta para 1920×1080 (16:9) e 1080×1920 (9:16), remove o áudio, comprime em H.264 (CRF 23) com `faststart`;
- cria o **loop sem emenda** (crossfade de 1 s entre o fim e o começo; 8 s → 7 s);
- extrai o 1º frame como poster `.jpg`;
- salva em `public/videos/<pasta>/<cena>.mp4` e `<cena>-mobile.mp4`;
- lista no final quais arquivos ainda faltam.

O site troca as fotos de referência pelos vídeos automaticamente, sem mudar código. Meta de peso: até ~4 MB por vídeo desktop e ~2,5 MB mobile (se passar, rode de novo trocando `-crf 23` por `-crf 26` no script).

## Arquivos para anexar (do seu computador)

| Apelido | Arquivo |
|---|---|
| MOTO_BRAZIL_WHITE | `bike-brazil-white.png` (versão padronizada que te enviei) ou `Hunter 350\Brazil White\Screenshot 2026-12-14 105601 - Copia.png` |
| MOTO_TOKYO_BLACK | `bike-tokyo-black.png` ou `Hunter 350\Tokyo black\Screenshot 2026-12-14 105604 - Copia.png` |
| MOTO_GREY | `bike-grey.png` ou `Hunter 350\Grey\Screenshot 2026-12-14 105608 - Copia.png` |
| MOTO_GRAPHITE_GREY | `bike-graphite-grey.png` ou `Hunter 350\Gaphite grey\Screenshot 2026-12-14 105612 - Copia.png` |
| PAINEL | `Hunter 350\Guidao\5654105a-eve08092023tm008.jpg` |
| CAPACETE | `Hunter 350\Capacete\helmet.jpg` |
| REF_<CENA> | `Print Site\<cena>.png` — **só composição e luz**. A moto do print é outra (tanque cromado, velocímetro de ponteiro) e não deve aparecer |

Não use `Guidao\images.jpg` (tanque azul e marca d'água "AutoToday").

## Checklist de aprovação (imagem-chave e vídeo)

- [ ] Painel redondo com **LCD central** e o **Tripper** pequeno ao lado (não o velocímetro cromado de ponteiro da referência).
- [ ] Guidão reto, risers, espelhos redondos e manoplas **pretos**; interruptor **vermelho** à direita.
- [ ] Tanque com a cor e os grafismos da cor escolhida (compare com a foto lateral).
- [ ] Nenhum acessório, texto, logo inventado ou marca d'água.
- [ ] No vídeo: movimento contínuo, sem cortes; a moto não muda de forma entre os frames.
- [ ] Na versão 9:16, o guidão e o painel inteiros dentro do quadro.

---

## Vídeo 0 — Visão do capacete (um só, para todas as cores)


### 1. Capacete — visão frontal

**Arquivos:** `flow-raw/shared/capacete-16x9.mp4` (16:9) e `flow-raw/shared/capacete-9x16.mp4` (9:16)  
**Ingredientes:** CAPACETE + REF_CAPACETE (`Print Site\visao capacete.png`, só composição)

**Prompt da imagem-chave**
```text
Front-facing low-angle portrait of a motorcycle rider facing the camera, framed from the chest up against an open golden-hour sky that fades from soft blue at the top to warm orange near the horizon, with a few low clouds. The rider wears a plain dark-green crew-neck t-shirt and the cream-and-black Royal Enfield retro full-face helmet from the reference image, exactly as shown: cream shell, gloss black lower half, thin gold pinstripes, gold side accents, dark smoked visor closed, "Royal Enfield" script on the forehead. Camera slightly below the chin, helmet slightly right of centre, shoulders filling the bottom of the frame. The left third of the frame is open sky. Photorealistic, natural light, shallow depth of field. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The rider slowly tilts and turns the head a little to one side and back to centre, breathing calmly; the shoulders rise and fall gently; the clouds drift slowly; warm light shifts softly on the helmet. Locked-off camera with very subtle handheld drift. Photorealistic, cinematic, 24 fps. Keep the helmet identical to the first frame in every frame. No text, no logos added, no watermark, no cuts.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: helmet centred in the upper half, shoulders at the bottom, open sky above the helmet.*

## Brazil White

### 2. Brazil White — Campo

**Arquivos:** `flow-raw/brazil-white/campo-16x9.mp4` (16:9) e `flow-raw/brazil-white/campo-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_BRAZIL_WHITE + PAINEL + REF_CAMPO (`Print Site\campo.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a narrow dirt track through a misty green mountain meadow at dawn. Wild horses run on both sides, low clouds over the peaks, warm sun breaking through on the right. The rider's hands, in a dark long-sleeve shirt, grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The mirrors reflect the valley behind. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Brazil White edition: off-white fuel tank with a curved stripe graphic in green, yellow and blue and a large dark-navy "RO" monogram on the sides; black frame, engine and side panels; black seat; black alloy wheels with thin green and blue rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The bike rides forward at a steady 40 km/h along the dirt track. The front suspension softly absorbs small bumps, the horses gallop alongside and slowly pull ahead, mist drifts across the meadow, light handheld vibration. Continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

### 3. Brazil White — Pedregulho

**Arquivos:** `flow-raw/brazil-white/pedregulho-16x9.mp4` (16:9) e `flow-raw/brazil-white/pedregulho-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_BRAZIL_WHITE + PAINEL + REF_PEDREGULHO (`Print Site\pedregulho.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a rocky loose-gravel path descending into a green alpine valley with low clouds on the peaks. Overcast diffused light. The rider's hands grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Brazil White edition: off-white fuel tank with a curved stripe graphic in green, yellow and blue and a large dark-navy "RO" monogram on the sides; black frame, engine and side panels; black seat; black alloy wheels with thin green and blue rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The bike rolls slowly downhill over loose stones; the front wheel climbs and drops over rocks, the handlebar makes small steering corrections, a little dust rises. Steady, controlled pace, continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

### 4. Brazil White — Asfalto

**Arquivos:** `flow-raw/brazil-white/asfalto-16x9.mp4` (16:9) e `flow-raw/brazil-white/asfalto-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_BRAZIL_WHITE + PAINEL + REF_ASFALTO (`Print Site\asfalto.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a smooth winding two-lane asphalt road through rolling hills at sunset. Warm orange sky, long shadows, lone trees beside the road. The rider's hands grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Brazil White edition: off-white fuel tank with a curved stripe graphic in green, yellow and blue and a large dark-navy "RO" monogram on the sides; black frame, engine and side panels; black seat; black alloy wheels with thin green and blue rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The rider leans gently into a long left curve, then straightens and accelerates smoothly on the straight. The road flows under the bike, trees pass by, the sunset light flickers through them. Continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

## Tokyo Black

### 5. Tokyo Black — Campo

**Arquivos:** `flow-raw/tokyo-black/campo-16x9.mp4` (16:9) e `flow-raw/tokyo-black/campo-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_TOKYO_BLACK + PAINEL + REF_CAMPO (`Print Site\campo.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a narrow dirt track through a misty green mountain meadow at dawn. Wild horses run on both sides, low clouds over the peaks, warm sun breaking through on the right. The rider's hands, in a dark long-sleeve shirt, grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The mirrors reflect the valley behind. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Tokyo Black edition: two-tone fuel tank, light silver-grey on the front half and gloss black on the rear, with black brush-script lettering and a round red badge on the sides; black frame, engine and side panels with a red badge; black seat; black alloy wheels with thin red rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The bike rides forward at a steady 40 km/h along the dirt track. The front suspension softly absorbs small bumps, the horses gallop alongside and slowly pull ahead, mist drifts across the meadow, light handheld vibration. Continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

### 6. Tokyo Black — Pedregulho

**Arquivos:** `flow-raw/tokyo-black/pedregulho-16x9.mp4` (16:9) e `flow-raw/tokyo-black/pedregulho-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_TOKYO_BLACK + PAINEL + REF_PEDREGULHO (`Print Site\pedregulho.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a rocky loose-gravel path descending into a green alpine valley with low clouds on the peaks. Overcast diffused light. The rider's hands grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Tokyo Black edition: two-tone fuel tank, light silver-grey on the front half and gloss black on the rear, with black brush-script lettering and a round red badge on the sides; black frame, engine and side panels with a red badge; black seat; black alloy wheels with thin red rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The bike rolls slowly downhill over loose stones; the front wheel climbs and drops over rocks, the handlebar makes small steering corrections, a little dust rises. Steady, controlled pace, continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

### 7. Tokyo Black — Asfalto

**Arquivos:** `flow-raw/tokyo-black/asfalto-16x9.mp4` (16:9) e `flow-raw/tokyo-black/asfalto-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_TOKYO_BLACK + PAINEL + REF_ASFALTO (`Print Site\asfalto.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a smooth winding two-lane asphalt road through rolling hills at sunset. Warm orange sky, long shadows, lone trees beside the road. The rider's hands grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Tokyo Black edition: two-tone fuel tank, light silver-grey on the front half and gloss black on the rear, with black brush-script lettering and a round red badge on the sides; black frame, engine and side panels with a red badge; black seat; black alloy wheels with thin red rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The rider leans gently into a long left curve, then straightens and accelerates smoothly on the straight. The road flows under the bike, trees pass by, the sunset light flickers through them. Continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

## Grey

### 8. Grey — Campo

**Arquivos:** `flow-raw/grey/campo-16x9.mp4` (16:9) e `flow-raw/grey/campo-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_GREY + PAINEL + REF_CAMPO (`Print Site\campo.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a narrow dirt track through a misty green mountain meadow at dawn. Wild horses run on both sides, low clouds over the peaks, warm sun breaking through on the right. The rider's hands, in a dark long-sleeve shirt, grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The mirrors reflect the valley behind. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Grey edition: matte medium-grey fuel tank with a large dark-grey "RO" monogram and a small red "Royal Enfield" script on the sides; black frame and engine; black side panel with a red-trimmed "Hunter 350" badge; black seat; black alloy wheels with thin red rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The bike rides forward at a steady 40 km/h along the dirt track. The front suspension softly absorbs small bumps, the horses gallop alongside and slowly pull ahead, mist drifts across the meadow, light handheld vibration. Continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

### 9. Grey — Pedregulho

**Arquivos:** `flow-raw/grey/pedregulho-16x9.mp4` (16:9) e `flow-raw/grey/pedregulho-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_GREY + PAINEL + REF_PEDREGULHO (`Print Site\pedregulho.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a rocky loose-gravel path descending into a green alpine valley with low clouds on the peaks. Overcast diffused light. The rider's hands grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Grey edition: matte medium-grey fuel tank with a large dark-grey "RO" monogram and a small red "Royal Enfield" script on the sides; black frame and engine; black side panel with a red-trimmed "Hunter 350" badge; black seat; black alloy wheels with thin red rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The bike rolls slowly downhill over loose stones; the front wheel climbs and drops over rocks, the handlebar makes small steering corrections, a little dust rises. Steady, controlled pace, continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

### 10. Grey — Asfalto

**Arquivos:** `flow-raw/grey/asfalto-16x9.mp4` (16:9) e `flow-raw/grey/asfalto-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_GREY + PAINEL + REF_ASFALTO (`Print Site\asfalto.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a smooth winding two-lane asphalt road through rolling hills at sunset. Warm orange sky, long shadows, lone trees beside the road. The rider's hands grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Grey edition: matte medium-grey fuel tank with a large dark-grey "RO" monogram and a small red "Royal Enfield" script on the sides; black frame and engine; black side panel with a red-trimmed "Hunter 350" badge; black seat; black alloy wheels with thin red rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The rider leans gently into a long left curve, then straightens and accelerates smoothly on the straight. The road flows under the bike, trees pass by, the sunset light flickers through them. Continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

## Graphite Grey

### 11. Graphite Grey — Campo

**Arquivos:** `flow-raw/graphite-grey/campo-16x9.mp4` (16:9) e `flow-raw/graphite-grey/campo-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_GRAPHITE_GREY + PAINEL + REF_CAMPO (`Print Site\campo.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a narrow dirt track through a misty green mountain meadow at dawn. Wild horses run on both sides, low clouds over the peaks, warm sun breaking through on the right. The rider's hands, in a dark long-sleeve shirt, grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The mirrors reflect the valley behind. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Graphite Grey edition: matte dark-graphite fuel tank with a large black "RO" monogram and a small neon-yellow "Royal Enfield" script on the sides; black frame and engine; black side panel with a neon-yellow "Hunter 350" badge; black seat; black alloy wheels with thin neon-yellow rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The bike rides forward at a steady 40 km/h along the dirt track. The front suspension softly absorbs small bumps, the horses gallop alongside and slowly pull ahead, mist drifts across the meadow, light handheld vibration. Continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

### 12. Graphite Grey — Pedregulho

**Arquivos:** `flow-raw/graphite-grey/pedregulho-16x9.mp4` (16:9) e `flow-raw/graphite-grey/pedregulho-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_GRAPHITE_GREY + PAINEL + REF_PEDREGULHO (`Print Site\pedregulho.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a rocky loose-gravel path descending into a green alpine valley with low clouds on the peaks. Overcast diffused light. The rider's hands grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Graphite Grey edition: matte dark-graphite fuel tank with a large black "RO" monogram and a small neon-yellow "Royal Enfield" script on the sides; black frame and engine; black side panel with a neon-yellow "Hunter 350" badge; black seat; black alloy wheels with thin neon-yellow rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The bike rolls slowly downhill over loose stones; the front wheel climbs and drops over rocks, the handlebar makes small steering corrections, a little dust rises. Steady, controlled pace, continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

### 13. Graphite Grey — Asfalto

**Arquivos:** `flow-raw/graphite-grey/asfalto-16x9.mp4` (16:9) e `flow-raw/graphite-grey/asfalto-9x16.mp4` (9:16)  
**Ingredientes:** MOTO_GRAPHITE_GREY + PAINEL + REF_ASFALTO (`Print Site\asfalto.png`, só composição)

**Prompt da imagem-chave**
```text
First-person POV from the rider on a Royal Enfield Hunter 350, on a smooth winding two-lane asphalt road through rolling hills at sunset. Warm orange sky, long shadows, lone trees beside the road. The rider's hands grip the black handlebar; the top of the fuel tank is visible at the bottom of the frame. The motorcycle is a Royal Enfield Hunter 350 roadster, exactly as in the reference images. Do not add, remove or modify any part. From the rider's point of view: short flat black handlebar on black risers with black bar-end weights, round black mirrors on black stalks, one round instrument cluster with a dark-grey analog speedometer face (white numerals, red needle) around a central monochrome LCD, and the small round Tripper navigation pod to its right. Black switch cubes, red engine kill switch on the right grip. Teardrop fuel tank with a flush fuel cap. No chrome headlamp nacelle, no windscreen, no extra gauges, no chrome tank. Graphite Grey edition: matte dark-graphite fuel tank with a large black "RO" monogram and a small neon-yellow "Royal Enfield" script on the sides; black frame and engine; black side panel with a neon-yellow "Hunter 350" badge; black seat; black alloy wheels with thin neon-yellow rim stripes. Photorealistic, natural light, shot on a wide POV action camera mounted on the rider's helmet. No text, no logos added, no watermark.
```

**Prompt de movimento (vídeo, 8 s)**
```text
The rider leans gently into a long left curve, then straightens and accelerates smoothly on the straight. The road flows under the bike, trees pass by, the sunset light flickers through them. Continuous forward motion, no cuts. Photorealistic, cinematic, natural motion blur, 24 fps. Keep the motorcycle, its colours, handlebar and instrument cluster identical to the first frame in every frame. No text, no logos added, no watermark, no cuts, no camera shake beyond light road vibration.
```

> Para o 9:16, use o mesmo prompt acrescentando no fim: *Vertical 9:16 framing: keep the full handlebar, both mirrors and the instrument cluster inside the frame; more sky/landscape above.*

## Quando terminar

1. Rode `npm run videos` e confira a lista "Faltam".
2. `npm run dev` e abra http://localhost:3000. Teste as 4 cores (`?cor=tokyo-black`, etc.).
3. Faça commit de `public/videos/` (a pasta `flow-raw/` fica fora do Git) e publique na Vercel.
