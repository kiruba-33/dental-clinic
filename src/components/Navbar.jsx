import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { BRAND, NAV_LINKS } from "../data/clinicContent";

const SECTION_IDS = NAV_LINKS.map((item) => item.href.replace("#", ""));

export default function Navbar({ onBookClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection("home");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    );
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -52% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const mq = window.matchMedia("(min-width: 1024px)");
    const handleMediaChange = (e) => {
      if (e.matches) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mq.addEventListener("change", handleMediaChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      mq.removeEventListener("change", handleMediaChange);
    };
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    setActiveSection(href.replace("#", ""));
    setMobileOpen(false);
    if (href === "#home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-pure">
        <div className="anim-nav-enter mx-auto flex h-[68px] max-w-editorial items-center justify-between px-5 sm:h-[76px] sm:px-8 lg:grid lg:h-[80px] lg:grid-cols-[1fr_auto_1fr] lg:px-12">
          {/* Official CMS Dental Care logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="inline-flex shrink-0 items-center justify-self-start py-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            aria-label="CMS Dental Care home"
          >
            <img
              src={BRAND.logo.src}
              alt={BRAND.logo.alt}
              width={BRAND.logo.width}
              height={BRAND.logo.height}
              className="h-9 w-auto object-contain sm:h-10 lg:h-11"
            />
          </a>

          {/* Desktop center navigation (unchanged at >= 1024px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden justify-self-center lg:block"
          >
            <ul className="flex items-center gap-7 xl:gap-10">
              {NAV_LINKS.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;

                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative whitespace-nowrap py-2 text-[14px] tracking-[0.01em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy xl:text-[14.5px] ${
                        isActive
                          ? "font-semibold text-navy after:scale-x-100"
                          : "font-medium text-ink/85 hover:text-navy after:scale-x-0 hover:after:scale-x-100"
                      } after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-sky after:transition-transform after:duration-200 after:ease-out`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop right CTA */}
          <div className="hidden justify-self-end lg:block">
            <button
              type="button"
              onClick={() => onBookClick()}
              className="btn-motion inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[6px] bg-navy px-5 py-2.5 text-[13.5px] font-semibold tracking-[0.01em] text-pure hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile & Tablet hamburger / close toggle (< 1024px) */}
          <button
            ref={toggleBtnRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-line bg-pure text-navy transition-colors duration-200 hover:border-sky lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <FiX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FiMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet full-width dropdown panel (rendered outside header to avoid transform fixed-block clipping) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 top-[68px] z-40 bg-ink/35 sm:top-[76px] lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
          aria-hidden={!mobileOpen}
        >
          <div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="anim-overlay-enter max-h-[calc(100svh-68px)] w-full overflow-y-auto border-b border-line bg-pure px-5 pb-7 pt-3 shadow-[0_18px_40px_rgba(23,71,133,0.14)] sm:max-h-[calc(100svh-76px)] sm:px-8 sm:pb-8 sm:pt-4"
          >
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-line">
                {NAV_LINKS.map((item) => {
                  const id = item.href.replace("#", "");
                  const isActive = activeSection === id;

                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-[52px] items-center justify-between py-3 text-[16px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy ${
                          isActive
                            ? "font-semibold text-navy"
                            : "font-medium text-ink hover:text-navy"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="h-2 w-2 rounded-full bg-sky"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-4 border-t border-line pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="btn-motion flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-navy px-6 py-3 text-[14.5px] font-semibold text-pure hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
