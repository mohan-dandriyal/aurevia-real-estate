"use client";

import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import type { HomeBlogData } from "@/type/section";
import HomeImage from "./HomeImage";

const ease = [0.22, 1, 0.36, 1] as const;

type Article = HomeBlogData["blogs"][number];

function BlogCard({
  article,
  basePath,
  reduce,
}: {
  article: Article;
  basePath: string;
  reduce: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);

  // Scroll-linked: the photo drifts inside its frame while the card passes through the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  // Scroll-linked: the arrow rotates slowly as the card scrolls by
  const arrowRotate = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  // ---------- Reveal variants (play once) ----------
  const card: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 48, scale: reduce ? 1 : 0.96 },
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
          boxShadow: "0 24px 48px rgba(75,46,131,0.2)",
          transition: { duration: 0.4, ease },
        },
  };

  const thumb: Variants = {
    hidden: { clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" },
    show: {
      clipPath: "inset(0 0 0% 0)",
      transition: { duration: reduce ? 0.2 : 1, ease, delay: 0.1 },
    },
  };

  const photo: Variants = {
    hidden: {},
    show: {},
    hover: reduce ? {} : { scale: 1.08, transition: { duration: 0.9, ease } },
  };

  const sheen: Variants = {
    hidden: {},
    show: { x: "-130%" },
    hover: { x: "130%", transition: { duration: 0.9, ease } },
  };

  const text: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.2 : 0.7, ease, delay: 0.3 },
    },
    hover: reduce ? {} : { x: 6, transition: { duration: 0.4, ease } },
  };

  const arrow: Variants = {
    hidden: {},
    show: {},
    hover: reduce
      ? {}
      : { x: 4, y: -4, scale: 1.15, transition: { type: "spring", stiffness: 300, damping: 18 } },
  };

  return (
    <motion.li
      ref={ref}
      variants={card}
      whileHover="hover"
      whileTap={reduce ? undefined : { scale: 0.985 }}
    >
      <Link href={`${basePath}/${article.id}`}>
        <motion.div className="home-journal-thumbnail relative overflow-hidden" variants={thumb}>
          {/* Scroll parallax layer */}
          <motion.div
            className="relative h-full w-full"
            style={reduce ? undefined : { y: parallaxY, scale: 1.2 }}
          >
            {/* Hover zoom layer */}
            <motion.div className="relative h-full w-full" variants={photo}>
              <HomeImage
                src={article.image}
                sizes="(min-width: 800px) 33vw, (min-width: 600px) 50vw, 100vw"
              />
            </motion.div>
          </motion.div>

          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              variants={sheen}
            />
          )}
        </motion.div>

        <div className="home-journal-caption">
          <motion.div variants={text}>
            <p className="home-label">{article.date}</p>
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
          </motion.div>

          <motion.span aria-hidden="true" variants={arrow} style={{ display: "inline-flex" }}>
            <motion.span
              style={{ display: "inline-flex", rotate: reduce ? 0 : arrowRotate }}
            >
              <ArrowUpRight size={22} />
            </motion.span>
          </motion.span>
        </div>
      </Link>
    </motion.li>
  );
}

export default function LatestBlogsSection({ journal }: { journal: HomeBlogData }) {
  const reduce = !!useReducedMotion();
  const words = journal.title.split(" ");

  // Section-level scroll progress
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Heading drifts up slightly slower than the page (parallax)
  const headerY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // A line under the header draws itself as you scroll through the section
  const lineProgress = useSpring(
    useTransform(scrollYProgress, [0.1, 0.55], [0, 1]),
    { stiffness: 120, damping: 28, mass: 0.4 }
  );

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
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
  };

  return (
    <section ref={sectionRef} className="home-journal">
      <div className="section-shell section-space">
        <motion.div style={reduce ? undefined : { y: headerY }}>
          <motion.header
            className="home-chapter-header"
            variants={header}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            <motion.h2 className="section-heading" variants={heading} aria-label={journal.title}>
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
              <Link className="home-text-link group" href={journal.detailBasePath}>
                {journal.viewAllText}
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>
          </motion.header>
        </motion.div>

        {/* Scroll-drawn divider */}
        {!reduce && (
          <motion.div
            aria-hidden="true"
            className="mb-6 h-px w-full origin-left bg-accent/40"
            style={{ scaleX: lineProgress }}
          />
        )}

        <motion.ul
          className="home-journal-index"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
        >
          {journal.blogs.map((article) => (
            <BlogCard
              key={article.id}
              article={article}
              basePath={journal.detailBasePath}
              reduce={reduce}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}