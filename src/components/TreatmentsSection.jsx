import { TREATMENTS } from "../data/clinicContent";
import ImageReveal from "./ImageReveal";
import Reveal from "./Reveal";

const TREATMENT_DIRECTIONS = ["left-to-right", "bottom-to-top", "right-to-left"];

export default function TreatmentsSection({ onSelectTreatment }) {
  return (
    <section
      id="treatments"
      className="scroll-mt-20 border-t border-line bg-ice py-16 sm:py-20 lg:scroll-mt-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
          <Reveal variant="heading">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
                Treatments
              </p>
            </div>
            <h2 className="mt-4 max-w-[18ch] text-[1.9rem] font-bold leading-[1.16] tracking-[-0.02em] text-navy sm:text-[2.35rem] lg:text-[2.75rem]">
              Complete care for every smile.
            </h2>
          </Reveal>

          <Reveal
            variant="copy"
            delayMs={90}
            className="max-w-[44ch] text-[15.5px] leading-[1.7] text-muted"
          >
            <p>
              From preventive checkups to restorative, aesthetic, and orthodontic
              care, every treatment is tailored around long-term oral health.
            </p>
          </Reveal>
        </div>

        {/* Structured frameless treatment discovery grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:mt-12 md:grid-cols-2 md:gap-y-12 lg:mt-14 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
          {TREATMENTS.map((treatment, index) => {
            const stagger = (index % 3) * 120;
            const direction = TREATMENT_DIRECTIONS[index % 3];
            return (
              <article
                key={treatment.id}
                className="group flex flex-col justify-between border-b border-line pb-7 transition-colors duration-200 hover:border-sky"
              >
                <div>
                  <ImageReveal
                    direction={direction}
                    delayMs={stagger}
                    className="rounded-[6px] border border-line bg-pure"
                  >
                    <img
                      src={treatment.image}
                      alt={treatment.alt}
                      width={treatment.width}
                      height={treatment.height}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-[50%_28%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </ImageReveal>

                  <Reveal variant="copy" delayMs={stagger + 70}>
                    <div className="mt-5 flex items-baseline justify-between gap-3">
                      <h3 className="text-[1.25rem] font-bold leading-[1.3] text-navy">
                        {treatment.title}
                      </h3>
                      <span className="text-[12px] font-bold tracking-[0.12em] text-sky">
                        {treatment.number}
                      </span>
                    </div>

                    <p className="mt-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-muted">
                      {treatment.subtitle}
                    </p>

                    <p className="mt-3 text-[14.5px] leading-[1.68] text-muted">
                      {treatment.description}
                    </p>
                  </Reveal>
                </div>

                <Reveal variant="copy" delayMs={stagger + 110} className="mt-5 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment.title)}
                    className="btn-motion inline-flex min-h-[44px] items-center border-b-2 border-transparent py-1 text-[13.5px] font-semibold text-navy hover:border-sky hover:text-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                  >
                    Book {treatment.title} Consultation
                  </button>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
