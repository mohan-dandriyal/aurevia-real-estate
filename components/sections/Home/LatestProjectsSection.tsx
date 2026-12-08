"use client";

import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import type { LatestProjectsData, PropertyCatalogData } from "@/type/section";
import HomeImage from "./HomeImage";

const ease = [0.22, 1, 0.36, 1] as const;
const MotionLink = motion.create(Link);

type Property = PropertyCatalogData["properties"][number];

function PropertyCard({
  property,
  index,
  reduce,
}: {
  property: Property;
  index: number;
  reduce: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);

  // Scroll parallax: the photo drifts slightly inside the card
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 48, scale: reduce ? 1 : 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: reduce ? 0.2 : 0.8, ease },
    },
  };

  const card: Variants = {
    rest: { y: 0, boxShadow: "0 0 0 rgba(53,34,79,0)" },
    hover: reduce
      ? {}
      : {
          y: -8,
          boxShadow: "0 24px 50px rgba(53,34,79,0.25)",
          transition: { duration: 0.45, ease },
        },
  };

  const photo: Variants = {
    rest: { scale: 1 },
    hover: reduce ? {} : { scale: 1.08, transition: { duration: 0.9, ease } },
  };

  const shade: Variants = {
    rest: { opacity: 0 },
    hover: { opacity: 1, transition: { duration: 0.4 } },
  };

  const sheen: Variants = {
    rest: { x: "-130%" },
    hover: reduce ? {} : { x: "130%", transition: { duration: 0.9, ease } },
  };

  const text: Variants = {
    rest: { y: 0 },
    hover: reduce ? {} : { y: -4, transition: { duration: 0.4, ease } },
  };

  const arrow: Variants = {
    rest: { scale: 1, backgroundColor: "rgba(255,255,255,0)", color: "#ffffff" },
    hover: {
      scale: 1.12,
      backgroundColor: "rgba(255,255,255,1)",
      color: "#35224f",
      transition: { duration: 0.3, ease },
    },
  };

  return (
    <motion.li ref={ref} variants={item}>
      <MotionLink
        className="home-property-card group relative block overflow-hidden"
        href={`/properties/${property.id}`}
        variants={card}
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileTap={reduce ? undefined : { scale: 0.985 }}
      >
        {/* Photo: parallax (scroll) + zoom (hover) */}
        <motion.div
          className="absolute inset-0"
          style={reduce ? undefined : { y: parallaxY, scale: 1.15 }}
        >
          <motion.div className="size-full" variants={photo}>
            <HomeImage
              src={property.image}
              sizes={
                index === 0
                  ? "(min-width: 1000px) 50vw, 100vw"
                  : "(min-width: 1000px) 25vw, (min-width: 600px) 50vw, 100vw"
              }
            />
          </motion.div>
        </motion.div>

        {/* Darkening gradient on hover */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1030]/70 via-transparent to-transparent"
          variants={shade}
        />

        {/* Light sheen sweep */}
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            variants={sheen}
          />
        )}

        <div className="home-property-details">
          <motion.div variants={text}>
            <p>{property.location}</p>
            <h3>{property.title}</h3>
            <p>{property.price}</p>
          </motion.div>

          <motion.span
            aria-hidden="true"
            variants={arrow}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/40"
          >
            <ArrowUpRight size={20} />
          </motion.span>
        </div>
      </MotionLink>
    </motion.li>
  );
}

export default function LatestProjectsSection({
  projects,
  catalog,
}: {
  projects: LatestProjectsData;
  catalog: PropertyCatalogData;
}) {
  const reduce = !!useReducedMotion();
  const words = projects.title.split(" ");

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
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };

  return (
    <section id="latest-projects" className="section-shell section-space home-listings">
      <motion.header
        className="home-chapter-header"
        variants={header}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.h2 className="section-heading" variants={heading} aria-label={projects.title}>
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
          <Link className="home-text-link group" href={projects.viewAllUrl}>
            {projects.viewAllText}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </motion.header>

      <motion.ul
        className="home-listing-grid"
        variants={grid}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {catalog.properties.map((property, index) => (
          <PropertyCard key={property.id} property={property} index={index} reduce={reduce} />
        ))}
      </motion.ul>
    </section>
  );
}