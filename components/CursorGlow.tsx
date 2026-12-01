"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Radius in px of the glow gradient. */
  size?: number;
  /** CSS color for the glow center (rgba/hex/hsl). */
  color?: string;
  /** Where the gradient fades out (0–100%). */
  fade?: number;
  /** Hide on touch / coarse pointers. */
  desktopOnly?: boolean;
};

const EASE = 0.15; // smoothing factor per frame (0.1–0.25 feels good)
const SETTLE_PX = 0.5; // stop animating once within half a pixel of the pointer

/**
 * Soft radial glow that trails the pointer.
 *
 * Performance: the glow is a fixed-size layer moved with `transform`, so each frame is a
 * compositor-only update (no full-screen repaint of the blurred gradient). The rAF loop
 * stops as soon as the glow settles and restarts on the next pointer move.
 */
export default function CursorGlow({
  size = 600,
  color = "rgba(29, 78, 216, 0.15)",
  fade = 80,
  desktopOnly = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || (desktopOnly && isCoarse)) {
      el.style.display = "none";
      return;
    }

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    let raf = 0;

    const place = () => {
      el.style.transform = `translate3d(${current.x - size}px, ${current.y - size}px, 0)`;
    };

    const tick = () => {
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;
      if (Math.abs(target.x - current.x) < SETTLE_PX && Math.abs(target.y - current.y) < SETTLE_PX) {
        current.x = target.x;
        current.y = target.y;
        place();
        raf = 0;
        return;
      }
      place();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    place();
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [size, desktopOnly]);

  return (
    // Blend mode sits on the fixed wrapper: it forms the stacking context that composites
    // against the page.
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
      style={{ mixBlendMode: "screen" }}
    >
      <div
        ref={ref}
        className="absolute left-0 top-0 will-change-transform"
        style={{
          width: size * 2,
          height: size * 2,
          background: `radial-gradient(${size}px circle at center, ${color}, transparent ${fade}%)`,
          filter: "blur(40px)",
        }}
      />
    </div>
  );
}
