import { CLINIC, CONTACT, FOUNDER } from "@/constants/site";
import type { AboutHighlight, AboutValue } from "./about.types";

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  { icon: "Star", label: "Focus", value: "Ear, speech and hearing care" },
  {
    icon: "Clock",
    label: "Experience",
    value: `Over ${FOUNDER.yearsExperience} years of clinical practice`,
  },
  { icon: "MapPin", label: "Location", value: CONTACT.address },
  {
    icon: "GraduationCap",
    label: "Leadership",
    value: "Hearing and speech health specialist at the helm",
  },
];

export const ABOUT_SECTION = {
  label: "About the Consultancy",
  title: "Ear, speech, and hearing care in one place",
  /** Homepage About paragraph — single block so it is not stitched to CLINIC.summary (avoids duplicate / mixed clinic wording). */
  intro:
    "A specialist consultancy for ear, speech, and hearing, tinnitus and balance care. We offer hearing aid sales, clinical services, and community advocacy. Patients come for assessments, speech support, hearing aid fitting, and specialist ear care.",
  yearsBadgeLabel: "Years of Expert Care",
  photoHint: "Drop consultancy photo at",
  readMore: "Read More",
  talkCta: "Talk to the Specialist",
} as const;

export const ABOUT_DETAILS = {
  label: "About the Consultancy",
  subtitle:
    "A specialist consultancy for hearing care, speech therapy, hearing aid sales, and community advocacy, led by a hearing/speech specialist.",
  offersTitle: "What the consultancy offers",
  offersBody:
    "Care is organised around services first: hearing assessments, speech support, hearing aid sales and fitting, consultation and advocacy.",
  advocacyBody:
    "OmaEar Speech Health Advocacy is the consultancy's foundation arm. That page covers vision, programmes, partnerships, and support.",
  portraitNote:
    "This page can later hold a formal portrait, credentials, awards, consultancy history, or a short note on how we care for patients.",
  visitTitle: "Ready to visit the consultancy?",
  visitBody: `The fastest way to reach ${CLINIC.name} is WhatsApp or a direct call.`,
  whatsappCta: "Chat on WhatsApp",
  homeCta: "Back Home",
} as const;

export const ABOUT_VALUES: AboutValue[] = [
  {
    icon: "GraduationCap",
    title: "Clinical Excellence",
    description:
      "Every decision is guided by training, precision, and proven ENT care.",
  },
  {
    icon: "HeartHandshake",
    title: "Compassion First",
    description:
      "Patients are treated with empathy, patience, and a real desire to improve quality of life.",
  },
  {
    icon: "Stethoscope",
    title: "Modern Diagnosis",
    description:
      "Advanced techniques and careful assessments help deliver confident, accurate treatment plans.",
  },
  {
    icon: "Users",
    title: "Family Care",
    description:
      "Children, adults, and older patients are all welcomed into a calm and supportive environment.",
  },
];
