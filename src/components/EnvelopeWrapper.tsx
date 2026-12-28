"use client";

import React, { useState } from "react";
import { MilesSpiderEmblem } from "./SpiderAssets";
import FallingSpiderMasks from "./FallingSpiderMasks";

interface EnvelopeWrapperProps {
  children: React.ReactNode;
  onEnvelopeClick?: () => void;
  onOpenComplete?: () => void;
}

export default function EnvelopeWrapper({
  children,
  onEnvelopeClick,
  onOpenComplete,
}: EnvelopeWrapperProps) {
  const [phase, setPhase] = useState(0);
  const [isClicked, setIsClicked] = useState(false);

  const handleEnvelopeOpen = () => {
    if (phase !== 0) return;

    setIsClicked(true);
    // Triggered synchronously inside click gesture so mobile audio starts reliably
    onEnvelopeClick?.();

    setTimeout(() => {
      setPhase(1); // open flap

      setTimeout(() => {
        setPhase(2); // extract card up

        setTimeout(() => {
          setPhase(3); // swap z-index above envelope front

          setTimeout(() => {
            setPhase(4); // expand card to viewport

            setTimeout(() => {
              setPhase(5); // settle into fixed full-viewport container
              onOpenComplete?.();
            }, 980);
          }, 120);
        }, 880);
      }, 720);
    }, 360);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (phase === 0 && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      handleEnvelopeOpen();
    }
  };

  return (
    <div className="app-container">
      <div className="envelope-stage-ambient" />
      <FallingSpiderMasks className="absolute inset-0 pointer-events-none overflow-hidden z-[2]" />

      {/* Top Comic Mission Badge */}
      <div className={`envelope-cue-top px-4 text-center ${phase > 0 || isClicked ? "envelope-cue-hidden" : ""}`}>
        <div className="inline-flex items-center gap-2 rounded-full border border-miles-red/70 bg-spider-black/85 px-4 py-1.5 backdrop-blur-md shadow-[3px_3px_0_#00e5ff]">
          <span className="h-2 w-2 rounded-full bg-miles-red-bright animate-ping" />
          <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-comic-paper">
            Tierra-1610 • Invitación Especial
          </span>
        </div>
        <h2 className="mt-3 font-display text-2xl sm:text-4xl tracking-wider text-white uppercase glitch-title-sm">
          La Nanic
        </h2>
        <p className="font-graffiti text-sm sm:text-base text-verse-cyan -rotate-1 mt-0.5">
          ¡Tienes un mensaje del Spider-Verse!
        </p>
      </div>

      {/* 3D Miles Morales Envelope */}
      <div
        role={phase === 0 ? "button" : undefined}
        tabIndex={phase === 0 ? 0 : -1}
        aria-label={phase === 0 ? "Abrir sobre de invitación de cumpleaños de la nanic" : undefined}
        className={`envelope-wrapper ${phase > 0 ? "open" : ""} ${isClicked ? "clicked" : ""}`}
        onClick={handleEnvelopeOpen}
        onKeyDown={handleKeyDown}
      >
        <div className={`envelope-back ${phase >= 4 ? "hidden-envelope" : ""}`} />

        <div className={`invitation-card spider-card-bg phase-${phase}`}>
          {phase >= 4 ? (
            children
          ) : (
            /* Lightweight Spider-Verse card preview while tucked inside / sliding out of the envelope */
            <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center overflow-hidden">
              <div className="absolute inset-0 halftone-dots opacity-35" />
              <div className="relative z-10 flex flex-col items-center">
                <MilesSpiderEmblem className="w-12 h-12 sm:w-16 sm:h-16 mb-2" />
                <span className="font-graffiti text-xs sm:text-sm text-verse-cyan">
                  ¡Cumpleaños!
                </span>
                <span className="font-display text-xl sm:text-2xl uppercase tracking-wider text-white glitch-title-sm leading-tight mt-0.5">
                  La Nanic
                </span>
                <span className="mt-1.5 rounded-full bg-miles-red/90 px-3 py-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-white">
                  09 de Enero • 11:00 AM
                </span>
              </div>
            </div>
          )}
        </div>

        <div className={`envelope-front ${phase >= 4 ? "hidden-envelope" : ""}`} />

        <div className={`envelope-flap ${phase > 0 ? "open" : ""} ${phase >= 4 ? "hidden-envelope" : ""}`} />

        {/* Miles Morales Graffiti Spider Wax Seal */}
        <div className={`envelope-seal ${phase > 0 || isClicked ? "opened" : ""}`}>
          <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-miles-red-bright bg-spider-black/95 shadow-[0_8px_24px_rgba(0,0,0,0.85)] animate-spider-sense">
            <div className="absolute inset-1 rounded-full border border-verse-cyan/40" />
            <MilesSpiderEmblem className="h-11 w-11 sm:h-14 sm:w-14" />
          </div>
        </div>
      </div>
    </div>
  );
}
