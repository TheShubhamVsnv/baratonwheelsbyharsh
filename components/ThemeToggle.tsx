"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <button
      type="button"
      onClick={() => {
        const root = document.documentElement;
        root.classList.add("theme-anim");
        setTheme(isDark ? "light" : "dark");
        window.setTimeout(() => root.classList.remove("theme-anim"), 450);
      }}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative grid h-11 w-11 place-items-center rounded-[12px] border border-line text-accent transition-colors hover:border-accent ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mounted ? (isDark ? "moon" : "sun") : "init"}
          initial={{ opacity: 0, rotate: -180 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 180 }}
          transition={{ duration: 0.4 }}
          className="grid place-items-center"
        >
          {mounted && !isDark ? <Moon size={18} strokeWidth={1.6} /> : <Sun size={18} strokeWidth={1.6} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
