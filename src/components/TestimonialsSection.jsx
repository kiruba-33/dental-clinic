import { FcGoogle } from "react-icons/fc";
import { GOOGLE_REVIEWS_CONFIG } from "../data/clinicContent";
import Reveal from "./Reveal";

/**
 * Reusable review component prepared for verified Google Reviews integration.
 * Renders clearly marked placeholders until live clinic review data is connected.
 */
export default function TestimonialsSection({
  reviews = GOOGLE_REVIEWS_CONFIG.placeholders,
}) {
  return (
    <section className="border-t border-line bg-pure py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
          <Reveal variant="heading">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
                Patient Feedback
              </p>
            </div>
            <h2 className="mt-4 text-[1.9rem] font-bold leading-[1.16] tracking-[-0.02em] text-navy sm:text-[2.35rem] lg:text-[2.75rem]">
              Real experiences. Real smiles.
            </h2>
          </Reveal>

          <Reveal
            variant="copy"
            delayMs={90}
            className="inline-flex max-w-full items-center gap-3 self-start rounded-[6px] border border-line bg-ice px-4 py-2.5 lg:self-auto"
          >
            <FcGoogle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-navy">
                {GOOGLE_REVIEWS_CONFIG.integrationStatus}
              </p>
              <p className="text-[12px] text-muted">
                Place ID: {GOOGLE_REVIEWS_CONFIG.placeIdPlaceholder}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Gentle staggered testimonial entrances */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-line sm:mt-10 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {reviews.map((item, idx) => (
            <Reveal
              key={item.id}
              as="article"
              variant="copy"
              delayMs={idx * 100}
              className={`flex flex-col justify-between py-7 sm:py-8 lg:py-4 ${
                idx === 0
                  ? "lg:pr-10"
                  : idx === 1
                    ? "lg:px-10"
                    : "lg:pl-10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                  <span className="text-sky">{item.slotLabel}</span>
                  <span className="text-navy">{item.source}</span>
                </div>

                <blockquote className="mt-5 text-[15.5px] font-normal leading-[1.72] text-ink">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-7 border-t border-line pt-4">
                <p className="text-[14px] font-bold text-navy">
                  {item.author}
                </p>
                <p className="mt-0.5 text-[12.5px] font-medium text-muted">
                  {item.treatment}
                </p>
              </footer>
            </Reveal>
          ))}
        </div>

        <Reveal variant="copy" delayMs={120}>
          <p className="mt-8 text-[13px] text-muted">
            Review slots above are structured placeholders ready to display
            verified patient feedback once Google Reviews integration is
            connected.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
