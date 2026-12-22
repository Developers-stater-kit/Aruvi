import type { Metadata, Viewport } from "next";
import { site } from "@/data/data-constant";
import { anekLatin, anekMalayalam, newsreader } from "./fonts";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/type.css";
import "lenis/dist/lenis.css";
import "@/styles/motion.css";
import { Preloader } from "@/components/motion/Preloader";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.homeTitle, template: site.titleTemplate },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: site.locale },
  twitter: { card: "summary_large_image" },
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Decided before first paint, so nothing jumps:
 * - data-intro="on": the preloader plays on the first page of a visit.
 * - data-reveal="pending": M1, the hero line falling into place, on the first
 *   homepage view of a visit. It waits for the intro, and gives up 1 second
 *   after the intro if the picture is not ready.
 * Neither happens with reduced motion.
 */
const motionScript = `try{var d=document.documentElement,s=sessionStorage;if(!matchMedia("(prefers-reduced-motion: reduce)").matches){if(!s.getItem("aruvi-intro")){d.dataset.intro="on"}if(location.pathname==="/"&&!s.getItem("aruvi-reveal")){d.dataset.reveal="pending"}}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${anekLatin.variable} ${anekMalayalam.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <Preloader />
        <SmoothScroll />
        <ScrollMotion />
        {children}
      </body>
    </html>
  );
}
