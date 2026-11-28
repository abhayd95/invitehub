"use client";

import { MapPin, Navigation } from "lucide-react";
import { getTemplateAsset } from "@/lib/templateAssets";

export default function VenueSection({
  venue,
  address,
  city,
  accent,
  surface,
  mapsUrl,
  embedUrl,
  thumbnail,
  hi,
  category,
}: {
  venue: string;
  address: string;
  city: string;
  accent: string;
  surface: string;
  mapsUrl: string;
  embedUrl: string;
  thumbnail: boolean;
  hi: boolean;
  category: string;
}) {
  const venueImg = getTemplateAsset(category, "venue");

  return (
    <div className="rounded-2xl border p-4" style={{ borderColor: `${accent}44` }}>
      {venueImg && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={venueImg}
          alt=""
          className="mb-4 aspect-[4/3] w-full rounded-xl object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      )}
      {!venueImg && <VenueSvg accent={accent} category={category} />}
      <p className="font-heading text-lg font-semibold">{venue}</p>
      <p className="mt-1 flex items-start gap-2 text-sm opacity-80">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
        {address}
        {city ? `, ${city}` : ""}
      </p>
      {!thumbnail && (
        <div className="mt-4 overflow-hidden rounded-xl border" style={{ borderColor: `${accent}33` }}>
          <iframe
            title="Venue map"
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-36 w-full border-0 bg-[var(--card)]"
          />
        </div>
      )}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-transform active:scale-[0.97]"
        style={{ background: accent, color: surface }}
      >
        <Navigation className="h-3.5 w-3.5" />
        {hi ? "दिशाएँ देखें" : "Get directions"}
      </a>
    </div>
  );
}

function VenueSvg({ accent, category }: { accent: string; category: string }) {
  const garden = category === "wedding" || category === "engagement" || category === "anniversary";
  return (
    <svg viewBox="0 0 320 180" className="mb-4 w-full rounded-xl" aria-hidden>
      <rect width="320" height="180" fill={`${accent}18`} />
      <rect x="60" y="50" width="200" height="90" rx="4" fill={`${accent}33`} stroke={accent} />
      <rect x="140" y="95" width="40" height="45" fill={accent} opacity="0.5" />
      {garden && (
        <>
          <circle cx="80" cy="130" r="18" fill={`${accent}44`} />
          <circle cx="240" cy="130" r="18" fill={`${accent}44`} />
        </>
      )}
      <rect x="40" y="140" width="240" height="6" fill={`${accent}55`} />
    </svg>
  );
}
