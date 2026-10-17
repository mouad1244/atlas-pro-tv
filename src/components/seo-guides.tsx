import Link from "next/link";
import { SEO_PAGES } from "@/lib/seo-pages";

const FEATURED_SLUGS = [
  "abonnement-atlas-pro-ontv",
  "prix-atlas-pro-ontv",
  "essai-gratuit-atlas-pro-24h",
  "telecharger-atlas-pro",
  "installation-smart-tv-samsung-lg",
  "probleme-atlas-pro-solution",
];

export function SeoGuides() {
  const pages = FEATURED_SLUGS.map((slug) => SEO_PAGES.find((page) => page.slug === slug)).filter(
    (page): page is (typeof SEO_PAGES)[number] => Boolean(page),
  );

  return (
    <section className="border-t border-white/8 bg-ink py-20 md:py-24" aria-labelledby="guides-title">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
            Guides pratiques
          </span>
          <h2 id="guides-title" className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-[2.4rem]">
            Toutes les réponses avant et après votre achat
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-white/55">
            Comparez les offres, vérifiez votre appareil et suivez les étapes d’installation adaptées à votre équipement.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <article key={page.slug} className="card-glass rounded-2xl p-5 transition hover:-translate-y-1 hover:border-primary/35">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-light">{page.eyebrow}</p>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                <Link href={"/" + page.slug} className="transition hover:text-primary-light">
                  {page.title}
                </Link>
              </h3>
              <p className="mt-3 text-[13.5px] leading-6 text-white/50">{page.description}</p>
              <Link href={"/" + page.slug} className="mt-5 inline-flex text-sm font-semibold text-primary-light hover:text-white">
                Consulter le guide →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
