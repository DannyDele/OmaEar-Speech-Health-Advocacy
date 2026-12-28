/** Central source of truth for clinic, foundation, and contact details. */

export const CLINIC = {
  name: "OmaEar Consultancy",
  hero: "OmaEar & Speech Consultancy",
  shortName: "OmaConsultancy",
  tagline: "Ear & Speech Care",
  summary:
    "A specialist consultancy for ear, speech, and hearing, tinnitus and balance care. We offer hearing aid sales, clinical services, and community advocacy.",
  focusAreas: ["Hearing Care", "Speech Therapy", "Hearing Aids", "Advocacy"],
  domain: "omaearspeechclinic.com",
} as const;

/** Founder details — used on the About page, not as the homepage identity. */
export const FOUNDER = {
  name: "Audiologist Omale Ezekiel",
  shortTitle: "Omale Ezekiel",
  title: "Audiologist",
  qualifications: ["MBBS", "FWACS (ENT)", "Dip. Audiology"],
  yearsExperience: 3,
  bio: "Audiologist Omale Ezekiel is a hearing/speech health specialist and the founder of OmaEar Care & Speech Consultancy. He leads clinical care at the consultancy and the community work of OmaEar Speech Health Advocacy.",
} as const;

export const FOUNDATION = {
  name: "OmaEar Care & Speech Health Advocacy",
  shortName: "The Foundation",
  about:
    "OmaEar Care & Speech Health Advocacy is the community arm of the consultancy. We work to improve access to hearing and speech care through outreach, education, and partnerships.",
  vision:
    "To promote accessible and quality ear, hearing, and speech healthcare through community awareness, early indentification , screening, professional support, advocacy, partnerships, and capacity building, while advancing inclusive services for childrne and adults with hearing, speech, and communication needs.",
  mission:
    "To contribute to a Nigeria where ear, hearing, and speech health are recognized as essential components of healthcare, with effective policies and programmes supporting prevention, early identification and intervention particularly through newborn and early childhood hearing screening and where individuals with hearing, speech and communication disorders have timely and equitable access to appropriate care and support.",
  objectives: [
    "Raise public awareness about hearing loss, speech and language disorders, ear diseases, and preventive hearing healthcare through community education and advocacy campaigns.",
    "Promote early identification by organizing hearing screening and speech-language screening programs for newborns, children, adults, and older persons.",
    "Provide access to quality services, including hearing assessments, speech and language evaluations, hearing aid counselling, rehabilitation, and referral services, especially for underserved communities.",
    "Advocate for inclusive healthcare and education by promoting the rights of people with hearing and communication disorders and supporting inclusive policies and practices.",
    "Empower families, teachers, and caregivers through education and training on recognizing communication difficulties, supporting rehabilitation, and encouraging early intervention.",
    "Build professional capacity by organizing seminars, workshops, and training for healthcare professionals, educators, and community workers in hearing and speech healthcare.",
    "Promote hearing conservation by educating the public on safe listening practices, prevention of noise-induced hearing loss, appropriate ear care, and avoidance of harmful practices.",
    "Support research and evidence-based practice in audiology, speech-language therapy, and public health to improve service delivery and advocacy efforts.",
    "Collaborate with government agencies, hospitals, schools, NGOs, and development partners to expand hearing and speech health services across Nigeria.",
    "Improve the quality of life of individuals living with hearing, speech, and communication disorders through rehabilitation, assistive technology, counselling, and community supervision.",
  ],
  /** Replace with the real foundation account before launch. */
  bank: {
    bankName: "To be confirmed",
    accountName: "OmaEar Speech Health Advocacy",
    accountNumber: "0000000000",
    note: "Please confirm bank details before publishing this page.",
  },
} as const;

export const CONTACT = {
  phone: "09017966401",
  whatsapp: "2349017966401",
  email: "omaearandspeechhealthadvocacy@gmail.com",
  address: "A&S Plaza, Ali Close, Lokoja, Kogi State, Nigeria",
  mapQuery: "Lokoja+Kogi+State+Nigeria",
} as const;

export const SOCIAL = {
  whatsappUrl: `https://wa.me/${CONTACT.whatsapp}?text=Hello%20omaEar%20Consultancy%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.`,
  emailUrl: `mailto:${CONTACT.email}`,
  phoneUrl: `tel:${CONTACT.phone}`,
} as const;

export const SITE_NAME = CLINIC.name;
export const SITE_DESCRIPTION = `${CLINIC.name}. ${CLINIC.tagline} ${CLINIC.summary}`;
