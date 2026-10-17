import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { SITE, waLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "À propos : accompagnement Atlas Pro TV",
  description:
    "Découvrez le fonctionnement du site Atlas Pro TV, notre accompagnement avant et après commande et nos engagements de transparence.",
  alternates: { canonical: "/a-propos" },
  openGraph: {
    title: "À propos d’Atlas Pro TV",
    description: "Informations sur notre accompagnement, nos téléchargements et notre support francophone.",
    url: SITE.url + "/a-propos",
    type: "website",
  },
};

const COMMITMENTS = [
  {
    title: "Choix expliqué",
    text: "Nous expliquons la durée, le nombre d’écrans et la compatibilité avant la validation d’une formule.",
  },
  {
    title: "Installation accompagnée",
    text: "Le support vous oriente vers l’application adaptée à votre appareil et vous aide pendant la configuration.",
  },
  {
    title: "Téléchargements identifiables",
    text: "Les fichiers proposés affichent leur format, leur taille et une empreinte SHA-256 pour contrôler leur intégrité.",
  },
  {
    title: "Support francophone",
    text: "Vous pouvez décrire votre appareil et votre problème directement sur WhatsApp pour obtenir une réponse adaptée.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-ink pt-24">
        <header className="relative overflow-hidden border-b border-white/8 pb-16 pt-14 md:pb-24 md:pt-20">
          <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
          <div className="container-page relative max-w-5xl">
            <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
              Transparence &amp; accompagnement
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              À propos de <span className="text-gradient">{SITE.name}</span>
            </h1>
            <p className="mt-6 max-w-3xl text-[17px] leading-8 text-white/62">
              Ce site présente les formules Atlas Pro ONTV, les applications compatibles et les guides d’installation destinés aux utilisateurs francophones. Notre priorité est de rendre le choix et la configuration plus simples.
            </p>
          </div>
        </header>

        <section className="container-page py-16 md:py-24" aria-labelledby="engagements-title">
          <h2 id="engagements-title" className="text-3xl font-semibold text-white">Nos engagements</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {COMMITMENTS.map((commitment) => (
              <article key={commitment.title} className="card-glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white">{commitment.title}</h3>
                <p className="mt-3 text-[14.5px] leading-7 text-white/55">{commitment.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-white/8 bg-ink-soft py-16">
          <div className="container-page grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-white">Positionnement indépendant</h2>
              <p className="mt-4 text-[15px] leading-7 text-white/58">
                {SITE.name} est un service commercial indépendant. Le site n’est pas affilié, sponsorisé ou approuvé par les chaînes, compétitions ou plateformes citées à titre de compatibilité ou d’illustration.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-white">Utilisation responsable</h2>
              <p className="mt-4 text-[15px] leading-7 text-white/58">
                Utilisez uniquement des abonnements et contenus pour lesquels vous disposez des droits nécessaires dans votre pays. La disponibilité des applications et des services peut varier selon l’appareil et la région.
              </p>
            </div>
          </div>
        </section>

        <section className="container-page py-16 text-center md:py-20">
          <h2 className="text-2xl font-semibold text-white">Une question avant de choisir ?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/55">
            Envoyez la marque de votre appareil et le nombre d’écrans souhaité. Le support vous guidera vers la solution adaptée.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={waLink("Bonjour, je souhaite vérifier la compatibilité de mon appareil avec Atlas Pro TV. Mon appareil est : ")}
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-light"
            >
              Parler au support
            </a>
            <Link href="/prix-atlas-pro-ontv" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80">
              Voir les tarifs
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
