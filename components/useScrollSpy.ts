"use client";
import { useEffect, useState, type RefObject } from "react";

export type SectionDef = { id: string; label: string };

/**
 * Tracks which section is active inside a scroll container (the right column on desktop).
 *
 * A section becomes active once its top passes a pivot line ~35% down the viewport
 * (capped at 320px). Near the bottom of the container the last section wins, so short
 * final sections can still be highlighted.
 *
 * Section offsets are cached and refreshed by a ResizeObserver, which also catches
 * layout shifts from images and fonts loading.
 */
export default function useScrollSpy(
  rootRef: RefObject<HTMLElement | null>,
  sections: SectionDef[]
): string | undefined {
  const [active, setActive] = useState<string | undefined>(sections[0]?.id);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const els = sections
      .map((s) => root.querySelector<HTMLElement>(`#${s.id}`))
      .filter((el): el is HTMLElement => !!el);

    let tops: number[] = [];
    const measure = () => {
      const rootTop = root.getBoundingClientRect().top;
      tops = els.map((el) => root.scrollTop + (el.getBoundingClientRect().top - rootTop));
    };

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = root;
      let idx = 0;
      if (scrollHeight - (scrollTop + clientHeight) <= 24) {
        idx = sections.length - 1;
      } else {
        const pivot = scrollTop + Math.min(clientHeight * 0.35, 320);
        tops.forEach((top, i) => {
          if (top <= pivot) idx = i;
        });
      }
      const nextId = sections[idx]?.id;
      setActive((prev) => (prev === nextId ? prev : nextId));
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(root);
    els.forEach((el) => ro.observe(el));

    measure();
    update();
    root.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      root.removeEventListener("scroll", onScroll);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [rootRef, sections]);

  return active;
}
