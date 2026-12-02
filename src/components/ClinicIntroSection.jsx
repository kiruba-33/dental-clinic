import { MEDIA } from "../data/clinicContent";
import Reveal from "./Reveal";

export default function ClinicIntroSection() {
  return (
    <section
      id="about"
      className="border-t border-[var(--border-subtle)] bg-sand py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Asymmetric left photograph */}
          <Reveal className="lg:col-span-5 lg:mt-6">
            <figure className="mx-auto max-w-[460px] lg:mx-0 lg:max-w-none">
              <div className="overflow-hidden bg-ivory">
                <img
                  src={MEDIA.clinicIntro.src}
                  alt={MEDIA.clinicIntro.alt}
                  width={1200}
                  height={1800}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-charcoal-muted">
                <span>{MEDIA.clinicIntro.caption}</span>
                <span>Stock Placeholder</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right editorial copy */}
          <Reveal delayMs={100} className="lg:col-span-6 lg:col-start-7">
            <div className="flex items-center gap-3.5">
              <span className="h-px w-8 bg-sage" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-forest">
                01 — Our Philosophy
              </p>
            </div>

            <h2 className="mt-5 max-w-[14ch] font-serif text-[2.1rem] leading-[1.12] tracking-[-0.01em] text-charcoal sm:text-[2.6rem] lg:text-[2.95rem]">
              Care that puts you at ease.
            </h2>

            <div className="mt-7 space-y-5 text-[16px] leading-[1.75] text-charcoal-muted">
              <p>
                Visiting the dentist should never feel clinical, rushed, or
                overwhelming. Every appointment here begins with a calm
                conversation—listening to your concerns, explaining what we see
                in plain language, and moving only at a pace that feels right
                for you.
              </p>
              <p>
                Designed around quiet hospitality and clinical precision, the
                practice blends natural warmth with thoughtful dentistry so
                routine visits and restorative care alike feel reassuringly clear.
              </p>
            </div>

            {/* Hairline-separated editorial pillars (no cards) */}
            <div className="mt-10 border-t border-[var(--border-strong)] pt-8">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-6">
                <div>
                  <h3 className="font-serif text-[1.15rem] text-charcoal">
                    Comfort First
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-charcoal-muted">
                    Gentle techniques and unhurried appointments tailored to ease
                    dental anxiety.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-[1.15rem] text-charcoal">
                    Complete Clarity
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-charcoal-muted">
                    Transparent options and clear explanations before any
                    treatment begins.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-[1.15rem] text-charcoal">
                    Thoughtful Care
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-charcoal-muted">
                    Conservative treatment plans focused on long-term oral
                    health.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
