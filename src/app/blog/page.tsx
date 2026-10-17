import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { BlogIndexJsonLd } from "@/components/seo-json-ld";
import { BLOG_ARTICLES } from "@/lib/blog";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Blog IPTV France : guides, applications et conseils",
  description:
    "Guides Atlas Pro TV en français : installation Smart TV, choix d’un abonnement IPTV, applications Android, PC et Mac, et conseils pour la 4K.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Guides et conseils Atlas Pro TV",
    description:
      "Installation, applications, abonnements et optimisation : les guides pratiques Atlas Pro TV.",
    url: SITE.url + "/blog",
    type: "website",
  },
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date + "T12:00:00Z"));
}

export default function BlogPage() {
  return (
    <>
      <BlogIndexJsonLd />
      <SiteHeader />
      <main className="min-h-screen bg-ink pt-28">
        <section className="relative overflow-hidden border-b border-white/8 pb-16 pt-12 md:pb-20 md:pt-16">
          <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
          <div className="container-page relative text-center">
            <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
              Conseils &amp; guides
            </span>
            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Le blog <span className="text-gradient">{SITE.name}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/60">
              Des réponses simples et concrètes pour installer vos applications, choisir votre
              formule et profiter d’une expérience fluide sur tous vos écrans.
            </p>
          </div>
        </section>

        <section className="container-page py-16 md:py-24" aria-label="Articles du blog">
          <div className="grid gap-6 md:grid-cols-2">
            {BLOG_ARTICLES.map((article, index) => (
              <article
                key={article.slug}
                className="card-glass group flex min-h-[22rem] flex-col overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/35 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 text-[12px]">
                  <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-semibold text-primary-light">
                    {article.category}
                  </span>
                  <span className="text-white/40">{article.readingTime} de lecture</span>
                </div>
                <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet text-lg font-bold text-white shadow-lg">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h2 className="mt-6 text-2xl font-semibold leading-tight text-white transition group-hover:text-primary-light">
                  <Link href={"/blog/" + article.slug}>{article.title}</Link>
                </h2>
                <p className="mt-4 flex-1 text-[14.5px] leading-relaxed text-white/55">
                  {article.excerpt}
                </p>
                <div className="mt-7 flex items-center justify-between border-t border-white/8 pt-5">
                  <time dateTime={article.updatedAt} className="text-[12px] text-white/35">
                    Mis à jour le {formatDate(article.updatedAt)}
                  </time>
                  <Link
                    href={"/blog/" + article.slug}
                    className="text-sm font-semibold text-primary-light transition hover:text-white"
                  >
                    Lire le guide →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/8 bg-ink-soft py-16">
          <div className="container-page text-center">
            <h2 className="text-2xl font-semibold text-white">Besoin d’aide pour votre installation ?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/55">
              Notre support francophone vous accompagne pour choisir l’application et configurer votre appareil.
            </p>
            <Link
              href="/#applications"
              className="mt-7 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-light"
            >
              Voir les applications
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
