#!/usr/bin/env node
/**
 * Separa as 4 motos das imagens de perspectiva em camadas próprias, para o zoom
 * de uma moto nunca levar junto a vizinha.
 *
 * Entrada:  source/perspective/perspective_desktop.jpeg e perspective_mobile.jpeg (fundo branco)
 * Saída:    public/perspective/<variante>/bg.webp            fundo + piloto, sem as motos
 *           public/perspective/<variante>/<cor>.webp          cada moto recortada (com transparência)
 *           lib/perspective.json                              posição de cada recorte e mapa de toque
 *
 * Como separa: pixels escuros formam "sementes"; cada grupo conectado de sementes vai para a moto
 * cujo centro aproximado está mais perto. Depois, todo pixel que não é fundo branco herda a moto
 * da semente mais próxima (busca em largura), o que inclui partes claras como o tanque branco.
 *
 * Uso: node scripts/split-perspective.mjs   (precisa do ffmpeg)
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VARIANTS = [
  {
    id: "desktop",
    src: "source/perspective/perspective_desktop.jpeg",
    width: 2400,
    // centros aproximados (% da imagem); o último é o piloto, que fica no fundo
    centers: { "brazil-white": [32, 22], grey: [68, 25], "graphite-grey": [21, 68], "tokyo-black": [79, 69], rider: [50, 75] },
    riderBox: [44, 55, 56, 96], // só grupos com centro aqui podem ser do piloto (x0, y0, x1, y1 em %)
    grid: 10, // 1 célula do mapa de toque = 10 px
    // a foto corta dois retrovisores no topo: abre uma faixa branca acima e reconstrói a parte que falta
    padTop: 0.05, // fração da altura original
    mirrors: [
      // em px da foto: faixa da cabeça logo abaixo do corte. Desenha o topo que falta como meia elipse
      // apoiada na largura visível; "h" = altura do topo em px, "rim" = espessura da borda escura
      // (a parte de dentro recebe a cor do espelho).
      { box: [718, 0, 776, 6] },
      { box: [2008, 0, 2044, 6], h: 9, rim: 3 },
    ],
  },
  {
    id: "mobile",
    src: "source/perspective/perspective_mobile.jpeg",
    width: 1080,
    centers: { "brazil-white": [25, 22], grey: [75, 30], "graphite-grey": [28, 51], "tokyo-black": [73, 56], rider: [50, 82] },
    riderBox: [34, 58, 66, 100],
    grid: 10,
  },
];

const BG = 240; // acima disso (no canal mais escuro) é fundo branco
const SEED = 110; // abaixo disso é semente (partes escuras da moto)

const SEAM = 2; // as primeiras linhas da foto saem mais claras (borda do JPEG): também são refeitas

/** Completa uma cabeça de retrovisor cortada pelo topo da foto (ver "mirrors" acima). */
function rebuildMirror(img, w, pad, { box: [x0, , x1], h, rim }) {
  const at = (x, y) => (y * w + x) * 3;
  const dark = (i) => Math.min(img[i], img[i + 1], img[i + 2]);
  // base = trecho não branco da primeira linha confiável
  let l = x1, r = x0;
  for (let x = x0; x <= x1; x++) if (dark(at(x, SEAM + pad)) < 235) { l = Math.min(l, x); r = Math.max(r, x); }
  const cx = (l + r) / 2, cy = SEAM, rx = (r - l + 1) / 2, ry = h ?? rx * 1.05;
  // cores: borda (pixels escuros) e espelho (pixels claros) logo abaixo do corte
  const avg = (test) => {
    const sum = [0, 0, 0]; let n = 0;
    for (let y = SEAM; y < SEAM + 4; y++)
      for (let x = l; x <= r; x++) { const i = at(x, y + pad); if (test(dark(i))) { for (let k = 0; k < 3; k++) sum[k] += img[i + k]; n++; } }
    return n ? sum.map((v) => v / n) : [40, 40, 40];
  };
  const rimRgb = avg((d) => d < 90), faceRgb = avg((d) => d >= 120 && d < 235);
  const inE = (px, py, a, b) => ((px - cx) / a) ** 2 + ((py - cy) / b) ** 2 <= 1;
  for (let y = -pad; y < SEAM; y++)
    for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) {
      let nRim = 0, nFace = 0; // antisserrilhado: 4×4 amostras por pixel
      for (let sy = 0; sy < 4; sy++)
        for (let sx = 0; sx < 4; sx++) {
          const px = x + (sx + 0.5) / 4 - 0.5, py = y + (sy + 0.5) / 4 - 0.5;
          if (!inE(px, py, rx, ry)) continue;
          if (rim && inE(px, py, rx - rim, ry - rim)) nFace++; else nRim++;
        }
      if (!nRim && !nFace) continue;
      const i = at(x, y + pad);
      for (let k = 0; k < 3; k++) {
        const cov = (nRim + nFace) / 16;
        const col = (rimRgb[k] * nRim + faceRgb[k] * nFace) / (nRim + nFace);
        img[i + k] = Math.round(img[i + k] * (1 - cov) + col * cov);
      }
    }
}

