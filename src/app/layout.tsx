import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.atlaspro-tv.online"),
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
  openGraph: {
    title: "Atlas Pro TV — Abonnement IPTV Premium en France",
    description:
      "Formules pour 1, 2 ou 3 écrans, installation accompagnée et support francophone 7j/7.",
    url: "/",
    siteName: SITE.name,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Pro TV — Abonnement IPTV Premium en France",
    description: "Formules pour 1, 2 ou 3 écrans, installation accompagnée et support francophone 7j/7.",
    images: ["/logo.svg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-ink text-white selection:bg-primary">
        {children}
      </body>
    </html>
  );
}
