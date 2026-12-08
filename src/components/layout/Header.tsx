// src/components/layout/Header.tsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "../ui/sheet";
import { NAVIGATION_LINKS } from "../constants";
import { useMode } from "../../context/Mode";
import { cn } from "../../lib/utils";
import ModeToggle from "./Toggle";
import ThemeToggle from "./ThemeToggle";
import SocialLinks from "./SocialLinks";

/** Id of the section currently crossing the middle of the viewport. */
const useActiveSection = (enabled: boolean) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = "";
      for (const id of NAVIGATION_LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atBottom ? NAVIGATION_LINKS[NAVIGATION_LINKS.length - 1] : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);

  return active;
};

const Header = () => {
  const { mode } = useMode();
  const isGui = mode === "gui";
  const active = useActiveSection(isGui);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-line bg-bg text-fg transition-colors duration-300",
        !isGui && "night"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-8">
        <a href="#home" className="font-display text-base font-bold tracking-tight whitespace-nowrap min-[380px]:text-lg">
          Devleena Das<span className="text-brand">.</span>
        </a>

        {isGui && (
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link}`}
                    aria-current={active === link ? "location" : undefined}
                    className={cn(
                      "relative block px-3 py-2 text-sm font-medium capitalize transition-colors",
                      active === link ? "text-fg" : "text-subtle hover:text-fg"
                    )}
                  >
                    {link}
                    {active === link && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-3 bottom-0.5 h-[3px] bg-brand"
                        transition={{ type: "spring", stiffness: 450, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ModeToggle />
          {/* The terminal is always dark, so the theme switch is a GUI control */}
          {isGui && <ThemeToggle />}

          {isGui && (
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line sm:size-10 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72 gap-0 overflow-y-auto p-6">
                <SheetTitle className="font-display text-lg">Devleena Das</SheetTitle>
                <SheetDescription className="sr-only">Section navigation</SheetDescription>
                <nav aria-label="Sections" className="mt-6">
                  <ul>
                    {NAVIGATION_LINKS.map((link, i) => (
                      <li key={link} className="border-b border-line">
                        <a
                          href={`#${link}`}
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-baseline gap-3 py-3 font-display text-2xl font-semibold capitalize"
                        >
                          <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <SocialLinks className="mt-8" />
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
