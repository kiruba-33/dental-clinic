import { useCallback, useEffect, useState } from "react";
import AppointmentCtaSection from "./components/AppointmentCtaSection";
import BookingModal from "./components/BookingModal";
import ClinicExperienceSection from "./components/ClinicExperienceSection";
import ClinicIntroSection from "./components/ClinicIntroSection";
import ClinicShowcaseScene from "./components/ClinicShowcaseScene";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import MeetDentistSection from "./components/MeetDentistSection";
import Navbar from "./components/Navbar";
import PhilosophySection from "./components/PhilosophySection";
import TestimonialsSection from "./components/TestimonialsSection";
import TreatmentsSection from "./components/TreatmentsSection";
import HeroConceptsPage from "./pages/HeroConceptsPage";

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    treatment: "",
  });

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateTo = useCallback((path) => {
    window.history.pushState({}, "", path);
    setPathname(path);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const openBooking = useCallback((treatment = "") => {
    setBookingState({ isOpen: true, treatment });
  }, []);

  const closeBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const isConceptsRoute = pathname.replace(/\/+$/, "") === "/hero-concepts";

  return (
    <>
      {isConceptsRoute ? (
        <HeroConceptsPage
          onBookClick={openBooking}
          onNavigateHome={() => navigateTo("/")}
        />
      ) : (
        <div className="min-h-screen bg-pure font-sans text-ink">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[6px] focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-pure"
          >
            Skip to main content
          </a>

          <Navbar onBookClick={openBooking} />

          {/* Dual cinematic sticky scroll stages — isolated wrappers keep Scene 01 and Scene 02 independent */}
          <main id="main-content" className="relative">
            {/* Stage 1: Full-bleed sticky Hero + Philosophy/About rising cover */}
            <div className="relative">
              <HeroSection onBookClick={openBooking} />

              <div className="relative z-10 bg-ice shadow-[0_-18px_48px_rgba(23,71,133,0.12)]">
                <PhilosophySection />
                <ClinicIntroSection />
              </div>
            </div>

            {/* Stage 2: Full-width sticky Clinic Showcase + remaining site sections rising cover */}
            <div className="relative">
              <ClinicShowcaseScene />

              <div className="relative z-10 bg-ice shadow-[0_-18px_48px_rgba(23,71,133,0.12)]">
                <TreatmentsSection onSelectTreatment={openBooking} />
                <MeetDentistSection />
                <ClinicExperienceSection />
                <TestimonialsSection />
                <AppointmentCtaSection onBookClick={openBooking} />
                <Footer />
              </div>
            </div>
          </main>
        </div>
      )}

      {bookingState.isOpen && (
        <BookingModal
          key={bookingState.treatment || "default"}
          initialTreatment={bookingState.treatment}
          onClose={closeBooking}
        />
      )}
    </>
  );
}
