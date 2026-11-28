/**
 * Lightweight canvas "pataka" effects — fireworks, crackers, confetti, sparkle trail.
 * All canvases are pointer-events:none and removed when done. Skip if prefers-reduced-motion.
 */

type RGB = [number, number, number];

const PALETTE: RGB[] = [
  [212, 175, 55], // gold
  [220, 38, 38], // red
  [244, 114, 182], // pink
  [249, 115, 22], // orange
  [253, 224, 71], // bright gold
  [190, 24, 93], // rose
];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function makeCanvas(z = 9999): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
  c.height = window.innerHeight * Math.min(window.devicePixelRatio || 1, 2);
  c.style.cssText = `position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:${z}`;
  document.body.appendChild(c);
  return c;
}

function rand(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: RGB;
  size: number;
  gravity: number;
  drag: number;
}

function runParticles(
  canvas: HTMLCanvasElement,
  seed: (w: number, h: number) => Particle[],
  durationMs: number,
  onDone?: () => void
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    onDone?.();
    return;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = seed(canvas.width / dpr, canvas.height / dpr);
  const start = performance.now();
  let raf = 0;

  const tick = (now: number) => {
    const elapsed = now - start;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    particles = particles.filter((p) => {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      const alpha = Math.max(0, p.life / p.max);
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.color[0]},${p.color[1]},${p.color[2]},${alpha})`;
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fill();
      return p.life > 0;
    });

    if (elapsed < durationMs && particles.length) {
      raf = requestAnimationFrame(tick);
    } else {
      canvas.remove();
      onDone?.();
    }
  };

  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    canvas.remove();
  };
}

function burstAt(x: number, y: number, count: number, speed: number): Particle[] {
  const out: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const angle = rand(0, Math.PI * 2);
    const v = rand(speed * 0.3, speed);
    out.push({
      x,
      y,
      vx: Math.cos(angle) * v,
      vy: Math.sin(angle) * v,
      life: rand(28, 55),
      max: 55,
      color: pick(PALETTE),
      size: rand(1.2, 3.2),
      gravity: 0.12,
      drag: 0.98,
    });
  }
  return out;
}

/** Rockets + spark bursts — ~2s, capped for mobile. */
export function fireworks(opts?: { intensity?: "soft" | "full" }): () => void {
  if (prefersReducedMotion()) return () => undefined;
  const full = opts?.intensity !== "soft";
  const mobile = window.innerWidth < 768;
  const rockets = full ? (mobile ? 4 : 7) : mobile ? 2 : 4;
  const canvas = makeCanvas();

  return runParticles(
    canvas,
    (w, h) => {
      const particles: Particle[] = [];
      for (let r = 0; r < rockets; r++) {
        const bx = rand(w * 0.15, w * 0.85);
        const by = rand(h * 0.15, h * 0.45);
        // rocket trail
        for (let t = 0; t < 8; t++) {
          particles.push({
            x: bx + rand(-4, 4),
            y: h + rand(0, 40) - t * 10,
            vx: rand(-0.4, 0.4),
            vy: -rand(6, 10),
            life: 20 + t,
            max: 40,
            color: [255, 220, 160],
            size: 1.5,
            gravity: 0.05,
            drag: 0.99,
          });
        }
        particles.push(...burstAt(bx, by, mobile ? 28 : 48, full ? 7 : 5));
      }
      return particles;
    },
    full ? 2200 : 1600
  )!;
}

/** Small anar / phooljhadi burst at a point (client coords). */
export function crackerBurst(x: number, y: number): () => void {
  if (prefersReducedMotion()) return () => undefined;
  const canvas = makeCanvas(10000);
  return runParticles(canvas, () => burstAt(x, y, 22, 5.5), 900)!;
}

/** Confetti from both bottom corners. */
export function confettiCannon(): () => void {
  if (prefersReducedMotion()) return () => undefined;
  const canvas = makeCanvas();
  const mobile = window.innerWidth < 768;
  return runParticles(
    canvas,
    (w, h) => {
      const parts: Particle[] = [];
      const corners: [number, number][] = [
        [40, h - 20],
        [w - 40, h - 20],
      ];
      for (const [cx, cy] of corners) {
        for (let i = 0; i < (mobile ? 30 : 50); i++) {
          const toward = cx < w / 2 ? rand(0.2, 1.2) : rand(-1.2, -0.2);
          parts.push({
            x: cx,
            y: cy,
            vx: toward * rand(3, 9),
            vy: -rand(6, 14),
            life: rand(40, 70),
            max: 70,
            color: pick(PALETTE),
            size: rand(1.5, 3.5),
            gravity: 0.18,
            drag: 0.985,
          });
        }
      }
      return parts;
    },
    2000
  )!;
}

let sparkleCleanup: (() => void) | null = null;

/** Subtle gold sparkles following the cursor — desktop only. */
export function enableSparkleTrail(): () => void {
  if (typeof window === "undefined") return () => undefined;
  if (prefersReducedMotion()) return () => undefined;
  if (window.matchMedia("(hover: none)").matches) return () => undefined;
  if (sparkleCleanup) return sparkleCleanup;

  const canvas = makeCanvas(40);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return () => undefined;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const dots: Particle[] = [];
  let last = 0;
  let raf = 0;
  let alive = true;

  const onMove = (e: MouseEvent) => {
    const now = performance.now();
    if (now - last < 40) return;
    last = now;
    if (dots.length > 40) dots.splice(0, 8);
    dots.push({
      x: e.clientX,
      y: e.clientY,
      vx: rand(-0.3, 0.3),
      vy: rand(-0.6, -0.1),
      life: 28,
      max: 28,
      color: pick([PALETTE[0]!, PALETTE[4]!, [245, 230, 200]]),
      size: rand(1, 2.2),
      gravity: 0.02,
      drag: 0.96,
    });
  };

  const tick = () => {
    if (!alive) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    for (let i = dots.length - 1; i >= 0; i--) {
      const p = dots[i]!;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      const a = Math.max(0, p.life / p.max);
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.color[0]},${p.color[1]},${p.color[2]},${a * 0.85})`;
      ctx.arc(p.x, p.y, p.size * a, 0, Math.PI * 2);
      ctx.fill();
      if (p.life <= 0) dots.splice(i, 1);
    }
    raf = requestAnimationFrame(tick);
  };

  window.addEventListener("mousemove", onMove, { passive: true });
  raf = requestAnimationFrame(tick);

  sparkleCleanup = () => {
    alive = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("mousemove", onMove);
    canvas.remove();
    sparkleCleanup = null;
  };
  return sparkleCleanup;
}

/** Burst near an element center (for button clicks). */
export function burstOnElement(el: Element | null): void {
  if (!el || prefersReducedMotion()) return;
  const r = el.getBoundingClientRect();
  crackerBurst(r.left + r.width / 2, r.top + r.height / 2);
}
