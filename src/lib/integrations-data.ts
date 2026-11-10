export interface IntegrationTool {
  name: string;
  category: string;
  desc: string;
  type: "native" | "zapier" | "api";
  icon?: string;
}

export const INTEGRATION_CATEGORIES = [
  "All",
  "Payments",
  "Social Media",
  "Communication",
  "Email",
  "Calendar",
  "CRM",
  "E-commerce",
  "Accounting",
  "AI Tools",
  "Video",
  "Developer",
  "Real Estate",
  "Healthcare",
] as const;

export const INTEGRATION_DIRECTORY: IntegrationTool[] = [
  // Payments
  {
    name: "Stripe",
    category: "Payments",
    desc: "Primary payment gateway",
    type: "native",
    icon: "/assets/integrations/stripe.svg",
  },
  { name: "PayPal", category: "Payments", desc: "Payments", type: "native" },
  { name: "Square", category: "Payments", desc: "POS + payments", type: "native" },
  { name: "Authorize.net", category: "Payments", desc: "Payment processing", type: "native" },
  { name: "NMI", category: "Payments", desc: "Payment gateway", type: "native" },
  { name: "Razorpay", category: "Payments", desc: "Payments (global)", type: "zapier" },
  { name: "Klarna", category: "Payments", desc: "Buy now pay later", type: "zapier" },
  { name: "Venmo", category: "Payments", desc: "Payments", type: "zapier" },

  // Social Media
  {
    name: "Facebook / Meta",
    category: "Social Media",
    desc: "Ads + lead forms",
    type: "native",
    icon: "/assets/integrations/meta.svg",
  },
  {
    name: "Instagram",
    category: "Social Media",
    desc: "DMs + social scheduling",
    type: "native",
    icon: "/assets/integrations/instagram.svg",
  },
  {
    name: "Google Business",
    category: "Social Media",
    desc: "Reviews + local SEO",
    type: "native",
    icon: "/assets/integrations/google.svg",
  },
  {
    name: "TikTok",
    category: "Social Media",
    desc: "Lead forms + scheduling",
    type: "native",
    icon: "/assets/integrations/tiktok.svg",
  },
  {
    name: "LinkedIn",
    category: "Social Media",
    desc: "Lead gen ads",
    type: "native",
    icon: "/assets/integrations/linkedin.svg",
  },
  {
    name: "Google Ads",
    category: "Social Media",
    desc: "Paid search",
    type: "native",
    icon: "/assets/integrations/google-ads.svg",
  },
  { name: "Pinterest", category: "Social Media", desc: "Social scheduling", type: "zapier" },
  {
    name: "YouTube",
    category: "Social Media",
    desc: "Video + content",
    type: "native",
    icon: "/assets/integrations/youtube.svg",
  },
  { name: "Twitter / X", category: "Social Media", desc: "Social scheduling", type: "zapier" },

  // Communication
  {
    name: "Twilio",
    category: "Communication",
    desc: "SMS + voice (primary)",
    type: "native",
    icon: "/assets/integrations/sms.svg",
  },
  { name: "Mailgun", category: "Communication", desc: "Email delivery", type: "native" },
  { name: "SendGrid", category: "Communication", desc: "Email delivery", type: "native" },
  {
    name: "Slack",
    category: "Communication",
    desc: "Team notifications",
    type: "native",
    icon: "/assets/integrations/slack.svg",
  },
  {
    name: "Gmail",
    category: "Communication",
    desc: "Email inbox",
    type: "native",
    icon: "/assets/integrations/google.svg",
  },
  { name: "Outlook", category: "Communication", desc: "Email inbox", type: "native" },
  {
    name: "iMessage / SMS",
    category: "Communication",
    desc: "Direct SMS via CRM",
    type: "native",
    icon: "/assets/integrations/sms.svg",
  },
  { name: "WhatsApp", category: "Communication", desc: "Messaging", type: "native" },
  {
    name: "RingCentral",
    category: "Communication",
    desc: "Phone + SMS",
    type: "zapier",
    icon: "/assets/integrations/ringcentral.png",
  },

  // Email
  {
    name: "Mailchimp",
    category: "Email",
    desc: "Email marketing",
    type: "native",
    icon: "/assets/integrations/mailchimp.svg",
  },
  { name: "Klaviyo", category: "Email", desc: "Email + SMS marketing", type: "native" },
  { name: "ActiveCampaign", category: "Email", desc: "Email automation", type: "zapier" },
  { name: "Constant Contact", category: "Email", desc: "Email marketing", type: "zapier" },
  { name: "ConvertKit", category: "Email", desc: "Creator email", type: "zapier" },

  // Calendar
  {
    name: "Google Calendar",
    category: "Calendar",
    desc: "Calendar sync",
    type: "native",
    icon: "/assets/integrations/google-calendar.svg",
  },
  { name: "Outlook Calendar", category: "Calendar", desc: "Calendar sync", type: "native" },
  { name: "Calendly", category: "Calendar", desc: "Scheduling", type: "zapier" },
  { name: "Acuity Scheduling", category: "Calendar", desc: "Appointment booking", type: "zapier" },

  // CRM
  {
    name: "HubSpot",
    category: "CRM",
    desc: "CRM sync",
    type: "native",
    icon: "/assets/integrations/hubspot.svg",
  },
  {
    name: "Salesforce",
    category: "CRM",
    desc: "Enterprise CRM",
    type: "native",
    icon: "/assets/integrations/salesforce.svg",
  },
  { name: "Pipedrive", category: "CRM", desc: "Sales CRM", type: "zapier" },
  { name: "Zoho CRM", category: "CRM", desc: "CRM", type: "zapier" },
  {
    name: "Notion",
    category: "CRM",
    desc: "Workspace",
    type: "zapier",
    icon: "/assets/integrations/notion.svg",
  },

  // E-commerce
  {
    name: "Shopify",
    category: "E-commerce",
    desc: "E-commerce",
    type: "native",
    icon: "/assets/integrations/shopify.svg",
  },
  { name: "WooCommerce", category: "E-commerce", desc: "WordPress e-commerce", type: "native" },
  { name: "ClickFunnels", category: "E-commerce", desc: "Sales funnels", type: "native" },

  // Accounting
  {
    name: "QuickBooks",
    category: "Accounting",
    desc: "Accounting",
    type: "native",
    icon: "/assets/integrations/quickbooks.svg",
  },
  { name: "Xero", category: "Accounting", desc: "Accounting", type: "zapier" },
  { name: "FreshBooks", category: "Accounting", desc: "Invoicing + accounting", type: "zapier" },

  // AI Tools
  {
    name: "Zapier",
    category: "AI Tools",
    desc: "6,000+ app connector",
    type: "native",
    icon: "/assets/integrations/zapier.svg",
  },
  { name: "Make", category: "AI Tools", desc: "Visual automation", type: "native" },
  {
    name: "ChatGPT / OpenAI",
    category: "AI Tools",
    desc: "AI writing + agents",
    type: "native",
    icon: "/assets/integrations/openai.svg",
  },
  {
    name: "Anthropic Claude",
    category: "AI Tools",
    desc: "AI assistant",
    type: "native",
    icon: "/assets/integrations/claude.svg",
  },
  {
    name: "OpenClaw",
    category: "AI Tools",
    desc: "Custom AI execution",
    type: "native",
    icon: "/assets/integrations/openclaw.svg",
  },

  // Real Estate & Mortgage
  {
    name: "Zillow Premier Agent",
    category: "Real Estate",
    desc: "Zillow leads",
    type: "native",
    icon: "/assets/integrations/zillow.svg",
  },
  {
    name: "Follow Up Boss",
    category: "Real Estate",
    desc: "Real estate CRM",
    type: "zapier",
    icon: "/assets/integrations/followupboss.png",
  },
  {
    name: "Bonzo",
    category: "Real Estate",
    desc: "Mortgage CRM",
    type: "zapier",
    icon: "/assets/integrations/bonzo.png",
  },
  {
    name: "LendingPad",
    category: "Real Estate",
    desc: "LOS integration",
    type: "zapier",
    icon: "/assets/integrations/lendingpad.png",
  },

  // Healthcare
  {
    name: "Epic Systems",
    category: "Healthcare",
    desc: "EHR / EMR",
    type: "api",
    icon: "/public/medical-suite/integrations/00.png",
  },
  {
    name: "athenahealth",
    category: "Healthcare",
    desc: "EHR / Practice mgmt",
    type: "api",
    icon: "/public/medical-suite/integrations/01.png",
  },
  {
    name: "DrChrono",
    category: "Healthcare",
    desc: "EHR / Patient portal",
    type: "api",
    icon: "/public/medical-suite/integrations/04.png",
  },
  {
    name: "Labcorp",
    category: "Healthcare",
    desc: "Lab diagnostics",
    type: "api",
    icon: "/public/medical-suite/integrations/13.png",
  },
  {
    name: "Fullscript",
    category: "Healthcare",
    desc: "E-prescribing + supplements",
    type: "api",
    icon: "/public/medical-suite/integrations/15.png",
  },
  {
    name: "NexHealth",
    category: "Healthcare",
    desc: "Patient experience",
    type: "api",
    icon: "/public/medical-suite/integrations/16.png",
  },
];

