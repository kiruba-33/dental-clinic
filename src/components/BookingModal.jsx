import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheck, FiPhone, FiX } from "react-icons/fi";
import { CLINIC_INFO, TREATMENTS } from "../data/clinicContent";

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="anim-overlay-enter relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[6px] border border-line bg-pure p-6 text-ink shadow-[0_20px_50px_rgba(23,71,133,0.16)] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment dialog"
          className="absolute right-3.5 top-3.5 inline-flex h-11 w-11 items-center justify-center rounded-[6px] text-muted transition-colors hover:bg-ice hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy"
        >
          <FiX className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky">
          CMS Dental Care · Appointment Request
        </p>
        <h3
          id="booking-modal-title"
          className="mt-2 text-[1.65rem] font-bold leading-[1.2] text-navy"
        >
          Book your dental visit.
        </h3>
        <p className="mt-2 text-[14px] leading-[1.6] text-muted">
          Booking endpoint placeholder ({CLINIC_INFO.bookingUrl}) — connect your
          scheduling system or intake form when live.
        </p>

        {submitted ? (
          <div className="mt-6 border-t border-line pt-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-navy text-pure">
                <FiCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[16px] font-bold text-navy">
                  Appointment preview noted
                </p>
                <p className="mt-1 text-[14px] leading-[1.6] text-muted">
                  Selected:{" "}
                  <strong className="font-semibold text-ink">
                    {selectedTreatment}
                  </strong>{" "}
                  ({preferredSlot}). Connect your clinic booking link or backend
                  endpoint to submit live requests.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn-motion mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-navy px-6 py-2.5 text-[14px] font-semibold text-pure hover:bg-navy-dark"
            >
              Return to page
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="booking-treatment"
                className="block text-[11.5px] font-bold uppercase tracking-[0.12em] text-navy"
              >
                Treatment
              </label>
              <select
                id="booking-treatment"
                value={selectedTreatment}
                onChange={(e) => setSelectedTreatment(e.target.value)}
                className="mt-2 w-full rounded-[6px] border border-line-strong bg-ice px-3.5 py-2.5 text-[14.5px] font-medium text-ink focus:border-sky focus:bg-pure focus:outline-none"
              >
                {TREATMENTS.map((t) => (
                  <option key={t.id} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-[11.5px] font-bold uppercase tracking-[0.12em] text-navy">
                Preferred Time
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {["Morning", "Afternoon", "Evening"].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredSlot(slot)}
                    className={`min-h-[44px] rounded-[6px] border text-[13.5px] font-semibold transition-colors ${
                      preferredSlot === slot
                        ? "border-navy bg-navy text-pure"
                        : "border-line-strong bg-pure text-ink hover:border-sky hover:bg-ice"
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
                  className="block text-[11.5px] font-bold uppercase tracking-[0.12em] text-navy"
                >
                  Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  placeholder="[ Patient Name ]"
                  className="mt-2 w-full rounded-[6px] border border-line-strong bg-pure px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-muted/60 focus:border-sky focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[11.5px] font-bold uppercase tracking-[0.12em] text-navy"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  placeholder={CLINIC_INFO.phone}
                  className="mt-2 w-full rounded-[6px] border border-line-strong bg-pure px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-muted/60 focus:border-sky focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-motion min-h-[48px] w-full rounded-[6px] bg-navy px-6 py-3 text-[14.5px] font-semibold text-pure hover:bg-navy-dark"
            >
              Confirm Request Preview
            </button>
          </form>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[12.5px] font-medium text-muted">
          <span className="inline-flex items-center gap-2">
            <FaWhatsapp className="h-4 w-4 text-navy" aria-hidden="true" />
            {CLINIC_INFO.whatsapp}
          </span>
          <span className="inline-flex items-center gap-2">
            <FiPhone className="h-4 w-4 text-navy" aria-hidden="true" />
            {CLINIC_INFO.phone}
          </span>
        </div>
      </div>
    </div>
  );
}
