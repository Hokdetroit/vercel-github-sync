const SITE_URL = "https://studioescrowhealth.com";
const MAIN_SITE_URL = "https://studioescrow.cloud";
const SITE_NAME = "Studio Escrow Health";
const SITE_LOGO = "/icon.svg";
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;
const PARENT_ORG_ID = `${MAIN_SITE_URL}/#organization`;
const ORG_DESCRIPTION =
  "Studio Escrow Health is an all-in-one CRM, patient engagement and marketing platform for healthcare practices, with custom clinical charting, team workforce tools, HIPAA-ready messaging and a signed BAA.";
const logoUrl = SITE_LOGO.startsWith("http") ? SITE_LOGO : `${SITE_URL}${SITE_LOGO}`;

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: logoUrl,
  description: ORG_DESCRIPTION,
  sameAs: ["https://www.linkedin.com/company/roveia-health/"],
  parentOrganization: {
    "@type": "Organization",
    "@id": PARENT_ORG_ID,
    name: "Studio Escrow",
    url: MAIN_SITE_URL,
  },
};
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  publisher: { "@id": ORG_ID },
};
const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_ID,
  name: SITE_NAME,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  publisher: { "@id": ORG_ID },
  offers: [
    { "@type": "Offer", name: "Business", price: 197, priceCurrency: "USD", url: `${SITE_URL}/pricing` },
    { "@type": "Offer", name: "Medical Suite", price: 597, priceCurrency: "USD", description: "Starting price per location per month", url: `${SITE_URL}/pricing` },
  ],
};
const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/`,
  name: "Home",
  description:
    "Run your CRM, marketing, communications, workflows, and AI in one connected platform for healthcare practices.",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  dateModified: "2026-11-14",
};

const scripts = [org, website, software, webPage]
  .map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`)
  .join("");
process.stdout.write(scripts);
