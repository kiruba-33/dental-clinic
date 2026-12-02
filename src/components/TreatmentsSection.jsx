import { TREATMENTS } from "../data/clinicContent";
import Reveal from "./Reveal";

export default function TreatmentsSection({ onSelectTreatment }) {
  return (
    <section
      id="treatments"
      className="border-t border-[var(--border-subtle)] bg-ivory py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Editorial header row */}
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5">
              <span className="h-px w-8 bg-olive" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage">
                02 — Treatments
              </p>
            </div>
            <h2 className="mt-5 max-w-[15ch] font-serif text-[2.1rem] leading-[1.12] tracking-[-0.01em] text-charcoal sm:text-[2.6rem] lg:text-[2.95rem]">
              Complete care for every smile.
            </h2>
          </div>

          <div className="max-w-[42ch] lg:text-right">
            <p className="text-[15.5px] leading-[1.7] text-charcoal-muted">
              From preventive checkups to restorative and orthodontic care, each
              treatment is planned carefully around natural function and comfort.
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-olive">
              Index 01 — 06
            </p>
          </div>
        </Reveal>

        {/* Asymmetric editorial 2-column image-led gallery */}
        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2 lg:mt-16 lg:gap-x-16 lg:gap-y-20">
          {TREATMENTS.map((treatment, index) => {
            const isRightColumn = index % 2 === 1;
            const useOrganicArch = index === 1 || index === 4;

            return (
              <Reveal
                key={treatment.id}
                delayMs={(index % 2) * 90}
                as="article"
                className={`group flex flex-col border-b border-[var(--border-subtle)] pb-9 ${
                  isRightColumn ? "md:mt-14 lg:mt-20" : ""
                }`}
              >
                {/* Image crop */}
                <div
                  className={`overflow-hidden bg-sand ${
                    useOrganicArch
                      ? "rounded-t-[140px] sm:rounded-t-[180px]"
                      : ""
                  }`}
                >
                  <img
                    src={treatment.image}
                    alt={treatment.alt}
                    loading="lazy"
                    className={`${treatment.aspect} w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                  />
                </div>

                {/* Metadata & title row */}
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-sm tracking-wider text-sage">
                      {treatment.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-[1.5rem] leading-[1.2] text-charcoal sm:text-[1.7rem]">
                        {treatment.title}
                      </h3>
                      <p className="mt-1 text-[11.5px] font-medium uppercase tracking-[0.14em] text-olive">
                        {treatment.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.7] text-charcoal-muted">
                  {treatment.description}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment.title)}
                    className="inline-flex min-h-[44px] items-center border-b border-[var(--border-strong)] pb-0.5 text-[13.5px] font-medium tracking-[0.02em] text-forest transition-colors hover:border-forest hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                  >
                    Inquire about {treatment.title}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
