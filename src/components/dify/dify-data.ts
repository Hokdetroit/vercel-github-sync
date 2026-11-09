/**
 * Content for the /do-it-for-you page.
 * Reuses the /features design system (features.module.css, capability-guide.module.css,
 * system-showcase.module.css) so the layout is identical — only the copy changes.
 */

export type BuildJourney = {
  id: string;
  label: string;
  goal: string;
  before: string;
  after: string;
  why: string;
  steps: [string, string][];
  /** capability ids from feature-data.ts that this journey surfaces */
  ids: string[];
};

export const journeys: BuildJourney[] = [
  {
    id: "brand",
    label: "I need a brand, not just a logo",
    goal: "Show up like you mean it.",
    before:
      "Your logo, colors and voice live in a folder nobody opens. Every new page, email or post starts from scratch and looks a little different.",
    after:
      "Imagine your brand applied consistently across your website, CRM, messages and follow-up — set up once, then used everywhere your business shows up.",
    why: "We apply your brand across the platform during the build, so your website, communications and client experience all feel like one business.",
    steps: [
      [
        "Capture your brand",
        "We collect your logo, colors, fonts and voice and apply them across your workspace.",
      ],
      [
        "Apply it everywhere",
        "Your website, emails, forms and client portal all carry the same identity.",
      ],
      ["Hand it over", "You get a branded, ready-to-run platform — not a blank template."],
    ],
    ids: ["websites", "email", "social", "communities"],
  },
  {
    id: "website",
    label: "My website doesn't send leads anywhere",
    goal: "A website that actually works for you.",
    before:
      "Your site looks fine, but inquiries land in an inbox nobody checks. There's no clear path from a visitor to a conversation.",
    after:
      "Imagine someone visiting your site, filling out a form, and that inquiry appearing in your CRM with a next step already assigned — before you've even seen it.",
    why: "We build your website wired directly into your CRM, so every form submission creates a contact, a task and a follow-up — not another lost email.",
    steps: [
      [
        "Build the pages",
        "We design and launch your site with the pages and forms your business needs.",
      ],
      [
        "Wire it to your CRM",
        "Every submission becomes a contact record with an owner and a next step.",
      ],
      [
        "Start the follow-up",
        "A configured response acknowledges the inquiry and alerts your team.",
      ],
    ],
    ids: ["websites", "forms", "crm", "workflows"],
  },
  {
    id: "crm",
    label: "My CRM is a spreadsheet",
    goal: "A pipeline that matches how you sell.",
    before:
      "Contacts live in a spreadsheet, opportunities fall through the cracks, and nobody knows who's responsible for the next follow-up.",
    after:
      "Imagine opening your CRM and seeing every contact, every open opportunity and the exact next step — organized around the way your business actually works.",
    why: "We configure your pipelines, stages, contact fields and task ownership around your real sales process, so the CRM fits your business instead of the other way around.",
    steps: [
      ["Map your process", "We learn how you sell and design pipelines and stages to match."],
      ["Configure the CRM", "Contacts, tags, deal values and tasks are set up for your team."],
      [
        "Import what you have",
        "We bring in your existing contacts so you start with a full pipeline.",
      ],
    ],
    ids: ["crm", "booking", "signing", "payments"],
  },
  {
    id: "connections",
    label: "My leads come from everywhere",
    goal: "Every lead source, in one place.",
    before:
      "Leads come from your website, ads, social, referrals and calls — scattered across tools that don't talk to each other.",
    after:
      "Imagine every lead source flowing into one CRM, tagged by where it came from, with the right follow-up starting automatically.",
    why: "We connect the places your leads come from — forms, ads, social, calls and referrals — so nothing slips through and you always know what's working.",
    steps: [
      ["Identify your sources", "We map every place a lead can come from in your business."],
      ["Connect each one", "Each source is wired into your CRM with the right tags and routing."],
      [
        "Automate the first reply",
        "A configured response starts the conversation while your team gets ready.",
      ],
    ],
    ids: ["forms", "missed-call", "social", "api", "calls"],
  },
  {
    id: "ai",
    label: "I want AI handling the repeatable work",
    goal: "AI that drafts, follows up and triages — you approve.",
    before:
      "First responses, follow-ups and routine messages eat your day. You know AI could help, but you don't have time to set it up safely.",
    after:
      "Imagine AI drafting your follow-ups, summarizing conversations and preparing the next step — all reviewed by you before anything goes out.",
    why: "We configure AI agents for reception, conversations and follow-up, with your brand voice and approval rules built in. You stay in control of every send.",
    steps: [
      [
        "Define what AI should handle",
        "We scope reception, drafting and follow-up tasks that are safe to automate.",
      ],
      ["Configure the agents", "AI agents are set up with your context, voice and approval gates."],
      ["Review and refine", "You approve drafts before they send and adjust the rules as you go."],
    ],
    ids: ["ai", "missed-call", "inbox", "sms", "email"],
  },
  {
    id: "workflows",
    label: "Follow-up never happens on its own",
    goal: "Workflows that run without you.",
    before:
      "Every follow-up depends on someone remembering. When the day gets busy, the reminder, the document and the next step just don't happen.",
    after:
      "Imagine a new booking automatically triggering a confirmation, a reminder, a document request and a follow-up task — all without anyone clicking anything.",
    why: "We build multi-step workflows around your real process, so follow-up runs on its own and your team handles the exceptions, not the checklist.",
    steps: [
      [
        "Map the trigger",
        "We choose the event that starts the workflow — a booking, a form, a signed agreement.",
      ],
      [
        "Build the sequence",
        "Each next step — message, task, document, invoice — is connected automatically.",
      ],
      [
        "Set the approvals",
        "Sensitive actions wait for your review; routine ones run on their own.",
      ],
    ],
    ids: ["workflows", "booking", "signing", "payments", "email", "sms"],
  },
];

