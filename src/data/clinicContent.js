/**
 * Centralized CMS Dental Care content, brand logo, photography, and placeholders.
 * Verified clinic details (address, phone, clinician bios, Google Reviews) can be
 * updated here without changing layout components.
 */

export const BRAND = {
  name: "CMS Dental Care",
  logo: {
    src: "/images/cms-dental-care.svg",
    alt: "CMS Dental Care",
    width: 960,
    height: 429,
  },
  tagline:
    "Thoughtful dental care combining clinical clarity, modern treatment environments, and a calm patient experience.",
};

export const MEDIA = {
  heroFeature: {
    src: "/images/hero-smile.webp",
    alt: "Smiling patient seated comfortably in a sunlit modern dental studio consulting with her clinician",
  },
  clinicIntro: {
    src: "/images/clinic-intro.webp",
    alt: "Patient smiling comfortably inside a bright modern dental suite",
  },
  dentistPortrait: {
    src: "/images/dentist-portrait.webp",
    alt: "Clinician preparing overhead lighting inside a sunlit dental suite",
  },
  clinicSuite: {
    src: "/images/clinic-suite.webp",
    alt: "Clean, sunlit contemporary dental treatment room and equipment",
  },
  clinicScene2: {
    src: "/images/clinic-scene-2.webp",
    alt: "Minimalist sunlit contemporary dental suite with calm architectural lines and sky-white chair",
  },
  patientComfort: {
    src: "/images/patient-comfort.webp",
    alt: "Smiling patient in natural daylight reflecting a calm dental experience",
  },
};

