"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  image = false,
  as = "div",
  lift = false,
  onLoad = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  image?: boolean;
  as?: "div" | "header" | "li" | "figure";
  lift?: boolean;
  onLoad?: boolean;
}) {
  const Element = motion[as];
  const reduceMotion = useReducedMotion();
  const reveal = image
    ? {
        clipPath: ["inset(0 0 12% 12%)", "inset(0 0 0 0)"],
        opacity: [0.6, 1],
        scale: [0.985, 1],
      }
    : { opacity: [0.55, 1], y: [22, 0] };

  return (
    <Element
      data-motion-reveal=""
      className={className}
      initial={false}
      animate={onLoad && !reduceMotion ? reveal : undefined}
      whileInView={!onLoad && !reduceMotion ? reveal : undefined}
      whileHover={lift && !reduceMotion ? { scale: 1.018, transition: { duration: 0.2, ease } } : undefined}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: image ? 1.08 : 0.8, delay, ease }}
    >
      {children}
    </Element>
  );
}

export function Photo({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={/^https?:/.test(src)}
      className={`object-cover ${className}`}
    />
  );
}