/** Connected-system scenarios for the done-for-you build. */
export const systems = [
  {
    name: "Brand to website",
    result: "Your business shows up consistently, everywhere.",
    steps: [
      [
        "Brand capture",
        "We collect your logo, colors, fonts and voice and apply them across the platform.",
      ],
      ["Website build", "We design and launch your site with the pages and forms you need."],
      ["Lead wiring", "Every form submission creates a contact in your CRM with a next step."],
      ["Go live", "Your branded, connected site is live and sending leads into your pipeline."],
    ] as [string, string][],
  },
  {
    name: "Lead to booked appointment",
    result: "An inquiry becomes a booked appointment without you touching it.",
    steps: [
      ["Lead arrives", "A form, ad or call creates a contact in your CRM, tagged by source."],
      ["Instant reply", "A configured response acknowledges the inquiry and offers the next step."],
      ["Booking", "The lead picks an available slot and the appointment lands on your calendar."],
      [
        "Reminder & handoff",
        "Reminders go out automatically and your team is alerted to take over.",
      ],
    ] as [string, string][],
  },
  {
    name: "Proposal to payment",
    result: "From agreement to invoice to payment, connected.",
    steps: [
      ["Proposal sent", "A scoped proposal goes out through your approved signing workflow."],
      ["Agreement signed", "The signed agreement is linked to the contact and opportunity."],
      ["Invoice created", "An invoice is generated and sent through a connected payment service."],
      ["Payment tracked", "Payment events are logged and the next onboarding task is created."],
    ] as [string, string][],
  },
  {
    name: "Your custom build",
    result: "A workspace built around the way you actually operate.",
    steps: [
      ["Discovery", "We learn how your business runs and what you need from the platform."],
      ["Build", "We set up branding, website, CRM, connections, agents and workflows."],
      ["Launch", "We test the setup with you and go live."],
      ["Support", "We help you adjust as your business grows."],
    ] as [string, string][],
  },
];

export const modules = [
  {
    name: "Branding",
    body: "Your identity applied across every page, message and client touchpoint.",
  },
  {
    name: "Website & forms",
    body: "A site built to capture inquiries and route them straight into your CRM.",
  },
  {
    name: "CRM & pipelines",
    body: "Pipelines, contacts and stages configured for how you actually sell.",
  },
  { name: "Lead connections", body: "Every place your leads come from, wired into one pipeline." },
  {
    name: "AI agents",
    body: "Reception, drafting and follow-up agents configured with your voice and approvals.",
  },
  {
    name: "Workflows",
    body: "Multi-step follow-up that runs on its own, with you handling the exceptions.",
  },
];

