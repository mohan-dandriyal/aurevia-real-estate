"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function CountUp({ value }: { value: string | number }) {
  const text = String(value);
  const element = useRef<HTMLSpanElement>(null);
  const visible = useInView(element, { once: true, amount: 0.55 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const parts = text.match(/^([^\d-]*)(-?\d[\d,]*(?:\.\d+)?)(.*)$/);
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
