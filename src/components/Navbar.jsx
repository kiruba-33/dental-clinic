import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { CLINIC_PLACEHOLDERS, NAV_LINKS } from "../data/clinicContent";

const SECTION_IDS = NAV_LINKS.map((item) => item.href.replace("#", ""));

export default function Navbar({ onBookClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const toggleBtnRef = useRef(null);

  // Track scroll position for subtle header surface & border transition
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 80) {
        setActiveSection("home");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Observe visible section for subtle active navigation indicator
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
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock background scroll & handle Escape key when mobile overlay is open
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

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setActiveSection(href.replace("#", ""));
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#292922]/10 bg-[#FBF9F2]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-editorial items-center justify-between px-6 py-4 sm:px-10 md:grid md:grid-cols-[1fr_auto_1fr] md:px-12 md:py-5 lg:px-16">
        {/* Left: Temporary clinic wordmark placeholder */}
        <a
          href="#home"
          onClick={() => handleNavClick("#home")}
          className="inline-flex items-center justify-self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#263F35]"
          aria-label="Clinic home"
        >
          <span className="font-heroSerif text-[17px] font-medium not-italic tracking-[0.03em] text-[#BCA363] sm:text-[18px]">
            {CLINIC_PLACEHOLDERS.wordmark}
          </span>
        </a>

        {/* Center: Navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden justify-self-center md:block"
        >
          <ul className="flex items-center gap-5 lg:gap-8 xl:gap-10">
            {NAV_LINKS.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-1.5 text-[13.5px] tracking-[0.01em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#263F35] lg:text-[14px] ${
                      isActive
                        ? "font-medium text-[#292922] after:w-full"
                        : "font-normal text-[#292922]/75 hover:text-[#292922] after:w-0 hover:after:w-full"
                    } after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#BCA363] after:transition-all after:duration-200`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Book Appointment CTA (desktop & tablet) */}
        <div className="hidden justify-self-end md:block">
          <button
            type="button"
            onClick={() => onBookClick()}
            className="inline-flex min-h-[40px] items-center justify-center rounded-[6px] bg-[#263F35] px-5 py-2.5 text-[13.5px] font-medium tracking-[0.01em] text-[#FBF9F2] transition-colors duration-200 hover:bg-[#1D3129] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263F35]"
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          ref={toggleBtnRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#292922]/15 bg-[#FBF9F2] text-[#292922] transition-colors hover:border-[#263F35] md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#263F35]"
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

      {/* Accessible full-height mobile navigation overlay */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 bottom-0 top-[73px] z-30 flex flex-col justify-between overflow-y-auto border-t border-[#292922]/10 bg-[#FBF9F2] px-6 pb-8 pt-6 md:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="divide-y divide-[#292922]/10">
              {NAV_LINKS.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;

                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[52px] items-center justify-between py-3 text-[16px] transition-colors ${
                        isActive
                          ? "font-medium text-[#263F35]"
                          : "font-normal text-[#292922] hover:text-[#BCA363]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#BCA363]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-[#292922]/10 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-[#263F35] px-6 py-3 text-[14px] font-medium text-[#FBF9F2] transition-colors duration-200 hover:bg-[#1D3129] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263F35]"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
