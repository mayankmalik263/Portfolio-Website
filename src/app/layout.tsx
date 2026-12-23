import Cookies from "@/components/notebook/Cookies";
import Resume from "@/components/notebook/Resume";
import { notebookFonts } from "@/components/notebook/fonts";
import ReducedMotion from "@/components/ReducedMotion";
import SmoothScroll from "@/components/SmoothScroll";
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
  metadataBase: new URL("https://mayankmalik.vercel.app"),
  title: {
    default: "Mayank Malik - AI/ML Engineer & Developer",
    template: "%s | Mayank Malik",
  },
  description:
    "Mayank Malik is a B.Tech CSE (AI/ML) student at UPES, AI engineer, developer, and community leader building intelligent applications, machine learning systems, and modern web experiences.",
  keywords: [
    "Mayank Malik",
    "Mayank Malik portfolio",
    "Mayank Malik UPES",
    "Mayank Malik AI Engineer",
    "AI Engineer",
    "Machine Learning Engineer",
    "ML student",
    "LLM developer",
    "AI/ML engineer India",
    "UPES CSE AI ML",
    "full stack developer",
    "community leader",
    "tech community lead",
    "student developer portfolio",
  ],
  authors: [{ name: "Mayank Malik", url: "https://mayankmalik.vercel.app" }],
  creator: "Mayank Malik",
  verification: {
    google: "fvoEB6O0oSAEz2jPwfejvSKEGoePW9IK9M5yBnGgO_8",
  },
  alternates: {
    canonical: "https://mayankmalik.vercel.app",
  },
  openGraph: {
    title: "Mayank Malik - AI/ML Engineer & Developer",
    description:
      "AI Engineering student and builder focused on intelligent applications, machine learning, and modern web experiences.",
    url: "https://mayankmalik.vercel.app",
    siteName: "Mayank Malik",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayank Malik - AI/ML Engineer & Developer",
    description:
      "AI Engineering student and builder focused on intelligent applications, machine learning, and modern web experiences.",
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
      // A plain M in Funnel Display. Raise ?v= after a change: browsers keep old tab icons for a long time.
      { url: "/favicon.ico?v=2", sizes: "48x48" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
      { url: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png?v=2",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111214",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Without JavaScript, show content that would otherwise wait for a reveal animation. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Mayank Malik",
              url: "https://mayankmalik.vercel.app",
              image: "https://mayankmalik.vercel.app/img/me-1.webp",
              jobTitle: "AI/ML Engineer",
              description:
                "B.Tech CSE (AI/ML) student at UPES, AI engineer, developer, and community leader building intelligent applications and modern web experiences.",
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "UPES (University of Petroleum and Energy Studies)",
              },
              knowsAbout: [
                "Artificial Intelligence",
                "Machine Learning",
                "Large Language Models",
                "Full Stack Development",
                "Web Development",
                "Community Leadership",
              ],
              sameAs: [
                "https://www.linkedin.com/in/mayankmalik263/",
                "https://github.com/mayankmalik263",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`flex min-h-screen flex-col font-sans antialiased ${funnelSans.variable} ${martianMono.variable}`}
      >
        <Resume fonts={notebookFonts} />
        <Cookies gtm={GTM_ID} ga={GA_ID} fonts={notebookFonts} />
        <ReducedMotion>
          <SmoothScroll />
          <main id="main" className="flex grow flex-col">
            {children}
          </main>
        </ReducedMotion>
        <Analytics />
      </body>
    </html>
  );
}
