"use client";

import type { Design } from "@/data/designs";
import { PreviewIcon } from "@/lib/icons";
import { getDesignIcon, hasDevanagari, useScriptForGreeting } from "@/lib/design-theme";

interface InvitePreviewProps {
  design: Design;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Stronger visual weight for catalog thumbs (avoids “blank” light cards) */
  dense?: boolean;
  overrideLines?: Partial<Design["previewLines"]> & { venue?: string; date?: string };
}

function isLightHex(hex: string): boolean {
  const h = hex.replace("#", "").trim();
  if (h.length < 6) return false;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return false;
  return (r * 299 + g * 587 + b * 114) / 1000 > 210;
}

const borderClasses: Record<string, string> = {
  ornate: "border-[3px] border-double",
  double: "border-4 border-double",
  dashed: "border-2 border-dashed",
  solid: "border-2",
  none: "border-0",
  lace: "border-2 border-dotted",
};

/**
 * CSS-only invitation card preview.
 * Icon follows category; script font only for short mixed-case Latin greetings.
 */
export default function InvitePreview({
  design,
  size = "md",
  className = "",
  dense = false,
  overrideLines,
}: InvitePreviewProps) {
  const { theme } = design;
  const lines = { ...design.previewLines, ...overrideLines };
  const icon = getDesignIcon(design);
  const scriptOk = useScriptForGreeting(lines.greeting);
  const namesDev = hasDevanagari(lines.names);
  const greetDev = hasDevanagari(lines.greeting);
  const lightBg =
    isLightHex(theme.gradientFrom) || isLightHex(theme.gradientTo) || isLightHex(theme.gradientVia ?? "");

  const heights = {
    sm: "aspect-[4/5] h-auto min-h-0",
    md: "h-64",
    lg: "h-[420px] md:h-[520px]",
  };
  const padding = {
    sm: dense ? "px-3 py-4" : "p-4",
    md: "p-5",
    lg: "p-8 md:p-12",
  };
  const iconSize = {
    sm: dense ? "w-8 h-8" : "w-6 h-6",
    md: "w-7 h-7",
    lg: "w-10 h-10",
  };

  const gradient = theme.gradientVia
    ? `linear-gradient(160deg, ${theme.gradientFrom}, ${theme.gradientVia}, ${theme.gradientTo})`
    : `linear-gradient(160deg, ${theme.gradientFrom}, ${theme.gradientTo})`;

  const greetingClass = scriptOk
    ? "font-script"
    : greetDev
      ? "font-deva"
      : "font-heading";

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl text-center ${heights[size]} ${padding[size]} ${borderClasses[theme.borderStyle]} ${className}`}
      style={{
        background: gradient,
        color: theme.textColor,
        borderColor: theme.borderColor,
        boxShadow: `inset 0 0 0 1px ${theme.borderColor}33, 0 10px 40px rgba(0,0,0,0.12)`,
      }}
      role="img"
      aria-label={`${design.title} invitation preview`}
    >
      {/* Top accent ribbon — stops light cards looking empty */}
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ background: `linear-gradient(90deg, transparent, ${theme.accentColor}, transparent)` }}
        aria-hidden
      />

      {lightBg && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 40%, ${theme.accentColor}22, transparent 65%), linear-gradient(180deg, ${theme.accentColor}12, transparent 35%, ${theme.accentColor}18)`,
          }}
          aria-hidden
        />
      )}

      {theme.pattern && theme.pattern !== "none" && (
        <div
          className={`pointer-events-none absolute inset-0 pattern-${theme.pattern}`}
          style={{ color: theme.accentColor, opacity: lightBg ? 0.55 : 0.35 }}
          aria-hidden
        />
      )}

      <span className="absolute left-3 top-2 text-sm opacity-70" aria-hidden style={{ color: theme.accentColor }}>
        ✦
      </span>
      <span className="absolute right-3 top-2 text-sm opacity-70" aria-hidden style={{ color: theme.accentColor }}>
        ✦
      </span>
      <span className="absolute bottom-2 left-3 text-sm opacity-70" aria-hidden style={{ color: theme.accentColor }}>
        ✧
      </span>
      <span className="absolute bottom-2 right-3 text-sm opacity-70" aria-hidden style={{ color: theme.accentColor }}>
        ✧
      </span>

      <div className="relative z-10 flex max-w-[92%] flex-col items-center gap-1.5">
        <span
          className="flex items-center justify-center rounded-full"
          style={{
            color: theme.accentColor,
            background: dense || lightBg ? `${theme.accentColor}18` : undefined,
            padding: dense || lightBg ? "0.45rem" : undefined,
          }}
        >
          <PreviewIcon name={icon} className={iconSize[size]} />
        </span>
        <p
          className={`${greetingClass} leading-tight text-balance ${
            size === "lg"
              ? "text-2xl md:text-3xl"
              : size === "md"
                ? "text-xl"
                : dense
                  ? "text-[15px]"
                  : "text-base"
          }`}
          style={{ color: theme.accentColor }}
        >
          {lines.greeting}
        </p>
        <div className="my-1 h-px w-12" style={{ background: theme.accentColor, opacity: 0.7 }} aria-hidden />
        <p
          className={`${namesDev ? "font-deva" : "font-heading"} font-semibold text-balance ${
            size === "lg" ? "text-xl md:text-2xl" : dense ? "text-sm" : "text-sm md:text-base"
          }`}
          style={{ color: theme.textColor }}
        >
          {lines.names}
        </p>
        <p
          className={`${size === "lg" ? "text-sm" : "text-[11px]"} mt-1 text-balance opacity-85`}
          style={{ color: theme.textColor }}
        >
          {lines.detail}
        </p>
        {overrideLines?.date && <p className="mt-2 text-xs opacity-75">{overrideLines.date}</p>}
        {overrideLines?.venue && <p className="text-xs opacity-70">{overrideLines.venue}</p>}
      </div>
    </div>
  );
}
