import { FiUser } from "react-icons/fi";
import { DENTIST_TEAM } from "../data/clinicContent";
import ImageReveal from "./ImageReveal";
import Reveal from "./Reveal";

const TEAM_DIRECTIONS = ["left-to-right", "bottom-to-top", "right-to-left"];

export default function MeetDentistSection() {
  return (
    <section
      id="dentist"
      className="scroll-mt-20 border-t border-line bg-pure py-16 sm:py-20 lg:scroll-mt-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Team introduction header */}
        <div className="grid grid-cols-1 gap-6 border-b border-line pb-10 lg:grid-cols-12 lg:items-end">
          <Reveal variant="heading" className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
                Our Dentist & Clinical Team
              </p>
            </div>
            <h2 className="mt-4 max-w-[19ch] text-[1.9rem] font-bold leading-[1.16] tracking-[-0.02em] text-navy sm:text-[2.35rem] lg:text-[2.75rem]">
              A dedicated team built around personal care.
            </h2>
          </Reveal>

          <Reveal
            variant="copy"
            delayMs={90}
            className="max-w-[44ch] text-[15.5px] leading-[1.7] text-muted lg:col-span-5"
          >
            <p>
              Meet the clinicians guiding your care at CMS Dental Care. Verified
              names, qualifications, and portraits will appear below once
              finalized by the practice.
            </p>
          </Reveal>
        </div>

        {/* Team portrait grid: 1 col mobile -> 2 col tablet -> 3 col desktop */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:mt-12 md:grid-cols-2 md:gap-y-12 lg:mt-14 lg:grid-cols-3 lg:gap-x-10">
          {DENTIST_TEAM.map((member, idx) => {
            const stagger = idx * 130;
            const direction = TEAM_DIRECTIONS[idx % 3];
            return (
              <article
                key={member.id}
                className="group flex flex-col border-b border-line pb-7"
              >
                {member.image ? (
                  <ImageReveal
                    direction={direction}
                    delayMs={stagger}
                    className="rounded-[6px] border border-line bg-ice"
                  >
                    <img
                      src={member.image}
                      alt={member.alt}
                      width={1200}
                      height={1797}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </ImageReveal>
                ) : (
                  <div className="overflow-hidden rounded-[6px] border border-line bg-ice">
                    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-ice px-6 text-center">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-[6px] border border-line bg-pure text-navy">
                        <FiUser className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.14em] text-navy">
                        Portrait Placeholder
                      </p>
                      <p className="mt-1 text-[13px] text-muted">
                        Add verified clinician photography
                      </p>
                    </div>
                  </div>
                )}

                <Reveal
                  variant="copy"
                  delayMs={stagger + 80}
                  className="mt-5"
                >
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-sky">
                    {member.role}
                  </p>
                  <h3 className="mt-1.5 text-[1.2rem] font-bold leading-[1.3] text-navy">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] font-semibold text-ink">
                    {member.qualifications}
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-muted">
                    {member.experience}
                  </p>
                  <p className="mt-3.5 text-[14.5px] leading-[1.68] text-muted">
                    {member.bio}
                  </p>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
