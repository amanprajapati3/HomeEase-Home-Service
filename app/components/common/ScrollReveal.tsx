"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType, ReactNode } from "react";

type Variant = "up" | "down" | "left" | "right" | "fade" | "scale";

type Props = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  delay?: number;
  duration?: number;
  amount?: number;
  once?: boolean;
  as?: "div" | "li" | "article" | "figure" | "span" | "section" | "aside" | "p" | "h1" | "h2";
  id?: string;
};

const distance = 42;

function getInitial(variant: Variant, reduce: boolean) {
  if (reduce) return { opacity: 0 };
  switch (variant) {
    case "up":
      return { opacity: 0, y: distance };
    case "down":
      return { opacity: 0, y: -distance };
    case "left":
      return { opacity: 0, x: -distance };
    case "right":
      return { opacity: 0, x: distance };
    case "scale":
      return { opacity: 0, scale: 0.92, y: 16 };
    case "fade":
    default:
      return { opacity: 0 };
  }
}

function getAnimate(variant: Variant, reduce: boolean) {
  if (reduce) return { opacity: 1 };
  switch (variant) {
    case "up":
    case "down":
      return { opacity: 1, y: 0 };
    case "left":
    case "right":
      return { opacity: 1, x: 0 };
    case "scale":
      return { opacity: 1, scale: 1, y: 0 };
    case "fade":
    default:
      return { opacity: 1 };
  }
}

const tags = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  figure: motion.figure,
  span: motion.span,
  section: motion.section,
  aside: motion.aside,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
} as const;

export default function ScrollReveal({
  children,
  className,
  variant = "up",
  delay = 0,
  duration = 0.65,
  amount = 0.18,
  once = true,
  as = "div",
  id,
}: Props) {
  const reduce = useReducedMotion() ?? false;
  const Tag = tags[as] as ElementType;

  return (
    <Tag
      id={id}
      className={className}
      initial={getInitial(variant, reduce)}
      whileInView={getAnimate(variant, reduce)}
      viewport={{ once, amount }}
      transition={{ duration: reduce ? 0.2 : duration, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
