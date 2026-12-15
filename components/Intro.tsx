"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangContext";

type Props = {
  /** Chamado quando a rolagem chega ao fim: a tela de cores sobe por cima. */
  onDone: () => void;
  leaving: boolean;
};

const LINES = ["HUNTER", "350"];
const PHOTOS = Array.from({ length: 7 }, (_, i) => `/intro/photo-${i + 1}.webp`);
/** Rolagem total (px de roda) para atravessar a abertura inteira. */
const TOTAL = 3000;
/** Quanto do trecho das fotos cada uma ocupa (as janelas se sobrepõem: 2 ou 3 fotos no ar ao mesmo tempo). */
const SPAN = 0.3;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0 antes de a, 1 depois de b, linear no meio. */
const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeIn = (x: number) => x * x * x;

/** Uma foto: em qual letra ela pousa, tamanho (em em, relativo à letra), giro e deriva. */
type Shot = { photo: number; slot: number; size: number; rot: number; dx: number; dy: number };

const SLOTS = LINES.join("").length; // 9 letras

/** Sorteio sem repetição: cada foto aparece uma vez, cada uma numa letra diferente. */
function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function draw(): Shot[] {
  const photos = shuffle(PHOTOS.map((_, i) => i));
  const slots = shuffle(Array.from({ length: SLOTS }, (_, i) => i)).slice(0, photos.length);
  return photos.map((photo, i) => ({
    photo,
    slot: slots[i],
    size: 1.1 + Math.random() * 0.9, // 1,1 a 2,0 em de largura
    rot: (Math.random() - 0.5) * 14, // ±7°
    dx: (Math.random() - 0.5) * 0.5, // deriva lateral em em
    dy: -(0.15 + Math.random() * 0.3), // sobe um pouco enquanto está no ar
  }));
}
/** Ordem fixa usada no primeiro render (igual no servidor e no cliente); o sorteio vem logo depois. */
const INITIAL: Shot[] = PHOTOS.map((_, i) => ({ photo: i, slot: i, size: 1.5, rot: 0, dx: 0, dy: -0.2 }));

/**
 * Abertura: tela toda vermelha → o símbolo Royal Enfield surge → some e entra HUNTER / 350 →
 * as 7 fotos pousam soltas sobre letras sorteadas, em tamanhos variados, uma de cada vez e sem
 * repetir → a tela de cores sobe. Tudo comandado pela rolagem (roda, toque ou teclado), suavizado.
 */
