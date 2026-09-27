import Image from "next/image";
import { PLANS } from "@/lib/config";
import { PricingCard } from "./pricing-card";
import { PricingCarousel } from "./pricing-carousel";
import { Countdown } from "./countdown";
import { ShieldIcon, ZapIcon, HeadsetIcon } from "./icons";
import { Reveal } from "./reveal";

const TRUST_ITEMS = [
  { icon: ZapIcon, label: "Activation en moins de 15 minutes" },
  { icon: ShieldIcon, label: "Paiement 100% sécurisé" },
  { icon: HeadsetIcon, label: "Support francophone 7j/7" },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-surface-light py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-50" />
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
            Tarifs &amp; abonnements
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem]">
            Choisissez la formule qui vous convient
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/55">
            Trois formules simples, sans frais cachés, avec activation rapide
            et assistance à l&apos;installation.
          </p>

          <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-primary/25 bg-primary/10 px-5 py-2.5 text-[13.5px] font-medium text-primary-light">
            <span>🔥 Offre limitée, se termine dans</span>
            <Countdown className="flex items-center font-semibold text-white" />
          </div>
        </Reveal>

        <PricingCarousel>
          {PLANS.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </PricingCarousel>

        <div className="mt-16 hidden gap-7 lg:grid lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.id} className="h-full" delay={100 + i * 120}>
              <PricingCard plan={plan} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-5 border-t border-white/10 pt-9 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
          {TRUST_ITEMS.map((item) => (
            <div key={item.label} className="flex items-center justify-center gap-2.5 text-[13px] font-medium text-white/60">
              <item.icon className="h-4 w-4 shrink-0 text-primary-light" />
              {item.label}
            </div>
          ))}
          <div className="flex items-center justify-center gap-3 text-[12px] text-white/45">
            Paiement sécurisé
            <span className="rounded bg-white/95 px-2 py-1.5">
              <Image
                src="/assets/payment-methods.png"
                alt="Visa, Mastercard, Amex, PayPal, Discover, Apple Pay, Google Pay"
                width={140}
                height={16}
                className="h-3 w-auto"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
