// components/HomeShell.tsx
"use client";

import { useRef, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import LeftSticky from "@/components/LeftSticky";
import useScrollSpy from "@/components/useScrollSpy";
import { homeSections } from "@/data/site";

/**
 * Two-column home layout: sticky intro/nav on the left, independently scrolling content on
 * the right (lg+). Owns the scroll-spy state so the page content itself can stay a server
 * component.
 */
export default function HomeShell({ children }: { children: ReactNode }) {
  const scrollRef = useRef<HTMLElement | null>(null);
  const active = useScrollSpy(scrollRef, homeSections) ?? homeSections[0].id;

  const onNavClick = (id: string) => {
    const root = scrollRef.current;
    const el = (root ?? document).querySelector<HTMLElement>(`#${id}`);
    if (!el) return;

    // On lg+ the right column is the scroll container; below that, the window scrolls.
    if (root && window.matchMedia("(min-width: 1024px)").matches) {
      const target = root.scrollTop + (el.getBoundingClientRect().top - root.getBoundingClientRect().top);
      root.scrollTo({ top: Math.max(0, Math.round(target)), behavior: "smooth" });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    (document.activeElement as HTMLElement | null)?.blur?.();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid lg:h-screen max-w-6xl grid-cols-1 gap-0 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:overflow-hidden">
        <aside className="lg:col-span-5 lg:py-6 relative z-0">
          <LeftSticky sections={homeSections} active={active} onNavClick={onNavClick} />
        </aside>

        <main
          ref={scrollRef}
          className="relative z-10 lg:col-span-7 lg:h-screen lg:min-h-0 lg:overflow-y-auto lg:pt-6 lg:pb-16 lg:pr-6 [scrollbar-gutter:stable]"
        >
          <div className="py-10 lg:py-0">{children}</div>
        </main>
      </div>
    </MotionConfig>
  );
}
