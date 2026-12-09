"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import Link from "next/link";
import type {
  LatestProjectsData,
  PropertyCatalogData,
} from "@/type/section";
import HomeImage from "./HomeImage";

const ease = [0.22, 1, 0.36, 1] as const;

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
  const item: Variants = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : 35,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.8,
        ease,
      },
    },
  };

  return (
    <motion.li variants={item}>
      <Link
        href={`/properties/${property.id}`}
        className="home-property-card relative isolate block overflow-hidden"
      >
        {/* Property Image */}
        <div className="absolute inset-0">
          <HomeImage
            src={property.image}
            sizes={
              index === 0
                ? "(min-width: 1000px) 50vw, 100vw"
                : "(min-width: 1000px) 25vw, (min-width: 600px) 50vw, 100vw"
            }
          />
        </div>

        {/* Always Visible Linear Gradient */}
        <div
          aria-hidden="true"
          className="home-property-overlay pointer-events-none absolute inset-0"
        />

        {/* Property Content */}
        <div className="home-property-details">
          <div className="min-w-0 flex-1">
            {/* Location */}
            <div className="home-property-location">
              <MapPin
                size={14}
                strokeWidth={1.6}
                className="shrink-0"
              />

              <p>{property.location}</p>
            </div>

            {/* Title */}
            <h3 className="home-property-title">
              {property.title}
            </h3>

            {/* Price */}
            <p className="home-property-price">
              {property.price}
            </p>
          </div>

          {/* Arrow Icon */}
          <span
            aria-hidden="true"
            className="home-property-arrow"
          >
            <ArrowUpRight
              size={22}
              strokeWidth={1.6}
            />
          </span>
        </div>
      </Link>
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
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const heading: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.07,
      },
    },
  };

  const word: Variants = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : "105%",
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: reduce ? 0 : 0.7,
        ease,
      },
    },
  };

  const fadeUp: Variants = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : 16,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.6,
        ease,
      },
    },
  };

  const grid: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.12,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };

  return (
    <section
      id="latest-projects"
      className="section-shell section-space home-listings"
    >
      {/* Section Header */}
      <motion.header
        className="home-chapter-header"
        variants={header}
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.3,
        }}
      >
        <motion.h2
          className="section-heading"
          variants={heading}
          aria-label={projects.title}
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
              <motion.span
                style={{
                  display: "inline-block",
                }}
                variants={word}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <motion.div variants={fadeUp}>
          <Link
            className="home-text-link"
            href={projects.viewAllUrl}
          >
            {projects.viewAllText}

            <ArrowUpRight
              size={17}
              strokeWidth={1.6}
            />
          </Link>
        </motion.div>
      </motion.header>

      {/* Property Cards */}
      <motion.ul
        className="home-listing-grid"
        variants={grid}
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.05,
        }}
      >
        {catalog.properties.map((property, index) => (
          <PropertyCard
            key={property.id}
            property={property}
            index={index}
            reduce={reduce}
          />
        ))}
      </motion.ul>
    </section>
  );
}