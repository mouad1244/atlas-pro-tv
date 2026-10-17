import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AnalyticsConsentSettings } from "@/components/analytics-consent";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Informations sur la mesure d’audience, les préférences de consentement et la protection des données sur Atlas Pro TV.",
  alternates: {
    canonical: "/politique-de-confidentialite",
  },
};

export default function PrivacyPage() {
  const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-ink pt-28">
        <article className="container-page max-w-4xl py-16 md:py-24">
          <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
            Confidentialité
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Politique de confidentialité
          </h1>
          <p className="mt-5 text-sm text-white/40">Dernière mise à jour : 12 octobre 2026</p>

          <div className="mt-12 space-y-10 text-[15px] leading-7 text-white/62">
            <section>
              <h2 className="text-2xl font-semibold text-white">Données de navigation</h2>
              <p className="mt-4">
                Lorsque vous acceptez la mesure d’audience, Google Analytics 4 peut collecter des
                informations techniques et statistiques sur la consultation du site, notamment les
                pages visitées, le type d’appareil et les interactions principales. Les fonctions
                publicitaires et la personnalisation publicitaire sont désactivées.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">Votre choix</h2>
              <p className="mt-4">
                La mesure d’audience est désactivée par défaut tant que vous n’avez pas choisi de
                l’autoriser. Vous pouvez modifier ce choix à tout moment ci-dessous.
              </p>
              <AnalyticsConsentSettings enabled={analyticsEnabled} />
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">WhatsApp et téléchargements</h2>
              <p className="mt-4">
                Les liens WhatsApp ouvrent un service tiers et les téléchargements d’applications
                sont servis depuis l’infrastructure indiquée par le lien. Consultez les politiques
                de ces services avant de leur transmettre des informations personnelles.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">Nous contacter</h2>
              <p className="mt-4">
                Pour toute question relative à vos données ou à vos préférences, utilisez le canal
                de support WhatsApp affiché sur le site.
              </p>
            </section>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
