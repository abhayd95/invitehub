/** Shared splash lifecycle — hero waits for this before dealing cards. */

export const SPLASH_SESSION_KEY = "invitehub-splash-seen";
export const SPLASH_DONE_EVENT = "invitehub:splash-done";

export function markSplashDone(): void {
  try {
    sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
  } catch {
    /* ignore */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SPLASH_DONE_EVENT));
  }
}

export function wasSplashSeen(): boolean {
  try {
    return sessionStorage.getItem(SPLASH_SESSION_KEY) === "1";
  } catch {
    return true;
  }
}

/** Resolves when splash has finished (or was already skipped this session). */
export function whenSplashReady(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (wasSplashSeen()) return Promise.resolve();
  return new Promise((resolve) => {
    const onDone = () => {
      window.removeEventListener(SPLASH_DONE_EVENT, onDone);
      resolve();
    };
    window.addEventListener(SPLASH_DONE_EVENT, onDone);
    // Safety: slightly longer than SplashLoader (4s) so hero waits for exit
    window.setTimeout(() => {
      window.removeEventListener(SPLASH_DONE_EVENT, onDone);
      resolve();
    }, 5500);
  });
}
