/**
 * Self-hosted fonts through next/font (handoff 8.1 and 10.2). Newsreader keeps
 * its optical-size axis, as on the boards. Only Newsreader and Anek Latin are
 * preloaded; Malayalam loads on demand for the footer word.
 * Italic Newsreader is not used, so it is not loaded (3.3).
 */
import { Anek_Latin, Anek_Malayalam, Newsreader } from "next/font/google";

export const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "variable",
  style: "normal",
  axes: ["opsz"],
  display: "swap",
  variable: "--font-newsreader",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: true,
});

export const anekLatin = Anek_Latin({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-anek-latin",
  fallback: ["Segoe UI", "sans-serif"],
});

export const anekMalayalam = Anek_Malayalam({
  subsets: ["malayalam"],
  weight: ["300"],
  display: "swap",
  preload: false,
  variable: "--font-anek-malayalam",
  fallback: ["sans-serif"],
});
