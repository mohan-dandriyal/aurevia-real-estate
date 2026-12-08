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
import type { ServiceListingData } from "@/type/section";
import HomeImage from "./HomeImage";

const ease = [0.22, 1, 0.36, 1] as const;
const MotionLink = motion.create(Link);

export default function OurServicesSection({ services }: { services: ServiceListingData }) {
  const reduce = !!useReducedMotion();
  const title = "Property advice for your next move";
  const words = title.split(" ");

  // Photo parallax on scroll
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  // ---------- Scroll variants ----------
  const intro: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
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

  const photoReveal: Variants = {
    hidden: {
      opacity: 0,
      clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
    },
    show: {
      opacity: 1,
      clipPath: "inset(0 0 0% 0)",
      transition: { duration: reduce ? 0.2 : 1, ease },
    },
  };

  const list: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: reduce ? 0.2 : 0.7, ease },
    },
  };

  // ---------- Hover variants ----------
  const card: Variants = {
    rest: { y: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" },
    hover: reduce
      ? {}
      : {
          y: -6,
          boxShadow: "0 22px 44px rgba(0,0,0,0.35)",
          transition: { duration: 0.4, ease },
        },
  };

  return (
    <section className="home-advisory">
      <div className="section-shell section-space home-advisory-layout">
        {/* Intro */}
        <motion.div
          className="home-advisory-intro"
          variants={intro}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.h2 className="section-heading" variants={heading} aria-label={title}>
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
            <Link className="home-text-link group" href="/services">
              All property services
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>

          <motion.div
            ref={photoRef}
            className="home-advisory-photo relative overflow-hidden"
            variants={photoReveal}
          >
            <motion.div
              className="absolute inset-0"
              style={reduce ? undefined : { y: parallaxY, scale: 1.18 }}
            >
              <HomeImage
                src={services.services[0].image}
                sizes="(min-width: 760px) 34vw, 100vw"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Service cards */}
        <motion.ul
          className="home-service-index"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
        >
          {services.services.map((service) => (
            <motion.li key={service.id} variants={item}>
              <MotionLink
                href={`${services.ui.detailBasePath}/${service.id}`}
                className="home-service-card"
                aria-labelledby={`home-service-${service.id}-title`}
                aria-describedby={`home-service-${service.id}-description`}
                variants={card}
                initial="rest"
                animate="rest"
                whileHover="hover"
                whileTap={reduce ? undefined : { scale: 0.985 }}
              >
                <div className="home-service-media" aria-hidden="true">
                  <HomeImage src={service.image} sizes="(min-width: 800px) 28vw, (min-width: 600px) 50vw, 100vw" />
                  <span className="home-service-name">{service.title}</span>
                </div>
                <div className="home-service-overlay">
                  <h3 id={`home-service-${service.id}-title`}>{service.title}</h3>
                  <p id={`home-service-${service.id}-description`}>{service.desc}</p>
                </div>
                <ArrowUpRight className="home-service-arrow" size={18} aria-hidden="true" />
              </MotionLink>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}