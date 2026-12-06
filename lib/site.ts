// ─────────────────────────────────────────────────────────────
//  Single source of truth for institute details.
//  Edit here and every section of the site updates.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "BUDDHA CLASSES",
  shortName: "Buddha Classes",
  domain: "buddhaclasses.com",
  url: "https://buddhaclasses.com",
  tagline: "Sainik School • Simultala • Navodaya • RMS Entrance Coaching",

  // ⚠️ The brief listed "+91 72070533377" (11 digits). Indian mobile numbers
  // have 10 digits — confirm the correct number and update BOTH fields below.
  phoneDisplay: "+91 72070533377",
  phoneDigits: "9172070533377", // country code + number, digits only (used for tel: and wa.me)

  address: {
    line1: "Near Railway Coach Factory, Gonwa Road",
    line2: "Harnaut, Nalanda, Bihar – 803110",
    mapQuery: "Railway Coach Factory, Gonwa Road, Harnaut, Nalanda, Bihar 803110",
  },

  // Optional: paste a Formspree / Getform endpoint to also submit the form by email.
  // Leave empty to use WhatsApp only (works on any static host).
  formEndpoint: "",
} as const;

export const telLink = `tel:+${SITE.phoneDigits}`;
export const waLink = (text = "Namaste! I would like to know about admissions at Buddha Classes.") =>
  `https://wa.me/${SITE.phoneDigits}?text=${encodeURIComponent(text)}`;

export const BATCHES = {
  morning: {
    label: "Morning Batch",
    icon: "🌅",
    rows: [
      { time: "6:30 – 8:00 AM", group: "Classes 5–8 · Entrance Target", focus: "Maths & Mental Ability" },
      { time: "8:00 – 9:00 AM", group: "Classes 1–4 · Foundation", focus: "Arithmetic & Language" },
    ],
  },
  evening: {
    label: "Evening Batch",
    icon: "🌇",
    rows: [
      { time: "3:30 – 4:30 PM", group: "Classes 1–4 · Foundation", focus: "Science, GK & Logic" },
      { time: "4:30 – 6:30 PM", group: "Classes 5–8 · Entrance Target", focus: "Full syllabus + OMR practice" },
    ],
  },
} as const;
// ⚠️ Batch timings above are sample values — replace with your actual schedule.
