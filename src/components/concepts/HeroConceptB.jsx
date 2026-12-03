import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { BRAND, NAV_LINKS } from "../../data/clinicContent";

export default function HeroConceptB({ onBookClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="flex flex-1 min-h-full w-full flex-col bg-ice text-ink">
      {/* Compact architectural grid header */}
      <header className="border-b border-line bg-pure">
        <div className="mx-auto flex max-w-editorial items-center justify-between px-5 py-3.5 sm:px-8 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-10 lg:px-12">
          <a
            href="#concept-b-top"
            className="inline-flex items-center py-0.5 lg:border-r lg:border-line lg:pr-8"
          >
            <img
              src={BRAND.logo.src}
              alt={BRAND.logo.alt}
              width={BRAND.logo.width}
              height={BRAND.logo.height}
              className="h-9 w-auto object-contain sm:h-10"
            />
          </a>

          <nav aria-label="Concept B navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item, idx) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`inline-flex items-center gap-2 text-[13.5px] transition-colors ${
                      idx === 0
                        ? "font-bold text-navy"
                        : "font-medium text-muted hover:text-navy"
                    }`}
                  >
                    <span className="text-[11px] font-bold text-sky">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <button
              type="button"
              onClick={() => onBookClick?.()}
              className="rounded-[4px] bg-navy px-5 py-2.5 text-[13.5px] font-semibold text-pure transition-colors hover:bg-navy-dark"
            >
              Book Appointment
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-line text-navy lg:hidden"
          >
            {mobileMenuOpen ? (
              <FiX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FiMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-line bg-pure px-5 py-4 lg:hidden">
            <ul className="space-y-2">
              {NAV_LINKS.map((item, idx) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-2 text-[15px] font-medium text-navy"
                  >
                    <span className="text-[11px] font-bold text-sky">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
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

      {/* Structured asymmetric architectural grid */}
      <div
        id="concept-b-top"
        className="mx-auto grid w-full max-w-editorial flex-1 grid-cols-1 gap-5 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:py-10"
      >
        {/* Left architectural stack: White primary panel + Navy/Sky contrast band */}
        <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
          {/* Primary white architectural panel */}
          <div className="flex flex-1 flex-col justify-between rounded-[4px] border border-line bg-pure p-6 sm:p-8 lg:p-10">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-navy">
                  CMS Dental Care
                </span>
                <span className="text-[13px] font-extrabold tracking-[0.14em] text-sky">
                  SECTION 01
                </span>
              </div>

              <h1 className="mt-7 text-[2.15rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy sm:text-[2.65rem] lg:text-[3.15rem]">
                Clinical precision.
                <br />
                Calm, human care.
              </h1>

              <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.7] text-muted">
                Thoughtful dental care, modern treatment rooms, and clear
                guidance structured around your comfort from consultation to
                follow-up.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onBookClick?.()}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-navy px-6 py-3 text-[14px] font-semibold text-pure transition-colors hover:bg-navy-dark"
              >
                Book Appointment
              </button>
              <a
                href="#treatments"
                className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] border border-line-strong bg-ice px-6 py-3 text-[14px] font-semibold text-navy transition-colors hover:border-sky"
              >
                Explore Treatments
              </a>
            </div>
          </div>

          {/* Contrasting Navy + Sky Blue geometric information modules */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-[1fr_140px]">
            <div className="rounded-[4px] bg-navy p-6 text-pure sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky">
                Care Architecture
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border-l-2 border-sky pl-3.5">
                  <p className="text-[13.5px] font-bold text-pure">
                    Unhurried Visits
                  </p>
                  <p className="mt-1 text-[12.5px] leading-[1.55] text-soft-blue">
                    Time dedicated to listening and clear explanations.
                  </p>
                </div>
                <div className="border-l-2 border-sky pl-3.5">
                  <p className="text-[13.5px] font-bold text-pure">
                    Modern Environment
                  </p>
                  <p className="mt-1 text-[12.5px] leading-[1.55] text-soft-blue">
                    Clean, daylight-filled treatment suites.
                  </p>
                </div>
              </div>
            </div>

            {/* Solid Sky Blue architectural accent block */}
            <div className="flex flex-col justify-between rounded-[4px] bg-sky p-5 text-pure">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em]">
                Index
              </span>
              <div>
                <p className="text-[1.9rem] font-extrabold leading-none">01</p>
                <p className="mt-1 text-[11.5px] font-semibold leading-tight">
                  Patient-First Care
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right architectural photographic wing */}
        <div className="flex flex-col justify-between rounded-[4px] border border-line bg-pure p-3 sm:p-4 lg:col-span-6">
          <div className="relative flex-1 overflow-hidden rounded-[4px] bg-soft-blue">
            <img
              src="/images/dentist-portrait.webp"
              alt="Dentist preparing overhead lighting in a bright clinical suite"
              width={1200}
              height={1797}
              className="aspect-[4/5] h-full w-full object-cover object-top lg:aspect-auto lg:min-h-[480px]"
            />
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-line px-1 pt-3 text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted">
            <span className="text-navy">Clinical Care Environment</span>
            <span className="text-sky">01 / 06 Treatments</span>
          </div>
        </div>
      </div>
    </section>
  );
}
