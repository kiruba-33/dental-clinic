import { FaWhatsapp } from "react-icons/fa";
import { FiClock, FiMapPin, FiPhone } from "react-icons/fi";
import { CLINIC_INFO } from "../data/clinicContent";
import Reveal from "./Reveal";

export default function AppointmentCtaSection({ onBookClick }) {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-navy py-16 text-pure sm:py-20 lg:scroll-mt-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left closing conversion CTA */}
          <div className="lg:col-span-6">
            <Reveal variant="heading">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-sky" aria-hidden="true" />
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-sky">
                  Appointments & Contact
                </p>
              </div>

              <h2 className="mt-4 max-w-[15ch] text-[2rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-pure sm:text-[2.65rem] lg:text-[3.15rem]">
                Let’s care for your smile.
              </h2>
            </Reveal>

            <Reveal variant="copy" delayMs={90}>
              <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.7] text-pure sm:text-[16px]">
                Schedule a routine checkup, consultation, or treatment visit
                with CMS Dental Care. Clear guidance and a comfortable visit
                await.
              </p>

              <div className="mt-7 sm:mt-8">
                <button
                  type="button"
                  onClick={() => onBookClick()}
                  className="btn-motion inline-flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-pure px-7 py-3 text-[14.5px] font-semibold tracking-[0.01em] text-navy hover:bg-soft-blue sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure"
                >
                  Book Appointment
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right structured contact placeholders */}
          <Reveal
            variant="copy"
            delayMs={110}
            className="lg:col-span-5 lg:col-start-8"
          >
            <div className="divide-y divide-pure/15 rounded-[6px] border border-pure/15 bg-navy-dark/60 px-5 sm:px-6">
              <div className="flex items-start gap-4 py-5">
                <FaWhatsapp
                  className="mt-0.5 h-5 w-5 shrink-0 text-sky"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-sky">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-[16px] font-semibold text-pure">
                    {CLINIC_INFO.whatsapp}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <FiPhone
                  className="mt-0.5 h-5 w-5 shrink-0 text-sky"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-sky">
                    Phone
                  </p>
                  <p className="mt-1 text-[16px] font-semibold text-pure">
                    {CLINIC_INFO.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <FiMapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-sky"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-sky">
                    Clinic Location
                  </p>
                  <p className="mt-1 text-[14.5px] text-soft-blue">
                    {CLINIC_INFO.addressLine1}
                  </p>
                  <p className="text-[14.5px] text-soft-blue">
                    {CLINIC_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <FiClock
                  className="mt-0.5 h-5 w-5 shrink-0 text-sky"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-sky">
                    Opening Hours
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[14px] text-soft-blue">
                    {CLINIC_INFO.hours.map((row) => (
                      <li key={row.days} className="flex flex-wrap gap-x-2">
                        <span className="font-medium text-pure">{row.days}:</span>
                        <span>{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
