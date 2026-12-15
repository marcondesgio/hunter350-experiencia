"use client";

import { forwardRef } from "react";
import { getSpecs } from "@/lib/specs";
import { useLang } from "./LangContext";
import Possibilities from "./Possibilities";
import Hotspots from "./Hotspots";
import type { BikeColor } from "@/lib/colors";
import Tagline from "./Tagline";
import FooterLinks from "./FooterLinks";

type Props = { open: boolean; color: BikeColor; onReset: () => void };

/** Ficha técnica que sobe por cima da última cena (Asfalto). Rola por dentro, sem barra visível. */
const SpecsPanel = forwardRef<HTMLDivElement, Props>(function SpecsPanel({ open, color, onReset }, ref) {
  const { lang, t } = useLang();
  return (
    <div ref={ref} className={`panel${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
      <Possibilities open={open} />
      <Hotspots color={color} open={open} />

      <section id="ficha" className="specs">
        <div className="specs__head">
          <Tagline lines={[t.specs]} play={open} className="title title--sm" whenVisible />
        </div>
        <div className="specs__grid">
          {getSpecs(lang).map((col, ci) => (
            <div key={ci} className="specs__col">
              {col.map((g) => (
                <div key={g.title} className="specs__group">
                  <h3 className="specs__title">
                    {g.title}
                  </h3>
                  <dl className="specs__list">
                    {g.rows.map(([k, v]) => (
                      <div key={k} className="specs__row">
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer__top">
          <div>
            <p className="eyebrow eyebrow--light">{t.from}</p>
            <p className="footer__price">
              R$ 19.990,00<span className="red">*</span>
            </p>
          </div>
          <button type="button" className="btn btn--outline" onClick={onReset}>
            {t.changeColor}
          </button>
        </div>
        <div className="footer__legal">
          {t.legal.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <FooterLinks />
      </footer>
    </div>
  );
});

export default SpecsPanel;
