import { FaWhatsapp } from "react-icons/fa";
import { FiClock, FiPhone } from "react-icons/fi";
import { CLINIC_PLACEHOLDERS } from "../data/clinicContent";
import Reveal from "./Reveal";

export default function AppointmentCtaSection({ onBookClick }) {
  return (
    <section
      id="contact"
      className="bg-forest py-20 text-ivory sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial invitation */}
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span className="h-px w-8 bg-olive" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-olive">
                06 — Appointments
              </p>
            </div>

            <h2 className="mt-5 max-w-[14ch] font-serif text-[2.2rem] leading-[1.1] tracking-[-0.01em] text-ivory sm:text-[2.8rem] lg:text-[3.2rem]">
              Your smile deserves thoughtful care.
            </h2>

            <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.7] text-sand/85">
              Whether you are visiting for a gentle checkup or exploring a
              longer-term treatment plan, we are here to make scheduling simple
              and unhurried.
            </p>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onBookClick()}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[5px] bg-ivory px-7 py-3 text-[14.5px] font-medium tracking-[0.015em] text-forest transition-colors duration-200 hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
              >
                Book Appointment
              </button>
            </div>
          </Reveal>

          {/* Right direct contact placeholders */}
          <Reveal delayMs={100} className="lg:col-span-5 lg:col-start-8">
            <div className="divide-y divide-[var(--border-ivory-subtle)] border-y border-[var(--border-ivory-subtle)]">
              <div className="flex items-start justify-between gap-4 py-6">
                <div className="flex items-start gap-3.5">
                  <FaWhatsapp
                    className="mt-0.5 h-5 w-5 shrink-0 text-olive"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-olive">
                      WhatsApp Inquiries
                    </p>
                    <p className="mt-1.5 font-serif text-[1.25rem] text-ivory">
                      {CLINIC_PLACEHOLDERS.whatsapp}
                    </p>
                    <p className="mt-1 text-[13px] text-sand/70">
                      WhatsApp link placeholder — connect clinic number
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4 py-6">
                <div className="flex items-start gap-3.5">
                  <FiPhone
                    className="mt-0.5 h-5 w-5 shrink-0 text-olive"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-olive">
                      Clinic Reception
                    </p>
                    <p className="mt-1.5 font-serif text-[1.25rem] text-ivory">
                      {CLINIC_PLACEHOLDERS.phone}
                    </p>
                    <p className="mt-1 text-[13px] text-sand/70">
                      Phone placeholder — direct call line
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4 py-6">
                <div className="flex items-start gap-3.5">
                  <FiClock
                    className="mt-0.5 h-5 w-5 shrink-0 text-olive"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-olive">
                      Visiting Hours
                    </p>
                    <ul className="mt-2 space-y-1 text-[14px] text-sand/90">
                      {CLINIC_PLACEHOLDERS.hours.map((row) => (
                        <li
                          key={row.days}
                          className="flex flex-wrap gap-x-3 gap-y-0.5"
                        >
                          <span className="text-sand/70">{row.days}:</span>
                          <span>{row.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
