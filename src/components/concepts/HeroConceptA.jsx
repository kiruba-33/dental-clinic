import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { BRAND, NAV_LINKS } from "../../data/clinicContent";

const SWISS_INDEX = [
  { code: "01", label: "Preventive & Routine Care" },
  { code: "02", label: "Restorative & Implant Dentistry" },
  { code: "03", label: "Alignment & Aesthetic Balance" },
];

export default function HeroConceptA({ onBookClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="flex flex-1 min-h-full w-full flex-col justify-between bg-pure text-ink">
      {/* Minimal Swiss top bar */}
      <header className="border-b border-line bg-pure">
        <div className="mx-auto flex max-w-editorial items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="#concept-a-top"
            className="inline-flex items-center py-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            <img
              src={BRAND.logo.src}
              alt={BRAND.logo.alt}
              width={BRAND.logo.width}
              height={BRAND.logo.height}
              className="h-9 w-auto object-contain sm:h-10"
            />
          </a>

          <nav aria-label="Concept A navigation" className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item, idx) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`border-b-2 py-1 text-[13.5px] tracking-[0.01em] transition-colors ${
                      idx === 0
                        ? "border-sky font-semibold text-navy"
                        : "border-transparent font-medium text-muted hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onBookClick?.()}
              className="rounded-[4px] bg-navy px-5 py-2.5 text-[13.5px] font-semibold text-pure transition-colors hover:bg-navy-dark"
            >
              Book Appointment
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-line text-navy md:hidden"
          >
            {mobileMenuOpen ? (
              <FiX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FiMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-line bg-pure px-5 py-4 md:hidden">
            <ul className="space-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-[15px] font-medium text-navy"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick?.();
              }}
              className="mt-4 w-full rounded-[4px] bg-navy px-5 py-3 text-[14px] font-semibold text-pure"
            >
              Book Appointment
            </button>
          </div>
        )}
      </header>

      {/* Upper Swiss typographic stage */}
      <div id="concept-a-top" className="mx-auto flex w-full max-w-editorial flex-1 flex-col justify-between px-5 pb-6 pt-8 sm:px-8 sm:pt-12 lg:px-12 lg:pt-14">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-sky" aria-hidden="true" />
              <span className="text-navy">01 / Swiss Editorial</span>
            </div>
            <span>Patient-First Dentistry</span>
          </div>

          {/* Oversized full-width display headline */}
          <h1 className="mt-7 max-w-[19ch] text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-navy sm:mt-9 sm:text-[3.4rem] md:text-[4rem] lg:text-[4.65rem] xl:text-[5.15rem]">
            Precision dentistry built around human comfort.
          </h1>

          {/* Independent CTA & supporting copy band separated by crisp hairline */}
          <div className="mt-8 grid grid-cols-1 items-end gap-6 border-t border-line pt-6 sm:mt-10 md:grid-cols-12">
            <p className="text-[15.5px] font-normal leading-[1.68] text-muted md:col-span-6 lg:col-span-5">
              Thoughtful dental care, modern clinical treatments, and clear
              step-by-step guidance designed to keep every visit calm.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 md:col-span-6 md:justify-end lg:col-span-7">
              <button
                type="button"
                onClick={() => onBookClick?.()}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-navy px-6 py-3 text-[14px] font-semibold text-pure transition-colors hover:bg-navy-dark"
              >
                Book Appointment
              </button>
              <a
                href="#treatments"
                className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] border border-line-strong bg-pure px-6 py-3 text-[14px] font-semibold text-navy transition-colors hover:border-sky hover:bg-ice"
              >
                Explore Treatments
              </a>
            </div>
          </div>
        </div>

        {/* Lower horizontal dental photography stage */}
        <div className="mt-8 lg:mt-10">
          <div className="overflow-hidden rounded-[4px] border border-line border-t-[3px] border-t-sky bg-ice">
            <img
              src="/images/hero-smile.webp"
              alt="Dentist smiling warmly during a gentle patient examination"
              width={1800}
              height={1200}
              className="aspect-[16/9] w-full object-cover object-[50%_26%] sm:aspect-[21/9] lg:h-[36vh] lg:min-h-[250px] lg:max-h-[380px]"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-line pt-3.5 sm:grid-cols-3 sm:gap-6">
            {SWISS_INDEX.map((item) => (
              <div key={item.code} className="flex items-center gap-3 text-[12.5px]">
                <span className="font-bold tracking-[0.12em] text-sky">
                  {item.code}
                </span>
                <span className="font-medium text-ink">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
