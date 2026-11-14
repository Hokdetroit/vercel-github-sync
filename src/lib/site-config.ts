/**
 * Single source of truth for site-wide, non-route configuration:
 * organization identity, social links, lanes, and the plan catalog.
 *
 * Every price on the site is read from here. Never hard-code a price in a page.
 * Locked business facts (the ONLY facts you may state about plans):
 *  - Business: $197/month. Not for patient information. No BAA.
 *  - Medical Suite: starting at $597/month per location. Signed BAA.
 *  - Custom Pricing Package: no public price, built by consultation.
 * There is no $97 plan, no Growth plan, no Scale plan, and no free trial.
 */

export const SITE_URL = "https://studioescrowhealth.com";
export const MAIN_SITE_URL = "https://studioescrow.cloud";
export const SITE_NAME = "Studio Escrow Health";
export const SITE_LOGO = "/icon.svg";

/** Social / utility links already present in the footer. No public phone number. */
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/roveia-health/",
  contact: "/contact",
  login: "https://the.studioescrow.cloud/",
} as const;

export const LANES = ["medical", "workforce", "custom", "general"] as const;
export type Lane = (typeof LANES)[number];

export type PlanId = "business" | "medical" | "custom";

export interface Plan {
  id: PlanId;
  name: string;
  /** Full display label, e.g. "$197 / month" or "Starting at $597 per month per location". */
  label: string;
  /** Numeric monthly price in USD, or null when there is no public price. */
  price: number | null;
  /** Unit shown after a numeric price. */
  unit: string;
  /** Per-location pricing. */
  perLocation?: boolean;
  /** Short label for comparison tables and compact cards. */
  short: string;
  tagline: string;
  audience: string;
  features: string[];
  cta: { label: string; href: string };
}

export const PLANS: Record<PlanId, Plan> = {
  business: {
    id: "business",
    name: "Business",
    label: "$197 / month",
    price: 197,
    unit: "/ month",
    short: "$197 / mo",
    tagline: "The connected foundation",
    audience:
      "For teams replacing a stack of disconnected tools with one connected platform. Not for patient information; no BAA.",
    features: [
      "CRM and contact management",
      "Two-way messaging (SMS and email)",
      "Scheduling, calendars and reminders",
      "Funnels, websites and forms",
      "Workflows and automations",
      "Memberships",
      "Reputation tools",
      "AI Studio with Claude",
    ],
    cta: { label: "Start with Business", href: "/schedule-demo?lane=general" },
  },
  medical: {
    id: "medical",
    name: "Medical Suite",
    label: "Starting at $597 per month per location",
    price: 597,
    unit: "/ location / month",
    perLocation: true,
    short: "$597 / loc",
    tagline: "HIPAA-ready practice growth",
    audience: "For clinics, med spas and multi-location practices.",
    features: [
      "Everything in the Business plan",
      "HIPAA-ready environment with a signed BAA",
      "Patient CRM and referral tracking",
      "AI medical receptionist",
      "Patient portals",
      "Lab report AI",
      "HIPAA dashboard",
      "EMR integrations scoped to your practice",
      "The full Workforce suite",
    ],
    cta: { label: "Explore Medical Suite", href: "/medical-suite" },
  },
  custom: {
    id: "custom",
    name: "Custom Pricing Package",
    label: "Custom pricing",
    price: null,
    unit: "",
    short: "Custom",
    tagline: "Built by consultation",
    audience:
      "For custom clinical charting, custom patient portals, multi-location rollouts, data migration and done-for-you setup.",
    features: [
      "Everything in the Medical Suite",
      "Custom clinical charting built to your practice's specifications",
      "Custom patient portals",
      "Multi-location rollouts",
      "Data migration",
      "EMR and EHR integrations",
      "Done-for-you setup",
    ],
    cta: { label: "Talk to us", href: "/schedule-demo?lane=custom" },
  },
};

export const PLAN_LIST: Plan[] = [PLANS.business, PLANS.medical, PLANS.custom];

/** Exact sentence required wherever HIPAA is discussed. */
export const HIPAA_RESPONSIBILITY =
  "Your practice remains responsible for its own HIPAA compliance program.";
