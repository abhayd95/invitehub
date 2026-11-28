"use client";

import { useEffect, useState } from "react";
import { inviteAudio } from "@/lib/audioManager";

/** Glass pill play/pause — only after invite opens; hidden if audio unavailable. */
export default function MusicButton({
  src,
  enabled,
  lifted = false,
}: {
  src?: string;
  enabled: boolean;
  /** Sit above a bottom action dock on phones */
  lifted?: boolean;
}) {
  const [, tick] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const unsub = inviteAudio.subscribe(() => tick((n) => n + 1));
    return () => {
      unsub();
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      inviteAudio.stop();
      return;
    }
    return () => inviteAudio.stop();
  }, [enabled]);

  if (!enabled || !show || !inviteAudio.available) return null;

  const playing = inviteAudio.playing;

  return (
    <button
      type="button"
      className={`absolute right-3 z-40 flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3 py-2 text-white shadow-lg backdrop-blur-md ${
        lifted ? "bottom-[calc(5.75rem+env(safe-area-inset-bottom))]" : "bottom-4"
      }`}
      aria-label={playing ? "Pause music" : "Play music"}
      onClick={(e) => {
        e.stopPropagation();
        inviteAudio.toggle(src);
        if (!inviteAudio.available) setShow(false);
        tick((n) => n + 1);
      }}
    >
      <span className="flex h-3 items-end gap-0.5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`invite-eq-bar ${playing ? "is-playing" : ""}`}
            style={{ animationDelay: `${i * 0.08}s`, animationDuration: `${0.4 + i * 0.1}s` }}
          />
        ))}
      </span>
      <span className="text-[10px] font-medium uppercase tracking-wider">
        {playing ? "Pause" : "Music"}
      </span>
    </button>
  );
}

/** Call from open gesture to start music */
export function startInviteMusic(src?: string) {
  void inviteAudio.play(src);
}
