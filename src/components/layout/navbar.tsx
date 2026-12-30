"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { useResume } from "@/components/providers/resume-provider";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navbarNavItems } from "@/data/navigation";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

/**
 * Centered, floating, pill-shaped rich-black navbar with orange AK badge
 * and scroll-spy anchor navigation.
 */
export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const { openResumeModal } = useResume();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const sectionIds = navbarNavItems.map((item) => item.href.replace("#", ""));

    const updateScrollState = () => {
      setScrolled(window.scrollY > 24);
      const scrollOffset = window.scrollY + 170;
      let current = sectionIds[0] ?? "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;

    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    setMobileOpen(false);
    setActiveId(id);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", href);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <Container size="wide" className="px-0 sm:px-0 lg:px-0">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "bg-surface-dark mx-auto flex items-center justify-between rounded-full border border-white/10 px-3 py-2 text-[#F1F2E7] transition-all duration-300 sm:px-4",
            scrolled ? "shadow-xl shadow-black/20" : "shadow-md shadow-black/10"
          )}
        >
          {/* Left: Circular Orange AK Logo + Brand */}
          <a
            href="#home"
            onClick={(e) => handleAnchorClick(e, "#home")}
            className="group focus-visible:outline-primary flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span className="bg-primary font-heading text-primary-foreground inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold transition-transform duration-200 group-hover:scale-105">
              {profileData.initials}
            </span>
            <span className="font-heading text-base font-bold tracking-tight text-[#F1F2E7]">
              {profileData.brandName}
            </span>
          </a>

          {/* Center: Desktop Anchor Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navbarNavItems.map((item) => {
              const itemId = item.href.replace("#", "");
              const isActive = activeId === itemId;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-colors xl:text-sm",
                      isActive
                        ? "text-primary-foreground"
                        : "text-[#D4D1C5] hover:text-[#F1F2E7]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : "navbar-active-pill"}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="bg-primary absolute inset-0 -z-10 rounded-full"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Let's Talk + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, "#contact")}
              className="group bg-primary text-primary-foreground hover:bg-primary-hover hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="hover:border-primary hover:text-primary inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#F1F2E7] transition-colors lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="bg-surface-dark fixed inset-x-3 top-[72px] bottom-3 z-50 flex flex-col justify-between overflow-y-auto rounded-3xl border border-white/10 p-5 text-[#F1F2E7] shadow-2xl sm:inset-x-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="space-y-1.5">
                {navbarNavItems.map((item, index) => {
                  const itemId = item.href.replace("#", "");
                  const isActive = activeId === itemId;

                  return (
                    <motion.li
                      key={item.href}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: prefersReducedMotion ? 0 : index * 0.04,
                        duration: 0.2,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleAnchorClick(e, item.href)}
                        className={cn(
                          "flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold transition-colors",
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-[#D4D1C5] hover:bg-white/10 hover:text-[#F1F2E7]"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="bg-surface-dark h-2 w-2 rounded-full" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openResumeModal();
                }}
                className="hover:border-primary hover:text-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 text-sm font-semibold text-[#F1F2E7] transition-colors"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </button>
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, "#contact")}
                className="bg-primary text-primary-foreground flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
