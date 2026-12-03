import { CLINIC_EXPERIENCE_PILLARS, MEDIA } from "../data/clinicContent";
import ImageReveal from "./ImageReveal";
import Reveal from "./Reveal";

export default function ClinicExperienceSection() {
  return (
    <section className="border-t border-line bg-ice py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal variant="heading" className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
                Clinic Experience
              </p>
            </div>
            <h2 className="mt-4 max-w-[18ch] text-[1.9rem] font-bold leading-[1.16] tracking-[-0.02em] text-navy sm:text-[2.35rem] lg:text-[2.75rem]">
              Thoughtfully designed around your comfort.
            </h2>
          </Reveal>

          <Reveal
            variant="copy"
            delayMs={90}
            className="max-w-[44ch] text-[15.5px] leading-[1.7] text-muted lg:col-span-5"
          >
            <p>
              Calm, bright interiors and well-prepared clinical spaces designed
              to make every dental visit straightforward and reassuring.
            </p>
          </Reveal>
        </div>

        {/* Wide photographic showcase with directional clip-path reveals */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-12 lg:mt-14 lg:gap-8">
          <ImageReveal
            direction="diagonal"
            delayMs={0}
            className="rounded-[6px] border border-line bg-pure md:col-span-7 lg:col-span-8"
          >
            <img
              src={MEDIA.clinicSuite.src}
              alt={MEDIA.clinicSuite.alt}
              width={1400}
              height={936}
              loading="lazy"
              className="aspect-[16/10] h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
            />
          </ImageReveal>

          <ImageReveal
            direction="right-to-left"
            delayMs={130}
            className="h-full rounded-[6px] border border-line bg-pure md:col-span-5 lg:col-span-4"
          >
            <img
              src={MEDIA.patientComfort.src}
              alt={MEDIA.patientComfort.alt}
              width={1200}
              height={1600}
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out hover:scale-[1.02] md:aspect-auto"
            />
          </ImageReveal>
        </div>

        {/* Clean 3-column hairline descriptive breakdown on desktop; spacious stacked rows on mobile/tablet */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-line border-t border-line sm:mt-12 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {CLINIC_EXPERIENCE_PILLARS.map((item, idx) => (
            <Reveal
              key={item.id}
              variant="copy"
              delayMs={idx * 90}
              className={`py-7 md:grid md:grid-cols-[220px_1fr] md:items-baseline md:gap-8 lg:block lg:py-9 ${
                idx === 0
                  ? "lg:pr-10"
                  : idx === 1
                    ? "lg:px-10"
                    : "lg:pl-10"
              }`}
            >
              <h3 className="text-[1.15rem] font-bold text-navy">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-muted md:mt-0 lg:mt-2.5">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
