"use client";

import { useEffect, useState, type RefObject } from "react";
import type { BikeColor } from "@/lib/colors";
import { SCENES, posterSrc, videoSrc, type Scene } from "@/lib/scenes";
import SpecsPanel from "./SpecsPanel";
import { useLang } from "./LangContext";

type Props = {
  color: BikeColor;
  step: number;
  wakeKey: number;
  panelOpen: boolean;
  panelRef: RefObject<HTMLDivElement | null>;
  onReset: () => void;
  onRestart: () => void;
  reduced: boolean;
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
function SceneMedia({ color, scene, mobile, reduced }: { color: BikeColor; scene: Scene; mobile: boolean; reduced: boolean }) {
  const [posterIdx, setPosterIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  // no celular, sem o vídeo/poster -mobile, cai para a versão de desktop
  const [videoIdx, setVideoIdx] = useState(0);
  const videos = mobile ? [videoSrc(color.id, scene.id, true), videoSrc(color.id, scene.id, false)] : [videoSrc(color.id, scene.id, false)];
  const videoFailed = videoIdx >= videos.length;
  const posters = [
    ...(mobile ? [posterSrc(color.id, scene.id, true)] : []),
    posterSrc(color.id, scene.id, false),
  ];
  const poster = posters[posterIdx];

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
    </>
  );
}

export default function Stage({ color, step, wakeKey, panelOpen, panelRef, onReset, onRestart, reduced }: Props) {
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
        <SceneMedia key={`${color.id}-${scene.id}-${mobile}`} color={color} scene={scene} mobile={mobile} reduced={reduced} />
      </div>

      {/* pré-carrega o vídeo da próxima etapa */}
      {next && !reduced && (
        <video className="preload" src={videoSrc(color.id, next.id, mobile)} preload="auto" muted playsInline aria-hidden="true" />
      )}

      <h2 className="sr-only" aria-live="polite">
        {sceneLabel}
      </h2>

      <button type="button" className="restart" onClick={onRestart} aria-label={t.restartAria}>
        <span className="hud-label restart__label" aria-hidden="true">{t.restart}</span>
        <span className="restart__arrow" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
          </svg>
        </span>
      </button>

      <div className="stage__hud">
        <div className="stage__hud-left">
          <p className="hud-label">{t.yourHunter} · {color.name}</p>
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

      <SpecsPanel ref={panelRef} open={panelOpen} onReset={onReset} />
    </section>
  );
}
