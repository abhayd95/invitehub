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
  const florals = getTemplateAsset(category, "florals") || getTemplateAsset("_shared", "florals");

  const display = src && !failed ? src : "";

  return (
    <div className="mx-auto w-full max-w-[280px] text-center">
      <div
        className="relative mx-auto aspect-[4/5] w-full overflow-hidden rounded-2xl border"
        style={{ borderColor: `${accent}44`, background: `${accent}18` }}
      >
        {display ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={display}
            alt={hi ? "क्षण" : "A moment"}
            className="h-full w-full object-cover"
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
        {florals && display && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={florals}
            alt=""
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] w-full object-cover object-bottom opacity-95"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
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
