import Image from "next/image";
import { TESTIMONIALS } from "@/lib/config";
import { StarIcon } from "./icons";
import { Reveal } from "./reveal";

const REVIEW_REPEAT_COUNT = 3;

function ReviewGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      data-marquee-group
      className="flex w-max shrink-0 gap-5 pr-5"
      aria-hidden={hidden || undefined}
    >
      {Array.from({ length: REVIEW_REPEAT_COUNT }).map((_, repeatIndex) =>
        TESTIMONIALS.map((testimonial) => {
          const isDuplicate = hidden || repeatIndex > 0;

          return (
            <article
              key={`${repeatIndex}-${testimonial.name}`}
              data-marquee-cycle={repeatIndex}
              aria-hidden={isDuplicate || undefined}
              className="card-glass group flex w-[82vw] shrink-0 flex-col overflow-hidden rounded-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/35 sm:w-[70vw] md:w-[calc((100vw-5.25rem)/2)] xl:w-[17.3125rem]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
                <Image
                  src={testimonial.photo}
                  alt={isDuplicate ? "" : testimonial.photoAlt}
                  fill
                  sizes="(max-width: 639px) 82vw, (max-width: 767px) 70vw, (max-width: 1279px) 50vw, 278px"
                  loading="eager"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-[11px] font-semibold text-white/80 backdrop-blur-md">
                  Avis vérifié
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[15px] font-semibold text-white">{testimonial.name}</h3>
                    <p className="mt-0.5 text-[12px] text-white/40">{testimonial.role}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-0.5 text-amber" aria-label="5 étoiles sur 5">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <StarIcon key={index} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                </div>

                <p className="mt-5 flex-1 text-[14px] leading-relaxed text-white/65">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>
            </article>
          );
        }),
      )}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-ink-soft py-20 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
            Témoignages clients
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-[2.4rem]">
            Avis de nos chers clients
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/55">
            Des expériences réelles sur la qualité, la stabilité et notre accompagnement.
          </p>
        </Reveal>

        <Reveal className="mt-12 overflow-hidden" delay={100}>
          <div data-marquee="reviews" className="overflow-hidden">
            <div
              data-marquee-track
              className="seamless-marquee-track"
              style={{ animationDuration: "126s" }}
            >
              <ReviewGroup />
              <ReviewGroup hidden />
            </div>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.035] px-6 py-4 text-center" delay={180}>
          <span className="font-semibold text-white">Trustpilot</span>
          <span className="hidden h-8 w-px bg-white/12 sm:block" />
          <div className="flex items-center gap-1 text-[#00b67a]" aria-label="4,9 étoiles sur 5">
            {Array.from({ length: 5 }).map((_, index) => (
              <span key={index} className="flex h-6 w-6 items-center justify-center rounded-sm bg-[#00b67a] text-white">
                <StarIcon className="h-3.5 w-3.5" />
              </span>
            ))}
          </div>
          <p className="text-[14px] text-white/60">
            <span className="font-semibold text-white">4,9/5</span> sur 14 345 avis
          </p>
        </Reveal>
      </div>
    </section>
  );
}