function ff(args, input) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { input, maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(String(r.stderr));
  return r.stdout;
}

const out = {};
for (const v of VARIANTS) {
  const probe = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", v.src]);
  const [sw, sh] = String(probe.stdout).trim().split(",").map(Number);
  // foto original, com faixa branca no topo e retrovisores completos quando configurado
  const pad = Math.round((v.padTop ?? 0) * sh);
  const src = Buffer.alloc(sw * (sh + pad) * 3, 255);
  ff(["-i", v.src, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]).copy(src, sw * pad * 3);
  for (const m of v.mirrors ?? []) rebuildMirror(src, sw, pad, m);
  const W = v.width;
  const H = Math.round(((sh + pad) / sw) * W / 2) * 2;
  const rgb = ff(["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${sw}x${sh + pad}`, "-i", "-", "-vf", `scale=${W}:${H}:flags=lanczos`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], src);
  const N = W * H;
  const dark = new Uint8Array(N);
  for (let i = 0; i < N; i++) dark[i] = Math.min(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]);

  const names = Object.keys(v.centers);
  const RIDER = names.indexOf("rider");
  const label = new Int16Array(N).fill(-1);

  // 1) fundo = branco ligado à borda; o resto (inclusive buracos brancos dentro da moto) é objeto
  const isBg = new Uint8Array(N);
  const stack = [];
  for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const i = stack.pop();
    if (isBg[i] || dark[i] < BG) continue;
    isBg[i] = 1;
    const x = i % W;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (i >= W) stack.push(i - W);
    if (i < N - W) stack.push(i + W);
  }

  // 2) grupos conectados de sementes -> moto mais próxima pelo centroide do grupo
  const comp = new Int32Array(N).fill(-1);
  let queue = new Int32Array(N);
  for (let s = 0; s < N; s++) {
    if (dark[s] >= SEED || comp[s] !== -1) continue;
    let qh = 0, qt = 0, sx = 0, sy = 0;
    queue[qt++] = s;
    comp[s] = s;
    const members = [];
    while (qh < qt) {
      const i = queue[qh++];
      members.push(i);
      const x = i % W, y = (i / W) | 0;
      sx += x; sy += y;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const j = ny * W + nx;
          if (comp[j] === -1 && dark[j] < SEED) { comp[j] = s; queue[qt++] = j; }
        }
    }
    const cx = (sx / members.length / W) * 100, cy = (sy / members.length / H) * 100;
    let best = 0, bd = Infinity;
    const [rx0, ry0, rx1, ry1] = v.riderBox;
    const inRider = cx >= rx0 && cx <= rx1 && cy >= ry0 && cy <= ry1;
    names.forEach((n, k) => {
      if (k === RIDER && !inRider) return;
      const [px, py] = v.centers[n];
      const d = (px - cx) ** 2 + (py - cy) ** 2;
      if (d < bd) { bd = d; best = k; }
    });
    for (const i of members) label[i] = best;
  }

  // 3) busca em largura: pixels de objeto herdam a moto da semente mais próxima
  let qh = 0, qt = 0;
  for (let i = 0; i < N; i++) if (label[i] >= 0) queue[qt++] = i;
  while (qh < qt) {
    const i = queue[qh++];
    const x = i % W;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
      if (j < 0 || j >= N || label[j] !== -1 || isBg[j]) continue;
      label[j] = label[i];
      queue[qt++] = j;
    }
  }

  // 4) dilata 2 px cada moto (bordas suaves ficam dentro do recorte; o fundo é branco)
  const grow = (lab, r) => {
    let cur = lab;
    for (let k = 0; k < r; k++) {
      const next = cur.slice();
      for (let i = 0; i < N; i++) {
        if (cur[i] !== -1) continue;
        const x = i % W;
        for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W])
          if (j >= 0 && j < N && cur[j] >= 0 && cur[j] !== RIDER) { next[i] = cur[j]; break; }
      }
      cur = next;
    }
    return cur;
  };
  const lab = grow(label, 2);

  const dir = join("public", "perspective", v.id);
  mkdirSync(dir, { recursive: true });

  // fundo: imagem original com as motos pintadas de branco (o piloto fica)
  const bg = Buffer.from(rgb);
  for (let i = 0; i < N; i++) if (lab[i] >= 0 && lab[i] !== RIDER) bg[i * 3] = bg[i * 3 + 1] = bg[i * 3 + 2] = 255;
  ff(["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${W}x${H}`, "-i", "-", "-quality", "86", join(dir, "bg.webp")], bg);

  const bikes = {};
  names.forEach((n, k) => {
    if (k === RIDER) return;
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let i = 0; i < N; i++)
      if (lab[i] === k) {
        const x = i % W, y = (i / W) | 0;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    const rgba = Buffer.alloc(bw * bh * 4);
    for (let y = 0; y < bh; y++)
      for (let x = 0; x < bw; x++) {
        const i = (y + y0) * W + (x + x0), o = (y * bw + x) * 4;
        if (lab[i] !== k) continue;
        rgba[o] = rgb[i * 3]; rgba[o + 1] = rgb[i * 3 + 1]; rgba[o + 2] = rgb[i * 3 + 2]; rgba[o + 3] = 255;
      }
    ff(["-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${bw}x${bh}`, "-i", "-", "-quality", "88", join(dir, `${n}.webp`)], rgba);
    const pct = (a, b) => +((a / b) * 100).toFixed(3);
    bikes[n] = { left: pct(x0, W), top: pct(y0, H), width: pct(bw, W), height: pct(bh, H) };
    console.log(`${v.id}/${n}: ${bw}x${bh} em (${x0},${y0})`);
  });

  // mapa de toque: cada célula guarda a moto que mais ocupa ela ("." = nenhuma)
  const G = v.grid, gw = Math.ceil(W / G), gh = Math.ceil(H / G);
  const keys = names.filter((n, k) => k !== RIDER);
  const rows = [];
  for (let gy = 0; gy < gh; gy++) {
    let row = "";
    for (let gx = 0; gx < gw; gx++) {
      const count = new Array(names.length).fill(0);
      for (let y = gy * G; y < Math.min(H, gy * G + G); y++)
        for (let x = gx * G; x < Math.min(W, gx * G + G); x++) {
          const l = lab[y * W + x];
          if (l >= 0 && l !== RIDER) count[l]++;
        }
      let best = -1, bc = G; // precisa de pelo menos 10 px da moto na célula
      count.forEach((c, k) => { if (c > bc) { bc = c; best = k; } });
      row += best < 0 ? "." : String(keys.indexOf(names[best]));
    }
    rows.push(row);
  }
  out[v.id] = { width: W, height: H, bikes, order: keys, hit: { cols: gw, rows: gh, map: rows.join("") } };
}

writeFileSync("lib/perspective.json", JSON.stringify(out));
console.log("lib/perspective.json gerado");
