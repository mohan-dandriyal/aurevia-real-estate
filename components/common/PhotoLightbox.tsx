"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxPhoto = {
  src: string;
  alt: string;
  title?: string;
  kicker?: string;
  description?: string;
};

export type LightboxLabels = {
  dialog: string;
  close: string;
  previous: string;
  next: string;
  /** Use {number} and {total}. */
  thumb: string;
};

const SWIPE_DISTANCE = 50;

/**
 * Full-screen photo viewer shared by the gallery page and property galleries.
 * Render it only while open; it locks page scroll, traps focus, supports
 * arrow keys / Esc, swipe on touch, and returns focus to the opener on close.
 */
export default function PhotoLightbox({
  photos,
  index,
  onIndexChange,
  onClose,
  labels,
}: {
  photos: LightboxPhoto[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  labels: LightboxLabels;
}) {
  const reduce = !!useReducedMotion();
  const total = photos.length;
  const photo = photos[index];
  const [direction, setDirection] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLUListElement>(null);
  const swipeStart = useRef<number | null>(null);

  const go = useCallback(
    (delta: number) => {
      if (total < 2) return;
      setDirection(delta);
      onIndexChange((index + delta + total) % total);
    },
    [index, total, onIndexChange],
  );

  const jump = (target: number) => {
    setDirection(target > index ? 1 : -1);
    onIndexChange(target);
  };

  // Scroll lock, initial focus, focus restore.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, []);

  // Keyboard: Esc, arrows, and keep Tab inside the dialog.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Keep the active thumbnail visible.
  useEffect(() => {
    thumbsRef.current
      ?.querySelector<HTMLElement>('[aria-current="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) go(distance < 0 ? 1 : -1);
  };

  if (!photo) return null;

  const offset = reduce ? 0 : 60;
  const thumbLabel = (n: number) =>
    labels.thumb.replace("{number}", String(n)).replace("{total}", String(total));

  return createPortal(
    <motion.div
      ref={dialogRef}
      className="photo-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={labels.dialog}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <div className="photo-lightbox-bar">
        <p className="photo-lightbox-count" aria-live="polite">
          <strong>{String(index + 1).padStart(2, "0")}</strong> / {String(total).padStart(2, "0")}
        </p>
        <button ref={closeRef} type="button" className="photo-lightbox-btn" onClick={onClose} aria-label={labels.close}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div
        className="photo-lightbox-stage"
        onClick={(event) => event.target === event.currentTarget && onClose()}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={photo.src}
            className="photo-lightbox-frame"
            custom={direction}
            initial={{ opacity: 0, x: direction * offset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -offset }}
            transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.target === event.currentTarget && onClose()}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="photo-lightbox-image" priority draggable={false} />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button type="button" className="photo-lightbox-btn photo-lightbox-nav is-prev" onClick={() => go(-1)} aria-label={labels.previous}>
              <ChevronLeft size={26} aria-hidden="true" />
            </button>
            <button type="button" className="photo-lightbox-btn photo-lightbox-nav is-next" onClick={() => go(1)} aria-label={labels.next}>
              <ChevronRight size={26} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="photo-lightbox-foot">
        {(photo.title || photo.kicker) && (
          <div className="photo-lightbox-caption">
            {photo.kicker && <span className="photo-lightbox-kicker">{photo.kicker}</span>}
            {photo.title && <span className="photo-lightbox-title">{photo.title}</span>}
            {photo.description && <span className="photo-lightbox-desc">{photo.description}</span>}
          </div>
        )}
        {total > 1 && (
          <ul ref={thumbsRef} className="photo-lightbox-thumbs">
            {photos.map((item, n) => (
              <li key={item.src + n}>
                <button
                  type="button"
                  onClick={() => jump(n)}
                  aria-label={thumbLabel(n + 1)}
                  aria-current={n === index ? "true" : undefined}
                >
                  <Image src={item.src} alt="" fill sizes="96px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>,
    document.body,
  );
}
