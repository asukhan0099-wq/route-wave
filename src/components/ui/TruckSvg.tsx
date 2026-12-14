import React from "react";

/**
 * Hand-drawn side-profile cargo truck (brand blue + gold).
 * Wheels spin via the `.rw-wheel` CSS animation; the whole truck
 * bobs gently via `.rw-truck-bob` when `bob` is set.
 */
export function TruckSvg({
  className = "",
  bob = false,
  flip = false,
}: {
  className?: string;
  bob?: boolean;
  flip?: boolean;
}) {
  const wheel = (cx: number) => (
    <g className="rw-wheel" key={cx}>
      <circle cx={cx} cy="86" r="13" fill="#0b1526" stroke="#334155" strokeWidth="2" />
      <circle cx={cx} cy="86" r="6.5" fill="#1e3a5f" stroke="#d4a233" strokeWidth="1.6" />
      {[0, 60, 120].map((a) => (
        <line
          key={a}
          x1={cx - 5.5}
          y1="86"
          x2={cx + 5.5}
          y2="86"
          stroke="#93c5fd"
          strokeWidth="1.8"
          transform={`rotate(${a} ${cx} 86)`}
        />
      ))}
      <circle cx={cx} cy="86" r="1.8" fill="#f5b93f" />
    </g>
  );

  return (
    <svg
      viewBox="0 0 220 104"
      role="img"
      aria-hidden="true"
      className={`${bob ? "rw-truck-bob" : ""} ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        <linearGradient id="rw-cargo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1d6fe0" />
          <stop offset="55%" stopColor="#0047b7" />
          <stop offset="100%" stopColor="#062a63" />
        </linearGradient>
        <linearGradient id="rw-cab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f83ec" />
          <stop offset="100%" stopColor="#073a7d" />
        </linearGradient>
        <linearGradient id="rw-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f7c948" />
          <stop offset="100%" stopColor="#c29227" />
        </linearGradient>
      </defs>

      {/* speed lines */}
      <g stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" opacity="0.55">
        <line x1="2" y1="34" x2="20" y2="34" />
        <line x1="0" y1="50" x2="24" y2="50" />
        <line x1="4" y1="66" x2="18" y2="66" />
      </g>

      {/* cargo box */}
      <rect x="26" y="14" width="112" height="58" rx="5" fill="url(#rw-cargo)" stroke="#60a5fa" strokeWidth="1.4" />
      <rect x="26" y="14" width="112" height="10" rx="5" fill="#ffffff" opacity="0.14" />
      {/* gold wave stripe on the box, echoing the logo */}
      <path d="M26 58 Q 62 40 96 54 T 138 50 L138 64 Q 100 72 66 62 T 26 68 Z" fill="url(#rw-gold)" opacity="0.95" />
      {/* box panel lines */}
      <g stroke="#0a2c5c" strokeWidth="1.6" opacity="0.65">
        <line x1="54" y1="18" x2="54" y2="68" />
        <line x1="82" y1="18" x2="82" y2="68" />
        <line x1="110" y1="18" x2="110" y2="68" />
      </g>

      {/* chassis */}
      <rect x="22" y="72" width="176" height="7" rx="3" fill="#132c4d" />

      {/* cab */}
      <path
        d="M142 72 L142 34 Q142 28 148 28 L168 28 Q174 28 178 34 L192 52 Q196 57 196 63 L196 72 Z"
        fill="url(#rw-cab)"
        stroke="#60a5fa"
        strokeWidth="1.4"
      />
      {/* windshield + side window */}
      <path d="M170 33 L176 33 Q179 33 181 37 L190 50 L170 50 Z" fill="#bae6fd" opacity="0.92" />
      <rect x="147" y="33" width="18" height="17" rx="2" fill="#bae6fd" opacity="0.85" />
      {/* gold cab stripe + door line */}
      <path d="M142 62 Q 168 54 196 60 L196 68 Q 168 64 142 68 Z" fill="url(#rw-gold)" />
      <rect x="146" y="30" width="24" height="40" rx="3" fill="none" stroke="#0a2c5c" strokeWidth="1.4" opacity="0.6" />
      {/* headlight with glow */}
      <circle cx="194" cy="64" r="3.2" fill="#fde68a" />
      <circle cx="194" cy="64" r="7" fill="#f5b93f" opacity="0.28" />
      {/* exhaust */}
      <rect x="138" y="40" width="4" height="32" rx="2" fill="#475569" />

      {wheel(52)}
      {wheel(82)}
      {wheel(172)}
    </svg>
  );
}
