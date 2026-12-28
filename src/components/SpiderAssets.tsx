import React from "react";

export function MilesSpiderEmblem({
  className = "w-12 h-12",
  glitch = true,
}: {
  className?: string;
  glitch?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Subtle Spider-Verse cyan chromatic shadow */}
      {glitch && (
        <g
          transform="translate(3, 2)"
          stroke="#00e5ff"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        >
          <polygon points="60,26 67,39 60,46 53,39" fill="#00e5ff" stroke="none" />
          <polygon points="60,46 70,62 60,92 50,62" fill="#00e5ff" stroke="none" />
          <path d="M53 42 L31 20 L19 33" />
          <path d="M67 42 L89 20 L101 33" />
          <path d="M50 51 L24 44 L14 61" />
          <path d="M70 51 L96 44 L106 61" />
          <path d="M51 60 L26 73 L21 94" />
          <path d="M69 60 L94 73 L99 94" />
          <path d="M54 68 L39 87 L41 104" />
          <path d="M66 68 L81 87 L79 104" />
        </g>
      )}

      {/* Spray-paint splatters around the emblem */}
      <circle cx="24" cy="18" r="2.2" fill="#ff2a3c" opacity="0.85" />
      <circle cx="98" cy="23" r="1.8" fill="#00e5ff" opacity="0.85" />
      <circle cx="105" cy="79" r="2.5" fill="#e6192e" opacity="0.75" />
      <circle cx="16" cy="82" r="2" fill="#ff2a85" opacity="0.8" />
      <circle cx="60" cy="108" r="2.2" fill="#e6192e" opacity="0.85" />

      {/* Miles Morales sharp-angled crimson spider */}
      <g
        stroke="#ff2a3c"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Head */}
        <polygon points="60,26 67,39 60,46 53,39" fill="#e6192e" stroke="#ff2a3c" strokeWidth="1.8" />
        {/* Sharp graffiti abdomen + spray drip */}
        <polygon points="60,46 70,62 60,92 50,62" fill="#e6192e" stroke="#ff2a3c" strokeWidth="1.8" />
        <path d="M60 91 L60 101" stroke="#e6192e" strokeWidth="2.8" />

        {/* 8 angular Spider-Verse legs */}
        <path d="M53 42 L31 20 L19 33" />
        <path d="M67 42 L89 20 L101 33" />
        <path d="M50 51 L24 44 L14 61" />
        <path d="M70 51 L96 44 L106 61" />
        <path d="M51 60 L26 73 L21 94" />
        <path d="M69 60 L94 73 L99 94" />
        <path d="M54 68 L39 87 L41 104" />
        <path d="M66 68 L81 87 L79 104" />
      </g>
    </svg>
  );
}

export function SpiderWebCorner({
  className = "w-24 h-24",
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        {/* Radial spokes */}
        <line x1="0" y1="0" x2="120" y2="0" />
        <line x1="0" y1="0" x2="112" y2="38" />
        <line x1="0" y1="0" x2="92" y2="76" />
        <line x1="0" y1="0" x2="58" y2="104" />
        <line x1="0" y1="0" x2="18" y2="118" />
        <line x1="0" y1="0" x2="0" y2="120" />

        {/* Concentric scalloped web rings */}
        <path d="M26 0 Q22 10 24 8 Q18 17 20 16 Q11 23 13 22 Q4 26 4 25 L0 26" />
        <path d="M52 0 Q45 17 48 16 Q38 32 40 33 Q24 44 25 46 Q9 51 8 51 L0 52" />
        <path d="M80 0 Q68 25 74 25 Q57 48 61 50 Q38 66 39 70 Q15 78 12 79 L0 80" />
        <path d="M108 0 Q92 33 100 34 Q78 64 83 68 Q52 88 53 94 Q20 105 16 106 L0 108" />
      </g>
    </svg>
  );
}

export function SpiderGiftEnvelopeIcon({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Cyan comic offset */}
      <rect x="11" y="21" width="60" height="42" rx="6" fill="#00e5ff" opacity="0.35" />
      {/* Main matte black envelope */}
      <rect x="8" y="18" width="60" height="42" rx="6" fill="#151521" stroke="#e6192e" strokeWidth="2.5" />
      {/* Flap lines */}
      <path d="M10 20 L38 42 L66 20" stroke="#ff2a3c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 58 L29 41" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" />
      <path d="M66 58 L47 41" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" />
      {/* Red Spider Seal */}
      <circle cx="38" cy="40" r="8.5" fill="#e6192e" stroke="#0a0a0f" strokeWidth="2" />
      <circle cx="38" cy="40" r="3" fill="#0a0a0f" />
      <path d="M33 36 L38 40 L43 36 M32 40 L44 40 M33 44 L38 40 L43 44" stroke="#0a0a0f" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
