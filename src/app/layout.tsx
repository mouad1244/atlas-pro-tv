import type { Metadata } from "next";
import Script from "next/script";
import { InitialScrollReset } from "@/components/initial-scroll-reset";
import {
  AnalyticsConsent,
  AnalyticsEvents,
  AnalyticsPageViews,
} from "@/components/analytics-consent";
import { GoogleAnalytics } from "@/components/google-analytics";
import { RevealManager } from "@/components/reveal-manager";
import { SITE } from "@/lib/config";
import "./globals.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const analyticsEnabled = Boolean(measurementId && /^G-[A-Z0-9]+$/.test(measurementId));

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Atlas Pro TV — Abonnement IPTV Premium en France",
    template: "%s | Atlas Pro TV",
  },
  description:
    "Abonnement Atlas Pro ONTV en France : formules pour 1, 2 ou 3 écrans, installation accompagnée, applications compatibles et support francophone 7j/7.",
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Télévision et divertissement",
  keywords: [
    "IPTV France",
    "abonnement IPTV",
    "Atlas Pro TV",
    "Atlas Pro ONTV",
    "application Atlas Pro",
    "IPTV Smart TV",
    "streaming 4K",
    "chaînes TV en direct",
  ],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Atlas Pro TV — Abonnement IPTV Premium en France",
    description:
      "Formules Atlas Pro ONTV pour 1, 2 ou 3 écrans, installation accompagnée et support francophone 7j/7.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Pro TV — Abonnement IPTV Premium en France",
    description:
      "Formules Atlas Pro ONTV, applications compatibles et assistance francophone sur tous vos écrans.",
  },
  verification: googleVerification ? { google: googleVerification } : undefined,
  manifest: "/manifest.webmanifest",
  other: {
    "theme-color": "#05070d",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className="h-full antialiased"
      data-reset-initial-scroll="true"
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/hero-bg-mobile.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/hero-bg.webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-full flex flex-col bg-ink text-white selection:bg-primary">
        <Script id="reset-initial-scroll" strategy="beforeInteractive">
          {`if ("scrollRestoration" in history) history.scrollRestoration = "manual";
var atlasSameOriginReferrer = false;
try { atlasSameOriginReferrer = Boolean(document.referrer) && new URL(document.referrer).origin === location.origin; } catch (e) {}
if (location.hash && atlasSameOriginReferrer) {
  document.documentElement.dataset.resetInitialScroll = "false";
} else {
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  scrollTo(0, 0);
}`}
        </Script>
        <InitialScrollReset />
        <RevealManager />
        {children}
        <AnalyticsEvents enabled={analyticsEnabled} />
        <AnalyticsPageViews enabled={analyticsEnabled} />
        <AnalyticsConsent enabled={analyticsEnabled} />
        <GoogleAnalytics measurementId={measurementId} />
      </body>
    </html>
  );
}
