import Link from "next/link";
import type { SeoPage } from "@/lib/seo-pages";
import { waLink } from "@/lib/config";

export function SeoLandingPage({ page }: { page: SeoPage }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="min-h-screen bg-ink pt-28">
        <section className="border-b border-white/8 pb-16 pt-12 md:pb-20 md:pt-16">
          <div className="container-page text-center">
            <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">{page.eyebrow}</span>
            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl">{page.title}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/60">{page.intro}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#contact" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink">Demander de l&apos;aide</a>
              <Link href="/#pricing" className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white">Voir les formules</Link>
            </div>
          </div>
        </section>
        <section className="container-page py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {page.sections.map((section) => (
              <article key={section.title} className="card-glass rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-white">{section.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{section.body}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-16 max-w-3xl">
            <h2 className="text-2xl font-semibold text-white">Questions fréquentes</h2>
            <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10">
              {page.faqs.map((faq) => (
                <div key={faq.question} className="p-5">
                  <h3 className="font-medium text-white">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="contact" className="mx-auto mt-14 flex max-w-3xl flex-col items-center justify-between gap-5 rounded-2xl bg-ink-soft px-7 py-6 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-semibold text-white">Vous avez une question sur votre appareil ?</h2>
              <p className="mt-1 text-sm text-white/55">Le support peut vérifier la compatibilité avant activation.</p>
            </div>
            <a href={waLink(`Bonjour, j'ai une question sur ${page.title}.`)} className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink">Contacter le support</a>
          </div>
        </section>
      </main>
    </>
  );
}
