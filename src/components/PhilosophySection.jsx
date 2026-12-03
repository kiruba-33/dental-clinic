import { PHILOSOPHY_PRINCIPLES } from "../data/clinicContent";
import Reveal from "./Reveal";

export default function PhilosophySection() {
  return (
    <section className="border-t border-line bg-ice py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <Reveal variant="heading" className="max-w-[38rem]">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
              Our Philosophy
            </p>
          </div>
          <h2 className="mt-4 text-[1.9rem] font-bold leading-[1.16] tracking-[-0.02em] text-navy sm:text-[2.35rem] lg:text-[2.75rem]">
            Dentistry guided by calm precision and clarity.
          </h2>
        </Reveal>

        {/* Responsive editorial pillars: stacked mobile -> tablet number-plus-copy row -> desktop 3-col hairline */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-line border-t border-line sm:mt-12 lg:mt-14 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
            <Reveal
              key={item.number}
              variant="copy"
              delayMs={idx * 100}
              className={`py-7 md:grid md:grid-cols-[88px_1fr] md:items-baseline md:gap-8 md:py-8 lg:block lg:py-10 ${
                idx === 0
                  ? "lg:pr-10 xl:pr-12"
                  : idx === 1
                    ? "lg:px-10 xl:px-12"
                    : "lg:pl-10 xl:pl-12"
              }`}
            >
              <p className="text-[2rem] font-extrabold leading-none tracking-[-0.02em] text-sky sm:text-[2.25rem]">
                {item.number}
              </p>
              <div className="mt-4 md:mt-0 lg:mt-5">
                <h3 className="text-[1.2rem] font-bold leading-[1.3] text-navy sm:text-[1.25rem]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] font-normal leading-[1.7] text-muted sm:mt-3">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
