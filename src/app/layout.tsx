import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.atlaspro-tv.online"),
  title: {
    default: "Atlas Pro TV — Abonnement IPTV Premium en France",
    template: "%s | Atlas Pro TV",
  },
  description:
    "Formules Atlas Pro TV pour 1, 2 ou 3 écrans, installation accompagnée, applications compatibles et support francophone 7j/7.",
  keywords: [
    "IPTV France",
    "abonnement IPTV",
    "Atlas Pro TV",
    "Atlas Pro ONTV",
    "abonnement IPTV France",
    "IPTV Smart TV",
    "IPTV Android TV",
    "IPTV Fire Stick",
    "IPTV Samsung",
    "IPTV LG",
    "application IPTV",
    "essai IPTV gratuit",
    "IPTV 4K",
    "chaînes TV en direct",
    "films et séries en VOD",
    "support IPTV francophone",
    "streaming 4K",
    "meilleur IPTV France",
    "IPTV pas cher",
    "IPTV sans engagement",
    "abonnement IPTV 12 mois",
    "abonnement IPTV multi-écran",
    "test IPTV 24h",
    "serveur IPTV stable",
    "playlist IPTV",
    "IPTV avec EPG",
    "IPTV replay",
    "IPTV iPhone iPad",
    "IPTV Windows Mac",
    "IPTV box Android",
    "IPTV Fire TV",
    "IPTV Tizen",
    "IPTV webOS",
  ],
  alternates: {
    canonical: "/",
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
      "Formules pour 1, 2 ou 3 écrans, installation accompagnée et support francophone 7j/7.",
    url: "/",
    siteName: "Atlas Pro TV",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Pro TV — Abonnement IPTV Premium en France",
    description:
      "Formules pour 1, 2 ou 3 écrans, installation accompagnée et support francophone 7j/7.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-ink text-white selection:bg-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.atlaspro-tv.online/#organization",
              name: "Atlas Pro TV",
              url: "https://www.atlaspro-tv.online",
              logo: "https://www.atlaspro-tv.online/assets/logo.png",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                telephone: "+212645703926",
                availableLanguage: ["fr", "ar"],
                areaServed: ["FR", "BE", "CH"],
              },
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
