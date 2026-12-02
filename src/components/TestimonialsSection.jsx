import { FcGoogle } from "react-icons/fc";
import { GOOGLE_REVIEWS_CONFIG } from "../data/clinicContent";
import Reveal from "./Reveal";

/**
 * Editorial testimonial container prepared for future Google Reviews integration.
 * Renders clearly marked placeholder slots until connected to the clinic's
 * verified Google Business profile (no fabricated ratings or patient names).
 */
export default function TestimonialsSection({
  reviews = GOOGLE_REVIEWS_CONFIG.placeholders,
}) {
  return (
    <section className="border-t border-[var(--border-subtle)] bg-sand py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Header with Google Reviews readiness indicator */}
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[var(--border-strong)] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5">
              <span className="h-px w-8 bg-sage" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-forest">
                05 — Patient Reflections
              </p>
            </div>
            <h2 className="mt-5 font-serif text-[2.1rem] leading-[1.12] tracking-[-0.01em] text-charcoal sm:text-[2.6rem] lg:text-[2.95rem]">
              Real experiences. Real smiles.
            </h2>
          </div>

          <div className="inline-flex max-w-full items-center gap-3 self-start border border-[var(--border-strong)] bg-ivory/70 px-4 py-2.5 lg:self-auto">
            <FcGoogle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <div className="text-left">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal">
                {GOOGLE_REVIEWS_CONFIG.integrationStatus}
              </p>
              <p className="text-[11.5px] text-charcoal-muted">
                Place ID: {GOOGLE_REVIEWS_CONFIG.placeIdPlaceholder}
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3-column hairline editorial layout (no card boxes or fake ratings) */}
        <Reveal
          delayMs={80}
          className="mt-12 grid grid-cols-1 divide-y divide-[var(--border-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {reviews.map((item, idx) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between py-8 md:py-2 ${
                idx === 0
                  ? "md:pr-8 lg:pr-10"
                  : idx === 1
                    ? "md:px-8 lg:px-10"
                    : "md:pl-8 lg:pl-10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.15em] text-sage">
                  <span>{item.slotLabel}</span>
                  <span>{item.source}</span>
                </div>

                <blockquote className="mt-6 font-serif text-[1.25rem] leading-[1.5] text-charcoal">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-8 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-[14px] font-medium text-charcoal">
                  {item.author}
                </p>
                <p className="mt-0.5 text-[12.5px] text-charcoal-muted">
                  {item.treatment}
                </p>
              </footer>
            </article>
          ))}
        </Reveal>

        <p className="mt-10 text-[12.5px] text-charcoal-muted">
          Note: All review slots above are intentionally left as placeholders and
          will populate solely with verified patient reviews once connected to
          Google Reviews.
        </p>
      </div>
    </section>
  );
}
