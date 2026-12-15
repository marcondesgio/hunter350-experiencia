"use client";

import { useState } from "react";
import type { BikeColor } from "@/lib/colors";
import { HOTSPOTS } from "@/lib/hotspots";
import { useLang } from "./LangContext";
import Tagline from "./Tagline";

/**
 * Moto da cor escolhida com pontos vermelhos sobre as peças. Passar o mouse, focar ou tocar num
 * ponto mostra o recurso no card. No desktop o card fica no espaço vazio acima da traseira da moto
 * (não cobre nenhum ponto); no celular, abaixo da foto.
 */
export default function Hotspots({ color, open }: { color: BikeColor; open: boolean }) {
  const { t } = useLang();
  const h = t.hotspots;
  const [active, setActiveRaw] = useState(0);
  const [touched, setTouched] = useState(false);
  const setActive = (i: number) => {
    setActiveRaw(i);
    setTouched(true);
  };
  const cur = HOTSPOTS[active];
  const item = h.items[cur.id];

  return (
    <section className={`hot${touched ? " is-touched" : ""}`}>
      <div className="hot__head">
        <Tagline lines={[h.title]} play={open} className="title title--sm" whenVisible />
      </div>

      <div className="hot__stage">
        {/* foto e pontos numa caixa própria: as posições em % valem só para a foto */}
        <div className="hot__pic">
          <img src={color.image} alt={t.bikeAlt(color.name)} className="hot__img" loading="lazy" />
          {HOTSPOTS.map((p, i) => {
            const it = h.items[p.id];
            const on = i === active;
            return (
              <div
                key={p.id}
                className={`hot__point${on ? " is-on" : ""}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <button
                  type="button"
                  className="hot__dot"
                  aria-label={`${h.point}: ${it.title}`}
                  aria-expanded={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span aria-hidden="true">+</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* card do recurso ativo (desktop: sobre a foto; celular: abaixo dela, via CSS) */}
        <div key={cur.id} className="hot__panel" aria-live="polite">
          <p className="hot__title">{item.title}</p>
          <p className="hot__text">{item.text}</p>
        </div>
      </div>
    </section>
  );
}