export const HEALTHCARE_CATEGORIES = [
  {
    name: "Electronic Health Records (EHR / EMR)",
    count: 12,
    items: [
      "Epic",
      "athenahealth",
      "Oracle Health (Cerner)",
      "AdvancedMD",
      "DrChrono",
      "eClinicalWorks",
      "NextGen Healthcare",
      "Tebra / Kareo",
      "ModMed",
      "Healthie",
      "OpenEMR",
      "Practice Fusion",
    ],
  },
  {
    name: "Dental & Oral Surgery",
    count: 5,
    items: ["Dentrix", "Dentrix Ascend", "Open Dental", "Eaglesoft", "Curve Dental"],
  },
  {
    name: "Patient Experience",
    count: 5,
    items: ["NexHealth", "Zocdoc", "Phreesia", "IntakeQ / PracticeQ", "Spruce Health"],
  },
  {
    name: "Laboratory & Diagnostics",
    count: 3,
    items: ["Labcorp", "Quest Diagnostics", "Fullscript Labs"],
  },
  { name: "Insurance & Billing", count: 4, items: ["Availity", "Office Ally", "Optum", "Waystar"] },
  { name: "Prescription & Pharmacy", count: 2, items: ["DoseSpot", "Fullscript"] },
  {
    name: "Communication & Telehealth",
    count: 4,
    items: ["Zoom", "Google Workspace", "Microsoft 365", "Twilio"],
  },
];
