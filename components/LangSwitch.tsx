"use client";

import { LANGS } from "@/lib/i18n";
import { useLang } from "./LangContext";

/** Seletor de idioma do header: siglas brancas, a ativa sublinhada. */
export default function LangSwitch() {
  const { lang, t, setLang } = useLang();
  return (
    <div className="lang" role="group" aria-label={t.langGroup}>
      {LANGS.map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.htmlLang}
          className={`lang__btn${l.id === lang ? " is-on" : ""}`}
          aria-pressed={l.id === lang}
          aria-label={l.name}
          onClick={() => setLang(l.id)}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
