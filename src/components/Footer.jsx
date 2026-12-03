import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { BRAND, CLINIC_INFO, NAV_LINKS, TREATMENTS } from "../data/clinicContent";
import Reveal from "./Reveal";

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#social-instagram", Icon: FaInstagram },
  { label: "Facebook", href: "#social-facebook", Icon: FaFacebookF },
  { label: "LinkedIn", href: "#social-linkedin", Icon: FaLinkedinIn },
  { label: "WhatsApp", href: "#social-whatsapp", Icon: FaWhatsapp },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-pure text-ink">
      <Reveal variant="copy" className="mx-auto max-w-editorial px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Official CMS Dental Care Logo & Tagline */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label="CMS Dental Care home"
              className="inline-block py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              <img
                src={BRAND.logo.src}
                alt={BRAND.logo.alt}
                width={BRAND.logo.width}
                height={BRAND.logo.height}
                className="h-10 w-auto object-contain sm:h-11"
              />
            </a>

            <p className="mt-5 max-w-[34ch] text-[14.5px] leading-[1.7] text-muted">
              {BRAND.tagline}
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`${label} (placeholder link)`}
                  className="btn-motion inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-line bg-ice text-navy hover:border-sky hover:bg-soft-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
              Navigation
            </h3>
            <ul className="mt-4 space-y-1.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-1 text-[14px] font-medium text-muted transition-colors hover:text-navy"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatment Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
              Treatments
            </h3>
            <ul className="mt-4 space-y-1.5">
              {TREATMENTS.map((item) => (
                <li key={item.id}>
                  <a
                    href="#treatments"
                    className="inline-block py-1 text-[14px] font-medium text-muted transition-colors hover:text-navy"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address, Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
              Visit & Contact
            </h3>
            <div className="mt-4 space-y-4 text-[14px] leading-[1.65] text-muted">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-navy">
                  Address
                </p>
                <p className="mt-1">{CLINIC_INFO.addressLine1}</p>
                <p>{CLINIC_INFO.addressLine2}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-navy">
                  Contact
                </p>
                <p className="mt-1">{CLINIC_INFO.phone}</p>
                <p className="break-all">{CLINIC_INFO.email}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-navy">
                  Opening Hours
                </p>
                {CLINIC_INFO.hours.map((row) => (
                  <p key={row.days} className="mt-0.5">
                    <span className="font-medium text-ink">{row.days}:</span>{" "}
                    {row.time}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-line pt-8 text-[13px] text-muted sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {BRAND.name}. All rights reserved.
          </p>
          <p>Modern patient-centered dental care.</p>
        </div>
      </Reveal>
    </footer>
  );
}
