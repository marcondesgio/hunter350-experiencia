"use client";

import { useRef } from "react";
import { COLORS, type BikeColor, type ColorId } from "@/lib/colors";
import MagneticButton from "./MagneticButton";
import LangSwitch from "./LangSwitch";
import { useLang } from "./LangContext";

type Props = {
  color: BikeColor;
  onPick: (id: ColorId) => void;
  onStart: () => void;
};

export default function ColorSelect({ color, onPick, onStart }: Props) {
  const { t } = useLang();
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // zoom sutil que acompanha o cursor (a imagem continua em resolução original)
  const onMove = (e: React.MouseEvent) => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = wrap.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100));
    img.style.transformOrigin = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
    img.style.transform = "scale(1.07)";
  };
  const onLeave = () => {
    if (imgRef.current) imgRef.current.style.transform = "scale(1)";
  };

  return (
    <div className="select">
      <header className="site-header">
        <img src="/brand/royal-enfield-symbol-white.png" alt="Royal Enfield" className="site-header__logo" />
        <LangSwitch />
      </header>

      <main className="select__main">
        <div className="select__intro">
          <h1 className="title">{t.chooseColor}</h1>
        </div>

        <div className="bike" ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave}>
          <img
            ref={imgRef}
            key={color.id}
            src={color.image}
            alt={t.bikeAlt(color.name)}
            className="bike__img"
            fetchPriority="high"
          />
        </div>
        <p className="note">{t.illustrative}</p>

        <div className="swatches" role="group" aria-label={t.colors}>
          {COLORS.map((c) => {
            const on = c.id === color.id;
            return (
              <button
                key={c.id}
                type="button"
                className={`swatch${on ? " is-on" : ""}`}
                aria-pressed={on}
                onClick={() => onPick(c.id)}
              >
                <img src={c.thumb} alt="" className="swatch__img" loading="lazy" />
                <span className="swatch__name">{c.name}</span>
                <span className="swatch__meta">
                  {c.tier} · {c.price}
                </span>
                <span className="swatch__bar" aria-hidden="true" />
              </button>
            );
          })}
        </div>
        {/* no celular as miniaturas mostram só o nome; o preço da cor escolhida aparece aqui */}
        <p className="swatch-price">
          {color.tier} · {color.price}
        </p>
        <p className="note note--center">{t.suggestedPrice}</p>

        <div className="select__cta">
          <MagneticButton type="button" className="btn btn--dark" onClick={onStart}>
            {t.start}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--re-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </MagneticButton>
          <p className="hint">{t.scrollToStart}</p>
        </div>
      </main>
    </div>
  );
}
