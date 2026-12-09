
"use client";

import type { HeaderData } from "@/type/section";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const easing = [0.22, 1, 0.36, 1] as const;

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const reduce = !!useReducedMotion();

  // Scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything when the route changes (replaces setState-during-render)
  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
    setHovered(null);
  }, [pathname]);

  // Escape closes the menu
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setActiveDropdown(null);
      if (open) {
        setOpen(false);
        document.getElementById("site-menu-trigger")?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Lock page scroll while the menu is open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  function current(url: string) {
    return url === "/"
      ? pathname === "/"
      : pathname === url || pathname.startsWith(`${url}/`);
  }

  function closeMenu() {
    setOpen(false);
    setActiveDropdown(null);
  }

  const activeUrl = data.navigation.find((item) => current(item.url))?.url ?? null;
  // One pill: it sits on the hovered item, or on the current page when nothing is hovered
  const pillTarget = hovered ?? activeUrl;

  return (
    <header
      className={`
        property-header sticky top-0 z-[100] py-1 w-full bg-surface
        border-b transition-[border-color,box-shadow] duration-300
        ${
          scrolled
            ? "border-border shadow-[0_10px_30px_rgba(53,34,79,0.07)]"
            : "border-transparent"
        }
      `}
      data-scrolled={scrolled}
    >
      <div className="section-shell property-header-row flex items-center justify-between gap-4">
        <Link
          href={data.logoUrl}
          onClick={closeMenu}
          aria-label={data.ui.logoLinkLabel}
          className="block shrink-0"
        >
          <Image
            src={data.logo}
            alt={data.logoText}
            width={1086}
            height={362}
            loading="eager"
            fetchPriority="high"
            unoptimized
            className="h-11 w-auto object-contain sm:h-12 lg:h-20"
          />
        </Link>

        {/* Desktop navigation: bordered capsule with one sliding solid pill */}
        <nav
          aria-label={data.ui.mainNavigationLabel}
          className="
            property-header-nav hidden items-center gap-0.5 rounded-full
            border border-border bg-surface p-1 xl:flex
          "
          onMouseLeave={() => {
            setHovered(null);
            setActiveDropdown(null);
          }}
        >
          {data.navigation.map((item) => {
            const showPill = pillTarget === item.url;
            const hasDropdown = item.dropdown && !!item.dropdownItems?.length;

            return (
              <div
                key={`${item.label}-${item.url}`}
                className="relative"
                onMouseEnter={() => {
                  setHovered(item.url);
                  setActiveDropdown(hasDropdown ? item.url : null);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setActiveDropdown(null);
                  }
                }}
              >
                <div
                  className={`relative flex items-center rounded-full transition-colors duration-300 ${
                    showPill ? "text-on-accent" : "text-text"
                  }`}
                >
                  {showPill && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ duration: reduce ? 0 : 0.35, ease: easing }}
                    />
                  )}

                  <Link
                    href={item.url}
                    onClick={closeMenu}
                    aria-current={pathname === item.url ? "page" : undefined}
                    className={`
                      property-header-link relative z-10 flex items-center
                      whitespace-nowrap rounded-full px-3.5 py-2
                      text-[13px] font-medium
                      ${hasDropdown ? "pr-1" : ""}
                    `}
                  >
                    {item.label}
                  </Link>

                  {hasDropdown && (
                    <button
                      type="button"
                      aria-label={data.ui.submenuToggleLabel.replace(
                        "{label}",
                        () => item.label
                      )}
                      aria-expanded={activeDropdown === item.url}
                      onClick={() =>
                        setActiveDropdown((previous) =>
                          previous === item.url ? null : item.url
                        )
                      }
                      className="relative z-10 mr-1.5 grid size-6 place-items-center rounded-full"
                    >
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-300 ${
                          activeDropdown === item.url ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Dropdown */}
                <AnimatePresence>
                  {hasDropdown && activeDropdown === item.url && (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: reduce ? 0 : 0.22, ease: easing }}
                      className="absolute left-0 top-full z-20 min-w-[250px] pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-border bg-surface p-1.5 shadow-[0_16px_44px_rgba(53,34,79,0.14)]">
                        {item.dropdownItems?.map((link) => (
                          <Link
                            key={link.url}
                            href={link.url}
                            onClick={closeMenu}
                            className={`
                              group flex items-center justify-between gap-4
                              rounded-xl px-3.5 py-2.5 text-[13px] font-medium
                              transition-colors duration-200
                              hover:bg-bg-alt hover:text-accent
                              ${
                                current(link.url)
                                  ? "bg-bg-alt text-accent"
                                  : "text-text"
                              }
                            `}
                          >
                            {link.label}
                            <ArrowUpRight
                              size={14}
                              className="opacity-40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                            />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href={data.ctaUrl}
            onClick={closeMenu}
            className="
              button-hover group relative hidden items-center gap-3
              overflow-hidden rounded-full bg-accent py-1.5 pl-5 pr-1.5
              text-[13px] font-semibold text-on-accent
              min-[480px]:inline-flex
            "
          >
            <span className="relative z-10">{data.ctaText}</span>
            <span className="button-icon relative z-10 grid size-8 place-items-center overflow-hidden rounded-full bg-white/20">
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5"
              />
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="absolute -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
              />
            </span>
          </Link>

          {/* Menu button: two lines morph into an X */}
          <button
            type="button"
            id="site-menu-trigger"
            aria-label={open ? data.ui.closeMenuLabel : data.ui.openMenuLabel}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => {
              setOpen((previous) => !previous);
              setActiveDropdown(null);
            }}
            className={`
              relative grid size-10 shrink-0 place-items-center rounded-full
              border transition-colors duration-300
              ${
                open
                  ? "border-accent bg-accent text-on-accent"
                  : "border-border text-text hover:border-accent hover:bg-accent hover:text-on-accent"
              }
            `}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <motion.span
                className="absolute left-0 block h-[1.5px] w-5 rounded-full bg-current"
                initial={false}
                animate={open ? { top: 5.25, rotate: 45 } : { top: 0, rotate: 0 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: easing }}
              />
              <motion.span
                className="absolute left-0 block h-[1.5px] rounded-full bg-current"
                initial={false}
                animate={
                  open
                    ? { top: 5.25, rotate: -45, width: 20 }
                    : { top: 10.5, rotate: 0, width: 13 }
                }
                transition={{ duration: reduce ? 0 : 0.3, ease: easing }}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Expanded menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            onClick={closeMenu}
            aria-hidden="true"
            className="absolute inset-x-0 top-full h-[100dvh] bg-[#1c1030]/50"
          />
        )}

        {open && (
          <motion.div
            key="menu"
            id="site-menu"
            initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : 0.45, ease: easing }}
            className="
              absolute inset-x-0 top-full z-10
              max-h-[calc(100dvh-var(--site-header-height,5rem))]
              overflow-y-auto border-t border-border bg-surface
            "
          >
            <div className="section-shell grid gap-8 py-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:py-12">
              <nav
                aria-label={data.ui.siteMenuLabel}
                className="grid content-start gap-x-8 sm:grid-cols-2"
              >
                {data.navigation.map((item, index) => (
                  <motion.div
                    key={`${item.label}-${item.url}`}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.4,
                      delay: reduce ? 0 : Math.min(index * 0.05, 0.3),
                      ease: easing,
                    }}
                    className="border-b border-border py-3"
                  >
                    <Link
                      href={item.url}
                      onClick={closeMenu}
                      aria-current={pathname === item.url ? "page" : undefined}
                      className={`
                        group flex items-center justify-between gap-3 py-1.5
                        font-heading text-2xl transition-colors duration-300
                        hover:text-accent
                        ${current(item.url) ? "text-accent" : "text-text"}
                      `}
                    >
                      {item.label}
                      <ArrowUpRight
                        size={18}
                        className="opacity-40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </Link>

                    {item.dropdown && item.dropdownItems && (
                      <div className="flex flex-wrap gap-2 pb-1 pt-1">
                        {item.dropdownItems.map((link) => (
                          <Link
                            key={link.url}
                            href={link.url}
                            onClick={closeMenu}
                            className="rounded-full bg-bg-alt px-3 py-1 text-xs text-text transition-colors hover:bg-accent hover:text-on-accent"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={reduce ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : 0.15,
                  ease: easing,
                }}
                className="rounded-2xl bg-[var(--header-dark,#35224f)] p-6 text-white sm:p-8"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  {data.ui.servicesEyebrow}
                </span>

                <h3 className="mb-5 mt-2 font-heading text-3xl">
                  {data.ui.servicesTitle}
                </h3>

                <div className="grid gap-2">
                  {data.servicesNav.map((item) => (
                    <Link
                      key={item.url}
                      href={item.url}
                      onClick={closeMenu}
                      className="
                        group flex items-center justify-between gap-3
                        rounded-lg border border-white/15 px-4 py-3
                        text-sm text-white/85 transition-colors duration-300
                        hover:border-white/40 hover:bg-white/5 hover:text-white
                      "
                    >
                      {item.label}
                      <ArrowUpRight
                        size={15}
                        className="opacity-60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </Link>
                  ))}
                </div>

                <Link
                  href={data.ctaUrl}
                  onClick={closeMenu}
                  className="button-hover mt-6 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-accent"
                >
                  {data.ctaText}
                  <span className="button-icon grid size-8 place-items-center rounded-full bg-accent text-on-accent">
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}