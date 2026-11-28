"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryLayout, LightboxEffect } from "@/data/invitePresentation";
import type { GalleryImage } from "@/lib/images";
import CategoryArt from "@/components/art/CategoryArt";
import ContainerReveal from "@/components/invite/ContainerReveal";

export default function InviteGallery({
  images,
  scenes,
  layout,
  lightboxEffect,
  accent,
  from,
  to,
  scrollRoot,
  thumbnail,
}: {
  images: GalleryImage[];
  scenes: string[];
  layout: GalleryLayout;
  lightboxEffect: LightboxEffect;
  accent: string;
  from: string;
  to: string;
  scrollRoot: RefObject<Element | null>;
  thumbnail: boolean;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);

  const openAt = (i: number, el?: HTMLElement | null) => {
    if (thumbnail) return;
    setOrigin(el?.getBoundingClientRect() ?? null);
    setLightbox(i);
  };

  return (
    <>
      <GalleryLayoutGrid
        layout={layout}
        images={images}
        scenes={scenes}
        accent={accent}
        from={from}
        to={to}
        scrollRoot={scrollRoot}
        onOpen={openAt}
      />
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightbox != null && (
              <Lightbox
                index={lightbox}
                images={images}
                scenes={scenes}
                effect={lightboxEffect}
                accent={accent}
                from={from}
                to={to}
                origin={origin}
                onClose={() => setLightbox(null)}
                onIndex={setLightbox}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

function GalleryLayoutGrid({
  layout,
  images,
  scenes,
  accent,
  from,
  to,
  scrollRoot,
  onOpen,
}: {
  layout: GalleryLayout;
  images: GalleryImage[];
  scenes: string[];
  accent: string;
  from: string;
  to: string;
  scrollRoot: RefObject<Element | null>;
  onOpen: (i: number, el?: HTMLElement | null) => void;
}) {
  if (layout === "filmstrip") {
    return (
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((img, i) => (
          <div key={i} className="w-[42%] shrink-0 snap-center">
            <Tile
              img={img}
              scene={scenes[i] || "stars"}
              accent={accent}
              from={from}
              to={to}
              className="aspect-[4/5] rounded-xl"
              onOpen={(el) => onOpen(i, el)}
            />
          </div>
        ))}
      </div>
    );
  }

  if (layout === "collage") {
    const [hero, ...rest] = images;
    return (
      <div className="grid grid-cols-2 gap-2">
        {hero && (
          <div className="col-span-2">
            <Tile
              img={hero}
              scene={scenes[0] || "stars"}
              accent={accent}
              from={from}
              to={to}
              className="aspect-[16/10] rounded-2xl"
              onOpen={(el) => onOpen(0, el)}
            />
          </div>
        )}
        {rest.slice(0, 4).map((img, i) => (
          <Tile
            key={i + 1}
            img={img}
            scene={scenes[i + 1] || "stars"}
            accent={accent}
            from={from}
            to={to}
            className="aspect-square rounded-xl"
            onOpen={(el) => onOpen(i + 1, el)}
          />
        ))}
      </div>
    );
  }

  if (layout === "polaroid-scatter") {
    const tilts = [-6, 4, -3, 7, -5, 3];
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((img, i) => (
          <ContainerReveal key={i} scrollRoot={scrollRoot} delay={i * 0.05}>
            <div style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}>
              <div className="relative bg-[#faf6ef] p-2 pb-6 shadow-md">
                <div
                  className="absolute -top-1 left-1/2 z-[1] h-3 w-8 -translate-x-1/2 bg-[#e8dcc0]/90"
                  aria-hidden
                />
                <Tile
                  img={img}
                  scene={scenes[i] || "stars"}
                  accent={accent}
                  from={from}
                  to={to}
                  className="aspect-[4/5]"
                  onOpen={(el) => onOpen(i, el)}
                />
              </div>
            </div>
          </ContainerReveal>
        ))}
      </div>
    );
  }

  if (layout === "arch-mask") {
    return (
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((img, i) => (
          <ContainerReveal key={i} scrollRoot={scrollRoot} delay={i * 0.05}>
            <Tile
              img={img}
              scene={scenes[i] || "stars"}
              accent={accent}
              from={from}
              to={to}
              className="aspect-[3/4]"
              style={{
                borderRadius: "50% 50% 12px 12px / 28% 28% 12px 12px",
              }}
              onOpen={(el) => onOpen(i, el)}
            />
          </ContainerReveal>
        ))}
      </div>
    );
  }

  if (layout === "circular") {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((img, i) => (
          <ContainerReveal key={i} scrollRoot={scrollRoot} delay={i * 0.05}>
            <Tile
              img={img}
              scene={scenes[i] || "stars"}
              accent={accent}
              from={from}
              to={to}
              className={`aspect-square ${i % 2 ? "rounded-[40%]" : "rounded-full"}`}
              onOpen={(el) => onOpen(i, el)}
            />
          </ContainerReveal>
        ))}
      </div>
    );
  }

  // masonry / default — 2-col fills phone frames cleanly
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
      {images.map((img, i) => (
        <Tile
          key={i}
          img={img}
          scene={scenes[i] || "stars"}
          accent={accent}
          from={from}
          to={to}
          className={`w-full rounded-xl ${i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}`}
          onOpen={(el) => onOpen(i, el)}
        />
      ))}
    </div>
  );
}

