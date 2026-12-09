"use client";

import { inView, motion, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

const revealTargets = [
  "h2",
  "article",
  ".service-directory-links > li",
  ".property-photo-tile",
  ".cta-banner",
  ".partner-logo-box",
  ".enquiry-form-box",
  ".quote-form-wrapper",
  ".career-apply-wrapper",
  ".apply-sidebar",
  ".faq-form-panel",
  ".policy-nav",
  ".prop-search-sidebar",
  '[class$="-card"]',
  '[class*="-card "]',
].join(", ");

export default function PageMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const content = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const root = content.current;
    if (!root || pathname === "/") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(revealTargets),
    ).filter(
      (element) =>
        !element.closest(".property-page-banner") &&
        !element.closest("[data-motion-reveal]") &&
        !element.parentElement?.closest(revealTargets),
    );
    const stop = inView(
      targets,
      (element) => {
        element.setAttribute("data-scroll-enter", "");
      },
      { amount: "some", margin: "0px 0px -32px 0px" },
    );

    return () => {
      stop();
        targets.forEach((element) =>
        element.removeAttribute("data-scroll-enter"),
      );
    };
  }, [pathname]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[2px] origin-left bg-accent motion-reduce:hidden"
        style={{ scaleX: scrollYProgress }}
      />
      <main
        id="main-content"
        ref={content}
        className={pathname === "/" ? "flex-1" : "site-interior flex-1"}
      >
        {children}
      </main>
    </>
  );
}
