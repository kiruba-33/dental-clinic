import { MEDIA } from "../data/clinicContent";

export default function HeroSection({ onBookClick }) {
  return (
    <section
      id="home"
      className="hero-viewport hero-sticky-stage relative z-0 flex w-full flex-col justify-end overflow-hidden bg-navy"
    >
      {/* Full-bleed edge-to-edge dental photography — responsive focal framing */}
      <img
        src={MEDIA.heroFeature.src}
        alt={MEDIA.heroFeature.alt}
        width={1376}
        height={768}
        fetchPriority="high"
        className="hero-photo-pos absolute inset-0 h-full w-full object-cover"
      />

      {/* Left-to-right dark navy (#174785) contrast scrim keeping left typography crisp
          while preserving bright clinical daylight and facial clarity on the right */}
      <div
        className="hero-scrim pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Hero content anchored safely inside clean left/bottom negative space */}
      <div className="relative z-10 mx-auto w-full max-w-editorial px-5 pb-10 pt-[88px] sm:px-8 sm:pb-12 sm:pt-[98px] lg:px-12 lg:pb-16 lg:pt-[104px] xl:pb-24">
        <div className="max-w-[30rem] lg:max-w-[33rem]">
          <div
            className="anim-hero-up flex items-center gap-3"
            style={{ animationDelay: "60ms" }}
          >
            <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-pure">
              CMS Dental Care
            </p>
          </div>

          <h1 className="mt-3.5 max-w-[14ch] text-[2.2rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-pure sm:mt-4 sm:text-[2.85rem] lg:text-[clamp(2.95rem,3.9vw,3.9rem)]">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span
                className="anim-hero-line"
                style={{ animationDelay: "120ms" }}
              >
                Your smile deserves
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span
                className="anim-hero-line"
                style={{ animationDelay: "210ms" }}
              >
                thoughtful care.
              </span>
            </span>
          </h1>

          <p
            className="anim-hero-up mt-4 max-w-[42ch] text-[15px] font-normal leading-[1.68] text-pure sm:mt-5 sm:text-[16px] lg:text-[17px]"
            style={{ animationDelay: "280ms" }}
          >
            Modern preventive, restorative, and aesthetic dentistry delivered
            with clear communication in a calm, welcoming clinical space.
          </p>

          <div
            className="anim-hero-up mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            style={{ animationDelay: "360ms" }}
          >
            <button
              type="button"
              onClick={() => onBookClick()}
              className="btn-motion inline-flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-pure px-6 py-3 text-[14px] font-semibold tracking-[0.01em] text-navy hover:bg-soft-blue sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure"
            >
              Book Appointment
            </button>

            <a
              href="#treatments"
              className="btn-motion inline-flex min-h-[48px] w-full items-center justify-center rounded-[6px] border border-pure/60 bg-navy/40 px-6 py-3 text-[14px] font-semibold tracking-[0.01em] text-pure hover:border-pure hover:bg-navy/70 sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure"
            >
              Explore Treatments
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
