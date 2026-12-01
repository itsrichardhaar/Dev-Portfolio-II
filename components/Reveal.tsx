// components/Reveal.tsx
"use client";

import type { ReactNode } from "react";
import { motion, type Transition, type Variants } from "framer-motion";

const EASE: Transition["ease"] = [0.22, 1, 0.36, 1];

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

/** Staggers its <RevealParagraph> children in when scrolled into view. */
export function RevealGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={groupVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealParagraph({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.p variants={itemVariants} className={className}>
      {children}
    </motion.p>
  );
}
