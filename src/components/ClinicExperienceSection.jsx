import { CLINIC_EXPERIENCE_PILLARS, MEDIA } from "../data/clinicContent";
import Reveal from "./Reveal";

export default function ClinicExperienceSection() {
  return (
    <section className="border-t border-[var(--border-subtle)] bg-ivory py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Top section header */}
        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span className="h-px w-8 bg-olive" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage">
                04 — Clinic Experience
              </p>
            </div>
            <h2 className="mt-5 max-w-[16ch] font-serif text-[2.1rem] leading-[1.12] tracking-[-0.01em] text-charcoal sm:text-[2.6rem] lg:text-[2.95rem]">
              Thoughtfully designed around your comfort.
            </h2>
          </div>

          <p className="max-w-[44ch] text-[15.5px] leading-[1.7] text-charcoal-muted lg:col-span-5">
            Every detail of the environment—from soft daylight and calm interiors
            to private treatment rooms and clear hygiene protocols—exists to
            make dental visits feel restorative rather than clinical.
          </p>
        </Reveal>

        {/* Photographic editorial spread */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <figure>
              <div className="overflow-hidden bg-sand">
                <img
                  src={MEDIA.clinicSuite.src}
                  alt={MEDIA.clinicSuite.alt}
                  width={1400}
                  height={936}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-charcoal-muted">
                <span>{MEDIA.clinicSuite.caption}</span>
                <span>Daylight Suite</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5 lg:mt-12">
            <figure>
              <div className="overflow-hidden bg-sand">
                <img
                  src={MEDIA.patientComfort.src}
                  alt={MEDIA.patientComfort.alt}
                  width={1200}
                  height={1600}
                  loading="lazy"
                  className="aspect-[4/4.3] w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-charcoal-muted">
                <span>{MEDIA.patientComfort.caption}</span>
                <span>Warm Atmosphere</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Hairline-divided 4-part architectural overview (no cards, no invented claims) */}
        <Reveal className="mt-16 border-t border-[var(--border-strong)] pt-10 lg:mt-20">
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 lg:gap-x-16">
            {CLINIC_EXPERIENCE_PILLARS.map((item) => (
              <div
                key={item.number}
                className="flex items-start gap-5 border-b border-[var(--border-subtle)] pb-8"
              >
                <span className="font-serif text-[1.1rem] text-sage">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-serif text-[1.35rem] leading-snug text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-charcoal-muted">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
