"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import type { GalleryData } from "@/type/section";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeader, ease } from "@/components/common/Motion";
import PhotoLightbox from "@/components/common/PhotoLightbox";
import { Photo } from "../Home/HomeMotion";
import { imageZoom, shell } from "../Home/HomeStyles";

export default function GalleryGridSection({ data }: { data: GalleryData }) {
  const { portfolio, ui } = data;
  const [index, setIndex] = useState<number | null>(null);
  const reduce = !!useReducedMotion();

  return (
    <section className="gallery-work section-space" aria-labelledby="gallery-work-title">
      <div className={shell}>
        <SectionHeader
          id="gallery-work-title"
          kicker={ui.subtitle}
          title={ui.title}
          description={ui.description}
        />
        <motion.div
          className="property-photo-board"
          role="group"
          aria-label={ui.selectionLabel}
          data-motion-reveal=""
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          {portfolio.map((item, position) => (
            <motion.button
              key={item.id}
              type="button"
              data-button-motion="photo"
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: reduce ? 0.2 : 0.75, ease } },
              }}
              aria-label={ui.enlargeLabel + " " + item.title}
              aria-haspopup="dialog"
              onClick={() => setIndex(position)}
              className="property-photo-tile group cursor-zoom-in"
            >
              <Photo
                src={item.image}
                alt=""
                sizes={
                  position % 6 === 0 || position % 6 === 5
                    ? "(min-width: 600px) 50vw, 100vw"
                    : "(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw"
                }
                className={imageZoom}
              />
              <span className="gallery-photo-caption">
                <span>
                  <span className="gallery-photo-category">{item.category}</span>
                  <span className="gallery-photo-title">{item.title}</span>
                </span>
                <Maximize2 className="gallery-photo-expand" size={16} aria-hidden="true" />
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {index !== null && (
        <PhotoLightbox
          photos={portfolio.map((item) => ({
            src: item.image,
            alt: item.title,
            title: item.title,
            kicker: item.category,
            description: item.desc,
          }))}
          index={index}
          onIndexChange={setIndex}
          onClose={() => setIndex(null)}
          labels={{
            dialog: ui.fullscreenAlt,
            close: ui.closeGalleryLabel,
            previous: ui.previousFullscreenLabel,
            next: ui.nextFullscreenLabel,
            thumb: ui.thumbLabel,
          }}
        />
      )}
    </section>
  );
}
