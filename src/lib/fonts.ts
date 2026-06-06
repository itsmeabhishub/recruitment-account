import localFont from "next/font/local";

/**
 * Self-hosted variable fonts (Fontsource). Self-hosting eliminates the
 * render-blocking Google Fonts request — faster LCP and no third-party
 * privacy footprint, while preserving next/font optimization.
 */

// Display font — geometric, high-end (DESIGN.md: headlines, quotes).
export const manrope = localFont({
  src: "../fonts/manrope-latin.woff2",
  weight: "300 800",
  variable: "--font-manrope",
  display: "swap",
  preload: true,
});

// Body font — legible in data-dense UI (DESIGN.md: body & labels).
export const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  preload: true,
});
