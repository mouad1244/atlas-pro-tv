import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pricing } from "@/components/pricing";
import { SeoLandingJsonLd } from "@/components/seo-json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { SITE, waLink } from "@/lib/config";
import { getSeoPage, SEO_PAGES, type SeoPage } from "@/lib/seo-pages";

type SeoPageProps = {
  params: Promise<{ slug: string }>;
};

const CTA_LABELS: Record<SeoPage["primaryCta"], string> = {
  pricing: "Voir les formules",
  trial: "Demander l’essai 24h",
  applications: "Voir les téléchargements",
  support: "Contacter le support",
};

function primaryHref(page: SeoPage) {
  if (page.primaryCta === "pricing") return "/#pricing";
  if (page.primaryCta === "applications") return "/#applications";
  if (page.primaryCta === "trial") {
    return waLink(
      "Bonjour, je souhaite demander un essai Atlas Pro 24h et vérifier la compatibilité de mon appareil.",
    );
  }
  return waLink(
    `Bonjour, j’ai besoin d’aide concernant : ${page.title}. Mon appareil est : `,
  );
}

export function generateStaticParams() {
  return SEO_PAGES.map((page) => ({ slug: page.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: SeoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) return {};

  const url = SITE.url + "/" + page.slug;
  return {
    title: page.seoTitle,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: "/" + page.slug },
    openGraph: {
      title: page.seoTitle,
      description: page.description,
      url,
      type: "website",
      locale: "fr_FR",
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.description,
    },
  };
}

export default async function SeoLandingPage({ params }: SeoPageProps) {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) notFound();

  const related = page.related
    .map((relatedSlug) => getSeoPage(relatedSlug))
    .filter((item): item is SeoPage => Boolean(item));
  const href = primaryHref(page);
  const isExternal = href.startsWith("https://");

  return (
    <>
      <SeoLandingJsonLd page={page} />
      <SiteHeader />
      <main className="min-h-screen bg-ink pt-24">
        <article>
          <header className="relative overflow-hidden border-b border-white/8 pb-16 pt-12 md:pb-24 md:pt-20">
            <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-65" />
            <div className="container-page relative">
              <nav aria-label="Fil d’Ariane" className="text-[12.5px] text-white/40">
                <Link href="/" className="transition hover:text-white">Accueil</Link>
                <span className="mx-2" aria-hidden="true">/</span>
                <span className="text-white/65">{page.eyebrow}</span>
              </nav>

              <div className="mt-10 max-w-4xl">
                <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
                  {page.eyebrow}
                </span>
                <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.8rem]">
                  {page.title}
                </h1>
                <p className="mt-6 max-w-3xl text-[17px] leading-8 text-white/65">
                  {page.intro}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {isExternal ? (
                    <a
                      href={href}
                      className="rounded-full bg-gradient-to-r from-primary-light via-primary to-primary-dark px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgba(47,111,237,0.75)]"
                    >
                      {CTA_LABELS[page.primaryCta]}
                    </a>
                  ) : (
                    <Link
                      href={href}
                      className="rounded-full bg-gradient-to-r from-primary-light via-primary to-primary-dark px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgba(47,111,237,0.75)]"
                    >
                      {CTA_LABELS[page.primaryCta]}
                    </Link>
                  )}
                  <Link
                    href="/prix-atlas-pro-ontv"
                    className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white"
                  >
                    Comparer les prix
                  </Link>
                </div>
              </div>

              <ul className="mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
                {page.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-medium text-white/70">
                    <span className="mr-2 text-cyan" aria-hidden="true">✓</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {page.slug === "prix-atlas-pro-ontv" ? <Pricing /> : null}

          <div className="container-page grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_19rem] lg:py-24">
            <div className="max-w-3xl">
              {page.sections.map((section, index) => (
                <section key={section.title} className={index === 0 ? "" : "mt-14"}>
                  <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {section.title}
                  </h2>
                  <div className="mt-5 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-[15.5px] leading-7 text-white/62">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.bullets ? (
                    <ul className="mt-6 space-y-3">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex gap-3 text-[15px] leading-7 text-white/62">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-light" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <section className="mt-16 border-t border-white/10 pt-12">
                <h2 className="text-2xl font-semibold text-white">Questions fréquentes</h2>
                <div className="mt-6 space-y-4">
                  {page.faq.map((item) => (
                    <details key={item.question} className="card-glass rounded-2xl p-5">
                      <summary className="cursor-pointer font-semibold text-white">{item.question}</summary>
                      <p className="mt-3 text-[14.5px] leading-7 text-white/58">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="mt-14 rounded-3xl border border-primary/20 bg-primary/10 p-7 sm:p-9">
                <h2 className="text-2xl font-semibold text-white">Besoin d’un conseil personnalisé ?</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Indiquez votre appareil et le nombre d’écrans souhaité. Notre support vous orientera vers la méthode la plus simple.
                </p>
                <a
                  href={waLink(`Bonjour, j’ai lu la page « ${page.title} ». Mon appareil est : `)}
                  className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-light"
                >
                  Poser ma question sur WhatsApp
                </a>
              </section>
            </div>

            <aside className="h-fit rounded-2xl border border-white/10 bg-white/[0.025] p-5 lg:sticky lg:top-28">
              <h2 className="text-sm font-semibold text-white">Guides associés</h2>
              <ul className="mt-4 space-y-4">
                {related.map((item) => (
                  <li key={item.slug} className="border-t border-white/8 pt-4 first:border-0 first:pt-0">
                    <Link
                      href={"/" + item.slug}
                      className="text-[13.5px] font-medium leading-5 text-white/65 transition hover:text-primary-light"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/8 pt-5 text-[12px] leading-5 text-white/35">
                Mis à jour le {new Intl.DateTimeFormat("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }).format(new Date(page.updatedAt + "T12:00:00Z"))}
              </p>
            </aside>
          </div>
        </article>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
