import { CLINIC } from "@/constants/site";
import type { FAQItem } from "./faq.types";

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What services does the clinic offer?",
    answer: `${CLINIC.name} offers hearing care, speech therapy, ENT consultation, earwax removal, hearing aid sales and fitting, and community health advocacy through our foundation.`,
  },
  {
    question: "Do you sell hearing aids?",
    answer:
      "Yes. We supply, fit, and calibrate hearing aids based on each patient's hearing test and daily needs.",
  },
  {
    question: "Do I need a referral?",
    answer:
      "No referral is required. You can contact the clinic directly by phone or WhatsApp.",
  },
  {
    question: "Do you treat children and adults?",
    answer:
      "Yes. The clinic sees patients of all ages, including children with speech or hearing concerns.",
  },
  {
    question: "What is the difference between the clinic and the foundation?",
    answer:
      "The clinic is where patients come for treatment, hearing aids, and speech care. The foundation is our advocacy arm: outreach, programmes, partnerships, and community support. You can visit the Foundation page for full details.",
  },
  {
    question: "How can organisations partner with you?",
    answer:
      "Schools, churches, NGOs, and companies can partner through screening programmes, sponsorship, or outreach. Visit the Foundation page for partnership options and account details.",
  },
];
