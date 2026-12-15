#!/usr/bin/env node
/**
 * Processa os vídeos baixados do Google Flow.
 *
 * Entrada:  flow-raw/<pasta>/<cena>-16x9.mp4 (ou só <cena>.mp4)  e  flow-raw/<pasta>/<cena>-9x16.mp4
 *           Sem o 9:16, o site usa o vídeo de desktop também no celular.
 *           <pasta> = shared (só capacete) | brazil-white | tokyo-black | grey | graphite-grey
 * Saída:    public/videos/<pasta>/<cena>.mp4        (desktop, 1920x1080)
 *           public/videos/<pasta>/<cena>-mobile.mp4 (mobile, 1080x1920)
 *           + o primeiro frame de cada um em .jpg (poster)
 *
 * Loop: o vídeo final começa em 1 s e, no último segundo, funde (crossfade) com o
 *       início do clipe original — por isso emenda sem salto quando toca em loop.
 *       Um clipe de 8 s do Flow vira um loop de 7 s. O áudio recebe o mesmo crossfade
 *       e tem o volume nivelado entre os vídeos (o site começa mudo; o visitante liga o som).
 *
 * Uso:  npm run videos            (precisa do ffmpeg instalado)
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const COLORS = ["brazil-white", "tokyo-black", "grey", "graphite-grey"];
const TERRAINS = ["campo", "pedregulho", "asfalto"];
const JOBS = [
  { folder: "shared", scene: "capacete" },
  ...COLORS.flatMap((folder) => TERRAINS.map((scene) => ({ folder, scene }))),
];
const FORMATS = [
  { tag: "16x9", suffix: "", w: 1920, h: 1080 },
  { tag: "9x16", suffix: "-mobile", w: 1080, h: 1920 },
];

const ff = spawnSync("ffmpeg", ["-version"]);
if (ff.status !== 0) {
  console.error("ffmpeg não encontrado. Instale: https://ffmpeg.org/download.html (Windows: winget install Gyan.FFmpeg)");
  process.exit(1);
}

const duration = (file) => {
  const r = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]);
  return parseFloat(String(r.stdout).trim());
};

const hasAudio = (file) => {
  const r = spawnSync("ffprobe", ["-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", file]);
  return String(r.stdout).trim().length > 0;
};

const run = (args) => {
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("ffmpeg falhou: " + args.join(" "));
};

let done = 0;
const missing = [];
for (const { folder, scene } of JOBS) {
  for (const f of FORMATS) {
    let src = join("flow-raw", folder, `${scene}-${f.tag}.mp4`);
    const plain = join("flow-raw", folder, `${scene}.mp4`);
    if (!existsSync(src) && f.tag === "16x9" && existsSync(plain)) src = plain;
    if (!existsSync(src)) {
      missing.push(src);
      continue;
    }
    const outDir = join("public", "videos", folder);
    mkdirSync(outDir, { recursive: true });
    const out = join(outDir, `${scene}${f.suffix}.mp4`);
    const poster = join(outDir, `${scene}${f.suffix}.jpg`);
    const scale = `scale=${f.w}:${f.h}:force_original_aspect_ratio=increase,crop=${f.w}:${f.h}`;
    const d = duration(src);
    const X = 1; // segundos de crossfade
    const fc =
      d > 3
        ? `[0:v]${scale},fps=24,split[a][b];` +
          `[a]trim=start=${X}:end=${d},setpts=PTS-STARTPTS[body];` +
          `[b]trim=start=0:end=${X},setpts=PTS-STARTPTS[head];` +
          `[body][head]xfade=transition=fade:duration=${X}:offset=${(d - 2 * X).toFixed(3)},format=yuv420p[v]`
        : `[0:v]${scale},format=yuv420p[v]`;
    const audio = hasAudio(src);
    const level = "loudnorm=I=-20:TP=-2:LRA=11,aresample=48000";
    const afc = !audio
      ? ""
      : d > 3
        ? `;[0:a]${level},asplit[aa][ab];` +
          `[aa]atrim=start=${X}:end=${d},asetpts=PTS-STARTPTS[abody];` +
          `[ab]atrim=start=0:end=${X},asetpts=PTS-STARTPTS[ahead];` +
          `[abody][ahead]acrossfade=d=${X},apad[a]`
        : `;[0:a]${level},apad[a]`;
    // apad + -shortest: o áudio dura exatamente o mesmo que o vídeo (sem silêncio na emenda do loop)
    const amap = audio ? ["-map", "[a]", "-c:a", "aac", "-b:a", "128k", "-shortest"] : ["-an"];
    run(["-i", src, "-filter_complex", fc + afc, "-map", "[v]", ...amap, "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-movflags", "+faststart", out]);
    run(["-i", out, "-frames:v", "1", "-q:v", "3", poster]);
    const mb = (statSync(out).size / 1024 / 1024).toFixed(1);
    console.log(`✓ ${out}  (${mb} MB)`);
    done++;
  }
}

console.log(`\n${done} vídeo(s) processado(s).`);
if (missing.length) {
  console.log(`Faltam ${missing.length}:`);
  missing.forEach((m) => console.log("  - " + m));
}
