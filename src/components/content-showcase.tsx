import Image from "next/image";
import { Reveal } from "./reveal";

const PLATFORMS = [
  { name: "Netflix", src: "/assets/platforms/netflix.avif" },
  { name: "HBO Max", src: "/assets/platforms/hbo-max.avif" },
  { name: "Prime Video", src: "/assets/platforms/prime-video.avif" },
  { name: "Disney+", src: "/assets/platforms/disney-plus.avif" },
  { name: "Hulu", src: "/assets/platforms/hulu.avif" },
  { name: "Apple TV", src: "/assets/platforms/apple-tv.avif" },
];

const PLATFORM_REPEAT_COUNT = 2;

function PlatformGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      data-marquee-group
      className="flex w-max shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
      aria-hidden={hidden || undefined}
    >
      {Array.from({ length: PLATFORM_REPEAT_COUNT }).map((_, repeatIndex) =>
        PLATFORMS.map((platform) => {
          const isDuplicate = hidden || repeatIndex > 0;

          return (
            <article
              key={`${repeatIndex}-${platform.name}`}
              data-marquee-cycle={repeatIndex}
              data-nosnippet={isDuplicate ? "" : undefined}
              aria-hidden={isDuplicate || undefined}
              className="group relative aspect-[3/4.2] w-[10.5rem] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_22px_45px_-28px_rgba(47,111,237,0.72)] transition duration-300 hover:-translate-y-1.5 hover:border-primary-light/40 sm:w-48 lg:w-[12.5rem]"
            >
              <Image
                src={platform.src}
                alt={isDuplicate ? "" : platform.name}
                fill
                quality={60}
                sizes="(max-width: 640px) 168px, (max-width: 1024px) 192px, 200px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pt-12 pb-3">
                {isDuplicate ? (
                  <p className="text-[13px] font-semibold text-white/90">{platform.name}</p>
                ) : (
                  <h3 className="text-[13px] font-semibold text-white/90">{platform.name}</h3>
                )}
              </div>
            </article>
          );
        }),
      )}
    </div>
  );
}

export function ContentShowcase() {
  return (
    <section
      id="contents"
      aria-labelledby="contents-title"
      className="relative overflow-hidden bg-ink py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-45" />
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
            Films, séries &amp; nouveautés
          </span>
          <h2
            id="contents-title"
            className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-[2.55rem] sm:leading-[1.12]"
          >
            Tous vos contenus préférés au même endroit
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/55">
            Un catalogue complet en HD et 4K, mis à jour régulièrement et
            accessible sur tous vos écrans.
          </p>
        </Reveal>

        <Reveal className="mt-12 overflow-hidden" delay={100}>
          <div
            data-marquee="platforms"
            className="overflow-hidden"
          >
            <div
              data-marquee-track
              className="seamless-marquee-track"
              style={{ animationDuration: "72s" }}
            >
              <PlatformGroup />
              <PlatformGroup hidden />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