export default function Intro({ onDone, leaving }: Props) {
  const { t } = useLang();
  const [p, setP] = useState(0);
  const [shots, setShots] = useState<Shot[]>(INITIAL);
  const target = useRef(0);
  const cur = useRef(0);
  const done = useRef(false);
  const touchY = useRef<number | null>(null);

  useEffect(() => setShots(draw()), []);

  useEffect(() => {
    const add = (d: number) => {
      if (done.current) return;
      target.current = clamp(target.current + d, 0, TOTAL);
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      add(e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY);
    };
    const onTouchStart = (e: TouchEvent) => (touchY.current = e.touches[0]?.clientY ?? null);
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const y = e.touches[0]?.clientY;
      if (touchY.current == null || y == null) return;
      add((touchY.current - y) * 2.6);
      touchY.current = y;
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) add(TOTAL / 10);
      else if (["ArrowUp", "PageUp"].includes(e.key)) add(-TOTAL / 10);
      else return;
      e.preventDefault();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);

    let raf = 0;
    const tick = () => {
      // aproxima o valor mostrado do alvo aos poucos: a animação desliza mesmo com roda "dura"
      cur.current += (target.current - cur.current) * 0.08;
      if (Math.abs(target.current - cur.current) < 0.5) cur.current = target.current;
      const prog = cur.current / TOTAL;
      setP(prog);
      if (prog >= 0.995 && !done.current) {
        done.current = true;
        onDone();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [onDone]);

  const skip = () => {
    target.current = TOTAL;
  };

  // fases (p de 0 a 1)
  const hint = 1 - ramp(p, 0.01, 0.05);
  const logoIn = ramp(p, 0.03, 0.13);
  const logoOut = ramp(p, 0.19, 0.27);
  const wordIn = ramp(p, 0.24, 0.36);
  const q = ramp(p, 0.36, 0.96); // trecho das fotos

  // presença (0 a 1) e progresso local de cada foto
  const state = shots.map((s, i) => {
    const start = (i * (1 - SPAN)) / (shots.length - 1);
    const local = ramp(q, start, start + SPAN);
    const enter = easeOut(ramp(local, 0, 0.28));
    const exit = easeIn(ramp(local, 0.72, 1));
    return { ...s, local, enter, exit, presence: local > 0 && local < 1 ? enter * (1 - exit) : 0 };
  });

  let k = -1;
  return (
    <div className={`intro${leaving ? " is-leaving" : ""}`} aria-label={t.introLabel} role="region">
      <img
        src="/brand/royal-enfield-symbol-white.png"
        alt="Royal Enfield"
        className="intro__logo"
        style={{ opacity: logoIn * (1 - logoOut), transform: `translate(-50%, -50%) scale(${0.9 + logoIn * 0.1 + logoOut * 0.15})` }}
      />

      <h1 className="intro__word" aria-label="Hunter 350" style={{ visibility: wordIn > 0 ? "visible" : "hidden" }}>
        {LINES.map((line, li) => (
          <span key={li} className="intro__line" aria-hidden="true">
            {[...line].map((ch, ci) => {
              k++;
              const slot = k;
              const shot = state.find((s) => s.slot === slot && s.presence > 0);
              const local = clamp((wordIn - slot * 0.05) / 0.55); // letras entram uma a uma
              // fotos em letras da ponta puxam para o centro, para não saírem da tela
              const pull = shot ? (0.5 - (ci + 0.5) / line.length) * shot.size * 0.95 : 0;
              const letterAlpha = local * (1 - (shot ? Math.min(1, shot.presence * 1.4) : 0));
              return (
                <span key={ci} className="intro__slot">
                  <span
                    className="intro__char"
                    style={{
                      opacity: letterAlpha,
                      transform: `translateY(${((1 - local) * 0.3).toFixed(3)}em) scale(${shot ? 1 - shot.presence * 0.15 : 1})`,
                    }}
                  >
                    {ch}
                  </span>
                  {shot && (
                    <img
                      className="intro__photo"
                      src={PHOTOS[shot.photo]}
                      alt=""
                      style={{
                        width: `${shot.size}em`,
                        opacity: shot.presence,
                        transform:
                          `translate(-50%, -50%) ` +
                          `translate(${(pull + shot.dx * shot.local).toFixed(3)}em, ${(shot.dy * shot.local + (1 - shot.enter) * 0.25).toFixed(3)}em) ` +
                          `rotate(${(shot.rot * (0.4 + shot.local * 0.6)).toFixed(2)}deg) ` +
                          `scale(${(0.7 + shot.enter * 0.3 - shot.exit * 0.12).toFixed(3)})`,
                      }}
                    />
                  )}
                </span>
              );
            })}
          </span>
        ))}
      </h1>

      <p className="intro__hint" style={{ opacity: hint }} aria-hidden={hint < 0.1}>
        <span className="intro__mouse" aria-hidden="true" />
        {t.introHint}
      </p>

      <button type="button" className="intro__skip hud-label hud-label--action" onClick={skip} style={{ opacity: p < 0.9 ? 1 : 0 }}>
        {t.introSkip}
      </button>

      {/* pré-carrega as fotos para não piscarem na primeira aparição */}
      <div className="intro__preload" aria-hidden="true">
        {PHOTOS.map((s) => (
          <img key={s} src={s} alt="" />
        ))}
      </div>
    </div>
  );
}
