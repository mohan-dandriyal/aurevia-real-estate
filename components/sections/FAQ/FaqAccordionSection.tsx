"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { FaqItem } from "@/type/section";
import { Reveal } from "../Home/HomeMotion";

export default function FaqAccordionSection({ faqs }: { faqs: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(1);
  const id = useId();
  const reduced = useReducedMotion();

  return (
    <div className="faq-questions grid gap-3">
      {faqs.map((faq, index) => (
        <Reveal
          key={faq.question}
          className="overflow-hidden rounded-xl border border-border bg-surface"
        >
          <h2 className="!text-left !text-xl sm:!text-2xl">
            <button
              type="button"
              aria-expanded={open === index}
              aria-controls={`${id}-${index}`}
              onClick={() => setOpen(open === index ? null : index)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-bg-alt aria-expanded:bg-accent-soft aria-expanded:text-text sm:px-7"
            >
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="inline-grid size-8 shrink-0 place-items-center rounded-full border border-current font-primary text-lg"
              >
                {open === index ? "−" : "+"}
              </span>
            </button>
          </h2>
          <div id={`${id}-${index}`}>
            <AnimatePresence initial={false}>
              {open === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="p-5 text-sm leading-relaxed text-text-light sm:px-7">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
