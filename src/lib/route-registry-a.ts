/**
 * Route registry data — Core, Medical Suite, Specialties and Workforce entries.
 * Imported by route-registry.ts. Do not import this directly from components.
 */
import type { Lane } from "./site-config";

export type RouteStatus = "live" | "planned";
export type Section = "Core" | "Medical Suite" | "Workforce" | "Platform" | "AI" | "Resources";

export interface SiteRoute {
  path: string;
  name: string;
  title: string;
  description: string;
  status: RouteStatus;
  section: Section;
  lane: Lane;
  source: "mirror" | "app";
  mirrorFile?: string;
  lastModified: string;
}

const TODAY = "2026-11-14";

export const routeRegistryPartA = {
  // ---- Core ----
  home: {
    path: "/",
    name: "Home",
    title: "Studio Escrow Health: HIPAA Suite — CRM, AI & Charting for Healthcare",
    description:
      "One HIPAA-ready platform for medical practices: CRM, patient messaging, AI receptionist, scheduling, reviews, patient portals, custom charting and team tools with a signed BAA. $697/month.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "mirror",
    mirrorFile: "index",
    lastModified: TODAY,
  },
  pricing: {
    path: "/pricing",
    name: "Pricing",
    title: "Pricing | Studio Escrow Health",
    description:
      "One offer, one platform: the HIPAA Suite at $697/month — HIPAA-ready CRM, patient messaging, AI receptionist, scheduling, reviews, patient portals, custom charting and team tools, with a signed BAA.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  scheduleDemo: {
    path: "/schedule-demo",
    name: "Book a Demo",
    title: "Book a Demo | Studio Escrow Health",
    description:
      "Book a Studio Escrow demo. Tell us about your practice and the tools you use today, and we will walk you through the right setup.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  about: {
    path: "/about",
    name: "About",
    title: "About | Studio Escrow Health",
    description:
      "Studio Escrow is a connected business operating system for CRM, AI agents, automation, workforce operations, websites and healthcare systems.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  contact: {
    path: "/contact",
    name: "Contact",
    title: "Contact | Studio Escrow Health",
    description:
      "Get in touch with the Studio Escrow team with questions about the platform, plans, or getting set up.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  faq: {
    path: "/faq",
    name: "FAQ",
    title: "FAQ | Studio Escrow Health",
    description:
      "Answers to common questions about Studio Escrow pricing, the platform, AI tools, the Medical Suite, and getting started.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },
  complianceSecurity: {
    path: "/compliance-security",
    name: "Compliance and Security",
    title: "Compliance and Security | Studio Escrow Health",
    description:
      "How Studio Escrow approaches data protection and access controls, plus the HIPAA-ready Medical Suite with a Business Associate Agreement available.",
    status: "live",
    section: "Core",
    lane: "general",
    source: "app",
    lastModified: TODAY,
  },

  // ---- Medical Suite ----
  medicalSuite: {
    path: "/medical-suite",
    name: "Medical Suite",
    title: "Medical Suite | Studio Escrow Health",
    description:
      "The HIPAA Suite brings patient CRM, AI receptionist, scheduling, patient portals, lab report AI, custom charting and team tools into one HIPAA-ready platform with a signed BAA — $697/month.",
    status: "live",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  patientCrm: {
    path: "/medical-suite/patient-crm",
    name: "Patient CRM",
    title: "Patient CRM | Studio Escrow Health",
    description:
      "A HIPAA-ready patient CRM with referral tracking, timelines and pipelines for healthcare practices.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  aiReceptionist: {
    path: "/medical-suite/ai-receptionist",
    name: "AI Medical Receptionist",
    title: "AI Medical Receptionist | Studio Escrow Health",
    description:
      "An AI medical receptionist that answers, triages, schedules and escalates — with staff review in the loop.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  patientPortals: {
    path: "/medical-suite/patient-portals",
    name: "Patient Portals",
    title: "Custom Patient Portals & EMR | Studio Escrow Health",
    description:
      "Custom EMR systems, authenticated patient portals, encrypted cloud storage and HIPAA-ready workflows — built around your practice.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  labProcessing: {
    path: "/medical-suite/lab-processing",
    name: "Lab Report AI",
    title: "Lab Report AI | Studio Escrow Health",
    description:
      "AI lab report extraction with staff review before anything is saved to a patient record.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  customEmr: {
    path: "/medical-suite/custom-emr",
    name: "Custom Clinical Charting",
    title: "Custom Clinical Charting | Studio Escrow Health",
    description:
      "Clinical charting custom built to your practice's specifications, with pre-built templates available to start from.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  hipaaDashboard: {
    path: "/medical-suite/hipaa-dashboard",
    name: "HIPAA Dashboard",
    title: "HIPAA Dashboard | Studio Escrow Health",
    description:
      "A HIPAA dashboard for access, audit and controls across your practice's HIPAA-ready environment.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  medicalIntegrations: {
    path: "/medical-suite/integrations",
    name: "Medical Integrations",
    title: "Medical Integrations | Studio Escrow Health",
    description:
      "Studio Escrow works alongside your EMR or EHR through API, FHIR, HL7, webhooks and Zapier where your EMR supports them.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },

  // ---- Specialties (section: Medical Suite) ----
  medicalWellness: {
    path: "/medical-wellness",
    name: "Medical & Wellness",
    title: "Medical & Wellness | Studio Escrow Health",
    description:
      "Studio Escrow for medical and wellness practices — patient CRM, AI receptionist, scheduling and HIPAA-ready communications.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  medicalSpas: {
    path: "/medical-spas",
    name: "Medical Spas",
    title: "Medical Spas | Studio Escrow Health",
    description:
      "Studio Escrow for medical spas — consultations, memberships, patient follow-up and HIPAA-ready workflows.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  cosmeticSurgery: {
    path: "/cosmetic-surgery",
    name: "Cosmetic Surgery",
    title: "Cosmetic Surgery | Studio Escrow Health",
    description:
      "Studio Escrow for cosmetic surgery practices — consult scheduling, patient journeys and HIPAA-ready communications.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  hormoneClinics: {
    path: "/hormone-clinics",
    name: "Hormone Clinics",
    title: "Hormone Clinics | Studio Escrow Health",
    description:
      "Studio Escrow for hormone and TRT clinics — lab workflows, patient follow-up and HIPAA-ready communications.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },
  mensHealth: {
    path: "/mens-health",
    name: "Men's Health",
    title: "Men's Health | Studio Escrow Health",
    description:
      "Studio Escrow for men's health practices — patient CRM, AI receptionist and HIPAA-ready workflows.",
    status: "planned",
    section: "Medical Suite",
    lane: "medical",
    source: "app",
    lastModified: TODAY,
  },

  // ---- Workforce ----
  workforce: {
    path: "/workforce",
    name: "Workforce",
    title: "Workforce | Studio Escrow Health",
    description:
      "Run your team inside the same HIPAA-ready environment — admin overview, projects, SOPs, inventory, schedules and Clockwise time tracking.",
    status: "planned",
    section: "Workforce",
    lane: "workforce",
    source: "app",
    lastModified: TODAY,
  },
  clockwise: {
    path: "/workforce/clockwise",
    name: "Clockwise",
    title: "Clockwise | Studio Escrow Health",
    description:
      "Clockwise clock in and out, timesheets, schedules, time off and payroll preparation with CSV export.",
    status: "planned",
    section: "Workforce",
    lane: "workforce",
    source: "app",
    lastModified: TODAY,
  },
  workforceKnowledge: {
    path: "/workforce/knowledge",
    name: "Knowledge & SOPs",
    title: "Knowledge & SOPs | Studio Escrow Health",
    description:
      "SOPs and resources with review and acknowledgment tracking for your practice team.",
    status: "planned",
    section: "Workforce",
    lane: "workforce",
    source: "app",
    lastModified: TODAY,
  },
  workforceOperations: {
    path: "/workforce/operations",
    name: "Operations",
    title: "Operations | Studio Escrow Health",
    description:
      "Whiteboards, projects, notes and tasks, inventory and assets, and admin settings and permissions.",
    status: "planned",
    section: "Workforce",
    lane: "workforce",
    source: "app",
    lastModified: TODAY,
  },
  workforceProjects: {
    path: "/workforce/projects",
    name: "Projects",
    title: "Projects | Studio Escrow Health",
    description: "Projects, notes and tasks connected to your CRM contacts and team.",
    status: "planned",
    section: "Workforce",
    lane: "workforce",
    source: "app",
    lastModified: TODAY,
  },
  brandLab: {
    path: "/workforce/brand-lab",
    name: "Brand Lab",
    title: "Brand Lab | Studio Escrow Health",
    description:
      "Brand Lab for consistent branding across your websites, funnels and patient communications.",
    status: "planned",
    section: "Workforce",
    lane: "workforce",
    source: "app",
    lastModified: TODAY,
  },
} as const satisfies Record<string, SiteRoute>;
