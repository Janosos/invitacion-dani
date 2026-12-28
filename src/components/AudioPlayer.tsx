"use client";

import React from "react";

interface AudioPlayerProps {
  visible: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onRestart: () => void;
}

export default function AudioPlayer({
  visible,
  isPlaying,
  onTogglePlay,
  onRestart,
}: AudioPlayerProps) {
  if (!visible) {
    return null;
  }

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 sm:bottom-6 z-[9999] flex items-center gap-3 rounded-full border-2 border-miles-red/85 bg-spider-black/92 px-4 py-2.5 backdrop-blur-md shadow-[4px_4px_0_#00e5ff,0_12px_30px_rgba(0,0,0,0.65)]"
      role="region"
      aria-label="Reproductor de música de la invitación"
    >
      {/* Equalizer Wave Animation */}
      <button
        type="button"
        onClick={onTogglePlay}
        className="flex items-end gap-[3px] h-5 w-6 cursor-pointer"
        title={isPlaying ? "Pausar música" : "Reproducir música"}
        aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
      >
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`w-1 rounded-t-sm transition-all duration-300 ${
              i % 2 === 0 ? "bg-verse-cyan" : "bg-miles-red-bright"
            } ${isPlaying ? "animate-wave" : ""}`}
            style={{
              height: isPlaying ? "100%" : "24%",
              animationDelay: `${i * 0.14}s`,
            }}
          />
        ))}
      </button>

      <div className="flex flex-col pr-1 leading-none">
        <span className="font-display text-xs tracking-wider uppercase text-white">
          Spider-Verse Mix
        </span>
        <span className="text-[10px] font-medium text-verse-cyan mt-0.5">
          {isPlaying ? "Reproduciendo..." : "En pausa"}
        </span>
      </div>

      <div className="h-6 w-px bg-white/15" />

      {/* Controls */}
      <button
        type="button"
        onClick={onTogglePlay}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-miles-red text-white hover:bg-miles-red-bright transition-colors cursor-pointer"
        title={isPlaying ? "Pausar" : "Reproducir"}
        aria-label={isPlaying ? "Pausar canción" : "Reproducir canción"}
      >
        <span className="material-symbols-outlined text-[18px]">
          {isPlaying ? "pause" : "play_arrow"}
        </span>
      </button>

      <button
        type="button"
        onClick={onRestart}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-verse-cyan/50 bg-spider-panel text-verse-cyan hover:bg-verse-cyan hover:text-spider-black transition-colors cursor-pointer"
        title="Reiniciar canción"
        aria-label="Reiniciar canción"
      >
        <span className="material-symbols-outlined text-[18px]">replay</span>
      </button>
    </div>
  );
}
