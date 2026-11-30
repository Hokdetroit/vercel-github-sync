/**
 * Single source of truth for site-wide, non-route configuration:
 * organization identity, social links, lanes, and the plan catalog.
 *
 * Every price on the site is read from here. Never hard-code a price in a page.
 *
 * Locked business facts (the ONLY facts you may state about plans):
 *  - HIPAA Suite: $697/month. HIPAA-ready CRM, patient messaging, AI
 *    receptionist, scheduling, reviews and team tools in one platform, with a
 *    signed Business Associate Agreement (BAA).
 * There is no $97 plan, no Growth plan, no Scale plan, no Business plan, no
 * Medical Suite plan, no Custom Pricing Package, and no free trial. We sell
 * ONE offer only: the HIPAA Suite at $697/month.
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

export type PlanId = "hipaaSuite";

export interface Plan {
  id: PlanId;
  name: string;
  /** Full display label, e.g. "$697 / month". */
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
  hipaaSuite: {
    id: "hipaaSuite",
    name: "HIPAA Suite",
    label: "$697 / month",
    price: 697,
    unit: "/ month",
    short: "$697 / mo",
    tagline:
      "HIPAA-ready CRM, patient messaging, AI receptionist, scheduling, reviews and team tools in one platform, with a signed BAA",
    audience:
      "For healthcare practices that want one HIPAA-ready platform with a signed Business Associate Agreement. One offer, one platform, one monthly price.",
    features: [
      "HIPAA-ready CRM and patient records",
      "Two-way patient messaging (SMS and email)",
      "AI medical receptionist",
      "Scheduling, calendars and reminders",
      "Reviews and reputation tools",
      "Patient portals and lab report AI",
      "Team workforce tools in the same covered environment",
      "AI Studio with Claude",
      "Signed Business Associate Agreement (BAA)",
    ],
    cta: { label: "Book a demo", href: "/schedule-demo?lane=medical" },
  },
};

export const PLAN_LIST: Plan[] = [PLANS.hipaaSuite];

/** Exact sentence required wherever HIPAA is discussed. */
export const HIPAA_RESPONSIBILITY =
  "Your practice remains responsible for its own HIPAA compliance program.";
