"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { GalleryData } from "@/type/section";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeader, ease } from "@/components/common/Motion";
import { Photo } from "../Home/HomeMotion";
import { imageZoom, shell } from "../Home/HomeStyles";

export default function GalleryGridSection({ data }: { data: GalleryData }) {
  const { portfolio, ui } = data;
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const reduce = !!useReducedMotion();
  const selected = portfolio[index];

  function move(offset: number) {
    setIndex(
      (previous) => (previous + offset + portfolio.length) % portfolio.length,
    );
  }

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
              onClick={() => { setIndex(position); dialog.current?.showModal(); }}
              className="property-photo-tile group"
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
      <dialog
        ref={dialog}
        aria-label={ui.fullscreenAlt}
        className="gallery-dialog m-auto w-[min(94vw,1000px)] rounded-2xl border border-border bg-surface p-3 text-text backdrop:bg-[#1c1030]/85 sm:p-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        {selected && (
          <>
            <div className="relative aspect-[1.5] max-h-[65dvh]">
              <Photo
                src={selected.image}
                alt={selected.title}
                sizes="92vw"
                className="!object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <p aria-live="polite" className="font-bold">
                {selected.title}
              </p>
              <div className="flex gap-1.5 [&_button]:grid [&_button]:size-9 [&_button]:place-items-center [&_button]:rounded-full [&_button]:border [&_button]:border-border [&_button:hover]:bg-accent [&_button:hover]:text-on-accent">
                <button
                  type="button"
                  aria-label={ui.previousFullscreenLabel}
                  onClick={() => move(-1)}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  aria-label={ui.nextFullscreenLabel}
                  onClick={() => move(1)}
                >
                  <ArrowRight size={16} />
                </button>
                <form method="dialog">
                  <button aria-label={ui.closeGalleryLabel}>
                    <X size={16} />
                  </button>
                </form>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
