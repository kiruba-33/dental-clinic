/**
 * Centralized content, media registry, and clearly marked placeholders.
 * Swap image files in /public/images/ or update paths/metadata here once
 * final clinic branding, photography, and verified practitioner details are ready.
 */

export const MEDIA = {
  heroPortrait: {
    src: "/images/hero-dentist-cutout.webp",
    alt: "Smiling dentist in a white clinical coat with arms crossed",
    caption: "CLINICIAN PORTRAIT PLACEHOLDER",
  },
  heroTrustAvatars: [
    { src: "/images/avatar-1.webp", alt: "Patient portrait placeholder 1" },
    { src: "/images/avatar-2.webp", alt: "Patient portrait placeholder 2" },
    { src: "/images/avatar-3.webp", alt: "Patient portrait placeholder 3" },
    { src: "/images/avatar-4.webp", alt: "Patient portrait placeholder 4" },
  ],
  clinicIntro: {
    src: "/images/clinic-intro.webp",
    alt: "Relaxed patient smiling comfortably in a sunlit sage-toned dental suite",
    caption: "FIG. 02 — AT EASE",
  },
  dentistPortrait: {
    src: "/images/dentist-portrait.webp",
    alt: "Dentist in sage clinical attire preparing treatment lighting in a sunlit room",
    caption: "CLINICIAN PORTRAIT PLACEHOLDER",
  },
  clinicSuite: {
    src: "/images/clinic-suite.webp",
    alt: "Bright modern dental treatment room with natural daylight and indoor greenery",
    caption: "TREATMENT SUITE — STOCK PLACEHOLDER",
  },
  patientComfort: {
    src: "/images/patient-comfort.webp",
    alt: "Smiling patient outdoors in warm natural light",
    caption: "PATIENT WELLBEING — STOCK PLACEHOLDER",
  },
};

export const CLINIC_PLACEHOLDERS = {
  wordmark: "[ Clinic Wordmark ]",
  wordmarkSub: "Dental Practice · Identity Placeholder",
  clinicName: "[ Clinic Name Placeholder ]",
  tagline: "Thoughtful dental care shaped around comfort, clarity, and natural aesthetics.",
  addressLine1: "[ Street Address & Suite Placeholder ]",
  addressLine2: "[ Neighbourhood, City, Postal Code ]",
  phone: "[ +00 000 000 0000 ]",
  whatsapp: "[ +00 000 000 0000 ]",
  email: "[ appointments@clinic-placeholder.example ]",
  bookingUrl: "#appointment-booking-placeholder",
  hours: [
    { days: "Monday – Friday", time: "[ 09:00 AM – 06:00 PM ]" },
    { days: "Saturday", time: "[ 09:00 AM – 02:00 PM ]" },
    { days: "Sunday", time: "[ Closed / By Appointment ]" },
  ],
};

export const HERO_NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Treatments", href: "#treatments" },
  { label: "Contact Us", href: "#contact" },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our Dentist", href: "#dentist" },
  { label: "Contact", href: "#contact" },
];

export const TREATMENTS = [
  {
    number: "01",
    id: "general-dentistry",
    title: "General Dentistry",
    subtitle: "Preventive & Routine Care",
    description:
      "Thorough, unhurried examinations, gentle cleanings, and conservative restorative care focused on preserving your natural teeth for the long term.",
    image: "/images/treatment-general.webp",
    alt: "Clinician performing a gentle dental checkup under warm indirect lighting",
    aspect: "aspect-[4/3]",
  },
  {
    number: "02",
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    subtitle: "Refined Aesthetic Balance",
    description:
      "Subtle, natural-looking smile enhancements tailored to facial proportions, enamel texture, and individual preferences—never overdone.",
    image: "/images/treatment-cosmetic.webp",
    alt: "Close-up of natural tooth shade matching for cosmetic restoration",
    aspect: "aspect-[4/5]",
  },
  {
    number: "03",
    id: "dental-implants",
    title: "Dental Implants",
    subtitle: "Lasting Structural Restoration",
    description:
      "Carefully planned tooth replacement designed to restore natural bite function, comfort, and seamless harmony with surrounding teeth.",
    image: "/images/treatment-implants.webp",
    alt: "Minimalist, sunlit dental suite prepared for restorative implant care",
    aspect: "aspect-[4/5]",
  },
  {
    number: "04",
    id: "teeth-whitening",
    title: "Teeth Whitening",
    subtitle: "Gentle Shade Brightening",
    description:
      "Measured, sensitivity-conscious brightening options aimed at lifting everyday staining while respecting natural tooth translucency.",
    image: "/images/treatment-whitening.webp",
    alt: "Warm natural portrait highlighting an authentic, bright smile",
    aspect: "aspect-[4/3]",
  },
  {
    number: "05",
    id: "orthodontics",
    title: "Orthodontics",
    subtitle: "Thoughtful Alignment",
    description:
      "Discreet alignment solutions tailored to guide teeth comfortably into healthier function and balanced symmetry at your pace.",
    image: "/images/treatment-orthodontics.webp",
    alt: "Hand holding a clear orthodontic aligner against a neutral backdrop",
    aspect: "aspect-[4/5]",
  },
  {
    number: "06",
    id: "root-canal",
    title: "Root Canal Treatment",
    subtitle: "Calm Endodontic Relief",
    description:
      "Calm, precise endodontic care focused on relieving discomfort, preserving your natural tooth structure, and supporting smooth recovery.",
    image: "/images/treatment-endodontics.webp",
    alt: "Dental mirror reflecting a clean tooth surface during a careful checkup",
    aspect: "aspect-[4/3]",
  },
];

