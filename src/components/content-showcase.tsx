import Image from "next/image";
import { waLink } from "@/lib/config";
import { Reveal } from "./reveal";

const CHANNELS = [
  { name: "LaLiga", src: "/assets/channels/laliga.avif" },
  { name: "Bundesliga", src: "/assets/channels/bundesliga.avif" },
  { name: "Champions League", src: "/assets/channels/champions-league.avif" },
  { name: "Premier League", src: "/assets/channels/premier-league.avif" },
  { name: "Ligue 1", src: "/assets/channels/ligue-1.avif" },
];

const PLATFORMS = [
  { name: "Netflix", src: "/assets/platforms/netflix.avif" },
  { name: "HBO Max", src: "/assets/platforms/hbo-max.avif" },
  { name: "Prime Video", src: "/assets/platforms/prime-video.avif" },
  { name: "Disney+", src: "/assets/platforms/disney-plus.avif" },
  { name: "Hulu", src: "/assets/platforms/hulu.avif" },
  { name: "Apple TV", src: "/assets/platforms/apple-tv.avif" },
];

function ChannelGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 gap-4 pr-4" aria-hidden={hidden || undefined}>
      {CHANNELS.map((channel) => (
        <div
          key={channel.name}
          className="flex h-20 w-32 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.055] p-3 shadow-[0_16px_34px_-24px_rgba(47,111,237,0.85)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-primary-light/40 hover:bg-white/[0.09]"
        >
          <Image
            src={channel.src}
            alt={hidden ? "" : channel.name}
            width={126}
            height={82}
            className="h-full w-full rounded-xl object-cover"
          />
        </div>
      ))}
    </div>
  );
}

export function ContentShowcase() {
  return (
    <section
      id="contents"
      aria-labelledby="contents-title"
      className="relative overflow-hidden bg-ink-soft py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-55" />
      <div className="pointer-events-none absolute inset-0 grain-noise opacity-35" />

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
            Sport, cinéma &amp; divertissement
          </span>
          <h2
            id="contents-title"
            className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-[2.55rem] sm:leading-[1.12]"
          >
            Tous vos contenus préférés, sur une seule plateforme
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/55">
            Championnats européens, chaînes premium, films, séries et
            nouveautés : profitez d&apos;un catalogue complet en qualité HD et
            4K sur tous vos écrans.
          </p>
        </Reveal>

        <Reveal className="mt-11" delay={80}>
          <p className="mb-4 text-center text-[12px] font-semibold tracking-[0.18em] text-white/35 uppercase">
            Les plus grandes compétitions
          </p>
          <div className="group relative -mx-5 overflow-hidden py-2 md:mx-0">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-ink-soft to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-ink-soft to-transparent" />
            <div
              className="flex w-max animate-marquee will-change-transform group-hover:[animation-play-state:paused]"
              style={{ animationDuration: "24s" }}
            >
              <ChannelGroup />
              <ChannelGroup hidden />
            </div>
          </div>
        </Reveal>

        <Reveal
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
          delay={140}
        >
          {PLATFORMS.map((platform) => (
            <article
              key={platform.name}
              className="group relative aspect-[3/4.2] overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_22px_45px_-28px_rgba(47,111,237,0.72)] transition duration-300 hover:-translate-y-1.5 hover:border-primary-light/40"
            >
              <Image
                src={platform.src}
                alt={platform.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pt-12 pb-3">
                <h3 className="text-[13px] font-semibold text-white/90">
                  {platform.name}
                </h3>
              </div>
            </article>
          ))}
        </Reveal>

        <Reveal
          className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-primary/20 bg-gradient-to-r from-primary-dark/35 via-primary/20 to-cyan/10 p-6 text-center backdrop-blur md:flex-row md:px-8 md:text-left"
          delay={200}
        >
          <div>
            <p className="text-[13px] font-semibold tracking-[0.14em] text-cyan uppercase">
              Offre du moment
            </p>
            <p className="mt-1.5 text-xl font-semibold text-white">
              12 mois + 4 mois offerts · activation immédiate
            </p>
          </div>
          <a
            href={waLink(
              "Bonjour, je souhaite profiter de l'offre Atlas Pro TV 12 mois + 4 mois offerts."
            )}
            className="shrink-0 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-ink shadow-[0_14px_34px_-14px_rgba(255,255,255,0.7)] transition hover:scale-[1.02] hover:bg-white/90 active:scale-[0.98]"
          >
            Profiter de l&apos;offre
          </a>
        </Reveal>
      </div>
    </section>
  );
}
