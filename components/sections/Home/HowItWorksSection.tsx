"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import Link from "next/link";
import type { HighlightData } from "@/type/section";
import HomeImage from "./HomeImage";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HowItWorksSection({ journey }: { journey: HighlightData }) {
  const reduce = !!useReducedMotion();
  const words = journey.title.split(" ");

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

  const list: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };

  // The li carries both the scroll-in (hidden/show) and the hover state
  const card: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      boxShadow: "0 0 0 rgba(75,46,131,0)",
      transition: { duration: reduce ? 0.2 : 0.7, ease },
    },
    hover: reduce
      ? {}
      : {
          y: -8,
          boxShadow: "0 22px 44px rgba(75,46,131,0.2)",
          transition: { duration: 0.4, ease },
        },
  };

  // Step number: pops in on scroll, spins and grows on hover
  const badge: Variants = {
    hidden: reduce ? { opacity: 0 } : { scale: 0, rotate: -90, opacity: 0 },
    show: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: reduce
        ? { duration: 0.2 }
        : { type: "spring", stiffness: 260, damping: 18, delay: 0.2 },
    },
    hover: reduce
      ? {}
      : { scale: 1.18, rotate: 360, transition: { duration: 0.6, ease } },
  };

  const text: Variants = {
    hidden: {},
    show: {},
    hover: reduce ? {} : { x: 6, transition: { duration: 0.4, ease } },
  };

  return (
    <section className="home-journey">
      <div className="section-shell section-space">
        <motion.header
          className="home-chapter-header"
          variants={header}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <div>
            <motion.h2 className="section-heading" variants={heading} aria-label={journey.title}>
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
            <motion.p variants={fadeUp}>{journey.tagline}</motion.p>
          </div>

          <motion.div variants={fadeUp}>
            <Link className="home-text-link group" href="/book">
              Book a consultation
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>
        </motion.header>

        <motion.ol
          className="home-journey-steps"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {journey.steps.map((step, index) => (
            <motion.li
              key={step.title}
              className="relative overflow-hidden"
              variants={card}
              whileHover="hover"
              whileTap={reduce ? undefined : { scale: 0.985 }}
            >
              <HomeImage
                src={step.image ?? journey.image}
                sizes="(min-width: 800px) 33vw, (min-width: 600px) 50vw, 100vw"
              />
              <div className="home-journey-caption">
                <motion.span className="home-journey-badge" aria-hidden="true" variants={badge}>
                  {index + 1}
                </motion.span>
                <motion.div variants={text}>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </motion.div>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}