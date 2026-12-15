"use client";

import { useEffect, useRef, useState } from "react";
import { findColor, type ColorId } from "@/lib/colors";
import perspective from "@/lib/perspective.json";
import { useLang } from "./LangContext";
import Tagline from "./Tagline";

type Box = { left: number; top: number; width: number; height: number };
type Variant = {
  width: number;
  height: number;
  bikes: Record<string, Box>;
  order: string[];
  hit: { cols: number; rows: number; map: string };
};

const DATA = perspective as Record<"desktop" | "mobile", Variant>;
const CYCLE_MS = 3200;
const MAX_SHIFT = 6; // px de "magnetismo"
const ZOOM = 1.035;

function useMedia(q: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

/**
 * Seção comercial antes da ficha técnica: frase de impacto e as 4 cores em largura total.
 * Cada moto é uma camada recortada (scripts/split-perspective.mjs), então o zoom pega só a moto certa.
 * Desktop: a moto sob o cursor cresce um pouco e acompanha o mouse.
 * Celular: as motos se destacam uma por vez; um toque fixa o destaque na moto tocada.
 */
export default function Possibilities({ open }: { open: boolean }) {
  const { t } = useLang();
  const mobile = useMedia("(max-width: 640px)");
  const canHover = useMedia("(hover: hover) and (pointer: fine)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const variant = mobile ? "mobile" : "desktop";
  const v = DATA[variant];

  const [active, setActive] = useState<number | null>(null);
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [userPicked, setUserPicked] = useState(false);
  const [visible, setVisible] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // celular: destaque automático em ciclo até o primeiro toque
  useEffect(() => {
    if (canHover || reduced || userPicked || !open || !visible) return;
    setActive((a) => (a == null ? 0 : a));
    const id = window.setInterval(() => setActive((a) => ((a ?? -1) + 1) % v.order.length), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [canHover, reduced, userPicked, open, visible, v.order.length]);

  useEffect(() => {
    if (!open) {
      setActive(null);
      setUserPicked(false);
    }
  }, [open]);

  /** Qual moto está sob o ponto (mapa de toque gerado junto com os recortes). */
  const bikeAt = (e: React.PointerEvent | React.MouseEvent) => {
    const r = frameRef.current!.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width;
    const fy = (e.clientY - r.top) / r.height;
    const col = Math.min(v.hit.cols - 1, Math.max(0, Math.floor(fx * v.hit.cols)));
    const row = Math.min(v.hit.rows - 1, Math.max(0, Math.floor(fy * v.hit.rows)));
    const ch = v.hit.map[row * v.hit.cols + col];
    return { idx: ch === "." ? null : Number(ch), fx: fx * 100, fy: fy * 100 };
  };

  const onMove = (e: React.PointerEvent) => {
    if (!canHover) return;
    const { idx, fx, fy } = bikeAt(e);
    setActive(idx);
    if (idx == null) return;
    const b = v.bikes[v.order[idx]];
    const nx = (fx - (b.left + b.width / 2)) / (b.width / 2); // -1 a 1 dentro da moto
    const ny = (fy - (b.top + b.height / 2)) / (b.height / 2);
    setShift({ x: Math.max(-1, Math.min(1, nx)) * MAX_SHIFT, y: Math.max(-1, Math.min(1, ny)) * MAX_SHIFT });
  };

  const onTap = (e: React.MouseEvent) => {
    if (canHover) return;
    const { idx } = bikeAt(e);
    setUserPicked(true);
    setShift({ x: 0, y: 0 });
    setActive((a) => (idx == null || a === idx ? null : idx));
  };

  return (
    <section className="possib">
      <div className="possib__head">
        <Tagline lines={t.tagline} play={open} className="tagline" />
      </div>

      <div
        ref={frameRef}
        className={`possib__frame${active != null ? " has-active" : ""}`}
        style={{ aspectRatio: `${v.width} / ${v.height}` }}
        onPointerMove={onMove}
        onPointerLeave={() => canHover && setActive(null)}
        onClick={onTap}
        role="img"
        aria-label={t.perspectiveAlt}
      >
        <img src={`/perspective/${variant}/bg.webp`} alt="" className="possib__bg" loading="lazy" />
        {v.order.map((id, i) => {
          const b = v.bikes[id];
          const on = active === i;
          const move = on && !reduced;
          return (
            <div
              key={`${variant}-${id}`}
              className={`possib__bike${on ? " is-on" : ""}`}
              style={{ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%` }}
            >
              <img
                src={`/perspective/${variant}/${id}.webp`}
                alt=""
                className="possib__cut"
                loading="lazy"
                style={{ transform: move ? `translate(${shift.x.toFixed(1)}px, ${shift.y.toFixed(1)}px) scale(${ZOOM})` : undefined }}
              />
              <span className="possib__label" aria-hidden="true">
                {findColor(id as ColorId).name}
              </span>
            </div>
          );
        })}
      </div>

    </section>
  );
}
