import Image from "next/image";

const CHANNELS = [
  { name: "LaLiga", src: "/assets/channels/laliga.avif" },
  { name: "Bundesliga", src: "/assets/channels/bundesliga.avif" },
  { name: "Champions League", src: "/assets/channels/champions-league.avif" },
  { name: "Premier League", src: "/assets/channels/premier-league.avif" },
  { name: "Ligue 1", src: "/assets/channels/ligue-1.avif" },
];

const HIGHLIGHTS = [
  ["18 000+", "chaînes en direct"],
  ["40 000+", "films & séries"],
  ["7j/7", "support francophone"],
];

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {CHANNELS.map((channel) => (
        <div
          key={channel.name}
          className="flex h-16 w-28 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.055] p-2.5 shadow-[0_14px_30px_-24px_rgba(111,164,255,0.9)] sm:h-[4.5rem] sm:w-32"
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

export function ChannelStrip() {
  return (
    <section aria-label="Compétitions et avantages" className="border-y border-white/8 bg-ink-soft py-10">
      <div className="container-page">
        <p className="text-center text-[12px] font-semibold tracking-[0.18em] text-white/40 uppercase">
          Les plus grandes compétitions
        </p>
        <div className="group relative -mx-5 mt-5 overflow-hidden md:mx-0">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-soft to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-soft to-transparent" />
          <div
            className="flex w-max animate-marquee will-change-transform group-hover:[animation-play-state:paused]"
            style={{ animationDuration: "30s" }}
          >
            <LogoGroup />
            <LogoGroup hidden />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 divide-x divide-white/10 border-t border-white/8 pt-7">
          {HIGHLIGHTS.map(([value, label]) => (
            <div key={label} className="px-2 text-center">
              <p className="text-lg font-semibold text-white sm:text-2xl">{value}</p>
              <p className="mt-1 text-[11px] leading-tight text-white/45 sm:text-[13px]">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
