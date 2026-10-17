import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, SITE, waLink } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink pt-16 pb-8">
      <div className="container-page">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/assets/logo-ontv.webp"
                alt={SITE.name}
                width={600}
                height={200}
                unoptimized
                sizes="162px"
                className="h-8 w-auto object-contain md:h-9"
              />
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/50">
              {SITE.name} accompagne les utilisateurs francophones dans le
              choix d&apos;une formule, l&apos;installation des applications et la
              configuration de leurs appareils.
            </p>
          </div>

          <div>
            <h3 className="text-[13.5px] font-semibold text-white">Liens rapides</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-white/50 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[13.5px] font-semibold text-white">Support</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href={waLink("Bonjour, j'ai besoin d'aide avec Atlas Pro TV.")}
                  className="text-[14px] text-white/50 transition-colors hover:text-white"
                >
                  WhatsApp — support 7j/7
                </a>
              </li>
              <li className="text-[14px] text-white/50">France &amp; Europe</li>
            </ul>

            <h3 className="mt-6 text-[13.5px] font-semibold text-white">Informations</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <Link href="/a-propos" className="text-[14px] text-white/50 transition-colors hover:text-white">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/politique-de-confidentialite" className="text-[14px] text-white/50 transition-colors hover:text-white">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13.5px] font-semibold text-white">Guides utiles</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><Link href="/abonnement-atlas-pro-ontv" className="text-[14px] text-white/50 transition-colors hover:text-white">Choisir un abonnement</Link></li>
              <li><Link href="/prix-atlas-pro-ontv" className="text-[14px] text-white/50 transition-colors hover:text-white">Prix et formules</Link></li>
              <li><Link href="/telecharger-atlas-pro" className="text-[14px] text-white/50 transition-colors hover:text-white">Télécharger l’application</Link></li>
              <li><Link href="/probleme-atlas-pro-solution" className="text-[14px] text-white/50 transition-colors hover:text-white">Aide et dépannage</Link></li>
            </ul>

            <h3 className="mt-6 text-[13.5px] font-semibold text-white">Paiement</h3>
            <div className="mt-3 inline-block rounded-lg bg-white/95 px-3 py-2">
              <Image
                src="/assets/payment-methods.png"
                alt="Visa, Mastercard, Amex, PayPal, Discover, Apple Pay, Google Pay"
                width={220}
                height={26}
                className="h-5 w-auto"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[12.5px] text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <Link href="/feed.xml" className="transition-colors hover:text-white">Flux RSS</Link>
            <p>Service indépendant, non affilié aux marques ou plateformes citées.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
