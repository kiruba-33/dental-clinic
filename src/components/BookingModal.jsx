import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheck, FiPhone, FiX } from "react-icons/fi";
import { CLINIC_PLACEHOLDERS, TREATMENTS } from "../data/clinicContent";

export default function BookingModal({
  initialTreatment = "",
  onClose,
}) {
  const [selectedTreatment, setSelectedTreatment] = useState(
    initialTreatment || TREATMENTS[0].title
  );
  const [preferredSlot, setPreferredSlot] = useState("Morning");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg border border-[var(--border-strong)] bg-ivory p-6 text-charcoal sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment dialog"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center text-charcoal-muted transition-colors hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest"
        >
          <FiX className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage">
          Appointment Booking Placeholder
        </p>
        <h3
          id="booking-modal-title"
          className="mt-2 font-serif text-[1.85rem] leading-[1.15] text-charcoal"
        >
          Request a calm, unhurried visit.
        </h3>
        <p className="mt-2.5 text-[14px] leading-[1.6] text-charcoal-muted">
          This interactive preview is ready to connect to your live scheduling
          URL (<span className="font-mono text-[12px]">{CLINIC_PLACEHOLDERS.bookingUrl}</span>)
          or clinic intake endpoint.
        </p>

        {submitted ? (
          <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center bg-forest text-ivory">
                <FiCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif text-[1.25rem] text-charcoal">
                  Placeholder inquiry noted
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-charcoal-muted">
                  Selected: <strong className="font-medium text-charcoal">{selectedTreatment}</strong>{" "}
                  ({preferredSlot}). Connect your clinic booking link or backend
                  endpoint to submit live requests.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-forest px-6 py-2.5 text-[14px] font-medium text-ivory hover:bg-forest-deep"
            >
              Return to page
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="booking-treatment"
                className="block text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal-muted"
              >
                Area of Care
              </label>
              <select
                id="booking-treatment"
                value={selectedTreatment}
                onChange={(e) => setSelectedTreatment(e.target.value)}
                className="mt-2 w-full rounded-[2px] border border-[var(--border-strong)] bg-pure px-3.5 py-2.5 text-[14.5px] text-charcoal focus:border-forest focus:outline-none"
              >
                {TREATMENTS.map((t) => (
                  <option key={t.id} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal-muted">
                Preferred Time Window
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {["Morning", "Afternoon", "Evening"].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredSlot(slot)}
                    className={`min-h-[42px] rounded-[2px] border text-[13.5px] transition-colors ${
                      preferredSlot === slot
                        ? "border-forest bg-forest text-ivory"
                        : "border-[var(--border-strong)] bg-pure text-charcoal hover:border-forest"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal-muted"
                >
                  Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  placeholder="[ Patient Name ]"
                  className="mt-2 w-full rounded-[2px] border border-[var(--border-strong)] bg-pure px-3.5 py-2.5 text-[14.5px] text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal-muted"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  placeholder={CLINIC_PLACEHOLDERS.phone}
                  className="mt-2 w-full rounded-[2px] border border-[var(--border-strong)] bg-pure px-3.5 py-2.5 text-[14.5px] text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-[2px] bg-forest px-6 py-3 text-[14.5px] font-medium text-ivory transition-colors hover:bg-forest-deep"
            >
              Preview Booking Request
            </button>
          </form>
        )}

        {/* Direct placeholder contact strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 text-[12.5px] text-charcoal-muted">
          <span className="inline-flex items-center gap-2">
            <FaWhatsapp className="h-4 w-4 text-sage" aria-hidden="true" />
            {CLINIC_PLACEHOLDERS.whatsapp}
          </span>
          <span className="inline-flex items-center gap-2">
            <FiPhone className="h-4 w-4 text-sage" aria-hidden="true" />
            {CLINIC_PLACEHOLDERS.phone}
          </span>
        </div>
      </div>
    </div>
  );
}
