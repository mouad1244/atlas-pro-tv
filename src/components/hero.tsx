import Image from "next/image";
import { waLink } from "@/lib/config";
import { PlayIcon, StarIcon } from "./icons";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink pt-28 pb-16 md:pt-36 md:pb-24">
      <Image
        src="/assets/hero-bg-mobile.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-top opacity-95 md:hidden"
      />
      <Image
        src="/assets/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-top opacity-95 md:block"
      />
      <div className="pointer-events-none absolute inset-0 bg-primary-dark/40 mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/65 to-ink" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow animate-glow" />
      <div className="pointer-events-none absolute inset-0 grain-noise" />

      <div className="container-page relative flex flex-col items-center text-center">
        <div
          className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-[13px] font-medium text-white/80 backdrop-blur"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
          </span>
          Activation rapide · support 7j/7
        </div>

        <h1
          className="animate-fade-up mt-6 max-w-4xl text-[2.55rem] leading-[1.07] font-semibold tracking-tight text-white sm:text-6xl"
          style={{ animationDelay: "90ms" }}
        >
          <span className="text-gradient">Atlas Pro TV</span>
          <br />
          toute la TV, le sport et la VOD
        </h1>

        <p
          className="animate-fade-up mt-5 max-w-2xl text-[16px] leading-relaxed text-white/65 sm:text-[17px]"
          style={{ animationDelay: "180ms" }}
        >
          Plus de 18 000 chaînes et 40 000 films &amp; séries en HD/4K, sur
          Smart TV, mobile, tablette et ordinateur.
        </p>

        <div
          className="animate-fade-up mt-8 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
          style={{ animationDelay: "270ms" }}
        >
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-light via-primary to-primary-dark px-8 py-3.5 text-[15px] font-semibold text-white shadow-[0_18px_40px_-12px_rgba(47,111,237,0.65)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Voir les forfaits
          </a>
          <a
            href={waLink("Bonjour, je souhaite tester Atlas Pro TV gratuitement.")}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
          >
            <PlayIcon className="h-4 w-4" />
            Essai gratuit 24h
          </a>
        </div>

        <div
          className="animate-fade-up mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
          style={{ animationDelay: "360ms" }}
        >
          <div className="flex -space-x-2.5">
            {["MK", "SB", "AL", "JD"].map((initials) => (
              <span
                key={initials}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-gradient-to-br from-primary-light to-primary text-[11px] font-semibold text-white"
              >
                {initials}
              </span>
            ))}
          </div>
          <div className="text-left text-[13.5px] text-white/60">
            <div className="flex items-center gap-1 text-amber">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-3.5 w-3.5" />
              ))}
              <span className="ml-1.5 font-semibold text-white">4,8/5</span>
            </div>
            <p className="mt-0.5">+15 000 clients satisfaits</p>
          </div>
        </div>
      </div>
    </section>
  );
}