function Tile({
  img,
  scene,
  accent,
  from,
  to,
  className = "",
  style,
  onOpen,
}: {
  img: GalleryImage;
  scene: string;
  accent: string;
  from: string;
  to: string;
  className?: string;
  style?: CSSProperties;
  onOpen: (el: HTMLElement | null) => void;
}) {
  return (
    <button
      type="button"
      className={`group relative w-full overflow-hidden border shadow-sm ${className}`}
      style={{ borderColor: `${accent}40`, ...style }}
      onClick={(e) => onOpen(e.currentTarget)}
      aria-label={img.alt}
    >
      <GalleryTile src={img.src} alt={img.alt} scene={scene} accent={accent} from={from} to={to} />
      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-60"
        aria-hidden
      />
    </button>
  );
}

function GalleryTile({
  src,
  alt,
  scene,
  accent,
  from,
  to,
}: {
  src: string;
  alt: string;
  scene: string;
  accent: string;
  from: string;
  to: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <CategoryArt scene={scene} accent={accent} from={from} to={to} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={800}
      height={1000}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      onError={() => setFailed(true)}
    />
  );
}

function Lightbox({
  index,
  images,
  scenes,
  effect,
  accent,
  from,
  to,
  origin,
  onClose,
  onIndex,
}: {
  index: number;
  images: GalleryImage[];
  scenes: string[];
  effect: LightboxEffect;
  accent: string;
  from: string;
  to: string;
  origin: DOMRect | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const prev = useCallback(() => {
    onIndex((index - 1 + images.length) % images.length);
  }, [index, images.length, onIndex]);
  const next = useCallback(() => {
    onIndex((index + 1) % images.length);
  }, [index, images.length, onIndex]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, prev, next]);

  const img = images[index]!;
  const scene = scenes[index] || "stars";

  let initial: Record<string, number | string> = { opacity: 0 };
  let animate: Record<string, number | string> = { opacity: 1, scale: 1, rotateY: 0, filter: "blur(0px)" };

  if (effect === "zoom-from-thumbnail" && origin) {
    const scale = origin.width / Math.min(window.innerWidth * 0.9, 380);
    initial = {
      opacity: 1,
      scale,
      x: origin.left + origin.width / 2 - window.innerWidth / 2,
      y: origin.top + origin.height / 2 - window.innerHeight / 2,
    };
    animate = { opacity: 1, scale: 1, x: 0, y: 0 };
  } else if (effect === "flip-card") {
    initial = { opacity: 0, rotateY: -90, scale: 0.9 };
    animate = { opacity: 1, rotateY: 0, scale: 1 };
  } else if (effect === "curtain-reveal") {
    initial = { opacity: 0, scaleY: 0.2, filter: "blur(8px)" };
    animate = { opacity: 1, scaleY: 1, filter: "blur(0px)" };
  } else {
    initial = { opacity: 0, filter: "blur(12px)", scale: 1.05 };
    animate = { opacity: 1, filter: "blur(0px)", scale: 1 };
  }

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal
      aria-label={img.alt}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4 outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
        if (dx > 50) prev();
        if (dx < -50) next();
        touchX.current = null;
      }}
    >
      <motion.div
        className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl"
        style={{ transformStyle: "preserve-3d" }}
        initial={initial}
        animate={animate}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <GalleryTile src={img.src} alt={img.alt} scene={scene} accent={accent} from={from} to={to} />
        <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-3 text-center text-xs text-white">
          {img.alt}
        </p>
        <button
          type="button"
          className="absolute right-2 top-2 rounded-full bg-black/60 px-3 py-1 text-xs text-white"
          onClick={onClose}
        >
          Esc
        </button>
        <button
          type="button"
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-2 py-3 text-white"
          aria-label="Previous"
          onClick={prev}
        >
          ‹
        </button>
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-2 py-3 text-white"
          aria-label="Next"
          onClick={next}
        >
          ›
        </button>
      </motion.div>
    </motion.div>
  );
}
