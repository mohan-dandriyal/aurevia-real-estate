"use client";

/**
 * Shared motion vocabulary for inner pages.
 * Mirrors the home page sections: word-mask headings, staggered card rises,
 * scroll parallax photos, and hover lift + light sheen.
 */

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

const wordMask = {
  display: "inline-block",
  overflow: "hidden",
  verticalAlign: "bottom",
  paddingBottom: "0.12em",
  marginBottom: "-0.12em",
  marginRight: "0.25em",
} as const;

/** Strip simple markup (e.g. "<br />") from data strings so they can be split into words. */
function plain(text: string) {
  return text.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

/** Heading whose words rise out of a mask, like the home page section titles. */
export function SplitHeading({
  text,
  as = "h2",
  className,
  id,
  onLoad = false,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
  onLoad?: boolean;
  delay?: number;
}) {
  const reduce = !!useReducedMotion();
  const Element = motion[as];
  const label = plain(text);
  const words = label.split(" ");

  const heading: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: delay } },
  };
  const word: Variants = {
    hidden: reduce ? { opacity: 0 } : { y: "105%", opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: reduce ? 0.2 : 0.7, ease } },
  };

  return (
    <Element
      id={id}
      data-motion-reveal=""
      className={className}
      aria-label={label}
      variants={heading}
      initial="hidden"
      animate={onLoad ? "show" : undefined}
      whileInView={onLoad ? undefined : "show"}
      viewport={{ once: true, amount: 0.4 }}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true" style={wordMask}>
          <motion.span style={{ display: "inline-block" }} variants={word}>
            {w}
          </motion.span>
        </span>
      ))}
    </Element>
  );
}

type Tag = "div" | "ul" | "ol" | "dl" | "section" | "header" | "aside" | "article" | "nav";

/** Container that staggers its <StaggerItem> children into view. */
export function Stagger({
  children,
  className,
  as = "div",
  gap = 0.1,
  delay = 0.05,
  amount = 0.12,
  id,
  label,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  gap?: number;
  delay?: number;
  amount?: number;
  id?: string;
  label?: string;
}) {
  const Element = motion[as];
  return (
    <Element
      id={id}
      aria-label={label}
      data-motion-reveal=""
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Element>
  );
}

type ItemTag = "div" | "li" | "article" | "figure" | "section" | "dd" | "p" | "header";

/**
 * Child of <Stagger>: rises and settles into place. With `lift`, it also
 * floats up with a soft violet shadow on hover, and `sheen` sweeps light across it.
 */
export function StaggerItem({
  children,
  className,
  as = "div",
  lift = false,
  sheen = false,
  fade = false,
}: {
  children: ReactNode;
  className?: string;
  as?: ItemTag;
  lift?: boolean;
  sheen?: boolean;
  fade?: boolean;
}) {
  const reduce = !!useReducedMotion();
  const Element = motion[as];

  const item: Variants = {
    hidden: fade
      ? { opacity: 0, y: reduce ? 0 : 16 }
      : { opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      ...(lift ? { boxShadow: "0 0 0 rgba(75,46,131,0)" } : {}),
      transition: { duration: reduce ? 0.2 : fade ? 0.6 : 0.75, ease },
    },
    hover:
      lift && !reduce
        ? { y: -8, boxShadow: "0 24px 48px rgba(75,46,131,0.18)", transition: { duration: 0.4, ease } }
        : {},
  };

  return (
    <Element
      className={[lift && "inner-lift", sheen && "relative overflow-hidden", className].filter(Boolean).join(" ")}
      variants={item}
      whileHover={lift ? "hover" : undefined}
    >
      {sheen && !reduce && <Sheen />}
      {children}
    </Element>
  );
}

/** Diagonal light sweep that crosses the card on hover (driven by the parent's "hover" variant). */
export function Sheen({ strength = "via-white/40" }: { strength?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 left-0 z-[1] w-1/2 -skew-x-12 bg-gradient-to-r from-transparent ${strength} to-transparent`}
      variants={{
        hidden: {},
        show: { x: "-130%", transition: { duration: 0 } },
        hover: { x: "330%", transition: { duration: 0.9, ease } },
      }}
      initial={{ x: "-130%" }}
    />
  );
}

/**
 * Section header shared by inner pages: kicker, word-mask title, optional
 * description and pill link — the same layout as the home page chapters.
 */
export function SectionHeader({
  kicker,
  title,
  description,
  link,
  id,
  center = false,
  className = "",
}: {
  kicker?: string;
  title: string;
  description?: string;
  link?: { href: string; label: string };
  id?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <Stagger
      as="header"
      amount={0.4}
      className={`inner-chapter-header ${center ? "is-center" : ""} ${className}`}
    >
      <div className="inner-chapter-copy">
        {kicker && (
          <FadeUp as="p" className={`section-kicker mb-3 ${center ? "justify-center" : ""}`}>
            {kicker}
          </FadeUp>
        )}
        <SplitHeading id={id} text={title} className="section-heading" />
        {description && (
          <FadeUp as="p" className="inner-chapter-description">
            {description}
          </FadeUp>
        )}
      </div>
      {link && (
        <FadeUp>
          <Link className="home-text-link group" href={link.href}>
            {link.label}
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </FadeUp>
      )}
    </Stagger>
  );
}

/** Simple fade-up used for copy blocks inside a <Stagger>. */
export function FadeUp({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ItemTag;
}) {
  return (
    <StaggerItem as={as} className={className} fade>
      {children}
    </StaggerItem>
  );
}

/**
 * Photo frame that wipes open when it scrolls into view, then drifts
 * (parallax) inside its frame and zooms gently on hover.
 */
export function ParallaxFrame({
  children,
  className,
  wipe = "up",
  range = 8,
}: {
  children: ReactNode;
  className?: string;
  wipe?: "up" | "left";
  range?: number;
}) {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${range}%`, `${range}%`]);

  const from = wipe === "left" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 100% 0%)";

  // The outer frame is what scrolls into view; the wipe runs on an inner layer.
  // (A fully clipped element never registers as intersecting, so it can't trigger itself.)
  return (
    <motion.div
      ref={ref}
      data-motion-reveal=""
      className={`relative overflow-hidden ${className ?? ""}`}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      whileHover="zoom"
    >
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: { clipPath: from },
          show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: reduce ? 0.2 : 1.05, ease } },
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={reduce ? undefined : { y, scale: 1 + (range * 2.2) / 100 }}
        >
          <motion.div
            className="absolute inset-0"
            variants={{ zoom: reduce ? {} : { scale: 1.06, transition: { duration: 1, ease } } }}
          >
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
