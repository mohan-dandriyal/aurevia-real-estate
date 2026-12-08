"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
  type Variants,
} from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { HomeHeroData } from "@/type/section";

const ease = [0.22, 1, 0.36, 1] as const;

function SlideCopy({
  slide,
  distance,
  reduce,
}: {
  slide: HomeHeroData["slides"][number];
  distance: number;
  reduce: boolean;
}) {
  const isPresent = useIsPresent();
  const text = slide.title.join(" ");
  const words = text.split(" ");

  // Parent: just orchestrates the stagger
  const copy: Variants = {
    enter: {},
    visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
    exit: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
  };

  // Headline: words rise out of a mask
  const heading: Variants = {
    enter: {},
    visible: { transition: { staggerChildren: 0.07 } },
    exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  };

  const word: Variants = {
    enter: reduce ? { opacity: 0 } : { y: "105%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: reduce ? 0.2 : 0.7, ease },
    },
    exit: reduce
      ? { opacity: 0, transition: { duration: 0.15 } }
      : { y: "-105%", opacity: 0, transition: { duration: 0.35, ease } },
  };

  // Description: slides in from the direction of travel
  const paragraph: Variants = {
    enter: { opacity: 0, x: distance, y: reduce ? 0 : 12 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: reduce ? 0.2 : 0.6, ease },
    },
    exit: {
      opacity: 0,
      x: -distance,
      transition: { duration: 0.3, ease },
    },
  };

  return (
    <motion.div
      className="home-arrival-copy"
      aria-hidden={!isPresent}
      variants={copy}
      initial="enter"
      animate="visible"
      exit="exit"
    >
      <motion.h1 variants={heading} aria-label={text}>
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
      </motion.h1>

      <motion.p variants={paragraph}>{slide.description}</motion.p>
    </motion.div>
  );
}

export default function HomeHero({ data }: { data: HomeHeroData }) {
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 1 });
  const reduceMotion = !!useReducedMotion();
  const slide = data.slides[index];
  const distance = reduceMotion ? 0 : direction * 36;
  if (!slide) return null;

  function advance(direction: number) {
    setSlide(({ index }) => ({
      index: (index + direction + data.slides.length) % data.slides.length,
      direction,
    }));
  }

  const controlIcon = (dir: 1 | -1): Variants => ({
    rest: { x: 0 },
    hover: reduceMotion ? {} : { x: 4 * dir, transition: { duration: 0.25, ease } },
  });

  return (
    <section className="home-arrival" aria-label={data.ui.carouselLabel}>
      <div className="home-arrival-image">
        {data.slides.map(({ image, imageAlt }, imageIndex) => {
          const active = index === imageIndex;

          return (
            <motion.div
              key={imageIndex}
              className="home-arrival-photo"
              aria-hidden={!active}
              // First slide: zoom-out + fade on page load
              initial={
                imageIndex === 0 && !reduceMotion
                  ? { opacity: 0, scale: 1.18, x: 0 }
                  : false
              }
              animate={{
                opacity: active ? 1 : 0,
                x: active || reduceMotion ? 0 : distance / 3,
                scale: active || reduceMotion ? 1 : 1.08,
              }}
              transition={{
                opacity: { duration: reduceMotion ? 0.2 : 0.9, ease },
                x: { duration: reduceMotion ? 0.2 : 0.9, ease },
                // slow settle gives the active photo a gentle zoom
                scale: { duration: reduceMotion ? 0.2 : active ? 1.8 : 0.9, ease },
              }}
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="100vw"
                className="object-cover"
                loading="eager"
                fetchPriority={imageIndex === 0 ? "high" : "low"}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="section-shell home-arrival-stage">
        <div className="home-arrival-title">
          <div
            className="home-arrival-copy-stack"
            aria-live="polite"
            aria-atomic="true"
          >
            {/* initial (default true) so the first slide animates on load */}
            <AnimatePresence custom={distance}>
              <SlideCopy
                key={index}
                slide={slide}
                distance={distance}
                reduce={reduceMotion}
              />
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          className="home-arrival-controls"
          role="group"
          aria-label={data.ui.controlsLabel}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.8, ease }}
        >
          <motion.button
            type="button"
            initial="rest"
            whileHover="hover"
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
            onClick={() => advance(-1)}
            aria-label={data.ui.previousLabel}
          >
            <motion.span variants={controlIcon(-1)} style={{ display: "inline-flex" }}>
              <ArrowLeft size={19} />
            </motion.span>
          </motion.button>

          <motion.button
            type="button"
            initial="rest"
            whileHover="hover"
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
            onClick={() => advance(1)}
            aria-label={data.ui.nextLabel}
          >
            <motion.span variants={controlIcon(1)} style={{ display: "inline-flex" }}>
              <ArrowRight size={19} />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}