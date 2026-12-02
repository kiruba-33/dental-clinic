import { useCallback, useState } from "react";
import AppointmentCtaSection from "./components/AppointmentCtaSection";
import BookingModal from "./components/BookingModal";
import ClinicExperienceSection from "./components/ClinicExperienceSection";
import ClinicIntroSection from "./components/ClinicIntroSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import MeetDentistSection from "./components/MeetDentistSection";
import Navbar from "./components/Navbar";
import TestimonialsSection from "./components/TestimonialsSection";
import TreatmentsSection from "./components/TreatmentsSection";

export default function App() {
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    treatment: "",
  });

  const openBooking = useCallback((treatment = "") => {
    setBookingState({ isOpen: true, treatment });
  }, []);

  const closeBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <div className="min-h-screen bg-ivory font-sans text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
      >
        Skip to main content
      </a>

      <Navbar onBookClick={openBooking} />

      <main id="main-content">
        <HeroSection onBookClick={openBooking} />
        <ClinicIntroSection />
        <TreatmentsSection onSelectTreatment={openBooking} />
        <MeetDentistSection />
        <ClinicExperienceSection />
        <TestimonialsSection />
        <AppointmentCtaSection onBookClick={openBooking} />
      </main>

      <Footer />

      {bookingState.isOpen && (
        <BookingModal
          key={bookingState.treatment || "default"}
          initialTreatment={bookingState.treatment}
          onClose={closeBooking}
        />
      )}
    </div>
  );
}
