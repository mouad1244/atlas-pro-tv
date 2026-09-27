import { TESTIMONIALS } from "@/lib/config";
import { StarIcon } from "./icons";
import { Reveal } from "./reveal";

const FEATURED_TESTIMONIALS = TESTIMONIALS.slice(0, 3);

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-ink-soft py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
            Témoignages clients
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-[2.4rem]">
            Ce que disent nos clients
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/55">
            Des retours clairs sur l&apos;activation, la qualité et le support.
          </p>
        </Reveal>

        <Reveal className="mt-12 grid gap-5 md:grid-cols-3" delay={100}>
          {FEATURED_TESTIMONIALS.map((testimonial) => (
            <article
              key={testimonial.name}
              className="card-glass flex min-h-64 flex-col rounded-2xl p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/30"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary-light to-primary text-[13px] font-semibold text-white">
                    {testimonial.name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-white">{testimonial.name}</p>
                    <p className="text-[12px] text-white/40">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 text-amber">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <StarIcon key={index} className="h-3.5 w-3.5" />
                  ))}
                </div>
              </div>

              <p className="mt-6 flex-1 text-[14px] leading-relaxed text-white/65">
                &ldquo;{testimonial.text}&rdquo;
              </p>
            </article>
          ))}
        </Reveal>

        <Reveal className="mx-auto mt-10 flex max-w-md items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] px-6 py-4 text-center" delay={180}>
          <div className="flex items-center gap-1 text-amber">
            {Array.from({ length: 5 }).map((_, index) => (
              <StarIcon key={index} className="h-4 w-4" />
            ))}
          </div>
          <span className="h-8 w-px bg-white/12" />
          <p className="text-[14px] text-white/60">
            <span className="font-semibold text-white">4,8/5</span> sur 500+ avis
          </p>
        </Reveal>
      </div>
    </section>
  );
}
