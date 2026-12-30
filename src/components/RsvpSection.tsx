"use client";

import React, { useState } from "react";
import { SpiderWebCorner } from "./SpiderAssets";

const WHATSAPP_NUMBER = "526623625251";

interface RsvpSectionProps {
  onConfirmed?: () => void;
}

type AttendanceOption = "Sí asistiré" | "No podré asistir";

export default function RsvpSection({ onConfirmed }: RsvpSectionProps) {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<AttendanceOption>("Sí asistiré");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    attendance: AttendanceOption;
    guests: number;
    message: string;
  } | null>(null);

  const buildWhatsAppUrl = (data: {
    name: string;
    attendance: AttendanceOption;
    guests: number;
    message: string;
  }) => {
    const lines = [
      "🕷️ ¡Hola! Confirmo mi respuesta para el cumpleaños de La Nanic:",
      `• Nombre: ${data.name}`,
      `• Asistencia: ${data.attendance === "Sí asistiré" ? "¡Sí, ahí estaré! 🎉" : "No podré asistir"}`,
    ];

    if (data.attendance === "Sí asistiré") {
      lines.push(`• Personas: ${data.guests}`);
    }
    if (data.message.trim()) {
      lines.push(`• Mensaje: ${data.message.trim()}`);
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg("Por favor escribe tu nombre.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    const payload = {
      name: trimmedName,
      attendance,
      guests: attendance === "Sí asistiré" ? guests : 0,
      message: message.trim(),
    };

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !result.ok) {
        setErrorMsg(
          result.error ||
            "No pudimos registrar en la hoja en este momento, pero puedes confirmar por WhatsApp."
        );
        setIsSubmitting(false);
        return;
      }

      setSubmittedData(payload);
      if (payload.attendance === "Sí asistiré") {
        onConfirmed?.();
      }
    } catch {
      setErrorMsg(
        "Hubo un problema de conexión. Intenta nuevamente o confirma directo por WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName("");
    setAttendance("Sí asistiré");
    setGuests(1);
    setMessage("");
    setErrorMsg("");
  };

  return (
    <section id="confirmar" className="scroll-mt-24">
      <div className="comic-panel rounded-2xl p-5 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-0 halftone-dots opacity-20 pointer-events-none" />
        <SpiderWebCorner
          flipX
          className="pointer-events-none absolute top-0 right-0 w-32 h-32 text-miles-red/15"
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <div className="text-center mb-6">
            <span className="font-graffiti text-sm sm:text-base text-verse-cyan">
              Confirma tu lugar
            </span>
            <h2 className="mt-0.5 font-display text-3xl sm:text-4xl uppercase tracking-wider text-white glitch-title-sm">
              Confirmar Asistencia
            </h2>
            <p className="mt-2 text-sm sm:text-base text-comic-muted">
              Avísanos si nos acompañas el <strong className="text-white">09 de Enero</strong> en San Pedro para tener todo listo.
            </p>
          </div>

          {submittedData ? (
            <div className="rounded-2xl border-2 border-verse-cyan/60 bg-spider-black/85 p-5 sm:p-7 text-center shadow-[4px_4px_0_#00e5ff]">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-verse-cyan bg-verse-cyan/15 text-verse-cyan">
                <span className="material-symbols-outlined text-[30px]">check_circle</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-white">
                {submittedData.attendance === "Sí asistiré"
                  ? "¡Confirmación registrada!"
                  : "Gracias por avisarnos"}
              </h3>

              <p className="mt-2 text-sm sm:text-base text-comic-muted">
                {submittedData.attendance === "Sí asistiré" ? (
                  <>
                    <strong className="text-white">{submittedData.name}</strong>, ya quedaste anotado
                    ({submittedData.guests} {submittedData.guests === 1 ? "persona" : "personas"}). ¡Nos vemos en el Spider-Verse!
                  </>
                ) : (
                  <>
                    Gracias por confirmar, <strong className="text-white">{submittedData.name}</strong>. ¡Te extrañaremos en la fiesta!
                  </>
                )}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(submittedData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white bg-[#25D366] px-6 py-3 text-sm font-bold uppercase tracking-wider text-spider-black shadow-[4px_4px_0_#00e5ff] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  <span>Avisar también por WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="spider-btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">person_add</span>
                  <span>Confirmar a alguien más</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
              {/* Name Input */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="rsvp-name"
                  className="text-xs font-bold uppercase tracking-widest text-comic-paper"
                >
                  Tu Nombre *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  maxLength={120}
                  placeholder="Ej. Ana López"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 w-full rounded-xl border-2 border-white/15 bg-spider-black/90 px-4 text-sm sm:text-base text-white placeholder:text-comic-muted/60 outline-none transition-colors focus:border-verse-cyan"
                />
              </div>

              {/* Attendance Toggle */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-comic-paper">
                  ¿Asistirás? *
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttendance("Sí asistiré")}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      attendance === "Sí asistiré"
                        ? "border-white bg-miles-red text-white shadow-[3px_3px_0_#00e5ff]"
                        : "border-white/15 bg-spider-black/75 text-comic-muted hover:border-miles-red/60 hover:text-white"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">celebration</span>
                    <span>Sí asistiré</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAttendance("No podré asistir")}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      attendance === "No podré asistir"
                        ? "border-verse-cyan bg-spider-panel-light text-verse-cyan shadow-[3px_3px_0_#e6192e]"
                        : "border-white/15 bg-spider-black/75 text-comic-muted hover:border-white/35 hover:text-white"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">event_busy</span>
                    <span>No podré ir</span>
                  </button>
                </div>
              </div>

              {/* Guest Count Stepper (only if attending) */}
              {attendance === "Sí asistiré" && (
                <div className="flex items-center justify-between gap-4 rounded-xl border-2 border-white/15 bg-spider-black/80 px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-widest text-white">
                      Número de personas
                    </span>
                    <span className="text-xs text-comic-muted">
                      Incluyéndote a ti
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      disabled={guests <= 1}
                      aria-label="Restar persona"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-verse-cyan/50 bg-spider-panel text-verse-cyan hover:bg-verse-cyan hover:text-spider-black disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">remove</span>
                    </button>

                    <span className="w-7 text-center font-display text-2xl text-white tabular-nums">
                      {guests}
                    </span>

                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(10, g + 1))}
                      disabled={guests >= 10}
                      aria-label="Sumar persona"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-miles-red/70 bg-spider-panel text-miles-red-bright hover:bg-miles-red hover:text-white disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">add</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Optional Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="rsvp-message"
                  className="text-xs font-bold uppercase tracking-widest text-comic-paper"
                >
                  Mensaje para La Nanic <span className="text-comic-muted font-normal">(Opcional)</span>
                </label>
                <textarea
                  id="rsvp-message"
                  rows={2}
                  maxLength={500}
                  placeholder="¡Feliz cumpleaños! Ahí nos vemos..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-none rounded-xl border-2 border-white/15 bg-spider-black/90 p-3.5 text-sm sm:text-base text-white placeholder:text-comic-muted/60 outline-none transition-colors focus:border-verse-cyan"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-miles-red bg-miles-red/15 px-4 py-3 text-xs sm:text-sm text-white">
                  <p>{errorMsg}</p>
                  <a
                    href={buildWhatsAppUrl({
                      name: name.trim() || "Invitado",
                      attendance,
                      guests: attendance === "Sí asistiré" ? guests : 0,
                      message: message.trim(),
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-bold text-verse-cyan underline"
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    <span>Confirmar directo por WhatsApp</span>
                  </a>
                </div>
              )}

              {/* Submit + Direct WhatsApp Row */}
              <div className="mt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="spider-btn-primary flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold uppercase tracking-wider disabled:opacity-60 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {isSubmitting ? "progress_activity" : "how_to_reg"}
                  </span>
                  <span>{isSubmitting ? "Guardando..." : "Confirmar asistencia"}</span>
                </button>

                <a
                  href={buildWhatsAppUrl({
                    name: name.trim() || "Invitado",
                    attendance,
                    guests: attendance === "Sí asistiré" ? guests : 0,
                    message: message.trim(),
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spider-btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider"
                  title="Enviar mensaje por WhatsApp"
                >
                  <span className="material-symbols-outlined text-[19px] text-[#25D366]">chat</span>
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
