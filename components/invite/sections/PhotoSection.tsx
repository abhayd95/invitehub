"use client";

import { useRef, useState } from "react";
import { getMomentImage } from "@/lib/images";
import { getTemplateAsset } from "@/lib/templateAssets";

export default function PhotoSection({
  accent,
  hi,
  category,
  defaultSrc,
}: {
  accent: string;
  hi: boolean;
  category: string;
  defaultSrc?: string | null;
}) {
  const fallback = defaultSrc || getMomentImage(category) || getTemplateAsset(category, "couple");
  const [src, setSrc] = useState(fallback || "");
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const display = src && !failed ? src : "";

  return (
    <div className="mx-auto w-full max-w-[280px] text-center">
      <div
        className="relative mx-auto aspect-[3/4] w-full overflow-hidden rounded-2xl border shadow-sm"
        style={{ borderColor: `${accent}55`, background: `${accent}14` }}
      >
        {display ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={display}
            alt={hi ? "क्षण" : "A moment"}
            className="absolute inset-0 h-full w-full object-cover object-center"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-sm opacity-70">
            <span className="text-2xl" style={{ color: accent }} aria-hidden>
              ✦
            </span>
            <span>{hi ? "फ़ोटो जोड़ें" : "Add a photo"}</span>
          </div>
        )}

        {/* Thin frame + soft edge only — no stacked floral overlay */}
        {display && (
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              boxShadow: `inset 0 0 0 2px ${accent}40, inset 0 0 36px ${accent}22`,
            }}
            aria-hidden
          />
        )}
      </div>
      <button
        type="button"
        className="mt-3 text-xs font-semibold underline underline-offset-2"
        style={{ color: accent }}
        onClick={() => inputRef.current?.click()}
      >
        {hi ? "फ़ोटो अपलोड करें" : "Upload photo"}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            setFailed(false);
            setSrc(String(reader.result || ""));
          };
          reader.readAsDataURL(file);
        }}
      />
    </div>
  );
}
