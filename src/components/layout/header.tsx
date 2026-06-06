"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { primaryNav, megaMenu, siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full bg-surface/70 backdrop-blur-xl transition-all duration-300",
        scrolled ? "h-16 shadow-lg" : "h-20 shadow-md",
      )}
    >
      <nav className="container-shell flex h-full items-center justify-between" aria-label="Primary">
        <Link href="/" className="flex items-center gap-2" aria-label={`${siteConfig.name} home`}>
          <span className="font-headline-md text-headline-md font-bold text-primary">{siteConfig.name}</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex" onMouseLeave={() => setOpenMenu(null)}>
          {primaryNav.map((item) => {
            const hasMenu = item.label in megaMenu;
            return (
              <div key={item.label} className="relative" onMouseEnter={() => setOpenMenu(hasMenu ? item.label : null)}>
                <Link
                  href={item.href}
                  className={cn(
                    "font-body-md text-body-md font-medium transition-colors hover:text-secondary",
                    isActive(item.href)
                      ? "border-b-2 border-secondary pb-1 font-bold text-secondary"
                      : "text-on-surface-variant",
                  )}
                  aria-haspopup={hasMenu || undefined}
                  aria-expanded={hasMenu ? openMenu === item.label : undefined}
                >
                  {item.label}
                </Link>

                <AnimatePresence>
                  {hasMenu && openMenu === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full z-50 mt-4 w-[28rem] -translate-x-1/2"
                    >
                      <div className="glass-card grid grid-cols-1 gap-1 rounded-full bg-surface-container-lowest/95 p-3 shadow-ambient-lg sm:grid-cols-2">
                        {megaMenu[item.label].map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface-container-low"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                              <Icon name={sub.icon ?? "circle"} className="text-xl" />
                            </span>
                            <span>
                              <span className="block font-bold text-on-surface group-hover:text-secondary">
                                {sub.label}
                              </span>
                              <span className="block text-sm text-on-surface-variant">{sub.description}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden font-body-md text-body-md font-medium text-on-surface-variant transition-colors hover:text-secondary lg:block"
          >
            Client Portal
          </Link>
          <Button href="/contact" size="md" className="hidden sm:inline-flex">
            Contact Us
          </Button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="text-2xl" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-outline-variant/30 bg-surface/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-shell flex flex-col gap-1 py-4">
              {primaryNav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-3 font-medium transition-colors",
                    isActive(item.href) ? "bg-secondary/10 text-secondary" : "text-on-surface hover:bg-surface-container-low",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/jobs" className="rounded-lg px-3 py-3 font-medium text-on-surface hover:bg-surface-container-low">
                Job Board
              </Link>
              <Link href="/contact" className="rounded-lg px-3 py-3 font-medium text-on-surface hover:bg-surface-container-low">
                Client Portal
              </Link>
              <Button href="/contact" className="mt-2 w-full">
                Contact Us
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
