"use client";

import { useEffect } from "react";

/** Sends legacy /customize links to the request form with query intact. */
export default function CustomizeRedirect() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = new URLSearchParams();
    const design = params.get("design");
    const type = params.get("type");
    if (design) q.set("design", design);
    if (type) q.set("type", type);
    const qs = q.toString();
    window.location.replace(qs ? `/request-invite/?${qs}` : "/request-invite/");
  }, []);

  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4 text-sm text-[var(--muted)]">
      Redirecting to request form…
    </div>
  );
}
