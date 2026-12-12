import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { waLink } from "@/lib/config";

type Section = { title: string; paragraphs: string[] };

export function GuidePage({ eyebrow, title, intro, sections }: { eyebrow: string; title: string; intro: string; sections: Section[] }) {
  return <><SiteHeader /><main className="bg-ink pt-28 pb-20"><article className="container-page max-w-4xl">
    <p className="text-sm font-semibold text-primary-light">{eyebrow}</p><h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
    <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/70">{intro}</p>
    <div className="mt-10 grid gap-6">{sections.map((section) => <section key={section.title} className="card-glass rounded-2xl p-6 sm:p-8"><h2 className="text-2xl font-semibold text-white">{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 leading-relaxed text-white/65">{paragraph}</p>)}</section>)}</div>
    <div className="mt-10 flex flex-wrap gap-3"><Link href="/prix-atlas-pro" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink">Comparer les formules</Link><Link href="/telecharger-atlas-pro" className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white">Télécharger l’application</Link><a href={waLink("Bonjour, j’ai besoin d’aide pour Atlas Pro TV.")} className="rounded-full border border-primary/60 px-5 py-3 text-sm font-semibold text-primary-light">Contacter le support</a></div>
  </article></main><SiteFooter /></>;
}
