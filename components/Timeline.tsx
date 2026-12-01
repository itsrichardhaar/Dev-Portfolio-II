// components/Timeline.tsx
"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { ExperienceItem } from "@/data/site";

type RowProps = {
  href?: string;
  external?: boolean;
  className: string;
  children: ReactNode;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocus: () => void;
  onBlur: () => void;
};

function RowWrapper({ href, external, children, ...rest }: RowProps) {
  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return <div {...rest}>{children}</div>;
}

export default function Timeline({
  items,
  leftWidthClass = "sm:w-40 w-36",
}: {
  items: ExperienceItem[];
  leftWidthClass?: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <ul className="not-prose space-y-5 sm:space-y-6">
      {items.map((it, idx) => {
        const isLast = idx === items.length - 1;
        const isActive = hovered === idx;
        const activate = () => setHovered(idx);
        const deactivate = () => setHovered(null);

        return (
          <li
            key={`${it.role}-${it.time}`}
            className="relative lg:grid lg:grid-cols-[auto_1fr] lg:gap-x-3"
          >
            {/* Rail + dot (shared by mobile and desktop layouts) */}
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute left-3 top-5 bottom-[-1.25rem] w-px bg-neutral-800"
              />
            )}
            <span
              aria-hidden="true"
              className={[
                "absolute left-3 top-4 h-2 w-2 -translate-x-1/2 rounded-full transition-all duration-200",
                isActive
                  ? "bg-emerald-500 ring-4 scale-110 ring-emerald-900/70"
                  : "bg-emerald-400 ring-2 scale-100 ring-emerald-900",
              ].join(" ")}
            />

            {/* Date: own column on desktop, above the card on mobile */}
            <div className={`${leftWidthClass} hidden pb-5 lg:block`}>
              <div className="pl-6 pt-3 text-xs sm:text-sm text-neutral-500">{it.time}</div>
            </div>
            <div className="pl-10 lg:hidden">
              <div className="pt-2 text-xs text-neutral-500">{it.time}</div>
            </div>

            <RowWrapper
              href={it.href}
              external={it.external}
              onMouseEnter={activate}
              onMouseLeave={deactivate}
              onFocus={activate}
              onBlur={deactivate}
              className={[
                "mt-1 lg:mt-0",
                "block w-full rounded-lg border border-transparent",
                "pl-10 pr-3 py-3.5",
                "lg:pl-4 lg:pr-4 lg:py-4",
                "transition-all duration-200",
                isActive ? "bg-[rgba(45,212,191,0.1)]" : "hover:bg-[rgba(45,212,191,0.1)]",
                it.href
                  ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  : "",
              ].join(" ")}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="text-base font-semibold">{it.role}</div>
                <div className="text-sm text-neutral-500">{it.org}</div>
              </div>
              {it.bullets?.length ? (
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-neutral-300">
                  {it.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </RowWrapper>
          </li>
        );
      })}
    </ul>
  );
}