export const DENTIST_PROFILE = {
  name: "[ Dr. Full Name — Placeholder ]",
  role: "[ Principal Dentist & Clinical Lead ]",
  qualifications: "[ Qualifications Placeholder — e.g. BDS, MDS ]",
  experience: "[ XX+ Years of Clinical Experience ]",
  philosophyQuote:
    "“[ Placeholder for the dentist’s personal note on listening patiently and delivering calm, respectful care. ]”",
  bioParagraphs: [
    "[ Placeholder for clinician biography: Introduce the lead dentist’s clinical background, educational training, and areas of focus in gentle preventive and restorative dentistry. ]",
    "[ Placeholder for personal approach: Highlight how appointments are structured around clear communication, unhurried conversations, and helping anxious or first-time visitors feel genuinely supported. ]",
  ],
};

export const CLINIC_EXPERIENCE_PILLARS = [
  {
    number: "01",
    title: "Clinic Interiors",
    detail:
      "Warm ivory tones, natural daylight, and tactile materials replace harsh clinical glare to help you settle in calmly from the moment you arrive.",
  },
  {
    number: "02",
    title: "Treatment Rooms",
    detail:
      "Private, unhurried suites arranged for visual quiet and physical ease, giving every consultation the time and focus it deserves.",
  },
  {
    number: "03",
    title: "Equipment & Technology",
    detail:
      "[ Placeholder for clinic’s actual diagnostic imaging, chairs, and treatment equipment once finalized—no unverified claims added. ]",
  },
  {
    number: "04",
    title: "Hygiene & Sterilization",
    detail:
      "[ Placeholder for clinic’s verified sterilization workflow, instrument protocols, and infection-control standards. ]",
  },
];

/**
 * Structured schema ready for future Google Reviews API or widget integration.
 * Replace placeholder items with verified patient reviews fetched from Google Places.
 */
export const GOOGLE_REVIEWS_CONFIG = {
  integrationStatus: "Google Reviews Integration Ready",
  placeIdPlaceholder: "[ GOOGLE_PLACE_ID ]",
  placeholders: [
    {
      id: "review-slot-1",
      slotLabel: "Patient Review Slot 01",
      quote:
        "[ Verified Google Review placeholder — Replace with genuine patient feedback describing their visit experience, comfort, and care. ]",
      author: "[ Patient Name Placeholder ]",
      treatment: "[ Treatment Category ]",
      source: "Google Review · Placeholder",
    },
    {
      id: "review-slot-2",
      slotLabel: "Patient Review Slot 02",
      quote:
        "[ Verified Google Review placeholder — Replace with authentic words from a returning patient about clarity, gentleness, and clinic atmosphere. ]",
      author: "[ Patient Name Placeholder ]",
      treatment: "[ Treatment Category ]",
      source: "Google Review · Placeholder",
    },
    {
      id: "review-slot-3",
      slotLabel: "Patient Review Slot 03",
      quote:
        "[ Verified Google Review placeholder — Replace with verified patient reflection once the clinic’s Google Business profile is connected. ]",
      author: "[ Patient Name Placeholder ]",
      treatment: "[ Treatment Category ]",
      source: "Google Review · Placeholder",
    },
  ],
};
