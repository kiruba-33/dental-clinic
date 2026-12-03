import { MEDIA } from "../data/clinicContent";
import ImageReveal from "./ImageReveal";
import Reveal from "./Reveal";

export default function ClinicIntroSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-line bg-pure py-16 sm:py-20 lg:scroll-mt-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial introduction */}
          <div className="lg:col-span-6">
            <Reveal variant="heading">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
                  About CMS Dental Care
                </p>
              </div>

              <h2 className="mt-4 max-w-[18ch] text-[1.9rem] font-bold leading-[1.16] tracking-[-0.02em] text-navy sm:text-[2.35rem] lg:text-[2.75rem]">
                Dental care with a modern perspective.
              </h2>
            </Reveal>

            <Reveal
              variant="copy"
              delayMs={90}
              className="mt-6 max-w-[54ch] space-y-4 text-[15.5px] font-normal leading-[1.75] text-muted sm:text-[16px]"
            >
              <p>
                Visiting the dentist should feel clear, reassuring, and never
                rushed. At CMS Dental Care, every appointment begins by listening
                carefully to your goals and explaining clinical findings in
                straightforward language.
              </p>
              <p>
                We pair contemporary dental methods with a bright, composed
                environment so routine preventive checkups and complex
                restorative treatments alike feel calm and predictable.
              </p>

              <div className="border-t border-line pt-6">
                <p className="text-[13.5px] font-semibold text-navy">
                  [ Clinic Location & Practice Introduction Placeholder — Ready for
                  final clinic overview copy. ]
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right asymmetric portrait photograph with clip reveal */}
          <div className="lg:col-span-5 lg:col-start-8">
            <figure className="relative mx-auto max-w-[460px] pb-4 pl-4 lg:mx-0 lg:max-w-none">
              <div
                className="absolute bottom-0 left-0 right-4 top-4 rounded-[6px] bg-soft-blue"
                aria-hidden="true"
              />
              <ImageReveal
                direction="right-to-left"
                delayMs={100}
                className="relative rounded-[6px] border border-line bg-ice"
              >
                <img
                  src={MEDIA.clinicIntro.src}
                  alt={MEDIA.clinicIntro.alt}
                  width={1200}
                  height={1800}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              </ImageReveal>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
