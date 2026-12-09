"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const numberPattern = /^([^\d-]*)(-?\d[\d,]*(?:\.\d+)?)(.*)$/;

export default function CountUp({ value }: { value: string | number }) {
  const text = String(value);
  const element = useRef<HTMLSpanElement>(null);
  const visible = useInView(element, { once: true, amount: 0.55 });
  const reduced = useReducedMotion();
  // Start from the zero form ("0+", "0%") so the count-up never flashes the final value first.
  const [display, setDisplay] = useState(() => {
    const parts = text.match(numberPattern);
    return parts ? `${parts[1]}0${parts[3]}` : text;
  });

  useEffect(() => {
    const parts = text.match(numberPattern);
    if (reduced || !visible || !parts) return;
    const [, prefix, digits, suffix] = parts;
    const target = Number(digits.replace(/,/g, ""));
    if (!Number.isFinite(target) || target === 0) return;
    const decimals = digits.split(".")[1]?.length ?? 0;
    const format = new Intl.NumberFormat("en-US", {
      useGrouping: digits.includes(","),
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

    const controls = animate(0, target, {
      duration: 1.15,
      ease: "easeOut",
      onUpdate: (latest) =>
        setDisplay(`${prefix}${format.format(latest)}${suffix}`),
      onComplete: () => setDisplay(text),
    });
    return () => controls.stop();
  }, [text, visible, reduced]);

  return (
    <span ref={element} className="tabular-nums">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{reduced ? text : display}</span>
    </span>
  );
}
