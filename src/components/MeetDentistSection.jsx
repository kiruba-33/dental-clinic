import { DENTIST_PROFILE, MEDIA } from "../data/clinicContent";
import Reveal from "./Reveal";

export default function MeetDentistSection() {
  return (
    <section
      id="dentist"
      className="border-t border-[var(--border-subtle)] bg-pure py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial profile details */}
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span className="h-px w-8 bg-sage" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage">
                03 — Meet the Dentist
              </p>
            </div>

            <h2 className="mt-5 max-w-[14ch] font-serif text-[2.1rem] leading-[1.12] tracking-[-0.01em] text-charcoal sm:text-[2.6rem] lg:text-[2.95rem]">
              A personal approach to dental care.
            </h2>

            {/* Clearly marked clinician placeholders */}
            <dl className="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal-muted">
                  Clinician Name
                </dt>
                <dd className="font-serif text-[1.25rem] text-charcoal">
                  {DENTIST_PROFILE.name}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal-muted">
                  Qualifications
                </dt>
                <dd className="text-[14.5px] font-medium text-forest">
                  {DENTIST_PROFILE.qualifications}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal-muted">
                  Experience
                </dt>
                <dd className="text-[14.5px] text-charcoal">
                  {DENTIST_PROFILE.experience}
                </dd>
              </div>
            </dl>

            <blockquote className="mt-8 border-l-2 border-sage pl-5 font-serif text-[1.3rem] not-italic leading-[1.45] text-forest sm:text-[1.45rem]">
              {DENTIST_PROFILE.philosophyQuote}
            </blockquote>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-charcoal-muted">
              {DENTIST_PROFILE.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Right editorial portrait */}
          <Reveal delayMs={100} className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <figure className="mx-auto max-w-[460px] lg:mx-0 lg:max-w-none">
              <div className="border-t-2 border-sage pt-3">
                <div className="overflow-hidden bg-sand">
                  <img
                    src={MEDIA.dentistPortrait.src}
                    alt={MEDIA.dentistPortrait.alt}
                    width={1200}
                    height={1797}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-charcoal-muted">
                <span>{DENTIST_PROFILE.role}</span>
                <span className="text-sage">{MEDIA.dentistPortrait.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
