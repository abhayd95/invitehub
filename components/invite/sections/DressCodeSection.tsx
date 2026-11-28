"use client";

import { getTemplateAsset } from "@/lib/templateAssets";

export default function DressCodeSection({
  accent,
  hi,
  category,
  palette,
}: {
  accent: string;
  hi: boolean;
  category: string;
  palette: string[];
}) {
  const img = getTemplateAsset(category, "dresscode");
  const swatches = palette.slice(0, 5);

  return (
    <div className="text-center">
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img}
          alt=""
          className="mx-auto mb-4 max-h-48 object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        <DressSilhouettes accent={accent} />
      )}
      <p className="mx-auto max-w-xs text-sm leading-relaxed opacity-85">
        {hi
          ? "कृपया हमारे उत्सव की भावना के अनुरूप सुरुचिपूर्ण परिधान पहनें।"
          : "We kindly invite you to dress in elegant attire that reflects the style and spirit of our special day."}
      </p>
      <p className="mt-5 font-script text-lg" style={{ color: accent }}>
        {hi ? "रंग पैलेट" : "Color palette"}
      </p>
      <div className="mt-3 flex justify-center gap-3">
        {swatches.map((c) => (
          <span
            key={c}
            className="h-9 w-9 rounded-full border-2 border-white/60 shadow"
            style={{ background: c }}
            title={c}
          />
        ))}
      </div>
    </div>
  );
}

function DressSilhouettes({ accent }: { accent: string }) {
  const tones = [accent, "#1e3a5f", "#064e3b", "#4c0519", "#292524"];
  return (
    <svg viewBox="0 0 280 120" className="mx-auto mb-4 h-28 w-full max-w-xs" aria-hidden>
      {tones.map((c, i) => {
        const x = 28 + i * 50;
        return (
          <g key={i} transform={`translate(${x},10)`}>
            <circle cx="12" cy="10" r="8" fill={`${c}99`} />
            <path
              d={i % 2 === 0 ? "M2 22h20l4 70H-2z" : "M4 22h16l6 70H-2z"}
              fill={c}
              opacity="0.85"
            />
          </g>
        );
      })}
    </svg>
  );
}
