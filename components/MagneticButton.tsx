"use client";

import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  /** quanto o botão segue o cursor (0–1) */
  strength?: number;
  /** deslocamento máximo do botão, em px */
  max?: number;
};

/**
 * Botão magnético: ao aproximar o cursor, o botão é atraído na direção dele e o conteúdo
 * acompanha um pouco mais (paralaxe). Ao sair, volta ao lugar. Só muda a posição;
 * o visual é o do className recebido. Desligado no toque e com prefers-reduced-motion.
 */
export default function MagneticButton({ children, strength = 0.12, max = 6, className = "", ...rest }: Props) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const enabled = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: React.PointerEvent) => {
    const btn = btnRef.current;
    const inner = innerRef.current;
    if (!btn || !inner || !enabled()) return;
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    // limita o deslocamento para o movimento ficar delicado
    const clamp = (v: number) => Math.max(-max, Math.min(max, v));
    const x = clamp(dx * strength);
    const y = clamp(dy * strength);
    btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    inner.style.transform = `translate(${(x * 0.35).toFixed(1)}px, ${(y * 0.35).toFixed(1)}px)`;
  };

  const onLeave = () => {
    if (btnRef.current) btnRef.current.style.transform = "";
    if (innerRef.current) innerRef.current.style.transform = "";
  };

  return (
    <span className="magnetic" onPointerMove={onMove} onPointerLeave={onLeave}>
      <button ref={btnRef} className={`${className} magnetic__btn`} {...rest}>
        <span ref={innerRef} className="magnetic__inner">
          {children}
        </span>
      </button>
    </span>
  );
}
