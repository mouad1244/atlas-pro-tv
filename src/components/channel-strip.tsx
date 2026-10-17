import Image from "next/image";

const CHANNELS = [
  { name: "LaLiga", src: "/assets/channels/laliga.avif" },
  { name: "Bundesliga", src: "/assets/channels/bundesliga.avif" },
  { name: "Champions League", src: "/assets/channels/champions-league.avif" },
  { name: "Premier League", src: "/assets/channels/premier-league.avif" },
  { name: "Ligue 1", src: "/assets/channels/ligue-1.avif" },
];

const CHANNEL_REPEAT_COUNT = 4;

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      data-marquee-group
      className="flex w-max shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
      aria-hidden={hidden || undefined}
    >
      {Array.from({ length: CHANNEL_REPEAT_COUNT }).map((_, repeatIndex) =>
        CHANNELS.map((channel) => {
          const isDuplicate = hidden || repeatIndex > 0;

          return (
            <div
              key={`${repeatIndex}-${channel.name}`}
              data-marquee-cycle={repeatIndex}
              data-nosnippet={isDuplicate ? "" : undefined}
              aria-hidden={isDuplicate || undefined}
              className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-black/25 p-1.5 shadow-[0_14px_32px_-18px_rgba(111,164,255,0.75)] sm:h-[4.5rem] sm:w-28"
            >
              <Image
                src={channel.src}
                alt={isDuplicate ? "" : channel.name}
                width={126}
                height={82}
                unoptimized
                className="h-full w-full rounded-lg object-cover"
              />
            </div>
          );
        }),
      )}
    </div>
  );
}

export function ChannelStrip() {
  return (
    <div
      aria-label="Chaînes sportives disponibles"
      className="relative z-10 overflow-hidden border-y border-white/10 bg-black/25 py-3.5 backdrop-blur-sm sm:py-4"
    >
      <div data-marquee="channels" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink/90 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink/90 to-transparent" />
        <div
          data-marquee-track
          className="seamless-marquee-track"
          style={{ animationDuration: "104s" }}
        >
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>
    </div>
  );
}