/** Ask AI actions, reframed for done-for-you setup. */
export const actions = [
  {
    name: "Welcome follow-up",
    prompt:
      "Draft a welcome and follow-up sequence for new leads who asked about our services. Set it to run automatically.",
    context: "Approved brand voice · connected email and SMS · contact consent status",
    plan: [
      "Use your approved brand voice and services",
      "Draft a welcome message and a 3-step follow-up",
      "Queue the sequence for your review before it goes live",
    ],
    title: "A follow-up sequence, ready to review",
    draft:
      "Welcome to the team! Thanks for reaching out. Here's what happens next: we'll share a few available times, answer any questions, and get you set up. Reply anytime and we'll pick it up from there.",
    guard:
      "Recipients, consent, sender identity and delivery permissions must be verified before the sequence goes live.",
  },
  {
    name: "Missed-call reply",
    prompt:
      "When a call is missed, send a text that starts a conversation and alerts the team. Build it as a workflow.",
    context: "Connected phone number · SMS consent · team alert routing",
    plan: [
      "Detect the missed-call event",
      "Draft a friendly SMS that asks how to help",
      "Alert the right team member and create a follow-up task",
    ],
    title: "A missed call becomes a conversation.",
    draft:
      "Hi, sorry we missed your call! How can we help? Reply here and we'll get right back to you, or pick a time that works and we'll call you.",
    guard:
      "SMS requires messaging consent and carrier compliance. Confirm the connected number and consent before enabling.",
  },
  {
    name: "Booking confirmation",
    prompt:
      "When someone books, send a confirmation, set a reminder, and prepare the team for the appointment.",
    context: "Connected calendar · booking event · team notification rules",
    plan: [
      "Trigger on the booking event",
      "Send a confirmation with the details",
      "Schedule a reminder and alert the assigned team member",
    ],
    title: "A booking, handled end to end.",
    draft:
      "You're booked! We'll see you on Tuesday at 2:00 PM. You'll get a reminder the day before. Need to reschedule? Just reply to this message.",
    guard:
      "Confirm the calendar connection, reminder timing and team notification preferences before going live.",
  },
  {
    name: "Review request",
    prompt:
      "After a completed service, send a neutral review request and draft a reply template for any response.",
    context: "Service completion event · approved review source · response guidelines",
    plan: [
      "Trigger after the service milestone",
      "Send a neutral, honest feedback request",
      "Prepare a reply template for your approval",
    ],
    title: "Be responsive without sounding robotic.",
    draft:
      "Thanks for working with us! If you have a moment, an honest review helps us a lot. Here's where to share it — and we'd welcome any feedback directly too.",
    guard:
      "Review requests must be neutral — no gating or incentives. Confirm the supported review source and approval workflow.",
  },
  {
    name: "Onboarding task",
    prompt:
      "When an agreement is signed, create the onboarding tasks for the team and send the client a welcome packet.",
    context: "Signing event · task ownership · approved welcome content",
    plan: [
      "Trigger when the agreement is signed",
      "Create onboarding tasks for the right team members",
      "Send the client an approved welcome packet",
    ],
    title: "Signed agreement to a running onboarding.",
    draft:
      "Welcome aboard! Your agreement is signed and your onboarding is underway. Here's your welcome packet and what to expect next. Your team is copied and ready to help.",
    guard:
      "Confirm task ownership, welcome content approval and the signing event before enabling the workflow.",
  },
  {
    name: "Re-engagement",
    prompt:
      "Find contacts who went quiet and draft a check-in that brings them back without sounding salesy.",
    context: "CRM contact history · last-contact dates · approved messaging",
    plan: [
      "Identify contacts with no recent activity",
      "Draft a warm, no-pressure check-in",
      "Queue for your review and schedule the send",
    ],
    title: "A warm check-in, not a cold blast.",
    draft:
      "Hi — it's been a little while. No rush, just wanted to check in and see if there's anything we can help with. Happy to pick up where we left off whenever you're ready.",
    guard:
      "Re-engagement requires consent and suppression checks. Review the list and copy before sending.",
  },
];
