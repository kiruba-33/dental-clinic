import { MEDIA } from "../data/clinicContent";
import Reveal from "./Reveal";

/**
 * Scene 02 — Secondary full-bleed sticky visual stage.
 * Pinned quietly behind the subsequent content layer while TreatmentsSection
 * rises smoothly upward to cover it, matching Scene 01's scroll rhythm without overlap.
 */
export default function ClinicShowcaseScene() {
  return (
    <section
      aria-label="Clinical environment showcase"
      className="scene-viewport scene-sticky-stage relative z-0 flex w-full flex-col justify-end overflow-hidden bg-navy"
    >
      {/* Full-bleed edge-to-edge architectural suite photography */}
      <img
        src={MEDIA.clinicScene2.src}
        alt={MEDIA.clinicScene2.alt}
        width={1376}
        height={768}
        loading="lazy"
        className="scene-photo-pos absolute inset-0 h-full w-full object-cover"
      />

      {/* Calm Navy readability scrim leaving the right-side daylight suite bright */}
      <div
        className="scene-scrim pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Minimal editorial caption — no buttons, badges, or cards */}
      <div className="relative z-10 mx-auto w-full max-w-editorial px-5 pb-10 pt-20 sm:px-8 sm:pb-14 lg:px-12 lg:pb-20">
        <Reveal variant="heading" className="max-w-[30rem] lg:max-w-[34rem]">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-pure">
              Clinical Environment
            </p>
          </div>

          <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-bold leading-[1.12] tracking-[-0.025em] text-pure sm:text-[2.35rem] lg:text-[clamp(2.45rem,3.2vw,2.95rem)]">
            Designed around your comfort.
          </h2>

          <p className="mt-3.5 max-w-[40ch] text-[15px] font-normal leading-[1.68] text-pure sm:mt-4 sm:text-[16.5px]">
            Discover a thoughtful environment for modern dental care.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