export const CLINIC_INFO = {
  addressLine1: "[ Clinic Street Address & Suite ]",
  addressLine2: "[ City, State, Postal Code ]",
  phone: "[ +00 000 000 0000 ]",
  whatsapp: "[ +00 000 000 0000 ]",
  email: "[ care@cmsdentalcare.example ]",
  bookingUrl: "#appointment-booking",
  hours: [
    { days: "Monday – Friday", time: "[ 09:00 AM – 06:00 PM ]" },
    { days: "Saturday", time: "[ 09:00 AM – 02:00 PM ]" },
    { days: "Sunday", time: "[ Closed / By Appointment ]" },
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our Dentist", href: "#dentist" },
  { label: "Contact", href: "#contact" },
];

/**
 * Editable numbered philosophy principles inspired by Dental Care Seattle.
 * Confirm final wording with the clinic before launch.
 */
export const PHILOSOPHY_PRINCIPLES = [
  {
    number: "01",
    title: "Patient-first approach.",
    description:
      "Every appointment begins by listening to your comfort needs, priorities, and questions without rushing.",
  },
  {
    number: "02",
    title: "Clear communication.",
    description:
      "Straightforward explanations of clinical findings and treatment options so you always feel informed.",
  },
  {
    number: "03",
    title: "Thoughtful dental care.",
    description:
      "Conservative, attentive care focused on preserving natural tooth health and long-term comfort.",
  },
];

export const TREATMENTS = [
  {
    number: "01",
    id: "general-dentistry",
    title: "General Dentistry",
    subtitle: "Preventive & Routine Care",
    description:
      "Thorough clinical examinations, gentle cleanings, and conservative restorative care designed to protect long-term oral health.",
    image: "/images/treatment-general.webp",
    width: 1000,
    height: 1498,
    alt: "Clinician performing a gentle routine dental examination",
  },
  {
    number: "02",
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    subtitle: "Natural Aesthetic Balance",
    description:
      "Refined smile enhancements tailored around natural tooth proportions, enamel texture, and individual preferences.",
    image: "/images/treatment-cosmetic.webp",
    width: 1000,
    height: 666,
    alt: "Precision shade matching for natural cosmetic dental care",
  },
  {
    number: "03",
    id: "dental-implants",
    title: "Dental Implants",
    subtitle: "Restorative Tooth Replacement",
    description:
      "Carefully planned implant restorations built to restore comfortable bite function and blend seamlessly with your smile.",
    image: "/images/treatment-implants.webp",
    width: 1000,
    height: 1500,
    alt: "Modern dental treatment room prepared for restorative implant care",
  },
  {
    number: "04",
    id: "teeth-whitening",
    title: "Teeth Whitening",
    subtitle: "Gentle Shade Brightening",
    description:
      "Sensitivity-conscious brightening treatments aimed at lifting surface staining while respecting natural enamel.",
    image: "/images/treatment-whitening.webp",
    width: 1000,
    height: 1500,
    alt: "Warm portrait showing a bright, natural smile",
  },
  {
    number: "05",
    id: "orthodontics",
    title: "Orthodontics",
    subtitle: "Modern Alignment Care",
    description:
      "Discreet, thoughtfully guided alignment options to support healthier bite symmetry and lasting comfort.",
    image: "/images/treatment-orthodontics.webp",
    width: 1000,
    height: 1500,
    alt: "Clear orthodontic aligner held against a clean light backdrop",
  },
  {
    number: "06",
    id: "root-canal",
    title: "Root Canal Treatment",
    subtitle: "Precise Endodontic Relief",
    description:
      "Focused, comfortable endodontic care aimed at relieving pain, preserving your natural tooth, and supporting recovery.",
    image: "/images/treatment-endodontics.webp",
    width: 1000,
    height: 1500,
    alt: "Dental mirror examination during gentle endodontic care",
  },
];

export const DENTIST_TEAM = [
  {
    id: "lead-dentist",
    name: "[ Dr. Full Name — Placeholder ]",
    role: "[ Principal Dentist ]",
    qualifications: "[ Qualifications Placeholder ]",
    experience: "[ Experience Placeholder ]",
    bio: "[ Placeholder for lead dentist introduction: add verified education, clinical areas of focus, and approach to patient comfort once confirmed. ]",
    image: "/images/dentist-portrait.webp",
    alt: "Clinician adjusting overhead lighting inside a sunlit dental suite",
  },
  {
    id: "associate-dentist",
    name: "[ Associate Clinician — Placeholder ]",
    role: "[ Dentist / Specialist Role ]",
    qualifications: "[ Qualifications Placeholder ]",
    experience: "[ Experience Placeholder ]",
    bio: "[ Placeholder for additional team member profile: replace with verified clinician biography and portrait when supplied by CMS Dental Care. ]",
    image: null,
    alt: "Team member portrait placeholder",
  },
  {
    id: "hygiene-lead",
    name: "[ Clinical Team Member — Placeholder ]",
    role: "[ Dental Hygiene & Patient Care ]",
    qualifications: "[ Credentials Placeholder ]",
    experience: "[ Experience Placeholder ]",
    bio: "[ Placeholder for clinical care team profile: replace with verified practitioner details and photography. ]",
    image: null,
    alt: "Team member portrait placeholder",
  },
];

export const CLINIC_EXPERIENCE_PILLARS = [
  {
    id: "patient-focused",
    title: "Calm Treatment Suites",
    description:
      "Bright, uncrowded clinical rooms arranged with soft natural daylight to help patients feel settled from arrival.",
  },
  {
    id: "modern-approach",
    title: "Equipment & Care Workflow",
    description:
      "[ Placeholder for confirmed clinical equipment and diagnostic tools used by CMS Dental Care—no unverified claims added. ]",
  },
  {
    id: "hygiene-safety",
    title: "Hygiene & Sterilization",
    description:
      "[ Placeholder for verified instrument sterilization and clinic safety protocols supplied by CMS Dental Care. ]",
  },
];

export const GOOGLE_REVIEWS_CONFIG = {
  integrationStatus: "Google Reviews Integration Ready",
  placeIdPlaceholder: "[ GOOGLE_PLACE_ID ]",
  placeholders: [
    {
      id: "review-slot-1",
      slotLabel: "Review Slot 01",
      quote:
        "[ Verified Google Review placeholder — Replace with genuine patient feedback once connected to CMS Dental Care’s Google profile. ]",
      author: "[ Patient Name Placeholder ]",
      treatment: "[ Treatment Category ]",
      source: "Google Reviews",
    },
    {
      id: "review-slot-2",
      slotLabel: "Review Slot 02",
      quote:
        "[ Verified Google Review placeholder — Replace with authentic patient words regarding comfort, clarity, and clinical care. ]",
      author: "[ Patient Name Placeholder ]",
      treatment: "[ Treatment Category ]",
      source: "Google Reviews",
    },
    {
      id: "review-slot-3",
      slotLabel: "Review Slot 03",
      quote:
        "[ Verified Google Review placeholder — Ready to display verified patient experiences without fabricated ratings or names. ]",
      author: "[ Patient Name Placeholder ]",
      treatment: "[ Treatment Category ]",
      source: "Google Reviews",
    },
  ],
};
