"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Confetti from "react-confetti";
import EnvelopeWrapper from "../components/EnvelopeWrapper";
import AudioPlayer from "../components/AudioPlayer";
import FallingSpiderMasks from "../components/FallingSpiderMasks";
import RsvpSection from "../components/RsvpSection";
import {
  MilesSpiderEmblem,
  SpiderGiftEnvelopeIcon,
  SpiderWebCorner,
} from "../components/SpiderAssets";

const MAPS_URL = "https://maps.app.goo.gl/73oXbN4RDLGcXmbB7";
const emptySubscribe = () => () => {};

function getNextBirthdayTarget(): { date: Date; year: number } {
  const now = new Date();
  // Target: January 9 at 11:00 AM local time (month is 0-indexed: 0 = Jan)
  let targetYear = now.getFullYear();
  let candidate = new Date(targetYear, 0, 9, 11, 0, 0);
  // If we're past Jan 9 23:59 of the current year, point to next year's Jan 9
  const endOfEventDay = new Date(targetYear, 0, 9, 23, 59, 59);
  if (now.getTime() > endOfEventDay.getTime()) {
    targetYear += 1;
    candidate = new Date(targetYear, 0, 9, 11, 0, 0);
  }
  return { date: candidate, year: targetYear };
}

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [webBurstCount, setWebBurstCount] = useState(0);
  const [eventYear, setEventYear] = useState(2027);
  const [isEventToday, setIsEventToday] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    mins: "00",
    secs: "00",
  });

  useEffect(() => {
    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    const rafId = window.requestAnimationFrame(updateViewport);
    window.addEventListener("resize", updateViewport);

    const { date: targetDateObj, year } = getNextBirthdayTarget();
    const targetTimestamp = targetDateObj.getTime();

    const updateCountdown = () => {
      const now = new Date();
      const distance = targetTimestamp - now.getTime();
      setEventYear(year);

      if (distance <= 0) {
        setIsEventToday(true);
        setTimeLeft({ days: "00", hours: "00", mins: "00", secs: "00" });
        return;
      }

      setIsEventToday(false);
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        mins: String(minutes).padStart(2, "0"),
        secs: String(seconds).padStart(2, "0"),
      });
    };

    const initialTimer = window.setTimeout(updateCountdown, 0);
    const interval = window.setInterval(updateCountdown, 1000);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  // Starts song synchronously inside the user's envelope tap so mobile Safari/Chrome allow playback
  const handleEnvelopeClick = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.85;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, []);

  const handleEnvelopeOpenComplete = useCallback(() => {
    setIsEnvelopeOpened(true);
    setShowConfetti(true);
    setConfettiKey((prev) => prev + 1);
  }, []);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [isPlaying]);

  const handleRestartAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  const handleTriggerCelebration = () => {
    setShowConfetti(true);
    setConfettiKey((prev) => prev + 1);
    setWebBurstCount((prev) => prev + 1);
  };

  const handleCopyLocation = async () => {
    try {
      await navigator.clipboard.writeText(MAPS_URL);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      window.open(MAPS_URL, "_blank", "noopener,noreferrer");
    }
  };

  const handleAddToCalendar = () => {
    const startStr = `${eventYear}0109T110000`;
    const endStr = `${eventYear}0109T180000`;
    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Spider-Verse Birthday//La Nanic//ES",
      "BEGIN:VEVENT",
      `DTSTART:${startStr}`,
      `DTEND:${endStr}`,
      "SUMMARY:Cumpleaños de La Nanic 🕷️🎉",
      `DESCRIPTION:¡Acompáñanos a celebrar el cumpleaños de la nanic con temática Spider-Man: Miles Morales! Mesa de regalos: Sobrecito. Ubicación: ${MAPS_URL}`,
      "LOCATION:San Pedro",
      `URL:${MAPS_URL}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cumpleanos-la-nanic.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Persistent audio element mounted at root so click-to-play works seamlessly on mobile & desktop */}
      <audio
        ref={audioRef}
        src="/song.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <EnvelopeWrapper
        onEnvelopeClick={handleEnvelopeClick}
        onOpenComplete={handleEnvelopeOpenComplete}
      >
        <div className="relative min-h-full w-full spider-card-bg text-comic-paper overflow-x-hidden">
          {/* Continuous Falling Spider-Man Masks Background */}
          <FallingSpiderMasks className="fixed inset-0 pointer-events-none overflow-hidden z-[1]" />

          {/* Decorative Corner Spider Webs */}
          <SpiderWebCorner className="pointer-events-none fixed top-14 left-0 w-28 h-28 sm:w-44 sm:h-44 text-white/[0.07] z-0" />
          <SpiderWebCorner
            flipX
            className="pointer-events-none fixed top-14 right-0 w-28 h-28 sm:w-44 sm:h-44 text-miles-red/20 z-0"
          />

          {/* Sticky Miles Morales Navigation Header */}
          <header className="sticky top-0 z-40 w-full border-b-2 border-miles-red/60 bg-spider-black/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 sm:h-[72px] max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
              <a href="#inicio" className="flex items-center gap-2.5 sm:gap-3 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-miles-red/80 bg-spider-panel shadow-[2px_2px_0_#00e5ff] transition-transform group-hover:scale-105">
                  <MilesSpiderEmblem className="h-7 w-7" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-display text-base sm:text-lg uppercase tracking-wider text-white">
                    La Nanic
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-miles-red-bright mt-0.5">
                    Spider-Verse Edition
                  </span>
                </div>
              </a>

              <nav className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-comic-muted">
                <a href="#detalles" className="hover:text-verse-cyan transition-colors">
                  Detalles
                </a>
                <a href="#ubicacion" className="hover:text-miles-red-bright transition-colors">
                  San Pedro
                </a>
                <a href="#sobrecito" className="hover:text-venom-gold transition-colors">
                  Sobrecito
                </a>
                <a href="#confirmar" className="hover:text-verse-cyan transition-colors">
                  Confirmar
                </a>
              </nav>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-verse-cyan/40 bg-spider-panel px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-verse-cyan">
                  <span className="h-1.5 w-1.5 rounded-full bg-miles-red-bright animate-pulse" />
                  <span>09 Ene • 11 AM</span>
                </span>
              </div>
            </div>
          </header>

          {/* Main Responsive Invitation Body */}
          <main id="inicio" className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-12 sm:pb-16 flex flex-col gap-10 sm:gap-14">
            {/* =====================================================
                1. HERO SECTION — SPIDER-VERSE COMIC COVER
               ===================================================== */}
            <section className="relative flex flex-col items-center text-center">
              {/* Top Graffiti Badge */}
              <div className="inline-flex items-center justify-center rounded-full border border-miles-red bg-miles-red/15 px-5 py-1.5 shadow-[3px_3px_0_#00e5ff] mb-5">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-white">
                  ¡Estás invitado a mi cumpleaños!
                </span>
              </div>

              <p className="font-graffiti text-lg sm:text-2xl text-verse-cyan -rotate-2 mb-2">
                ¡Salta al Spider-Verse para celebrar a!
              </p>

              {/* Celebrant Name */}
              <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase tracking-wide text-white leading-[1.02] glitch-title max-w-4xl">
                La Nanic
              </h1>

              <p className="mt-4 max-w-2xl text-sm sm:text-base md:text-lg text-comic-muted leading-relaxed px-2">
                Una aventura épica al estilo <strong className="text-white">Spider-Man: Miles Morales</strong> te espera.
                Acompáñanos a festejar este día tan especial lleno de música, alegría y mucha energía arácnida.
              </p>

              {/* Hero Comic Artwork Frame — Clean unobstructed artwork + integrated top/bottom comic strips */}
              <div className="relative mt-6 sm:mt-9 w-full overflow-hidden rounded-2xl border-2 border-white/20 bg-spider-panel shadow-[4px_4px_0_#e6192e,-3px_-3px_0_#00e5ff] sm:shadow-[7px_7px_0_#e6192e,-4px_-4px_0_#00e5ff]">
                {/* Top Comic Issue Header Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-white/15 bg-spider-black/95 px-3.5 py-2 sm:px-5 sm:py-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <MilesSpiderEmblem className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" />
                    <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.16em] text-verse-cyan">
                      Edición Especial
                    </span>
                    <span className="hidden sm:inline text-white/30">•</span>
                    <span className="font-display text-xs sm:text-sm uppercase tracking-wider text-white truncate">
                      Tierra-1610
                    </span>
                  </div>
                  <span className="font-graffiti text-xs sm:text-sm text-venom-gold -rotate-2 shrink-0">
                    #SpiderBirthday
                  </span>
                </div>

                {/* Unobstructed 16:9 Artwork */}
                <div className="relative aspect-video w-full overflow-hidden bg-spider-black">
                  <Image
                    src="/assets/miles-hero-new.jpeg"
                    alt="La Nanic saltando en una escena nocturna estilo Spider-Verse de Brooklyn con telarañas de neón"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Bottom Integrated Event Strip (Mobile & Desktop balanced 3-column bar) */}
                <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/15 bg-spider-black/95">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 py-2.5 sm:py-3">
                    <span className="material-symbols-outlined text-[18px] text-miles-red-bright">
                      calendar_month
                    </span>
                    <span className="text-[11px] sm:text-sm font-bold uppercase tracking-wide text-white leading-tight">
                      09 de Enero
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 py-2.5 sm:py-3">
                    <span className="material-symbols-outlined text-[18px] text-verse-cyan">
                      schedule
                    </span>
                    <span className="text-[11px] sm:text-sm font-bold uppercase tracking-wide text-verse-cyan leading-tight">
                      11:00 AM
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 py-2.5 sm:py-3">
                    <span className="material-symbols-outlined text-[18px] text-verse-magenta">
                      location_on
                    </span>
                    <span className="text-[11px] sm:text-sm font-bold uppercase tracking-wide text-white leading-tight">
                      San Pedro
                    </span>
                  </div>
                </div>
              </div>

              {/* Countdown Timer Card */}
              <div className="mt-7 sm:mt-9 w-full max-w-2xl comic-panel rounded-2xl p-4 sm:p-6 relative overflow-hidden">
                <div className="absolute inset-0 halftone-dots opacity-20 pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="material-symbols-outlined text-miles-red-bright text-[20px]">
                      timer
                    </span>
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-verse-cyan">
                      {isEventToday
                        ? "¡Hoy es el gran día de la misión!"
                        : "Cuenta regresiva para el cumpleaños"}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 sm:gap-4">
                    {[
                      { label: "Días", value: isMounted ? timeLeft.days : "00", accent: "text-white border-miles-red/70" },
                      { label: "Horas", value: isMounted ? timeLeft.hours : "00", accent: "text-verse-cyan border-verse-cyan/60" },
                      { label: "Min", value: isMounted ? timeLeft.mins : "00", accent: "text-verse-magenta border-verse-magenta/60" },
                      { label: "Seg", value: isMounted ? timeLeft.secs : "00", accent: "text-venom-gold border-venom-gold/60" },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className={`flex flex-col items-center justify-center rounded-xl border bg-spider-black/85 py-3 sm:py-4 px-1.5 ${unit.accent}`}
                      >
                        <span className="font-display text-2xl sm:text-4xl md:text-5xl leading-none tabular-nums">
                          {unit.value}
                        </span>
                        <span className="mt-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-comic-muted">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hero Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spider-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold uppercase tracking-wider"
                >
                  <span className="material-symbols-outlined text-[20px]">location_on</span>
                  <span>Cómo llegar a la fiesta</span>
                </a>
                <button
                  type="button"
                  onClick={handleAddToCalendar}
                  className="spider-btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px] text-verse-cyan">event_available</span>
                  <span>Agregar al Calendario</span>
                </button>
              </div>
            </section>

            {/* =====================================================
                2. DETALLES DE LA MISIÓN (FECHA, HORA, LUGAR)
               ===================================================== */}
            <section id="detalles" className="scroll-mt-24 flex flex-col gap-5 sm:gap-6">
              <div className="text-center">
                <span className="font-graffiti text-sm sm:text-base text-miles-red-bright">
                  Datos Clave
                </span>
                <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wider text-white glitch-title-sm mt-0.5">
                  Detalles de la Misión
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Card 1: Fecha */}
                <div className="comic-panel rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-miles-red bg-miles-red/20 text-miles-red-bright shadow-[3px_3px_0_#00e5ff]">
                    <span className="material-symbols-outlined text-[28px]">calendar_month</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-comic-muted">
                    ¿Cuándo?
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    09 de Enero
                  </h3>
                  <p className="mt-1.5 text-sm text-comic-muted">
                    ¡Apunta la fecha para no perderte esta gran celebración!
                  </p>
                </div>

                {/* Card 2: Hora */}
                <div className="comic-panel-cyan rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-verse-cyan bg-verse-cyan/15 text-verse-cyan shadow-[3px_3px_0_#e6192e]">
                    <span className="material-symbols-outlined text-[28px]">schedule</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-comic-muted">
                    ¿A qué hora?
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl uppercase tracking-wide text-verse-cyan">
                    Desde las 11:00 AM
                  </h3>
                  <p className="mt-1.5 text-sm text-comic-muted">
                    Te esperamos a partir de las 11:00 AM para celebrar juntos.
                  </p>
                </div>

                {/* Card 3: Lugar */}
                <div className="comic-panel-magenta rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-verse-magenta bg-verse-magenta/15 text-verse-magenta shadow-[3px_3px_0_#ffd600]">
                    <span className="material-symbols-outlined text-[28px]">location_on</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-comic-muted">
                    ¿Dónde?
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    San Pedro
                  </h3>
                  <p className="mt-1.5 text-sm text-comic-muted">
                    Consulta la ubicación exacta directo en Google Maps.
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-verse-cyan hover:text-white transition-colors"
                  >
                    <span>Abrir mapa</span>
                    <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                  </a>
                </div>
              </div>
            </section>

            {/* =====================================================
                3. UBICACIÓN DESTACADA — SAN PEDRO (GOOGLE MAPS)
               ===================================================== */}
            <section id="ubicacion" className="scroll-mt-24">
              <div className="comic-panel-cyan rounded-2xl p-6 sm:p-8 relative overflow-hidden">
                <SpiderWebCorner
                  flipX
                  className="pointer-events-none absolute top-0 right-0 w-36 h-36 text-verse-cyan/15"
                />
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  {/* Left Radar Graphic */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-full border-2 border-dashed border-verse-cyan/60 bg-spider-black/80 shadow-[0_0_35px_rgba(0,229,255,0.2)]">
                      <div className="absolute inset-3 rounded-full border border-miles-red/50 animate-ping [animation-duration:3s]" />
                      <div className="relative flex flex-col items-center">
                        <span className="material-symbols-outlined text-[46px] text-miles-red-bright drop-shadow-[0_0_12px_rgba(230,25,46,0.75)]">
                          location_on
                        </span>
                        <span className="mt-1 font-display text-sm uppercase tracking-widest text-white">
                          San Pedro
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Coordinates & Map Actions */}
                  <div className="md:col-span-8 flex flex-col items-center md:items-start text-center md:text-left">
                    <p className="text-sm sm:text-base text-comic-muted max-w-xl leading-relaxed">
                      Usa el botón de abajo para abrir la ruta exacta en Google Maps y llegar directo al festejo de{" "}
                      <strong className="text-white">la nanic</strong> el{" "}
                      <strong className="text-verse-cyan">09 de Enero a partir de las 11:00 AM</strong>.
                    </p>

                    <div className="mt-5 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                      <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="spider-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-wider"
                      >
                        <span className="material-symbols-outlined text-[19px]">map</span>
                        <span>Abrir en Google Maps</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyLocation}
                        className="spider-btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold uppercase tracking-wider cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px] text-verse-cyan">
                          {copiedLink ? "check" : "content_copy"}
                        </span>
                        <span>{copiedLink ? "¡Enlace copiado!" : "Copiar ubicación"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* =====================================================
                4. MESA DE REGALOS — SOBRECITO
               ===================================================== */}
            <section id="sobrecito" className="scroll-mt-24">
              <div className="comic-panel-gold rounded-2xl p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute inset-0 halftone-dots opacity-15 pointer-events-none" />
                <SpiderWebCorner
                  flipY
                  className="pointer-events-none absolute bottom-0 left-0 w-32 h-32 text-venom-gold/15"
                />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 sm:gap-8 text-center md:text-left">
                  <div className="flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center rounded-2xl border-2 border-venom-gold/70 bg-spider-black/90 shadow-[5px_5px_0_#e6192e]">
                    <SpiderGiftEnvelopeIcon className="h-18 w-18 sm:h-20 sm:w-20" />
                  </div>

                  <div className="flex flex-col items-center md:items-start">
                    <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wider text-white">
                      Modalidad: <span className="text-venom-gold">Sobrecito</span>
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-comic-muted leading-relaxed max-w-2xl">
                      Tu compañía y tus buenos deseos son el mejor regalo en todo el multiverso.
                      Si deseas tener un detalle con <strong className="text-white">la nanic</strong>,
                      la mesa de regalos será de <strong className="text-venom-gold">sobrecito</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* =====================================================
                5. CONFIRMACIÓN DE ASISTENCIA (GOOGLE SHEETS + WHATSAPP)
               ===================================================== */}
            <RsvpSection onConfirmed={handleTriggerCelebration} />

            {/* =====================================================
                6. CELEBRACIÓN INTERACTIVA SPIDER-VERSE
               ===================================================== */}
            <section className="comic-panel rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 halftone-dots opacity-20 pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center">
                <MilesSpiderEmblem className="h-14 w-14 sm:h-16 sm:w-16 mb-3" />
                <span className="font-graffiti text-base sm:text-xl text-verse-cyan -rotate-1">
                  ¡Activa tu sentido arácnido!
                </span>
                <h2 className="mt-1 font-display text-2xl sm:text-4xl uppercase tracking-wider text-white">
                  ¡No faltes a esta gran fiesta!
                </h2>
                <p className="mt-2 max-w-xl text-sm sm:text-base text-comic-muted">
                  Ven listo para celebrar, reír y pasar un día increíble junto a{" "}
                  <strong className="text-white">la nanic</strong>.
                </p>

                <button
                  type="button"
                  onClick={handleTriggerCelebration}
                  className="spider-btn-primary mt-5 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-widest cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[19px]">celebration</span>
                  <span>¡Lanzar confeti Spider-Verse!</span>
                </button>

                {webBurstCount > 0 && (
                  <p className="mt-3 font-graffiti text-sm sm:text-base text-venom-gold animate-pulse">
                    ¡THWIP! ¡Feliz Cumpleaños, La Nanic! ({webBurstCount}x)
                  </p>
                )}
              </div>
            </section>
          </main>

          {/* Footer with safe bottom padding so floating AudioPlayer never overlaps on mobile */}
          <footer className="relative z-10 border-t-2 border-miles-red/50 bg-spider-black/90 pt-8 pb-28 sm:pb-20">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-10 bg-miles-red/60" />
                <MilesSpiderEmblem className="h-9 w-9" />
                <span className="h-px w-10 bg-verse-cyan/60" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wider text-white">
                La Nanic
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-comic-muted">
                09 de Enero • A partir de las 11:00 AM • San Pedro • Mesa de Regalos: Sobrecito
              </p>
              <p className="mt-3 font-graffiti text-xs sm:text-sm text-miles-red-bright">
                ¡Te esperamos en el Spider-Verse!
              </p>
            </div>
          </footer>
        </div>
      </EnvelopeWrapper>

      {/* Miles Morales Spider-Verse Confetti Burst */}
      {showConfetti && isMounted && viewport.width > 0 && (
        <div className="fixed inset-0 pointer-events-none z-[9990]">
          <Confetti
            key={confettiKey}
            width={viewport.width}
            height={viewport.height}
            colors={["#e6192e", "#ff2a3c", "#00e5ff", "#ff2a85", "#ffd600", "#ffffff"]}
            numberOfPieces={180}
            recycle={false}
            gravity={0.14}
            onConfettiComplete={() => setShowConfetti(false)}
          />
        </div>
      )}

      {/* Floating Spider-Verse Audio Player for /song.mp3 */}
      <AudioPlayer
        visible={isEnvelopeOpened}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onRestart={handleRestartAudio}
      />
    </>
  );
}
