import type { FaqEntry } from "@/components/site/sections";
import { PLANS, HIPAA_RESPONSIBILITY } from "./site-config";

/** Verbatim from the existing homepage and /pricing FAQ sections. No new answers. */
export const faqGroups: { id: string; title: string; items: FaqEntry[] }[] = [
  {
    id: "faq-pricing",
    title: "Pricing",
    items: [
      {
        q: "What does Studio Escrow cost?",
        a: `The Business plan is ${PLANS.business.label}. The Medical Suite is ${PLANS.medical.label}. The Custom Pricing Package has no public price and is built by consultation. Onboarding is quoted on the demo call. Calls, texts, email and AI usage are billed by usage, with rates reviewed on the demo call. Confirm your total cost, limits, and terms before subscribing; no annual savings or unlimited usage is promised here.`,
      },
      {
        q: "Which plan should I start with?",
        a: "Most businesses start on the Business plan for the core CRM, two-way messaging, scheduling, funnels and websites, workflows, forms, memberships, reputation tools and AI Studio with Claude. Healthcare practices should look at the Medical Suite, which includes everything in Business plus a HIPAA-ready environment with a signed BAA.",
      },
      {
        q: "Are there usage charges beyond the monthly price?",
        a: "Yes. Calls, texts, email and AI usage are billed by usage, with rates reviewed on the demo call. Optional ongoing management is quoted on the demo call. Confirm your total cost, limits and allowances with Studio Escrow before subscribing.",
      },
      {
        q: "Can I change plans later?",
        a: "Yes. You can move between plans as your business grows. Talk to the Studio Escrow team to plan the switch so your workflows carry over cleanly.",
      },
    ],
  },
  {
    id: "faq-platform",
    title: "Platform",
    items: [
      {
        q: "Which industries is Studio Escrow built for?",
        a: "Studio Escrow supports medical and wellness practices, med spas, hormone clinics, men's health, real estate, mortgage, home services, agencies, e-commerce, restaurants, events, and professional services. Industry-specific setups connect your pipeline, communications, and workflows.",
      },
    ],
  },
  {
    id: "faq-ai",
    title: "AI Tools",
    items: [
      {
        q: "What can the AI tools do?",
        a: "Studio Escrow includes AI tools for reception, conversations, follow-up, content, reporting, and workflow assistance. The Business plan includes AI Studio with Claude. Configure the tools for your business and review AI outputs; they do not replace professional judgment, and AI features never diagnose or give medical advice.",
      },
    ],
  },
  {
    id: "faq-medical",
    title: "Medical Suite",
    items: [
      {
        q: "What is included in the Medical Suite?",
        a: `The Medical Suite includes everything in the Business plan plus a HIPAA-ready environment with a signed Business Associate Agreement (BAA), patient CRM and referral tracking, AI medical receptionist, patient portals, lab report AI, HIPAA dashboard, EMR integrations scoped to your practice, and the full Workforce suite. ${HIPAA_RESPONSIBILITY}`,
      },
      {
        q: "How is the Medical Suite priced for multiple locations?",
        a: `The Medical Suite is ${PLANS.medical.label}, and every location is covered by a BAA. It works alongside your existing EMR or EHR, and ${HIPAA_RESPONSIBILITY.toLowerCase()}`,
      },
    ],
  },
  {
    id: "faq-getting-started",
    title: "Getting Started",
    items: [
      {
        q: "How do I get started?",
        a: "Book a demo to choose your plan and setup. Then connect your brand, import contacts, configure pipelines, and activate your workflows. Migration and implementation needs vary by business; do not cancel existing tools until your new setup is tested.",
      },
    ],
  },
];
