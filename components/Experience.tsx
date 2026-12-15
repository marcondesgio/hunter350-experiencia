"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { COLORS, DEFAULT_COLOR, findColor, type ColorId } from "@/lib/colors";
import { SCENES } from "@/lib/scenes";
import { DEFAULT_LANG, DICT, LANGS, isLang, type Lang } from "@/lib/i18n";
import { LangContext } from "./LangContext";
import ColorSelect from "./ColorSelect";
import Stage from "./Stage";
import Blink from "./Blink";
import Intro from "./Intro";

type View = "select" | "ride";
/** Abertura vermelha antes da tela de cores: on → leaving (a tela de cores sobe) → off. */
type IntroState = "on" | "leaving" | "off";
const RISE_MS = 1600;

/** Tempos do piscar (ms). Lento e suave para não causar enjoo. */
const BLINK = { total: 1800, swap: 860, unlock: 2000 };
/** Versão para prefers-reduced-motion: fade preto curto. */
const FADE = { total: 320, swap: 150, unlock: 600 };
const PANEL_MS = 1200;
const LAST = SCENES.length - 1;

export default function Experience() {
  const [color, setColor] = useState<ColorId>(DEFAULT_COLOR);
  const [view, setView] = useState<View>("select");
  const [step, setStep] = useState(0);
  const [panelOpen, setPanelOpen] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [wakeKey, setWakeKey] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  // som dos vídeos: começa mudo (navegadores bloqueiam áudio automático); o visitante liga no ícone
  const [sound, setSound] = useState(false);
  const [intro, setIntro] = useState<IntroState>("on");
  const toggleSound = useCallback(() => setSound((s) => !s), []);
  const soundBlocked = useCallback(() => setSound(false), []);

  const locked = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const touchY = useRef<number | null>(null);
  const timers = useRef<number[]>([]);

  // estado atual acessível dentro dos listeners globais
  const st = useRef({ view, step, panelOpen, intro });
  st.current = { view, step, panelOpen, intro };

  // cor inicial pela URL (?cor=tokyo-black); padrão Brazil White
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("cor");
    if (q && COLORS.some((c) => c.id === q)) setColor(q as ColorId);
    // idioma: ?lang= na URL, depois o último escolhido, depois o do navegador
    const ql = new URLSearchParams(window.location.search).get("lang");
    const saved = window.localStorage.getItem("lang");
    const nav = window.navigator.language.slice(0, 2).toLowerCase();
    setLangState(isLang(ql) ? ql : isLang(saved) ? saved : isLang(nav) ? nav : DEFAULT_LANG);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) setIntro("off"); // sem animações: vai direto para a escolha de cor
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  // durante a experiência a página não rola
  useEffect(() => {
    const el = document.documentElement;
    el.classList.toggle("is-riding", view === "ride");
  }, [view]);

  // durante a abertura a página também não rola
  useEffect(() => {
    document.documentElement.classList.toggle("is-intro", intro !== "off");
  }, [intro]);

  const finishIntro = useCallback(() => {
    setIntro("leaving");
    window.scrollTo(0, 0);
    timers.current.push(window.setTimeout(() => setIntro("off"), RISE_MS));
  }, []);

  // html lang acompanha o idioma (o título é o <title> renderizado abaixo)
  useEffect(() => {
    document.documentElement.lang = LANGS.find((l) => l.id === lang)!.htmlLang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("lang", l);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", l);
    window.history.replaceState(null, "", url);
  }, []);

  const langValue = useMemo(() => ({ lang, t: DICT[lang], setLang }), [lang, setLang]);

  const pickColor = useCallback((id: ColorId) => {
    setColor(id);
    const url = new URL(window.location.href);
    url.searchParams.set("cor", id);
    window.history.replaceState(null, "", url);
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  /** Troca de etapa sempre acontece com o olho fechado. */
  const blinkTo = useCallback(
    (apply: () => void) => {
      if (locked.current) return;
      locked.current = true;
      const t = reduced ? FADE : BLINK;
      setBlinking(true);
      later(() => {
        apply();
        setPanelOpen(false);
        setWakeKey((k) => k + 1);
        window.scrollTo(0, 0);
      }, t.swap);
      later(() => setBlinking(false), t.total + 50);
      later(() => (locked.current = false), t.unlock);
    },
    [reduced]
  );

  const start = useCallback(() => {
    setIntro("off"); // garante que a abertura não segure a rolagem da experiência
    blinkTo(() => {
      setView("ride");
      setStep(0);
    });
  }, [blinkTo]);

  const slidePanel = useCallback((open: boolean) => {
    if (locked.current) return;
    locked.current = true;
    if (!open && panelRef.current) panelRef.current.scrollTop = 0;
    setPanelOpen(open);
    later(() => (locked.current = false), PANEL_MS + 50);
  }, []);

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    locked.current = false;
    setBlinking(false);
    setPanelOpen(false);
    setStep(0);
    setView("select");
    window.scrollTo(0, 0);
  }, []);

  /** Seta do HUD: volta à escolha de cor com o piscar. */
  const restart = useCallback(() => {
    blinkTo(() => {
      setStep(0);
      setView("select");
    });
  }, [blinkTo]);

  /** dy > 0 = avançar, dy < 0 = voltar. Retorna true se o gesto foi consumido. */
  const move = useCallback(
    (dy: number): boolean => {
      const { view, step, panelOpen } = st.current;
      if (view === "select") {
        const doc = document.documentElement;
        const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
        if (dy > 0 && atBottom) {
          start();
          return true;
        }
        return false;
      }
      // na experiência todo gesto é nosso, exceto a rolagem dentro do painel aberto
      if (locked.current) return !panelOpen;
      if (step === LAST) {
        if (!panelOpen) {
          if (dy > 0) slidePanel(true);
          else blinkTo(() => setStep(LAST - 1));
          return true;
        }
        const atTop = !panelRef.current || panelRef.current.scrollTop <= 2;
        if (dy < 0 && atTop) {
          slidePanel(false);
          return true;
        }
        return false; // rola o painel normalmente
      }
      if (dy > 0) blinkTo(() => setStep(step + 1));
      else if (step > 0) blinkTo(() => setStep(step - 1));
      return true;
    },
    [blinkTo, slidePanel, start]
  );

  // mouse, trackpad, toque e teclado
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (st.current.intro !== "off") return; // a abertura cuida da própria rolagem
      if (Math.abs(e.deltaY) < 8) return;
      const consumed = move(e.deltaY);
      if (consumed && st.current.view === "ride") e.preventDefault();
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY.current = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      const { view, panelOpen } = st.current;
      if (view === "ride" && !panelOpen) e.preventDefault();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (st.current.intro !== "off") return;
      if (touchY.current == null) return;
      const d = touchY.current - (e.changedTouches[0]?.clientY ?? touchY.current);
      touchY.current = null;
      if (Math.abs(d) > 40) move(d);
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const down = ["ArrowDown", "PageDown", " "].includes(e.key);
      const up = ["ArrowUp", "PageUp"].includes(e.key);
      if (!down && !up) return;
      if (st.current.intro !== "off") return;
      if (st.current.view === "select" && e.key === " ") return; // espaço ativa botões
      const consumed = move(down ? 1000 : -1000);
      if (consumed) e.preventDefault();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [move]);

  const current = findColor(color);

  return (
    <LangContext.Provider value={langValue}>
      <title>{DICT[lang].title}</title>
      {view === "select" ? (
        <div className={`home${intro === "leaving" ? " is-rising" : ""}${intro === "on" ? " is-waiting" : ""}`}>
          <ColorSelect
            color={current}
            onPick={pickColor}
            onStart={start}
            sound={sound}
            onToggleSound={toggleSound}
            titleReady={intro !== "on"}
          />
        </div>
      ) : (
        <Stage
          color={current}
          step={step}
          wakeKey={wakeKey}
          panelOpen={panelOpen}
          panelRef={panelRef}
          onReset={reset}
          onRestart={restart}
          reduced={reduced}
          sound={sound}
          onToggleSound={toggleSound}
          onSoundBlocked={soundBlocked}
        />
      )}
      {intro !== "off" && view === "select" && <Intro onDone={finishIntro} leaving={intro === "leaving"} />}
      <Blink active={blinking} reduced={reduced} />
    </LangContext.Provider>
  );
}
