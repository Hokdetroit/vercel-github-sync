/**
 * Structured-data (JSON-LD) builders for Studio Escrow Health.
 *
 * Every value is read from the site config. The site graph (Organization,
 * WebSite, SoftwareApplication) is shared across every page; per-page nodes
 * (WebPage, Service, FAQPage) are built by the caller.
 *
 * Rules: every value must also appear visibly on the same page. Never add
 * AggregateRating, Review, telephone or email.
 */
import {
  SITE_URL,
  MAIN_SITE_URL,
  SITE_NAME,
  SITE_LOGO,
  SOCIAL_LINKS,
  PLANS,
} from "./site-config";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;
const PARENT_ORG_ID = `${MAIN_SITE_URL}/#organization`;

const ORG_DESCRIPTION =
  "Studio Escrow Health is an all-in-one CRM, patient engagement and marketing platform for healthcare practices, with custom clinical charting, team workforce tools, HIPAA-ready messaging and a signed BAA.";

function logoUrl(): string {
  return SITE_LOGO.startsWith("http") ? SITE_LOGO : `${SITE_URL}${SITE_LOGO}`;
}

/** sameAs from the social links in config (external profiles only). */
function sameAs(): string[] {
  const out: string[] = [];
  if (SOCIAL_LINKS.linkedin) out.push(SOCIAL_LINKS.linkedin);
  return out;
}

/** Organization node (with parentOrganization). */
export function organizationNode() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: logoUrl(),
    description: ORG_DESCRIPTION,
    sameAs: sameAs(),
    parentOrganization: {
      "@type": "Organization",
      "@id": PARENT_ORG_ID,
      name: "Studio Escrow",
      url: MAIN_SITE_URL,
    },
  };
}

/** WebSite node. */
export function websiteNode() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    publisher: { "@id": ORG_ID },
  };
}

/** SoftwareApplication node with Business + Medical Suite offers (config prices). */
export function softwareNode() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: SITE_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    publisher: { "@id": ORG_ID },
    offers: [
      {
        "@type": "Offer",
        name: PLANS.business.name,
        price: PLANS.business.price,
        priceCurrency: "USD",
        url: `${SITE_URL}/pricing`,
      },
      {
        "@type": "Offer",
        name: PLANS.medical.name,
        price: PLANS.medical.price,
        priceCurrency: "USD",
        description: "Starting price per location per month",
        url: `${SITE_URL}/pricing`,
      },
    ],
  };
}

/** The full shared site graph — Organization, WebSite, SoftwareApplication. */
export function siteGraph(): object[] {
  return [organizationNode(), websiteNode(), softwareNode()];
}

export const GRAPH_IDS = { ORG_ID, WEBSITE_ID, SOFTWARE_ID };

/**
 * Per-page WebPage node. `type` defaults to WebPage but can be overridden
 * (AboutPage, ContactPage, FAQPage). `dateModified` must match the visible
 * "Last updated" line.
 */
export function webPageNode(opts: {
  path: string;
  name: string;
  description: string;
  dateModified: string;
  type?: string;
}) {
  const url =
    opts.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    dateModified: opts.dateModified,
  };
}

/** Service node for /medical-suite. */
export function medicalServiceNode(dateModified: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Studio Escrow Health Medical Suite",
    serviceType: "Healthcare practice CRM and patient communication",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "US" },
    offers: {
      "@type": "Offer",
      name: "Medical Suite",
      price: PLANS.medical.price,
      priceCurrency: "USD",
      description: "Starting at $597 per month per location",
      url: `${SITE_URL}/medical-suite`,
    },
    dateModified,
  };
}

/** FAQPage node from a visible FAQ array (word for word). */
export function faqPageNode(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** BreadcrumbList node from a trail of {name, url}. */
export function breadcrumbListNode(
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}
