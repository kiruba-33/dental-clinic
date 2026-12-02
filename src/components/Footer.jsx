import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { CLINIC_PLACEHOLDERS, NAV_LINKS, TREATMENTS } from "../data/clinicContent";

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  { label: "Instagram (Placeholder)", href: "#social-instagram", Icon: FaInstagram },
  { label: "Facebook (Placeholder)", href: "#social-facebook", Icon: FaFacebookF },
  { label: "LinkedIn (Placeholder)", href: "#social-linkedin", Icon: FaLinkedinIn },
  { label: "WhatsApp (Placeholder)", href: "#social-whatsapp", Icon: FaWhatsapp },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-ivory-subtle)] bg-charcoal text-ivory">
      <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Temporary Clinic Identity */}
          <div className="lg:col-span-4">
            <p className="font-serif text-[1.45rem] tracking-tight text-ivory">
              {CLINIC_PLACEHOLDERS.wordmark}
            </p>
            <p className="mt-1 text-[10.5px] uppercase tracking-[0.18em] text-olive">
              {CLINIC_PLACEHOLDERS.wordmarkSub}
            </p>
            <p className="mt-5 max-w-[34ch] text-[14.5px] leading-[1.7] text-sand/75">
              {CLINIC_PLACEHOLDERS.tagline}
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[var(--border-ivory-subtle)] text-sand/80 transition-colors hover:border-olive hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-olive">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] text-sand/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-olive">
              Treatments
            </h3>
            <ul className="mt-4 space-y-2.5">
              {TREATMENTS.map((item) => (
                <li key={item.id}>
                  <a
                    href="#treatments"
                    className="text-[14px] text-sand/80 transition-colors hover:text-ivory"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address, Contact & Hours Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-olive">
              Visit & Contact
            </h3>
            <div className="mt-4 space-y-4 text-[14px] leading-[1.65] text-sand/80">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-sand/55">
                  Address
                </p>
                <p className="mt-1">{CLINIC_PLACEHOLDERS.addressLine1}</p>
                <p>{CLINIC_PLACEHOLDERS.addressLine2}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-sand/55">
                  Phone / Email
                </p>
                <p className="mt-1">{CLINIC_PLACEHOLDERS.phone}</p>
                <p className="break-all">{CLINIC_PLACEHOLDERS.email}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-sand/55">
                  Opening Hours
                </p>
                {CLINIC_PLACEHOLDERS.hours.map((row) => (
                  <p key={row.days} className="mt-0.5">
                    {row.days}: {row.time}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[var(--border-ivory-subtle)] pt-8 text-[12.5px] text-sand/60 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {CLINIC_PLACEHOLDERS.clinicName}. All
            rights reserved.
          </p>
          <p>Provisional palette & placeholder identity — ready for final branding.</p>
        </div>
      </div>
    </footer>
  );
}
