import Cookies from "@/components/notebook/Cookies";
import Guide from "@/components/notebook/Guide";
import Resume from "@/components/notebook/Resume";
import { notebookFonts } from "@/components/notebook/fonts";
import SmoothScroll from "@/components/SmoothScroll";
import { getLinks } from "@/data/links";
import Facts from "@/components/Facts";
import { HOME, PERSON, SITE, WEBSITE } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Martian_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Fonts of every page: Funnel Sans (small text) and Martian Mono (code lines). The notebook fonts are in notebook/fonts.ts.
const funnelSans = localFont({
  src: "../../node_modules/@fontsource-variable/funnel-sans/files/funnel-sans-latin-wght-normal.woff2",
  variable: "--g-body",
  weight: "300 800",
  display: "swap",
});
const martianMono = Martian_Mono({ subsets: ["latin"], variable: "--g-mono", weight: ["400"], display: "swap" });

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: HOME.title, template: "%s | Mayank Malik" },
  description: HOME.text,
  authors: [{ name: "Mayank Malik", url: SITE }],
  creator: "Mayank Malik",
  verification: {
    google: "fvoEB6O0oSAEz2jPwfejvSKEGoePW9IK9M5yBnGgO_8",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      // A handwritten m, made by scripts/icons.mjs. Raise ?v= after a change: browsers keep old tab icons for a long time.
      { url: "/favicon.ico?v=3", sizes: "48x48" },
      { url: "/favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png?v=3",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#212121",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* A reload always starts at the top of the page. */}
        <script dangerouslySetInnerHTML={{ __html: 'history.scrollRestoration="manual"' }} />
        <Facts graph={[PERSON, WEBSITE]} />
      </head>
      <body
        className={`flex min-h-screen flex-col font-sans antialiased ${funnelSans.variable} ${martianMono.variable}`}
      >
        <Guide fonts={notebookFonts} links={getLinks()} voice={!!process.env.GROQ_API_KEY?.trim()} />
        <Cookies gtm={GTM_ID} ga={GA_ID} fonts={notebookFonts} />
        <SmoothScroll />
        <main id="main" className="flex grow flex-col">
          {children}
        </main>
        <Resume fonts={notebookFonts} />
        <Analytics />
      </body>
    </html>
  );
}
