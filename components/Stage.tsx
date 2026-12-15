"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { BikeColor } from "@/lib/colors";
import { SCENES, posterSrc, videoSrc, type Scene } from "@/lib/scenes";
import SpecsPanel from "./SpecsPanel";
import { useLang } from "./LangContext";
import SoundToggle from "./SoundToggle";

type Props = {
  color: BikeColor;
  step: number;
  wakeKey: number;
  panelOpen: boolean;
  panelRef: RefObject<HTMLDivElement | null>;
  onReset: () => void;
  onRestart: () => void;
  reduced: boolean;
  sound: boolean;
  onToggleSound: () => void;
  /** O navegador recusou tocar com som: volta para mudo. */
  onSoundBlocked: () => void;
};

function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return m;
}

/** Poster (1º frame) por baixo; o vídeo em loop entra por cima quando começa a tocar. */
type MediaProps = {
  color: BikeColor;
  scene: Scene;
  mobile: boolean;
  reduced: boolean;
  sound: boolean;
  quiet: boolean;
  onSoundBlocked: () => void;
  loadingLabel: string;
};

const VOLUME = 0.8;
const QUIET = 0; // com a ficha técnica aberta o vídeo fica escondido: o som some e volta ao fechar

function SceneMedia({ color, scene, mobile, reduced, sound, quiet, onSoundBlocked, loadingLabel }: MediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [posterIdx, setPosterIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  // no celular, sem o vídeo/poster -mobile, cai para a versão de desktop
  const [videoIdx, setVideoIdx] = useState(0);
  const videos = [...new Set([videoSrc(color.id, scene.id, mobile), videoSrc(color.id, scene.id, false)])];
  const videoFailed = videoIdx >= videos.length;
  const posters = [...new Set([posterSrc(color.id, scene.id, mobile), posterSrc(color.id, scene.id, false)])];
  const poster = posters[posterIdx];

  // início explícito: não depende só do autoplay (que o Chrome pode barrar conforme o histórico do site).
  // Garante o mudo antes de tocar, tenta quando há dados e, se ainda assim for barrado,
  // tenta de novo no próximo clique, tecla, toque ou rolagem.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    if (!sound) v.muted = true;
    const tryPlay = () => {
      if (!v.paused) return;
      v.play().catch(() => {
        if (!v.muted) {
          v.muted = true;
          onSoundBlocked();
          v.play().catch(() => {});
        }
      });
    };
    tryPlay();
    v.addEventListener("loadeddata", tryPlay);
    v.addEventListener("canplay", tryPlay);
    const gestures = ["pointerdown", "keydown", "touchstart", "wheel"] as const;
    gestures.forEach((g) => window.addEventListener(g, tryPlay, { passive: true }));
    return () => {
      v.removeEventListener("loadeddata", tryPlay);
      v.removeEventListener("canplay", tryPlay);
      gestures.forEach((g) => window.removeEventListener(g, tryPlay));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoIdx]);

  // som: liga/desliga sem reiniciar o vídeo; o volume desliza para não dar susto
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const target = sound ? (quiet ? QUIET : VOLUME) : 0;
    if (sound && v.muted) {
      v.volume = 0;
      v.muted = false;
      v.play().catch(() => {
        v.muted = true;
        onSoundBlocked();
      });
    }
    let raf = 0;
    const from = v.volume;
    const t0 = performance.now();
    const step = (now: number) => {
      // o 1º quadro pode vir com horário anterior a t0: limita k e o volume entre 0 e 1
      const k = Math.min(1, Math.max(0, (now - t0) / 600));
      v.volume = Math.min(1, Math.max(0, from + (target - from) * k));
      if (k < 1) raf = requestAnimationFrame(step);
      else if (!sound) v.muted = true;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [sound, quiet, videoIdx, onSoundBlocked]);

  return (
    <>
      {poster && (
        <img
          src={poster}
          alt=""
          className="scene__media"
          style={{ objectPosition: scene.focus }}
          onError={() => setPosterIdx((i) => i + 1)}
        />
      )}
      {!videoFailed && !reduced && (
        <video
          key={`${color.id}-${scene.id}-${mobile}-${videoIdx}`}
          ref={videoRef}
          className={`scene__media scene__video${playing ? " is-playing" : ""}`}
          style={{ objectPosition: scene.focus }}
          src={videos[videoIdx]}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onError={() => setVideoIdx((i) => i + 1)}
        />
      )}
      {/* carregando: o símbolo Royal Enfield pulsa até o vídeo começar (só aparece se demorar) */}
      {!playing && !videoFailed && !reduced && (
        <div className="scene__loading" role="status" aria-label={loadingLabel}>
          <img src="/brand/royal-enfield-symbol-white.png" alt="" className="scene__loading-logo" />
        </div>
      )}
    </>
  );
}

export default function Stage({ color, step, wakeKey, panelOpen, panelRef, onReset, onRestart, reduced, sound, onToggleSound, onSoundBlocked }: Props) {
  const mobile = useIsMobile();
  const { t } = useLang();
  const scene = SCENES[step];
  const sceneLabel = t.scenes[scene.id];
  const next = SCENES[step + 1];

  return (
    <section className="stage" aria-roledescription={t.experience} aria-label={sceneLabel}>
      <div
        key={wakeKey}
        className={`stage__scene${wakeKey > 0 && !reduced ? " is-waking" : ""}${panelOpen ? " is-behind" : ""}`}
      >
        <SceneMedia
          key={`${color.id}-${scene.id}-${mobile}`}
          color={color}
          scene={scene}
          mobile={mobile}
          reduced={reduced}
          sound={sound}
          quiet={panelOpen}
          onSoundBlocked={onSoundBlocked}
          loadingLabel={t.loadingVideo}
        />
      </div>
      {/* vinheta: escurece as bordas para dar clima de cinema e apoiar a leitura do HUD */}
      <div className="stage__vignette" aria-hidden="true" />

      {/* pré-carrega o vídeo da próxima etapa */}
      {next && !reduced && (
        <video className="preload" src={videoSrc(color.id, next.id, mobile)} preload="auto" muted playsInline aria-hidden="true" />
      )}

      <h2 className="sr-only" aria-live="polite">
        {sceneLabel}
      </h2>

      {!reduced && <SoundToggle on={sound} onToggle={onToggleSound} className="sound--stage" />}

      <button type="button" className="restart" onClick={onRestart} aria-label={t.restartAria}>
        <span className="hud-label hud-label--action restart__label" aria-hidden="true">{t.restart}</span>
        <span className="restart__arrow" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
          </svg>
        </span>
      </button>

      <div className="stage__hud">
        <div className="stage__hud-left">
          {/* destaque de recurso da cena: entra depois que o olho abre */}
          <p className="hud-label">{t.yourHunter} {color.name}</p>
          {/* a dica só aparece na primeira cena; depois disso o gesto já foi aprendido */}
          {step === 0 && (
            <p className="hud-label hud-scroll">
              <span className="hud-scroll__line" aria-hidden="true">
                <span />
              </span>
              {t.scrollToAdvance}
            </p>
          )}
        </div>
        <div className="progress" role="img" aria-label={t.step(step + 1, SCENES.length)}>
          {SCENES.map((s, i) => (
            <span key={s.id} className={`progress__tick${i === step ? " is-on" : ""}`} />
          ))}
        </div>
      </div>

      <SpecsPanel ref={panelRef} open={panelOpen} color={color} onReset={onReset} />
    </section>
  );
}
