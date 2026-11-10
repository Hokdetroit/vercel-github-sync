export interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  logoColor: string;
  logoInitials: string;
  blurb: string;
  location: string;
  teamSize: string;
  timeline: string;
  challenge: string;
  solution: string[];
  results: { label: string; value: string; delta: string; positive: boolean }[];
  /** Monthly revenue trend (in $k) — before & after onboarding. */
  revenueSeries: { month: string; before: number; after: number }[];
  /** Lead source mix before vs after (percent). */
  leadMix: { source: string; before: number; after: number }[];
  /** Workflow automation coverage over weeks (percent). */
  automationSeries: { week: string; coverage: number }[];
  /** Response time reduction (minutes). */
  responseSeries: { stage: string; manual: number; automated: number }[];
  quote: { text: string; author: string; role: string };
  tags: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "northwind-medical",
    company: "Northwind Medical Group",
    industry: "Telehealth & Primary Care",
    logoColor: "#2e6e47",
    logoInitials: "NM",
    blurb:
      "A 14-location telehealth practice that consolidated five disconnected tools into one AI-driven patient acquisition engine.",
    location: "Austin, TX",
    teamSize: "120 employees",
    timeline: "6 months",
    challenge:
      "Northwind was losing 41% of inbound patient inquiries to slow follow-up. Leads from Google Ads, Meta, and their intake form sat in three separate inboxes, and the front desk couldn't answer after-hours calls. Patient acquisition cost had climbed to $214 per booked appointment.",
    solution: [
      "Deployed the AI Receptionist to answer 100% of inbound calls 24/7 and qualify patients in real time.",
      "Unified every lead source — Google Ads, Meta, web forms, and phone — into a single CRM pipeline with instant round-robin assignment.",
      "Built a 9-step automated nurture sequence across SMS and email that re-engaged no-shows and cold leads.",
      "Connected their EHR (athenahealth) so booked appointments synced back to clinical records automatically.",
    ],
    results: [
      { label: "Patient acquisition cost", value: "$87", delta: "−59%", positive: true },
      { label: "Inbound lead response time", value: "11 sec", delta: "−97%", positive: true },
      { label: "Booked appointments / mo", value: "2,840", delta: "+312%", positive: true },
      { label: "Show-up rate", value: "91%", delta: "+23 pts", positive: true },
    ],
    revenueSeries: [
      { month: "M1", before: 180, after: 180 },
      { month: "M2", before: 175, after: 240 },
      { month: "M3", before: 190, after: 360 },
      { month: "M4", before: 185, after: 520 },
      { month: "M5", before: 200, after: 740 },
      { month: "M6", before: 195, after: 980 },
      { month: "M7", before: 205, after: 1240 },
      { month: "M8", before: 198, after: 1580 },
    ],
    leadMix: [
      { source: "Google Ads", before: 38, after: 22 },
      { source: "Meta Ads", before: 24, after: 18 },
      { source: "Organic / SEO", before: 12, after: 31 },
      { source: "Referrals", before: 16, after: 21 },
      { source: "Direct / Repeat", before: 10, after: 8 },
    ],
    automationSeries: [
      { week: "W1", coverage: 12 },
      { week: "W2", coverage: 28 },
      { week: "W3", coverage: 44 },
      { week: "W4", coverage: 61 },
      { week: "W5", coverage: 73 },
      { week: "W6", coverage: 84 },
      { week: "W7", coverage: 91 },
      { week: "W8", coverage: 96 },
    ],
    responseSeries: [
      { stage: "Inbound call", manual: 240, automated: 11 },
      { stage: "Web form", manual: 180, automated: 9 },
      { stage: "SMS reply", manual: 95, automated: 7 },
      { stage: "Follow-up", manual: 1440, automated: 14 },
    ],
    quote: {
      text: "We went from losing nearly half our inquiries to booking them in under a minute. Studio Escrow didn't just fix our follow-up — it rebuilt our entire patient funnel.",
      author: "Dr. Elena Marsh",
      role: "Chief Medical Officer, Northwind Medical Group",
    },
    tags: ["Telehealth", "AI Receptionist", "EHR Sync", "Lead Routing"],
  },
  {
    id: "summit-mortgage",
    company: "Summit Home Lending",
    industry: "Mortgage & Refinance",
    logoColor: "#317ea6",
    logoInitials: "SH",
    blurb:
      "A regional mortgage broker that turned a 9-month nurture cycle into a 6-week close with automated long-term follow-up.",
    location: "Denver, CO",
    teamSize: "48 employees",
    timeline: "4 months",
    challenge:
      "Summit's loan officers were managing leads in spreadsheets. Refi leads that didn't close in 30 days went cold, and the team had no way to re-engage past applicants when rates dropped. Cost per funded loan sat at $1,820.",
    solution: [
      "Imported 18,000 historical leads and auto-segmented them by rate sensitivity and loan stage.",
      "Built rate-drop trigger campaigns that re-activated refi applicants the moment market rates moved 25bps.",
      "Connected Zillow Premier Agent and LendingPad so new leads flowed in and funded loans synced out.",
      "Replaced manual email blasts with AI-personalized nurture sequences tuned to each borrower's timeline.",
    ],
    results: [
      { label: "Cost per funded loan", value: "$640", delta: "−65%", positive: true },
      { label: "Avg. time to close", value: "41 days", delta: "−54%", positive: true },
      { label: "Re-activated leads / mo", value: "312", delta: "+880%", positive: true },
      { label: "Funded loans / mo", value: "147", delta: "+218%", positive: true },
    ],
    revenueSeries: [
      { month: "M1", before: 320, after: 320 },
      { month: "M2", before: 340, after: 410 },
      { month: "M3", before: 310, after: 560 },
      { month: "M4", before: 335, after: 780 },
      { month: "M5", before: 325, after: 1040 },
      { month: "M6", before: 345, after: 1320 },
      { month: "M7", before: 330, after: 1610 },
      { month: "M8", before: 340, after: 1980 },
    ],
    leadMix: [
      { source: "Zillow", before: 42, after: 28 },
      { source: "Referrals", before: 22, after: 27 },
      { source: "Re-activation", before: 6, after: 24 },
      { source: "Paid ads", before: 24, after: 14 },
      { source: "Organic", before: 6, after: 7 },
    ],
    automationSeries: [
      { week: "W1", coverage: 8 },
      { week: "W2", coverage: 22 },
      { week: "W3", coverage: 39 },
      { week: "W4", coverage: 55 },
      { week: "W5", coverage: 68 },
      { week: "W6", coverage: 79 },
      { week: "W7", coverage: 88 },
      { week: "W8", coverage: 93 },
    ],
    responseSeries: [
      { stage: "New lead", manual: 320, automated: 12 },
      { stage: "Pre-qual", manual: 480, automated: 22 },
      { stage: "Rate drop", manual: 2880, automated: 18 },
      { stage: "Re-engage", manual: 4320, automated: 26 },
    ],
    quote: {
      text: "Leads we'd written off two years ago are closing again. The rate-drop trigger alone paid for the entire platform in the first quarter.",
      author: "Marcus Reed",
      role: "VP of Operations, Summit Home Lending",
    },
    tags: ["Mortgage", "Long-term Nurture", "Rate Triggers", "Re-activation"],
  },
  {
    id: "brightway-dental",
    company: "Brightway Dental Partners",
    industry: "Multi-Location Dental",
    logoColor: "#c8a84b",
    logoInitials: "BD",
    blurb:
      "A 9-office dental group that filled its schedule 3 weeks out and cut no-shows by 68% with automated reminders and review gating.",
    location: "Phoenix, AZ",
    teamSize: "76 employees",
    timeline: "3 months",
    challenge:
      "Brightway's chairs sat empty 22% of the day while the front desk juggled phone tag, paper reminders, and a Google rating stuck at 3.9 stars. No-shows cost the practice an estimated $48,000 per month.",
    solution: [
      "Rolled out two-way SMS reminders with smart confirmation and automatic waitlist backfill for cancellations.",
      "Activated review gating after every completed appointment — happy patients routed to Google, unhappy ones routed privately.",
      "Synced the patient calendar across all 9 locations so any office could fill a same-day opening.",
      "Deployed AI auto-responses to Google reviews within minutes of posting.",
    ],
    results: [
      { label: "No-show rate", value: "7%", delta: "−68%", positive: true },
      { label: "Google rating", value: "4.8★", delta: "+0.9", positive: true },
      { label: "Schedule fill rate", value: "97%", delta: "+19 pts", positive: true },
      { label: "New reviews / mo", value: "186", delta: "+540%", positive: true },
    ],
    revenueSeries: [
      { month: "M1", before: 140, after: 140 },
      { month: "M2", before: 145, after: 190 },
      { month: "M3", before: 138, after: 260 },
      { month: "M4", before: 142, after: 340 },
      { month: "M5", before: 148, after: 430 },
      { month: "M6", before: 140, after: 540 },
      { month: "M7", before: 146, after: 660 },
      { month: "M8", before: 143, after: 790 },
    ],
    leadMix: [
      { source: "Google / SEO", before: 28, after: 39 },
      { source: "Referrals", before: 31, after: 30 },
      { source: "Reviews", before: 8, after: 19 },
      { source: "Paid ads", before: 22, after: 8 },
      { source: "Direct", before: 11, after: 4 },
    ],
    automationSeries: [
      { week: "W1", coverage: 15 },
      { week: "W2", coverage: 33 },
      { week: "W3", coverage: 51 },
      { week: "W4", coverage: 66 },
      { week: "W5", coverage: 78 },
      { week: "W6", coverage: 86 },
      { week: "W7", coverage: 92 },
      { week: "W8", coverage: 95 },
    ],
    responseSeries: [
      { stage: "Reminder", manual: 600, automated: 0 },
      { stage: "Confirm", manual: 420, automated: 3 },
      { stage: "Waitlist fill", manual: 180, automated: 8 },
      { stage: "Review req.", manual: 540, automated: 5 },
    ],
    quote: {
      text: "Our chairs are full, our Google rating jumped almost a full star, and the front desk finally has time to actually talk to patients.",
      author: "Priya Anand",
      role: "Operations Director, Brightway Dental Partners",
    },
    tags: ["Dental", "Review Gating", "No-show Reduction", "Multi-location"],
  },
  {
    id: "apex-home-services",
    company: "Apex Home Services",
    industry: "HVAC & Plumbing",
    logoColor: "#b8543a",
    logoInitials: "AH",
    blurb:
      "A home services company that tripled recurring revenue with membership automation and missed-call text-back.",
    location: "Tampa, FL",
    teamSize: "34 employees",
    timeline: "5 months",
    challenge:
      "Apex was missing 1 in 3 inbound calls during peak season — each missed call was a lost job worth $400+. Their maintenance membership program had no automated renewal or follow-up, and recurring revenue sat at 18% of total.",
    solution: [
      "Activated missed-call text-back so every unanswered call got an instant SMS offering to book online.",
      "Built a membership lifecycle: auto-renewal reminders, seasonal tune-up campaigns, and loyalty upsells.",
      "Connected Google Business auto-posting to keep the profile active and climb the local map pack.",
      "Set up review automation after every completed service ticket.",
    ],
    results: [
      { label: "Missed-call recovery", value: "94%", delta: "+94 pts", positive: true },
      { label: "Recurring revenue share", value: "57%", delta: "+39 pts", positive: true },
      { label: "Membership retention", value: "92%", delta: "+34 pts", positive: true },
      { label: "Jobs booked / mo", value: "612", delta: "+241%", positive: true },
    ],
    revenueSeries: [
      { month: "M1", before: 95, after: 95 },
      { month: "M2", before: 102, after: 140 },
      { month: "M3", before: 98, after: 210 },
      { month: "M4", before: 110, after: 290 },
      { month: "M5", before: 104, after: 380 },
      { month: "M6", before: 108, after: 470 },
      { month: "M7", before: 100, after: 560 },
      { month: "M8", before: 106, after: 680 },
    ],
    leadMix: [
      { source: "Google / SEO", before: 44, after: 36 },
      { source: "Reviews", before: 9, after: 22 },
      { source: "Memberships", before: 14, after: 26 },
      { source: "Paid ads", before: 26, after: 12 },
      { source: "Referrals", before: 7, after: 4 },
    ],
    automationSeries: [
      { week: "W1", coverage: 10 },
      { week: "W2", coverage: 26 },
      { week: "W3", coverage: 42 },
      { week: "W4", coverage: 58 },
      { week: "W5", coverage: 71 },
      { week: "W6", coverage: 82 },
      { week: "W7", coverage: 89 },
      { week: "W8", coverage: 94 },
    ],
    responseSeries: [
      { stage: "Missed call", manual: 0, automated: 8 },
      { stage: "Booking", manual: 260, automated: 14 },
      { stage: "Reminder", manual: 540, automated: 0 },
      { stage: "Renewal", manual: 2880, automated: 12 },
    ],
    quote: {
      text: "We stopped losing jobs to voicemail. The membership automation alone turned seasonal chaos into predictable monthly revenue.",
      author: "Derek Cole",
      role: "Owner, Apex Home Services",
    },
    tags: ["Home Services", "Missed-call Text-back", "Memberships", "Local SEO"],
  },
];

export const AGGREGATE_STATS = [
  { label: "Avg. cost reduction", value: "63%", sub: "Across all consolidated tool stacks" },
  { label: "Avg. lead response", value: "9 sec", sub: "Down from 4+ minutes manually" },
  { label: "Revenue lift in 6 mo.", value: "4.2×", sub: "Median across case studies" },
  { label: "Automation coverage", value: "94%", sub: "Of repeatable workflows" },
];
