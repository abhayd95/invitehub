/**
 * Singleton invite music manager — one track at a time, gesture-gated.
 * Falls back to a soft Web Audio pad if the mp3 404s.
 */

const MUTE_KEY = "invitehub-music-muted";
const TARGET_VOL = 0.5;
const FADE_MS = 1200;

type Mode = "file" | "pad" | "none";

class AudioManager {
  private audio: HTMLAudioElement | null = null;
  private src: string | null = null;
  private mode: Mode = "none";
  private ctx: AudioContext | null = null;
  private padNodes: { osc: OscillatorNode; gain: GainNode }[] = [];
  private padGain: GainNode | null = null;
  private fadeTimer: number | null = null;
  private listeners = new Set<() => void>();
  private _playing = false;
  private _available = true;

  get playing() {
    return this._playing;
  }
  get available() {
    return this._available;
  }

  isMuted(): boolean {
    try {
      return localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      return false;
    }
  }

  setMuted(muted: boolean) {
    try {
      localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    } catch {
      /* ignore */
    }
    this.emit();
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  /** Start or switch track after a user gesture. No-op if muted. */
  async play(src: string | undefined, opts?: { allowPad?: boolean }) {
    if (this.isMuted()) {
      this._playing = false;
      this.emit();
      return;
    }

    const allowPad = opts?.allowPad !== false;

    if (src && src !== this.src) {
      this.stopInternal();
      this.src = src;
      this.mode = "file";
      this.audio = new Audio(src);
      this.audio.loop = true;
      this.audio.volume = 0;
      this.audio.preload = "auto";

      this.audio.addEventListener("error", () => {
        this.teardownFile();
        if (allowPad) this.startPad();
        else {
          this._available = false;
          this._playing = false;
          this.emit();
        }
      });
    }

    if (this.mode === "file" && this.audio) {
      try {
        await this.audio.play();
        this._playing = true;
        this._available = true;
        this.fadeTo(TARGET_VOL);
        this.emit();
        return;
      } catch {
        this.teardownFile();
        if (allowPad) this.startPad();
        return;
      }
    }

    if (allowPad) this.startPad();
  }

  pause() {
    this.fadeTo(0, () => {
      this.audio?.pause();
      this.stopPad();
      this._playing = false;
      this.emit();
    });
  }

  toggle(src?: string) {
    if (this._playing) {
      this.setMuted(true);
      this.pause();
    } else {
      this.setMuted(false);
      void this.play(src ?? this.src ?? undefined);
    }
  }

  /** Hard stop — navigate away / unmount */
  stop() {
    this.stopInternal();
    this._playing = false;
    this.emit();
  }

  private stopInternal() {
    if (this.fadeTimer) window.clearInterval(this.fadeTimer);
    this.fadeTimer = null;
    this.teardownFile();
    this.stopPad();
  }

  private teardownFile() {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = "";
      this.audio = null;
    }
    this.mode = "none";
  }

  private fadeTo(target: number, done?: () => void) {
    if (this.fadeTimer) window.clearInterval(this.fadeTimer);
    const el = this.audio;
    const pad = this.padGain;
    const steps = 24;
    const stepMs = FADE_MS / steps;
    let i = 0;
    const start =
      el?.volume ?? (pad ? pad.gain.value : 0);
    this.fadeTimer = window.setInterval(() => {
      i++;
      const t = i / steps;
      const v = start + (target - start) * t;
      if (el) el.volume = Math.max(0, Math.min(1, v));
      if (pad) pad.gain.value = Math.max(0, Math.min(1, v * 0.35));
      if (i >= steps) {
        if (this.fadeTimer) window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        done?.();
      }
    }, stepMs);
  }

  private startPad() {
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = this.ctx || new AC();
      void this.ctx.resume();
      this.padGain = this.ctx.createGain();
      this.padGain.gain.value = 0;
      this.padGain.connect(this.ctx.destination);

      // Soft two-tone pad (very gentle)
      const freqs = [220, 330];
      this.padNodes = freqs.map((f) => {
        const osc = this.ctx!.createOscillator();
        const g = this.ctx!.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        g.gain.value = 0.04;
        osc.connect(g);
        g.connect(this.padGain!);
        osc.start();
        return { osc, gain: g };
      });

      this.mode = "pad";
      this._playing = true;
      this._available = true;
      this.fadeTo(TARGET_VOL);
      this.emit();
    } catch {
      this._available = false;
      this._playing = false;
      this.emit();
    }
  }

  private stopPad() {
    this.padNodes.forEach(({ osc }) => {
      try {
        osc.stop();
      } catch {
        /* ignore */
      }
    });
    this.padNodes = [];
    this.padGain = null;
  }
}

export const inviteAudio = new AudioManager();

/** Wire visibility — pause when tab hidden */
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && inviteAudio.playing) {
      inviteAudio.pause();
    }
  });
}
