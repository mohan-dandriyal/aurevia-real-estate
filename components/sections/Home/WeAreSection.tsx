"use client";

import { ArrowUpRight } from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FeatureData, HomeStatsData } from "@/type/section";
import HomeImage from "./HomeImage";

const ease = [0.22, 1, 0.36, 1] as const;

/** Counts "520+", "95%", "15", "4.8" etc. up from 0 when in view */
function CountUp({ value, reduce }: { value: string | number; reduce: boolean }) {
  const text = String(value);
  const match = text.match(/^(\D*)([\d,.]+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const progress = useMotionValue(0);
  const [display, setDisplay] = useState(match && !reduce ? "0" : match?.[2] ?? text);

  const raw = match?.[2] ?? "";
  const target = parseFloat(raw.replace(/,/g, ""));
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  const useCommas = raw.includes(",");

  useEffect(() => {
    if (!match || reduce || !inView || Number.isNaN(target)) return;

    const format = (n: number) =>
      useCommas
        ? n.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })
        : n.toFixed(decimals);

    const unsubscribe = progress.on("change", (n) => setDisplay(format(n)));
    const controls = animate(progress, target, { duration: 1.8, ease });

    return () => {
      unsubscribe();
      controls.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (!match) return <>{text}</>;

  return (
    <span ref={ref}>
      {match[1]}
      {display}
      {match[3]}
    </span>
  );
}

export default function WeAreSection({
  story,
  stats,
}: {
  story: FeatureData;
  stats: HomeStatsData;
}) {
  const reduce = !!useReducedMotion();
  const words = story.title.split(" ");

  // Photo parallax
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const items = [
    [stats.experienceLabel, stats.experience],
    [stats.satisfactionLabel, stats.satisfaction],
    [stats.projectsLabel, stats.projects],
    [stats.membersLabel, stats.members],
  ];

  // ---------- Scroll variants ----------
  const copy: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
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
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : 0.6, ease } },
  };

  const statsList: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };

  const stat: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 32, scale: reduce ? 1 : 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: reduce ? 0.2 : 0.7, ease },
    },
  };

  // ---------- Hover variants ----------
  const statHover: Variants = {
    rest: { y: 0, boxShadow: "0 0 0 rgba(75,46,131,0)" },
    hover: reduce
      ? {}
      : {
          y: -6,
          boxShadow: "0 18px 36px rgba(75,46,131,0.22)",
          transition: { duration: 0.4, ease },
        },
  };

  const statSheen: Variants = {
    rest: { x: "-130%" },
    hover: reduce ? {} : { x: "130%", transition: { duration: 0.9, ease } },
  };

  const photoHover: Variants = {
    rest: { scale: 1 },
    hover: reduce ? {} : { scale: 1.05, transition: { duration: 1, ease } },
  };

  return (
    <section className="section-shell section-space home-agency">
      {/* Photo */}
      <motion.div
        ref={photoRef}
        className="home-agency-photo relative min-h-[320px] overflow-hidden"
        initial={false}
        whileInView={reduce ? undefined : { opacity: [0.7, 1] }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduce ? 0.2 : 0.6, ease }}
        whileHover="hover"
      >
        {/* Wipe reveal on its own layer */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          whileInView={reduce ? undefined : { clipPath: ["inset(0 100% 0 0)", "inset(0 0 0 0)"] }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduce ? 0.2 : 1.1, ease }}
        >
          {/* Parallax layer */}
          <motion.div
            className="absolute inset-0"
            style={reduce ? undefined : { y: parallaxY, scale: 1.18 }}
          >
            {/* Hover zoom layer */}
            <motion.div
              className="absolute inset-0"
              variants={photoHover}
              initial="rest"
            >
              <HomeImage
                src={story.image}
                alt={story.imageAlt}
                sizes="(min-width: 760px) 50vw, 100vw"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Copy */}
      <motion.div
        className="home-agency-copy"
        variants={copy}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2 className="section-heading" variants={heading} aria-label={story.title}>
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

        <motion.p variants={fadeUp}>{story.description}</motion.p>

        <motion.div variants={fadeUp}>
          <Link className="home-text-link group" href={story.learnMoreUrl}>
            About Aurevia Real Estate
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        <motion.dl variants={statsList}>
          {items.map(([label, value]) => (
            <motion.div key={label} variants={stat}>
              <motion.div
                className="relative h-full overflow-hidden"
                variants={statHover}
                initial="rest"
                animate="rest"
                whileHover="hover"
              >
                {!reduce && (
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    variants={statSheen}
                  />
                )}
                <dt>{label}</dt>
                <dd>
                  <CountUp value={value} reduce={reduce} />
                </dd>
              </motion.div>
            </motion.div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}