"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import Link from "next/link";
import type { TestimonialData } from "@/type/section";

const ease = [0.22, 1, 0.36, 1] as const;

export default function TestimonialsSection({ reviews }: { reviews: TestimonialData }) {
  const reduce = !!useReducedMotion();
  const words = reviews.ui.sectionTitle.split(" ");

  // ---------- Scroll variants ----------
  const header: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const heading: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
  };

  const word: Variants = {
    hidden: reduce ? { opacity: 0 } : { y: "105%", opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: reduce ? 0.2 : 0.7, ease } },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : 0.6, ease } },
  };

  const grid: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
  };

  // The figure carries both the scroll-in and the hover state
  const card: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 44, scale: reduce ? 1 : 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      boxShadow: "0 0 0 rgba(75,46,131,0)",
      transition: { duration: reduce ? 0.2 : 0.8, ease },
    },
    hover: reduce
      ? {}
      : {
          y: -8,
          boxShadow: "0 24px 48px rgba(75,46,131,0.18)",
          transition: { duration: 0.4, ease },
        },
  };

  // Large decorative quote mark: fades in, then tilts and grows on hover
  const mark: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -20 },
    show: {
      opacity: 0.12,
      scale: 1,
      rotate: 0,
      transition: { duration: reduce ? 0.2 : 0.8, ease, delay: 0.25 },
    },
    hover: reduce
      ? {}
      : { opacity: 0.25, scale: 1.15, rotate: 8, transition: { duration: 0.5, ease } },
  };

  const quote: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.2 : 0.7, ease, delay: 0.2 },
    },
  };

  const caption: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.2 : 0.6, ease, delay: 0.4 },
    },
    hover: reduce ? {} : { x: 6, transition: { duration: 0.4, ease } },
  };

  const sheen: Variants = {
    hidden: {},
    show: { x: "-130%" },
    hover: { x: "130%", transition: { duration: 0.9, ease } },
  };

  return (
    <section className="section-shell section-space">
      <motion.header
        className="home-chapter-header"
        variants={header}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.h2
          className="section-heading"
          variants={heading}
          aria-label={reviews.ui.sectionTitle}
        >
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              aria-hidden="true"
              style={{
                display: "inline-block",
                overflow: "hidden",
                verticalAlign: "bottom",
                paddingBottom: "0.12em",
                marginBottom: "-0.12em",
                marginRight: "0.25em",
              }}
            >
              <motion.span style={{ display: "inline-block" }} variants={word}>
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <motion.div variants={fadeUp}>
          <Link className="home-text-link group" href="/testimonial">
            Read client stories
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </motion.header>

      <motion.div
        className="home-quotes"
        variants={grid}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {reviews.testimonials.slice(0, 3).map((review) => (
          <motion.figure
            key={review.id}
            className="relative overflow-hidden"
            variants={card}
            whileHover="hover"
            whileTap={reduce ? undefined : { scale: 0.985 }}
          >
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                variants={sheen}
              />
            )}

            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-0 font-heading text-[110px] leading-none text-accent"
              variants={mark}
            >
              ”
            </motion.span>

            <motion.blockquote variants={quote}>“{review.content}”</motion.blockquote>

            <motion.figcaption variants={caption}>
              {review.name}
              <span>{review.role}</span>
            </motion.figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}