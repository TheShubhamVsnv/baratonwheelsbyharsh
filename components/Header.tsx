"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/site";
import { waLink, waMessages } from "@/lib/whatsapp";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { WhatsAppIcon } from "./BrandIcons";
import { EASE } from "./Reveal";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled && !open ? "border-line bg-[var(--header-bg)] backdrop-blur-xl" : "border-transparent bg-transparent"
        } ${overHero ? "theme-dark-band !bg-transparent !border-transparent" : ""}`}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`relative py-1 text-[14px] font-medium transition-colors ${isActive(n.href) ? "text-accent" : "text-ink hover:text-accent"}`}
              >
                {n.label}
                {isActive(n.href) && <span className="absolute -bottom-0.5 left-0 h-px w-full bg-accent" />}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <a href={waLink(waMessages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              <WhatsAppIcon size={18} />
              Check Date
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-[12px] border border-line text-ink"
            >
              {open ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-30 flex flex-col bg-bg px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i + 0.1, duration: 0.6, ease: EASE }}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`block py-2 font-serif text-[44px] font-semibold leading-tight ${isActive(n.href) ? "grad-text" : "text-ink"}`}
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-auto flex items-center gap-3">
              <ThemeToggle />
              <a href={waLink(waMessages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-green flex-1">
                <WhatsAppIcon size={20} /> Chat on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
