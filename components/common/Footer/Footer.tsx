"use client";

import type { FooterData } from "@/type/section";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import footerLogo from "../../../public/images/footer-logo.webp";
import { shell } from "@/components/sections/Home/HomeStyles";

const ease = [0.22, 1, 0.36, 1] as const;

const socialIcons: Record<string, string> = {
  facebook: "M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.6v8H14Z",
  instagram: "M7.2 2h9.6A5.2 5.2 0 0 1 22 7.2v9.6a5.2 5.2 0 0 1-5.2 5.2H7.2A5.2 5.2 0 0 1 2 16.8V7.2A5.2 5.2 0 0 1 7.2 2Zm0 1.8a3.4 3.4 0 0 0-3.4 3.4v9.6a3.4 3.4 0 0 0 3.4 3.4h9.6a3.4 3.4 0 0 0 3.4-3.4V7.2a3.4 3.4 0 0 0-3.4-3.4H7.2Zm4.8 3a5.2 5.2 0 1 1 0 10.4 5.2 5.2 0 0 1 0-10.4Zm0 1.8a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Zm5.4-3.1a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z",
  linkedin: "M5.2 3.5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM3.6 9h3.2v11.4H3.6V9ZM9 9h3.1v1.5h.1a3.5 3.5 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5.1v6.6h-3.2v-5.9c0-1.4 0-3.2-1.9-3.2s-2.2 1.5-2.2 3.1v6H9V9Z",
  youtube: "M21.6 7a2.8 2.8 0 0 0-2-2C17.8 4.5 12 4.5 12 4.5s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C2 8.8 2 12 2 12s0 3.2.4 5a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.8.4-5 .4-5s0-3.2-.4-5ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z",
  twitter: "M17.3 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.3L4.9 21H1.8l7.3-8.4L1.4 3h6.5l4.4 5.8L17.3 3Zm-1.1 16.2h1.7L7 4.7H5.1l11.1 14.5Z",
};

export default function Footer({ data }: { data: FooterData }) {
  const reduce = !!useReducedMotion();

  const groups = [
    { title: data.columnTitles.company, links: data.company },
    { title: data.columnTitles.services, links: data.services },
    { title: data.columnTitles.explore, links: data.explore },
  ];

  // Animated underline + slide on hover
  const link =
    "relative inline-block w-fit text-sm leading-snug text-text-light transition-all duration-300 hover:translate-x-1 hover:text-accent " +
    "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100";

  // ---------- Variants ----------
  const brand: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14 } },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : 0.7, ease } },
  };

  const logo: Variants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.92, y: reduce ? 0 : 16 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: reduce ? 0.2 : 0.8, ease } },
  };

  const directory: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };

  // Each column fades up, then its own children stagger in
  const column: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.2 : 0.7, ease, staggerChildren: 0.06 },
    },
  };

  const row: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : -12 },
    show: { opacity: 1, x: 0, transition: { duration: reduce ? 0.2 : 0.5, ease } },
  };

  const social: Variants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.5 },
    show: {
      opacity: 1,
      scale: 1,
      transition: reduce
        ? { duration: 0.2 }
        : { type: "spring", stiffness: 260, damping: 18 },
    },
  };

  const bottom: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };

  return (
    <footer className="property-footer">
      <div className={shell}>
        {/* Brand row */}
        <motion.div
          className="footer-brand-row"
          variants={brand}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={logo}>
            <Link href={data.logoUrl} className="footer-logo-link">
              <Image
                src={footerLogo}
                alt={data.brandName}
                className="footer-logo"
                sizes="(min-width: 1200px) 380px, (min-width: 768px) 32vw, 240px"
              />
            </Link>
          </motion.div>

          <div className="footer-brand-details">
            <motion.p className="max-w-[47ch] text-sm text-text-light" variants={fadeUp}>
              {data.description}
            </motion.p>

            <motion.div variants={fadeUp}>
              <Link
                href={data.contactUrl}
                className="footer-contact-link group relative inline-flex w-fit items-center gap-3 overflow-hidden rounded-full border border-accent py-1 pl-4 pr-1 text-sm font-bold text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent"
              >
                {data.columnTitles.contact}
                <span className="button-icon relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full border border-current">
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-6 group-hover:-translate-y-6"
                  />
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                  />
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Divider draws itself on scroll */}
        <motion.div
          aria-hidden="true"
          className="h-px w-full origin-left bg-border"
          initial={{ scaleX: reduce ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: reduce ? 0 : 1.1, ease }}
        />

        {/* Directory */}
        <motion.div
          className="footer-directory"
          variants={directory}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {groups.map((group) => (
            <motion.div key={group.title} variants={column}>
              <motion.h2
                variants={row}
                className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-text"
              >
                {group.title}
              </motion.h2>
              <ul className="grid gap-2">
                {group.links.map((item) => (
                  <motion.li key={item.url} variants={row}>
                    <Link href={item.url} className={link}>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div className="min-w-0" variants={column}>
            <motion.h2
              variants={row}
              className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-text"
            >
              {data.columnTitles.contact}
            </motion.h2>

            <div className="grid gap-2 break-words text-sm text-text-light">
              <motion.p variants={row} className="whitespace-pre-line">
                {data.contact.address}
              </motion.p>

              {data.contact.phone && (
                <motion.div variants={row}>
                  <a href={`tel:${data.contact.phone}`} className={link}>
                    {data.contact.phone}
                  </a>
                </motion.div>
              )}

              {data.contact.email && (
                <motion.div variants={row}>
                  <a href={`mailto:${data.contact.email}`} className={link}>
                    {data.contact.email}
                  </a>
                </motion.div>
              )}

              <motion.div
                className="mt-1 flex flex-wrap gap-1.5"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08 } },
                }}
              >
                {data.contact.social.map((item) => (
                  <motion.a
                    key={item.label}
                    href={item.url}
                    title={item.label}
                    aria-label={item.label}
                    variants={social}
                    whileHover={reduce ? undefined : { y: -4, rotate: 8, scale: 1.08 }}
                    whileTap={reduce ? undefined : { scale: 0.92 }}
                    transition={{ duration: 0.25, ease }}
                    className="grid size-9 place-items-center rounded-full border border-border text-xs font-bold transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent"
                  >
                    {socialIcons[item.icon] ? (
                      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                        <path d={socialIcons[item.icon]} />
                      </svg>
                    ) : (
                      item.label
                    )}
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-5 text-xs text-text-light"
          variants={bottom}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.8 }}
        >
          <motion.p variants={fadeUp}>
            {data.copyright}
            {data.designCredit && (
              <>
                {data.designCreditPrefix}
                <a
                  href={data.designCredit.url}
                  className="font-bold underline underline-offset-4 transition-colors duration-300 hover:text-accent"
                >
                  {data.designCredit.label}
                </a>
              </>
            )}
          </motion.p>

          <motion.div className="flex flex-wrap items-center gap-x-4 gap-y-2" variants={fadeUp}>
            {data.legalLinks.map((item) => (
              <Link
                key={item.url}
                href={item.url}
                className="transition-colors duration-300 hover:text-accent hover:underline"
              >
                {item.label}
              </Link>
            ))}

            <motion.button
              type="button"
              aria-label="Back to top"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
              }
              whileHover={reduce ? undefined : { y: -4 }}
              whileTap={reduce ? undefined : { scale: 0.9 }}
              transition={{ duration: 0.25, ease }}
              className="grid size-9 place-items-center rounded-full border border-border transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              <ArrowUp size={15} aria-hidden="true" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}