"use client";

import { useLang } from "./LangContext";

type Props = { on: boolean; onToggle: () => void; className?: string };

/**
 * Botão de som: quatro barras de equalizador. Mudo = barras baixas e paradas;
 * com som = barras dançando. O mesmo controle aparece no header e nos vídeos.
 */
export default function SoundToggle({ on, onToggle, className = "" }: Props) {
  const { t } = useLang();
  return (
    <button
      type="button"
      className={`sound${on ? " is-on" : ""} ${className}`}
      aria-pressed={on}
      aria-label={on ? t.soundOff : t.soundOn}
      title={on ? t.soundOff : t.soundOn}
      onClick={onToggle}
    >
      <span className="sound__bars" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
    </button>
  );
}
