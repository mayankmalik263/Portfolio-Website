import ContactPanel from "@/components/ContactPanel";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import SiteFooter from "@/components/graph/SiteFooter";
import Providers from "@/components/Providers";
import SmoothScroll from "@/components/SmoothScroll";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import Script from "next/script";
const Analytics = dynamic(
  () => import("@vercel/analytics/next").then((mod) => mod.Analytics),
  { ssr: false },
);
import type { Metadata, Viewport } from "next";
import { Martian_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "@/components/graph/graph.css";

// Commit Graph type on every page: Funnel Display (titles), Funnel Sans (text), Martian Mono (code lines).
// Funnel Display and Funnel Sans are not in the Google font list of Next 14, so they come from the
// @fontsource-variable packages (SIL Open Font License).
const funnelDisplay = localFont({
  src: "../../node_modules/@fontsource-variable/funnel-display/files/funnel-display-latin-wght-normal.woff2",
  variable: "--g-display",
  weight: "300 800",
  display: "swap",
});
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
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Without JavaScript, show content that would otherwise wait for a reveal animation. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}.intro-hidden{visibility:visible!important}`}</style>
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
        {GTM_ID ? (
          <Script id="gtm-base" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        ) : null}
        {GA_ID ? (
          <>
            <Script
              id="ga4-src"
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${GA_ID}');`}
            </Script>
          </>
        ) : null}
      </head>
      <body
        className={cn(
          "flex min-h-screen flex-col bg-background font-sans antialiased",
          funnelDisplay.variable,
          funnelSans.variable,
          martianMono.variable,
        )}
      >
        {GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        <Providers>
          <SmoothScroll />
          <Cursor />
          <Header />
          <main id="main" className="flex grow flex-col">
            {children}
          </main>
          <SiteFooter />
          <ContactPanel />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
