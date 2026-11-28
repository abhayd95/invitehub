"use client";

/**
 * Original SVG gallery illustrations — palette-matched, no stock photos required.
 * Used when /public/images/<category>/* files are missing.
 */

type ArtProps = {
  scene: string;
  accent: string;
  from: string;
  to: string;
  className?: string;
};

export default function CategoryArt({ scene, accent, from, to, className = "" }: ArtProps) {
  const id = scene.replace(/[^a-z]/gi, "").slice(0, 8) || "art";
  return (
    <svg
      viewBox="0 0 320 400"
      className={`h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="55%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E6C8" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      <rect width="320" height="400" fill={`url(#${id}-bg)`} />
      <ellipse cx="160" cy="150" rx="120" ry="100" fill={`url(#${id}-glow)`} />
      {renderScene(scene, id, accent)}
      {/* Soft vignette */}
      <rect width="320" height="400" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="10" opacity="0.35" rx="4" />
    </svg>
  );
}

function renderScene(scene: string, id: string, accent: string) {
  switch (scene) {
    case "mandap":
    case "arch":
      return (
        <g fill="none" stroke={`url(#${id}-gold)`} strokeWidth="3">
          <path d="M60 320 V160 Q160 40 260 160 V320" />
          <path d="M90 320 V180 Q160 80 230 180 V320" opacity="0.7" />
          <circle cx="160" cy="120" r="8" fill={`url(#${id}-gold)`} stroke="none" />
          <path d="M100 200 Q160 240 220 200" opacity="0.5" />
        </g>
      );
    case "florals":
    case "flowers":
      return (
        <g>
          {[40, 100, 180, 240].map((x, i) => (
            <g key={x} transform={`translate(${x} ${120 + (i % 2) * 40})`}>
              <circle r="18" fill={accent} opacity="0.55" />
              <circle r="8" fill={`url(#${id}-gold)`} />
              <path d={`M0 18 Q10 60 0 90`} stroke={accent} strokeWidth="2" fill="none" opacity="0.6" />
            </g>
          ))}
        </g>
      );
    case "balloons":
    case "balloon":
      return (
        <g>
          {[90, 150, 210].map((x, i) => (
            <g key={x}>
              <ellipse cx={x} cy={140 + i * 8} rx="28" ry="36" fill={accent} opacity={0.7 - i * 0.1} />
              <path d={`M${x} ${176 + i * 8} Q${x + 6} 260 ${x - 4} 300`} stroke={accent} strokeWidth="1.5" fill="none" opacity="0.5" />
            </g>
          ))}
        </g>
      );
    case "diya":
    case "candles":
      return (
        <g>
          <ellipse cx="160" cy="280" rx="50" ry="14" fill={accent} opacity="0.35" />
          <ellipse cx="160" cy="260" rx="40" ry="18" fill={`url(#${id}-gold)`} opacity="0.85" />
          <path d="M160 200 Q150 230 160 250 Q170 230 160 200" fill="#FBBF24" opacity="0.9" />
          <circle cx="160" cy="198" r="6" fill="#FEF3C7" />
        </g>
      );
    case "disco":
    case "neon":
    case "lights":
      return (
        <g>
          <circle cx="160" cy="150" r="48" fill={`url(#${id}-gold)`} opacity="0.9" />
          {[0, 45, 90, 135].map((a) => (
            <line
              key={a}
              x1="160"
              y1="150"
              x2={160 + Math.cos((a * Math.PI) / 180) * 90}
              y2={150 + Math.sin((a * Math.PI) / 180) * 90}
              stroke={accent}
              strokeWidth="2"
              opacity="0.55"
            />
          ))}
          <rect x="40" y="260" width="240" height="10" rx="4" fill={accent} opacity="0.4" />
        </g>
      );
    case "skyline":
      return (
        <g fill={accent} opacity="0.55">
          <rect x="40" y="180" width="40" height="140" />
          <rect x="90" y="140" width="50" height="180" />
          <rect x="150" y="160" width="45" height="160" />
          <rect x="205" y="120" width="55" height="200" />
          <rect x="50" y="200" width="8" height="8" fill={`url(#${id}-gold)`} />
          <rect x="100" y="160" width="8" height="8" fill={`url(#${id}-gold)`} />
          <rect x="220" y="140" width="8" height="8" fill={`url(#${id}-gold)`} />
        </g>
      );
    case "rangoli":
    case "mandala":
      return (
        <g fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2">
          <circle cx="160" cy="200" r="70" />
          <circle cx="160" cy="200" r="45" opacity="0.7" />
          <circle cx="160" cy="200" r="20" fill={accent} stroke="none" opacity="0.5" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle
              key={a}
              cx={160 + Math.cos((a * Math.PI) / 180) * 55}
              cy={200 + Math.sin((a * Math.PI) / 180) * 55}
              r="10"
              fill={accent}
              stroke="none"
              opacity="0.45"
            />
          ))}
        </g>
      );
    case "rings":
    case "hearts":
      return (
        <g fill="none" stroke={`url(#${id}-gold)`} strokeWidth="5">
          <circle cx="135" cy="190" r="42" />
          <circle cx="185" cy="190" r="42" />
          <path d="M160 230 C140 250 120 240 160 280 C200 240 180 250 160 230" fill={accent} stroke="none" opacity="0.55" />
        </g>
      );
    case "cake":
    case "gift":
      return (
        <g>
          <rect x="100" y="200" width="120" height="90" rx="8" fill={accent} opacity="0.65" />
          <rect x="100" y="180" width="120" height="28" fill={`url(#${id}-gold)`} opacity="0.85" />
          <rect x="155" y="180" width="10" height="110" fill={`url(#${id}-gold)`} />
          <path d="M160 160 Q140 140 150 180 M160 160 Q180 140 170 180" stroke={accent} strokeWidth="3" fill="none" />
        </g>
      );
    case "lanterns":
    case "moon":
      return (
        <g>
          <circle cx="200" cy="120" r="36" fill={`url(#${id}-gold)`} opacity="0.85" />
          <circle cx="218" cy="108" r="26" fill="#1a1218" opacity="0.35" />
          {[90, 140, 190].map((x, i) => (
            <g key={x} transform={`translate(${x} ${200 + i * 12})`}>
              <rect x="-14" y="0" width="28" height="40" rx="6" fill={accent} opacity="0.6" />
              <line x1="0" y1="-20" x2="0" y2="0" stroke={accent} strokeWidth="1.5" />
            </g>
          ))}
        </g>
      );
    case "mobile":
    case "clouds":
      return (
        <g>
          <ellipse cx="110" cy="140" rx="40" ry="22" fill="#fff" opacity="0.55" />
          <ellipse cx="200" cy="160" rx="50" ry="26" fill="#fff" opacity="0.45" />
          <circle cx="160" cy="240" r="36" fill={accent} opacity="0.5" />
          <line x1="160" y1="120" x2="160" y2="204" stroke={`url(#${id}-gold)`} strokeWidth="2" />
          <circle cx="120" cy="260" r="14" fill={`url(#${id}-gold)`} opacity="0.7" />
          <circle cx="200" cy="255" r="14" fill={`url(#${id}-gold)`} opacity="0.7" />
        </g>
      );
    case "confetti":
    case "bunting":
    case "sparkle":
    case "sparklers":
    case "stars":
      return (
        <g fill={`url(#${id}-gold)`}>
          {[[60, 100], [120, 80], [180, 110], [240, 90], [90, 180], [210, 200], [150, 250]].map(([x, y], i) => (
            <path
              key={i}
              d={`M${x} ${y} l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z`}
              opacity={0.5 + (i % 3) * 0.15}
            />
          ))}
        </g>
      );
    case "home":
    case "door":
      return (
        <g>
          <path d="M80 280 V180 L160 120 L240 180 V280 Z" fill={accent} opacity="0.45" stroke={`url(#${id}-gold)`} strokeWidth="3" />
          <rect x="140" y="210" width="40" height="70" rx="4" fill={`url(#${id}-gold)`} opacity="0.8" />
        </g>
      );
    default:
      return (
        <g fill={`url(#${id}-gold)`} opacity="0.7">
          <circle cx="160" cy="200" r="50" />
          <path d="M160 140 l10 30 32 4 -24 22 6 32 -24 -16 -24 16 6 -32 -24 -22 32 -4 z" />
        </g>
      );
  }
}
