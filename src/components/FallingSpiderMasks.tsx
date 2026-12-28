"use client";

import React from "react";

interface MaskParticle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  swayDuration: number;
  initialRotate: number;
  hideOnMobile?: boolean;
}

const MASK_PARTICLES: MaskParticle[] = [
  { id: 1, left: "4%", size: 34, duration: 13, delay: -2, opacity: 0.22, swayDuration: 4.5, initialRotate: -12 },
  { id: 2, left: "12%", size: 46, duration: 17, delay: -9, opacity: 0.17, swayDuration: 5.8, initialRotate: 14 },
  { id: 3, left: "20%", size: 28, duration: 11.5, delay: -5, opacity: 0.24, swayDuration: 4.1, initialRotate: -8, hideOnMobile: true },
  { id: 4, left: "28%", size: 42, duration: 15.5, delay: -12, opacity: 0.18, swayDuration: 5.2, initialRotate: 10 },
  { id: 5, left: "36%", size: 32, duration: 12.5, delay: -3.5, opacity: 0.21, swayDuration: 4.7, initialRotate: -15, hideOnMobile: true },
  { id: 6, left: "44%", size: 50, duration: 18.5, delay: -14, opacity: 0.15, swayDuration: 6.2, initialRotate: 8 },
  { id: 7, left: "52%", size: 30, duration: 12, delay: -7.5, opacity: 0.23, swayDuration: 4.3, initialRotate: -10 },
  { id: 8, left: "60%", size: 44, duration: 16, delay: -1, opacity: 0.18, swayDuration: 5.5, initialRotate: 16, hideOnMobile: true },
  { id: 9, left: "68%", size: 36, duration: 14, delay: -10.5, opacity: 0.2, swayDuration: 4.9, initialRotate: -14 },
  { id: 10, left: "76%", size: 28, duration: 11, delay: -4, opacity: 0.24, swayDuration: 3.9, initialRotate: 12, hideOnMobile: true },
  { id: 11, left: "84%", size: 48, duration: 17.5, delay: -13, opacity: 0.16, swayDuration: 6.0, initialRotate: -9 },
  { id: 12, left: "92%", size: 34, duration: 13.5, delay: -6.5, opacity: 0.22, swayDuration: 4.6, initialRotate: 11 },
  { id: 13, left: "16%", size: 38, duration: 15, delay: -15, opacity: 0.19, swayDuration: 5.1, initialRotate: -6, hideOnMobile: true },
  { id: 14, left: "72%", size: 40, duration: 16.5, delay: -8, opacity: 0.18, swayDuration: 5.4, initialRotate: 13, hideOnMobile: true },
];

function MilesMaskSvg({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.18)}
      viewBox="0 0 80 94"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="drop-shadow-[0_0_8px_rgba(230,25,46,0.45)]"
    >
      {/* Subtle cyan Spider-Verse offset silhouette */}
      <path
        d="M42 5C21 5 10 21 10 43C10 66 25 89 42 91C59 89 74 66 74 43C74 21 63 5 42 5Z"
        fill="#00e5ff"
        opacity="0.22"
      />
      {/* Miles Morales matte black mask base with crimson outline */}
      <path
        d="M40 4C19 4 8 20 8 42C8 65 23 88 40 90C57 88 72 65 72 42C72 20 61 4 40 4Z"
        fill="#101018"
        stroke="#e6192e"
        strokeWidth="2.4"
      />
      {/* Red Spider-Web lines radiating from nose bridge */}
      <g stroke="#e6192e" strokeWidth="1.25" strokeOpacity="0.85" strokeLinecap="round">
        <line x1="40" y1="45" x2="40" y2="5" />
        <line x1="40" y1="45" x2="40" y2="89" />
        <line x1="40" y1="45" x2="18" y2="12" />
        <line x1="40" y1="45" x2="62" y2="12" />
        <line x1="40" y1="45" x2="9" y2="38" />
        <line x1="40" y1="45" x2="71" y2="38" />
        <line x1="40" y1="45" x2="14" y2="66" />
        <line x1="40" y1="45" x2="66" y2="66" />
        {/* Concentric web arcs */}
        <path d="M24 22 Q40 28 56 22" />
        <path d="M16 34 Q40 40 64 34" />
        <path d="M18 60 Q40 54 62 60" />
        <path d="M25 74 Q40 68 55 74" />
      </g>
      {/* Left Spider-Man eye (expressive white lens with bold crimson rim) */}
      <path
        d="M15 35C18 46 26 52 36 49C35 41 26 35 15 35Z"
        fill="#f8f9fa"
        stroke="#e6192e"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Right Spider-Man eye */}
      <path
        d="M65 35C62 46 54 52 44 49C45 41 54 35 65 35Z"
        fill="#f8f9fa"
        stroke="#e6192e"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FallingSpiderMasks({
  className = "fixed inset-0 pointer-events-none overflow-hidden z-[2]",
}: {
  className?: string;
}) {
  return (
    <div className={className} aria-hidden="true">
      {MASK_PARTICLES.map((p) => (
        <div
          key={p.id}
          className={`spider-mask-fall ${p.hideOnMobile ? "hidden sm:block" : ""}`}
          style={{
            left: p.left,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <div
            className="spider-mask-sway"
            style={{
              animationDuration: `${p.swayDuration}s`,
              transform: `rotate(${p.initialRotate}deg)`,
            }}
          >
            <MilesMaskSvg size={p.size} />
          </div>
        </div>
      ))}
    </div>
  );
}
