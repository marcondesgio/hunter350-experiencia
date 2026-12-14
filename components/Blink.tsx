"use client";

/** Pálpebras que fecham e abrem. Montado só enquanto o piscar acontece. */
export default function Blink({ active, reduced }: { active: boolean; reduced: boolean }) {
  if (!active) return null;
  if (reduced) return <div className="fade" aria-hidden="true" />;
  return (
    <div className="blink" aria-hidden="true">
      <div className="blink__veil" />
      <div className="blink__lid blink__lid--top" />
      <div className="blink__lid blink__lid--bottom" />
    </div>
  );
}
