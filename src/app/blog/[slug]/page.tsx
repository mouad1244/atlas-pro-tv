import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { ArticleSeoJsonLd } from "@/components/seo-json-ld";
import { BLOG_ARTICLES, getBlogArticle } from "@/lib/blog";
import { SITE, waLink } from "@/lib/config";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);

  if (!article) {
    return {};
  }

  const url = SITE.url + "/blog/" + article.slug;

  return {
    title: article.seoTitle,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: "/blog/" + article.slug,
    },
    authors: [{ name: SITE.name, url: SITE.url }],
    category: article.category,
    openGraph: {
      title: article.seoTitle,
      description: article.description,
      url,
      type: "article",
      locale: "fr_FR",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [SITE.name],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.description,
    },
  };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date + "T12:00:00Z"));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();

  const related = BLOG_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <>
      <ArticleSeoJsonLd article={article} />
      <SiteHeader />
      <main className="min-h-screen bg-ink pt-24">
        <article>
          <header className="relative overflow-hidden border-b border-white/8 pb-14 pt-12 md:pb-20 md:pt-16">
            <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
            <div className="container-page relative">
              <nav aria-label="Fil d’Ariane" className="text-[12.5px] text-white/40">
                <Link href="/" className="hover:text-white">Accueil</Link>
                <span className="mx-2">/</span>
                <Link href="/blog" className="hover:text-white">Blog</Link>
                <span className="mx-2">/</span>
                <span className="text-white/60">{article.category}</span>
              </nav>
              <span className="mt-8 inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
                {article.category}
              </span>
              <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.7rem]">
                {article.title}
              </h1>
              <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-white/60">
                {article.excerpt}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-white/40">
                <span>Par {SITE.name}</span>
                <span aria-hidden="true">•</span>
                <time dateTime={article.updatedAt}>Mis à jour le {formatDate(article.updatedAt)}</time>
                <span aria-hidden="true">•</span>
                <span>{article.readingTime} de lecture</span>
              </div>
            </div>
          </header>

          <div className="container-page grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:py-20">
            <div className="max-w-3xl">
              <p className="text-lg leading-8 text-white/75">{article.description}</p>

              {article.sections.map((section) => (
                <section key={section.title} className="mt-12">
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

              <section className="mt-14 border-t border-white/10 pt-12">
                <h2 className="text-2xl font-semibold text-white">Questions fréquentes</h2>
                <div className="mt-6 space-y-4">
                  {article.faq.map((item) => (
                    <details key={item.question} className="card-glass rounded-2xl p-5">
                      <summary className="cursor-pointer font-semibold text-white">{item.question}</summary>
                      <p className="mt-3 text-[14.5px] leading-7 text-white/58">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <div className="mt-14 rounded-3xl border border-primary/20 bg-primary/10 p-7 sm:p-9">
                <h2 className="text-2xl font-semibold text-white">Prêt à profiter d’Atlas Pro TV ?</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Choisissez votre formule ou demandez de l’aide à notre support francophone sur WhatsApp.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/#pricing" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white">
                    Voir les tarifs
                  </Link>
                  <a
                    href={waLink("Bonjour, j’ai une question après avoir lu votre guide Atlas Pro TV.")}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80"
                  >
                    Contacter le support
                  </a>
                </div>
              </div>
            </div>

            <aside className="h-fit rounded-2xl border border-white/10 bg-white/[0.025] p-5 lg:sticky lg:top-28">
              <h2 className="text-sm font-semibold text-white">À lire aussi</h2>
              <ul className="mt-4 space-y-4">
                {related.map((item) => (
                  <li key={item.slug} className="border-t border-white/8 pt-4 first:border-0 first:pt-0">
                    <Link
                      href={"/blog/" + item.slug}
                      className="text-[13.5px] font-medium leading-5 text-white/65 transition hover:text-primary-light"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </article>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
