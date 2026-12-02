import { MEDIA } from "../data/clinicContent";

export default function HeroSection({ onBookClick }) {
  return (
    <section
      id="home"
      className="hero-viewport relative flex w-full flex-col overflow-hidden bg-[#FBF9F2] pt-[74px] md:pt-[84px]"
    >
      {/* Reference diagonal background geometry:
          Left: Warm Ivory (#FBF9F2)
          Center diagonal band: Subtle light cream (#FDFCF8) with fine edge separator
          Right: Soft Cream (#F5F1E7) */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1280 720"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon points="875,0 975,0 555,720 455,720" fill="#FDFCF8" />
        <line
          x1="875"
          y1="0"
          x2="455"
          y2="720"
          stroke="#ECE7DA"
          strokeWidth="1.2"
        />
        <polygon points="975,0 1280,0 1280,720 555,720" fill="#F5F1E7" />
      </svg>

      {/* Main full-viewport editorial layout container */}
      <div className="relative z-10 mx-auto flex w-full max-w-editorial flex-1 flex-col justify-between px-6 sm:px-10 md:flex-row md:items-center md:px-12 lg:px-16">
        {/* Left-middle hero content */}
        <div className="max-w-[460px] pb-8 pt-4 md:flex md:h-full md:max-w-[345px] md:flex-col md:justify-center md:pb-10 md:pt-0 lg:max-w-[465px] xl:max-w-[490px]">
          <h1 className="font-heroSerif text-[2.1rem] font-medium not-italic leading-[1.2] tracking-[-0.01em] text-[#BCA363] sm:text-[2.45rem] md:text-[2.2rem] lg:text-[2.75rem]">
            Thoughtful Dental Care,
            <br />
            One Smile at a Time
          </h1>

          <p className="mt-4 max-w-[42ch] text-[14px] font-light leading-[1.68] text-[#4C4B44] sm:text-[14.5px]">
            Personalized dental care, thoughtful guidance and a comfortable
            experience to help you feel confident in every smile.
          </p>

          {/* CTA row: Muted champagne gold button + upright text action (no arrows/icons) */}
          <div className="mt-7 flex flex-wrap items-center gap-6 sm:gap-8">
            <button
              type="button"
              onClick={() => onBookClick()}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[9px] bg-[#BCA363] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-200 hover:bg-[#AD9352] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BCA363]"
            >
              Book Appointment
            </button>

            <a
              href="#treatments"
              className="inline-flex min-h-[44px] items-center text-[13.5px] font-medium text-[#292922] transition-colors duration-200 hover:text-[#BCA363] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BCA363]"
            >
              Explore Treatments
            </a>
          </div>

          {/* Patient trust indicator */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center" aria-hidden="true">
              {MEDIA.heroTrustAvatars.map((avatar, index) => (
                <img
                  key={avatar.src}
                  src={avatar.src}
                  alt=""
                  width={28}
                  height={28}
                  className={`h-7 w-7 rounded-full border-2 border-[#FBF9F2] object-cover ${
                    index > 0 ? "-ml-2" : ""
                  }`}
                />
              ))}
            </div>
            <p className="text-[13px] font-medium text-[#292922]">
              Patient-first dental care
            </p>
          </div>
        </div>

        {/* Right-side dentist cutout + floating compact white labels */}
        <div className="relative mx-auto mt-2 flex w-full max-w-[440px] items-end justify-center md:pointer-events-none md:absolute md:inset-y-0 md:right-2 md:mt-0 md:w-[47%] md:max-w-[520px] lg:right-8 lg:w-[48%] lg:max-w-[640px]">
          {/* Dentist portrait extending to bottom edge */}
          <img
            src={MEDIA.heroPortrait.src}
            alt={MEDIA.heroPortrait.alt}
            width={1300}
            height={2025}
            fetchPriority="high"
            className="relative z-10 h-[390px] w-auto object-contain object-bottom sm:h-[440px] md:h-[90%] md:max-h-[780px] lg:h-[93%] lg:max-h-[840px]"
          />

          {/* Upper-right floating label */}
          <div className="pointer-events-auto absolute right-0 top-[16%] z-20 max-w-[155px] rounded-[6px] border border-[#ECE8DC] bg-white px-3.5 py-2 shadow-[0_6px_20px_rgba(41,41,34,0.06)] sm:right-2 md:right-1 md:top-[22%] lg:right-2 lg:top-[24%]">
            <p className="text-[11px] font-normal leading-[1.45] text-[#292922]">
              Personalized Dental Care
            </p>
          </div>

          {/* Lower-left floating label near dentist portrait */}
          <div className="pointer-events-auto absolute bottom-[18%] left-0 z-20 max-w-[170px] rounded-[6px] border border-[#ECE8DC] bg-white px-3.5 py-2 shadow-[0_6px_20px_rgba(41,41,34,0.06)] sm:left-2 md:left-0 md:bottom-[26%] lg:-left-10 lg:bottom-[31%]">
            <p className="text-[11px] font-normal leading-[1.45] text-[#292922]">
              Comfortable. Thoughtful. Professional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
