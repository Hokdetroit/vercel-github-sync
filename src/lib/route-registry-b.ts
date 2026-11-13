/**
 * Route registry data — Platform, AI, Resources and existing live pages.
 * Imported by route-registry.ts. Do not import this directly from components.
 */
import type { SiteRoute } from "./route-registry-a";

const TODAY = "2026-11-13";

export const routeRegistryPartB = {
  // ---- Platform ----
  features: {
    path: "/features",
    name: "Features",
    title: "Features | Studio Escrow",
    description:
      "Explore Studio Escrow CRM, marketing, AI and automation in an interactive feature universe. Discover custom Medical Suite EMRs, patient portals, dashboards and integrations.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  crmAutomations: {
    path: "/crm-automations",
    name: "CRM & Automations",
    title: "CRM & Automations | Studio Escrow",
    description:
      "Contacts, pipelines and every conversation in one CRM, with multi-step workflows that capture, nurture, convert and retain customers automatically.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  unifiedInbox: {
    path: "/unified-inbox",
    name: "Unified Inbox",
    title: "Unified Inbox | Studio Escrow",
    description:
      "One inbox for SMS, email, social, webchat and calls — matched to one CRM contact record, with AI triage, routing, workflows and built-in consent controls.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  missedCallTextBack: {
    path: "/missed-call-text-back",
    name: "Missed Call Text-Back",
    title: "Missed Call Text-Back | Studio Escrow",
    description:
      "Automatically text back missed callers so a ringing phone never becomes a lost patient.",
    status: "planned",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  schedulingBooking: {
    path: "/scheduling-booking",
    name: "Scheduling & Booking",
    title: "Scheduling & Booking | Studio Escrow",
    description:
      "Online booking, round-robin assignment, buffers, confirmations and reminders for a fuller schedule.",
    status: "planned",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  reputation: {
    path: "/reputation",
    name: "Reputation & Local SEO",
    title: "Reputation & Local SEO | Studio Escrow",
    description:
      "Request reviews and respond to feedback, with local SEO, directory sync and AI auto-posting from Studio Escrow.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  emailMarketing: {
    path: "/email-marketing",
    name: "Email Marketing",
    title: "Email Marketing | Studio Escrow",
    description:
      "Email campaigns, broadcasts and nurture sequences connected to your CRM and workflows.",
    status: "planned",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  websiteFunnelBuilder: {
    path: "/website-funnel-builder",
    name: "Websites & Funnels",
    title: "Websites & Funnels | Studio Escrow",
    description:
      "Build pages, funnels and custom-domain websites with forms, A/B tests, upsells and checkout flows.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  formsSurveysTriggers: {
    path: "/forms-surveys-triggers",
    name: "Forms, Surveys & Triggers",
    title: "Forms, Surveys & Triggers | Studio Escrow",
    description:
      "Capture structured answers with forms, surveys and quizzes, then use them in CRM records and workflows.",
    status: "planned",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  paymentsInvoicing: {
    path: "/payments-invoicing",
    name: "Payments & Invoicing",
    title: "Payments & Invoicing | Studio Escrow",
    description:
      "Send invoices, collect payments and track payment status connected to your CRM.",
    status: "planned",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  reportingAnalytics: {
    path: "/reporting-analytics",
    name: "Reporting & Analytics",
    title: "Reporting & Analytics | Studio Escrow",
    description:
      "Campaign activity, conversion tracking and pipeline visibility in reporting workflows and scoped dashboards.",
    status: "planned",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  callTracking: {
    path: "/call-tracking",
    name: "Call Tracking",
    title: "Call Tracking | Studio Escrow",
    description:
      "Call tracking and recording connected to your CRM contacts and workflows.",
    status: "planned",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  integrations: {
    path: "/integrations",
    name: "Integrations",
    title: "Integrations & Connections | Studio Escrow",
    description:
      "Studio Escrow connects natively with 50+ platforms and through Zapier, Make, and webhooks. Browse payment, social, CRM, and healthcare integrations.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },

  // ---- AI ----
  aiAgents: {
    path: "/ai-agents",
    name: "AI Agents",
    title: "AI Agents | Studio Escrow",
    description:
      "AI agents that triage, respond, resolve and escalate — handling repeatable conversations around the clock while your team stays in control.",
    status: "live",
    section: "AI",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  aiStudio: {
    path: "/ai-studio",
    name: "AI Studio",
    title: "AI Studio | Studio Escrow",
    description:
      "Explore Ask AI, no-code tools, business knowledge and connected agent workflows. See how AI Studio brings your CRM and automation together.",
    status: "live",
    section: "AI",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },

  // ---- Resources ----
  resources: {
    path: "/resources",
    name: "Resources",
    title: "Resources | Studio Escrow",
    description:
      "Guides, glossary, workflow templates and the Studio Escrow blog for healthcare practices.",
    status: "planned",
    section: "Resources",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  blog: {
    path: "/blog",
    name: "Blog",
    title: "Blog | Studio Escrow",
    description:
      "Healthcare marketing, automation and growth insights from the Studio Escrow team.",
    status: "planned",
    section: "Resources",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  glossary: {
    path: "/glossary",
    name: "Glossary",
    title: "Glossary | Studio Escrow",
    description:
      "Plain-language definitions for healthcare CRM, HIPAA and automation terms.",
    status: "planned",
    section: "Resources",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  templates: {
    path: "/templates",
    name: "Workflow Templates",
    title: "Workflow Templates | Studio Escrow",
    description:
      "Copyable, ready-to-install workflow templates for patient nurture, reviews and reactivation.",
    status: "planned",
    section: "Resources",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },

  // ---- Existing pages kept live (already built — never delete). ----
  mortgageSuite: {
    path: "/mortgage-suite",
    name: "Mortgage Suite",
    title: "Mortgage Suite | Studio Escrow",
    description:
      "Connect lead capture, CRM, AI-assisted response, long-term nurture and referral follow-up with a done-for-you Mortgage Suite.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  realEstateSuite: {
    path: "/real-estate-suite",
    name: "Real Estate Suite",
    title: "Real Estate Suite | Studio Escrow",
    description:
      "Connect buyer and seller leads, real estate CRM, AI-assisted follow-up, listing campaigns and past-client referrals in one done-for-you workspace.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  caseStudies: {
    path: "/case-studies",
    name: "Case Studies",
    title: "Case Studies | Studio Escrow",
    description:
      "Case studies from businesses running on Studio Escrow. New stories are being prepared and will be published here.",
    status: "live",
    section: "Resources",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  doItForYou: {
    path: "/do-it-for-you",
    name: "Do It For You",
    title: "Do It For You | Studio Escrow",
    description:
      "Done-for-you Studio Escrow implementation: branding, website, CRM setup, lead-source connections, AI agent setup and workflow builds.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  knowledgeBase: {
    path: "/knowledge-base",
    name: "Knowledge Base",
    title: "Knowledge Base | Studio Escrow",
    description:
      "Studio Escrow help center. Guides for getting started, CRM and pipelines, communications, automations, AI tools and the Medical Suite.",
    status: "live",
    section: "Resources",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  enterprisePricing: {
    path: "/enterprise-pricing",
    name: "Enterprise Pricing",
    title: "Enterprise Pricing | Studio Escrow",
    description:
      "Custom Studio Escrow pricing for larger teams and multi-location groups, with custom integrations, portals and dedicated onboarding.",
    status: "live",
    section: "Core",
    lane: "custom",
    source: "app",
    lastModified: TODAY,
  },
  calculator: {
    path: "/calculator",
    name: "Savings Calculator",
    title: "Savings Calculator | Studio Escrow",
    description:
      "Estimate what consolidating your tools into Studio Escrow could look like, based entirely on the figures you enter.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  compare: {
    path: "/compare",
    name: "Compare",
    title: "Compare | Studio Escrow",
    description:
      "A plain-language look at running your business on Studio Escrow versus using separate, disconnected tools.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  privacy: {
    path: "/privacy",
    name: "Privacy Policy",
    title: "Privacy Policy | Studio Escrow",
    description: "The Studio Escrow privacy policy.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  terms: {
    path: "/terms",
    name: "Terms of Service",
    title: "Terms of Service | Studio Escrow",
    description: "The Studio Escrow terms of service.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  agenciesConsultants: {
    path: "/agencies-consultants",
    name: "Agencies & Consultants",
    title: "Agencies & Consultants | Studio Escrow",
    description:
      "Automate lead generation, sell high-ticket courses, and manage your consulting pipeline all from one powerful platform.",
    status: "live",
    section: "Platform",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  patientPortalsPage: {
    path: "/patient-portals",
    name: "Custom Patient Portals",
    title: "Custom Patient Portals & EMR | Studio Escrow",
    description:
      "Custom EMR systems, authenticated patient portals, encrypted cloud storage and HIPAA-ready workflows — built around your practice, with at-home diagnostic integrations.",
    status: "live",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
} as const satisfies Record<string, SiteRoute>;
