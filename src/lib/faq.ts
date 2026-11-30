import type { FaqEntry } from "@/components/site/sections";
import { PLANS, HIPAA_RESPONSIBILITY } from "./site-config";

/** Verbatim answers for the shared FAQ. No statistics, no other plan names. */
export const faqGroups: { id: string; title: string; items: FaqEntry[] }[] = [
  {
    id: "faq-pricing",
    title: "Pricing",
    items: [
      {
        q: "What does the HIPAA Suite cost?",
        a: `The HIPAA Suite is ${PLANS.hipaaSuite.label}. It is the only plan we sell — one platform, one monthly price, with a signed BAA. Onboarding is quoted on the demo call. Calls, texts, email and AI usage are billed by usage, with rates reviewed on the demo call. Confirm your total cost, limits, and terms before subscribing; no annual savings or unlimited usage is promised here.`,
      },
      {
        q: "Is there a cheaper plan I can start with?",
        a: "No. There is one offer — the HIPAA Suite — so you start on the full platform from day one. There is no lower tier, no Growth plan, and no free trial.",
      },
      {
        q: "Are there usage charges beyond the monthly price?",
        a: "Yes. Calls, texts, email and AI usage are billed by usage, with rates reviewed on the demo call. Optional ongoing management is quoted on the demo call. Confirm your total cost, limits and allowances before subscribing.",
      },
      {
        q: "Can I change my plan later?",
        a: "There is only one plan, so there is nothing to move between. As your practice grows we simply adjust usage, integrations and configuration inside the same HIPAA Suite.",
      },
    ],
  },
  {
    id: "faq-platform",
    title: "Platform",
    items: [
      {
        q: "Which practices is the HIPAA Suite built for?",
        a: "Medical and wellness practices, med spas, hormone clinics, men's health, cosmetic and plastic surgery, telehealth, and regenerative and functional medicine. Your pipeline, communications and workflows connect in one HIPAA-ready system.",
      },
    ],
  },
  {
    id: "faq-ai",
    title: "AI Tools",
    items: [
      {
        q: "What can the AI tools do?",
        a: "The HIPAA Suite includes AI tools for reception, conversations, follow-up, content, reporting and workflow assistance, plus AI Studio with Claude. Configure the tools for your practice and review AI outputs; they do not replace professional judgment, and AI features never diagnose or give medical advice.",
      },
    ],
  },
  {
    id: "faq-medical",
    title: "HIPAA Suite",
    items: [
      {
        q: "What is included in the HIPAA Suite?",
        a: `The HIPAA Suite includes a HIPAA-ready CRM and patient records, two-way patient messaging, an AI medical receptionist, scheduling and reminders, reviews and reputation tools, patient portals, lab report AI, team workforce tools, AI Studio with Claude, and a signed Business Associate Agreement (BAA). ${HIPAA_RESPONSIBILITY}`,
      },
      {
        q: "Is the HIPAA Suite HIPAA compliant?",
        a: `The HIPAA Suite is HIPAA-ready and comes with a signed BAA. ${HIPAA_RESPONSIBILITY}`,
      },
    ],
  },
  {
    id: "faq-getting-started",
    title: "Getting Started",
    items: [
      {
        q: "How do I get started?",
        a: "Book a demo to see the platform and scope your setup. Then connect your brand, import contacts, configure pipelines, and activate your workflows. Do not cancel existing tools until your new setup is tested.",
      },
    ],
  },
];
