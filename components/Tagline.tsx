"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  lines: string[];
  /** Libera a animação (ex.: painel aberto). */
  play: boolean;
  /** Classe de estilo do título (tamanho, cor). */
  className?: string;
  /** Espera o título entrar na tela para animar (para títulos mais abaixo na página). */
  whenVisible?: boolean;
  /** Tag do título (padrão h2). */
  as?: "h1" | "h2";
  /**
   * "build": letras se montam em cascata (efeito 118), reservado a um único momento do site.
   * "quiet" (padrão): o título só surge, sem chamar atenção para si.
   */
  effect?: "build" | "quiet";
};

/** Valor "aleatório" estável por letra (igual no servidor e no cliente), entre 0 e 1. */
const rnd = (i: number) => {
  const a = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return a - Math.floor(a);
};

/**
 * Título que se monta letra a letra: cada letra sobe de baixo, levemente girada,
 * e assenta no lugar em cascata (inspirado no efeito 118 do madewithgsap).
 */
export default function Tagline({ lines, play, className = "", whenVisible = false, as: Tag = "h2", effect = "quiet" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [seen, setSeen] = useState(!whenVisible);

  useEffect(() => {
    if (!whenVisible) return;
    if (!play) {
      setSeen(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.6, rootMargin: "0px 0px -18% 0px" }, // anima um pouco depois de entrar na tela
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play, whenVisible]);

  if (effect === "quiet") {
    return (
      <Tag ref={ref} className={`fade-title ${className}${play && seen ? " is-playing" : ""}`}>
        {lines.map((line, li) => (
          <span key={li} className="split__line">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  let n = 0;
  return (
    <Tag ref={ref} className={`split ${className}${play && seen ? " is-playing" : ""}`} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span key={li} className="split__line" aria-hidden="true">
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="split__word">
              {[...word].map((ch, ci) => {
                const i = n++;
                const r = (rnd(i) - 0.5) * 36; // ±18°
                const y = 0.25 + rnd(i + 31) * 0.5; // 0,25 a 0,75em
                return (
                  <span
                    key={ci}
                    className="split__char"
                    style={{ "--i": i, "--r": `${r.toFixed(1)}deg`, "--y": `${y.toFixed(2)}em` } as React.CSSProperties}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
