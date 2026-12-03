import { useState } from "react";
import { FiMenu, FiShield, FiSliders, FiSun, FiX } from "react-icons/fi";
import { BRAND, NAV_LINKS } from "../../data/clinicContent";

const EXPERIENCE_MODULES = [
  {
    id: "suite",
    code: "01",
    label: "Clinical Suite",
    headline: "Bright, composed treatment rooms",
    detail: "Daylight-focused spaces arranged to ease dental visits.",
    image: "/images/clinic-suite.webp",
    alt: "Clean contemporary dental clinic treatment room",
    Icon: FiSun,
  },
  {
    id: "aesthetic",
    code: "02",
    label: "Precision Care",
    headline: "Measured shade & aesthetic planning",
    detail: "Detail-driven restorative care matched to natural enamel.",
    image: "/images/treatment-cosmetic.webp",
    alt: "Precision tooth shade matching for aesthetic dental care",
    Icon: FiSliders,
  },
  {
    id: "alignment",
    code: "03",
    label: "Clear Alignment",
    headline: "Discreet orthodontic options",
    detail: "Thoughtfully guided alignment tailored for daily comfort.",
    image: "/images/treatment-orthodontics.webp",
    alt: "Hand holding a clear dental aligner",
    Icon: FiShield,
  },
];

export default function HeroConceptC({ onBookClick }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeModule = EXPERIENCE_MODULES[activeIndex];

  return (
    <section className="flex flex-1 min-h-full w-full flex-col bg-pure text-ink">
      {/* Distinctive digital-first modular top bar */}
      <header className="border-b border-line bg-ice">
        <div className="mx-auto flex max-w-editorial items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-6">
            <a href="#concept-c-top" className="inline-flex items-center py-0.5">
              <img
                src={BRAND.logo.src}
                alt={BRAND.logo.alt}
                width={BRAND.logo.width}
                height={BRAND.logo.height}
                className="h-9 w-auto object-contain sm:h-10"
              />
            </a>
            <span className="hidden h-5 w-px bg-line-strong lg:inline-block" />
            <span className="hidden text-[12px] font-semibold tracking-[0.06em] text-navy lg:inline-block">
              Contemporary Dental Care
            </span>
          </div>

          <nav aria-label="Concept C navigation" className="hidden items-center gap-7 md:flex">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((item, idx) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`rounded-[4px] px-2.5 py-1.5 text-[13.5px] transition-colors ${
                      idx === 0
                        ? "bg-pure font-bold text-navy shadow-[inset_0_-2px_0_#51B8E7]"
                        : "font-medium text-muted hover:text-navy"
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
              className="rounded-[6px] bg-navy px-5 py-2.5 text-[13.5px] font-semibold text-pure transition-colors hover:bg-navy-dark"
            >
              Book Appointment
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-line bg-pure text-navy md:hidden"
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
              className="mt-4 w-full rounded-[6px] bg-navy px-5 py-3 text-[14px] font-semibold text-pure"
            >
              Book Appointment
            </button>
          </div>
        )}
      </header>

      {/* Image-led modular hero body */}
      <div
        id="concept-c-top"
        className="mx-auto grid w-full max-w-editorial flex-1 grid-cols-1 items-stretch gap-6 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10"
      >
        {/* Left/Center immersive dual-layer photography stage */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <div className="relative flex-1 overflow-hidden rounded-[6px] border border-line bg-ice">
            <img
              src={activeModule.image}
              alt={activeModule.alt}
              className="aspect-[16/10] h-full w-full object-cover object-center transition-opacity duration-300 lg:aspect-auto lg:min-h-[430px]"
            />

            {/* Inset portrait corner frame for layered depth (desktop/tablet) */}
            <div className="hidden overflow-hidden rounded-[6px] border-4 border-pure bg-pure shadow-[0_12px_32px_rgba(23,71,133,0.16)] sm:block sm:absolute sm:bottom-4 sm:right-4 sm:w-44 lg:w-52">
              <img
                src="/images/clinic-intro.webp"
                alt="Comfortable patient smiling in a sunlit dental suite"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Interactive Sky Blue modular switcher */}
          <div
            role="tablist"
            aria-label="Clinical focus preview"
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {EXPERIENCE_MODULES.map((mod, index) => {
              const selected = activeIndex === index;
              const Icon = mod.Icon;

              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(index)}
                  className={`flex items-start gap-3 rounded-[6px] border p-3.5 text-left transition-colors ${
                    selected
                      ? "border-sky bg-ice"
                      : "border-line bg-pure hover:border-line-strong hover:bg-ice/60"
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] ${
                      selected
                        ? "bg-navy text-pure"
                        : "bg-soft-blue text-navy"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-sky">
                      {mod.code}
                    </p>
                    <p className="text-[13.5px] font-bold text-navy">
                      {mod.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right modular typography & action column */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="flex flex-1 flex-col justify-center rounded-[6px] border border-line bg-ice p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-sky" aria-hidden="true" />
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
                Digital Dental Experience
              </p>
            </div>

            <h1 className="mt-5 text-[2.15rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy sm:text-[2.6rem] lg:text-[2.9rem]">
              A clearer, calmer way to care for your smile.
            </h1>

            <p className="mt-4 text-[15.5px] leading-[1.7] text-muted">
              Modern diagnostic clarity, tailored treatment options, and an
              attentive clinical team focused on your long-term comfort.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onBookClick?.()}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[6px] bg-navy px-6 py-3 text-[14px] font-semibold text-pure transition-colors hover:bg-navy-dark"
              >
                Book Appointment
              </button>
              <a
                href="#treatments"
                className="inline-flex min-h-[46px] items-center justify-center rounded-[6px] border border-line-strong bg-pure px-6 py-3 text-[14px] font-semibold text-navy transition-colors hover:border-sky"
              >
                Explore Treatments
              </a>
            </div>
          </div>

          {/* Live active focus module summary */}
          <div className="rounded-[6px] border border-line border-l-4 border-l-sky bg-pure p-5 sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted">
              Active Focus · {activeModule.code}
            </p>
            <p className="mt-1.5 text-[16px] font-bold text-navy">
              {activeModule.headline}
            </p>
            <p className="mt-1 text-[14px] leading-[1.6] text-muted">
              {activeModule.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
