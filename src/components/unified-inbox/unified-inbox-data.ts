/**
 * Content for the /unified-inbox page.
 * Reuses the /features design system (features.module.css, capability-guide.module.css,
 * system-showcase.module.css) so the layout is identical — only the copy changes.
 * Copy is E-E-A-T focused: practical examples, compliance/consent language,
 * and clear limits on what AI does vs. what a human approves.
 */

export type InboxJourney = {
  id: string;
  label: string;
  goal: string;
  before: string;
  after: string;
  why: string;
  steps: [string, string][];
  ids: string[];
};

export const journeys: InboxJourney[] = [
  {
    id: "lost-messages",
    label: "Messages get lost across tabs",
    goal: "One conversation. Not five inboxes.",
    before:
      "A text comes in on your phone, an email lands in Gmail, a Facebook DM sits in Business Suite, and a webchat lives in a separate dashboard. Nobody sees the whole conversation.",
    after:
      "Imagine every message — SMS, email, Facebook, Instagram, WhatsApp and webchat — arriving in a single inbox tied to one contact record, with the full history beside it.",
    why: "A unified inbox keeps every channel connected to the same contact, so your team sees the whole conversation — not fragments scattered across tools.",
    steps: [
      [
        "Connect your channels",
        "We link SMS, email, Facebook, Instagram, WhatsApp and webchat into one inbox, each with its consent and routing confirmed.",
      ],
      [
        "Match messages to contacts",
        "Every message attaches to the right contact record by phone or email, so history follows the person — not the inbox.",
      ],
      [
        "Set your routing",
        "Each channel routes to the right team member or queue, with escalation rules and response-time expectations set.",
      ],
    ],
    ids: ["inbox", "sms", "email", "calls"],
  },
  {
    id: "slow-replies",
    label: "Replies take too long",
    goal: "First responses that start the conversation.",
    before:
      "A lead messages after hours and waits until morning. By the time you reply, they've already messaged a competitor. Speed wins the work — and you keep losing it.",
    after:
      "Imagine a new message getting an instant acknowledgment, a triaged priority, and a draft reply waiting for your review before you've even opened the inbox.",
    why: "AI triage plus an instant acknowledgment can cut first-response time from hours to minutes — with every reply reviewed by a person before it sends.",
    steps: [
      [
        "Set up instant acknowledgment",
        "A configured, consented reply confirms the message was received and sets expectations — no live AI send.",
      ],
      [
        "Configure AI triage",
        "AI reads the message, summarizes the intent, suggests a priority, and drafts a response — all for your review.",
      ],
      [
        "Route for approval",
        "The draft lands in the inbox waiting for a person to approve, edit, or send — sensitive actions never auto-send.",
      ],
    ],
    ids: ["ai", "inbox", "sms", "missed-call"],
  },
  {
    id: "no-context",
    label: "My team has no conversation history",
    goal: "The full story behind every message.",
    before:
      "When a teammate takes over a conversation, they ask the client to repeat everything. Notes are in one place, the email thread in another, and the CRM has nothing.",
    after:
      "Imagine opening a contact and seeing every message, call note, email and appointment — across every channel — in one timeline, ready to pick up where it ended.",
    why: "A unified inbox tied to your CRM keeps the full conversation history on the contact record, so context transfers with the person — not the inbox it came from.",
    steps: [
      [
        "Connect the inbox to CRM",
        "Every message links to the contact's record, so the timeline shows the whole story across channels.",
      ],
      [
        "Capture notes alongside messages",
        "Team notes, call logs and tasks attach to the same record, so context lives with the conversation.",
      ],
      [
        "Hand off cleanly",
        "Assign the conversation to a teammate and they inherit the full history — no back-and-forth, no re-asking.",
      ],
    ],
    ids: ["crm", "inbox", "calls", "signing"],
  },
  {
    id: "after-hours",
    label: "I can't answer after hours",
    goal: "Coverage that doesn't burn out your team.",
    before:
      "Calls and messages pile up after hours and on weekends. You either miss them, or your team is on call every night and weekend — and it's not sustainable.",
    after:
      "Imagine after-hours messages getting an acknowledgment, a triaged priority, and a draft reply ready for review in the morning — while urgent ones alert the right person.",
    why: "AI-assisted triage with a human-in-the-loop gate covers after-hours volume without auto-sending, so your team reviews everything when they're back online.",
    steps: [
      [
        "Define your hours",
        "We set business hours and after-hours routing, with different rules for each.",
      ],
      [
        "Set escalation for urgent",
        "Messages flagged urgent alert the right person; routine ones wait for review.",
      ],
      [
        "Queue for morning review",
        "After-hours conversations draft a reply and wait for a person to approve and send.",
      ],
    ],
    ids: ["ai", "inbox", "sms", "calls"],
  },
  {
    id: "multichannel-followup",
    label: "Follow-up never happens across channels",
    goal: "Workflows that follow the conversation.",
    before:
      "Someone texts a question, you reply by email, and then the follow-up reminder lives in your head — so it doesn't happen. The conversation stalls and the lead goes cold.",
    after:
      "Imagine a message triggering a workflow that schedules the reminder, drafts the follow-up, and notifies your team — across whatever channel the client prefers.",
    why: "A unified inbox connected to workflows means follow-up runs on its own, tied to the same contact and channel — not depending on someone remembering.",
    steps: [
      [
        "Map the trigger",
        "We choose the message event that starts the follow-up — a reply, a no-response, or a booking.",
      ],
      [
        "Build the sequence",
        "Each next step — reminder, draft, task — is connected automatically across channels.",
      ],
      [
        "Set the approval gate",
        "Sensitive sends wait for your review; routine acknowledgments can run with consent.",
      ],
    ],
    ids: ["workflows", "inbox", "sms", "email"],
  },
  {
    id: "compliance",
    label: "I'm worried about messaging compliance",
    goal: "Consent and compliance, built in.",
    before:
      "You're never quite sure if you have the right consent to text a client, or what the rules are for each channel — and a mistake can cost you your number.",
    after:
      "Imagine consent status, opt-out handling, and channel rules built into every message — so your team sends the right message, the right way, to the right person.",
    why: "We set up consent tracking, opt-out handling, and channel-specific rules during your build, so compliance is part of the workspace — not an afterthought.",
    steps: [
      [
        "Capture consent status",
        "Each contact's SMS, email and call consent is tracked on their record, with timestamps.",
      ],
      [
        "Configure opt-out handling",
        "Opt-outs are respected automatically across channels, with suppression rules in place.",
      ],
      [
        "Confirm carrier and provider rules",
        "We review carrier, platform and local requirements with you before going live.",
      ],
    ],
    ids: ["sms", "email", "inbox", "api"],
  },
];

/** Message sources for the interactive routing diagram. */
export type Channel = {
  id: string;
  name: string;
  slug: string;
  group: string;
  message: string;
  icon: number;
};

export const channels: Channel[] = [
  {
    id: "sms",
    name: "SMS / Text",
    slug: "sms",
    group: "Direct",
    message: "Hi! Do you have availability this week?",
    icon: 2,
  },
  {
    id: "email",
    name: "Email",
    slug: "email",
    group: "Direct",
    message: "Following up on our conversation last week…",
    icon: 2,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    slug: "whatsapp",
    group: "Direct",
    message: "Hello, I'd like to learn more about your services.",
    icon: 2,
  },
  {
    id: "fb",
    name: "Facebook Messenger",
    slug: "facebook",
    group: "Social",
    message: "Saw your ad — can you help with this?",
    icon: 2,
  },
  {
    id: "ig",
    name: "Instagram DM",
    slug: "instagram",
    group: "Social",
    message: "Love your page! How do I book?",
    icon: 2,
  },
  {
    id: "webchat",
    name: "Webchat",
    slug: "webchat",
    group: "Web",
    message: "Quick question — are you taking new clients?",
    icon: 2,
  },
  {
    id: "gbm",
    name: "Google Business Msg",
    slug: "google",
    group: "Web",
    message: "I found you on Google. Do you offer…?",
    icon: 2,
  },
  {
    id: "call",
    name: "Missed call",
    slug: "call",
    group: "Voice",
    message: "[Missed call] — text the caller back.",
    icon: 2,
  },
];

/** The unified-inbox pipeline stages. */
export const pipeline = [
  {
    id: "capture",
    name: "Message arrives",
    body: "A message lands from any connected channel, routed by its source and consent.",
  },
  {
    id: "match",
    name: "Matched to contact",
    body: "The message attaches to the right CRM contact by phone or email — or creates one.",
  },
  {
    id: "triage",
    name: "AI triage + draft",
    body: "AI summarizes intent, sets a priority, and drafts a reply for human review.",
  },
  {
    id: "route",
    name: "Routed & assigned",
    body: "The conversation routes to the right queue or teammate by rules you define.",
  },
  {
    id: "respond",
    name: "You review & reply",
    body: "A person approves, edits, or rewrites — then sends on any channel.",
  },
];

/** Connected-system scenarios for the unified inbox. */
export const systems = [
  {
    name: "First message to booked",
    result: "An inbound message becomes a booked appointment, end to end.",
    steps: [
      ["Message arrives", "A text or DM lands in the unified inbox and matches a contact record."],
      ["Instant reply", "A consented acknowledgment confirms the message and offers next steps."],
      ["AI triage", "AI summarizes the intent and drafts a reply for your review."],
      [
        "You book it",
        "You approve the reply, offer a slot, and the booking lands on your calendar.",
      ],
    ] as [string, string][],
  },
  {
    name: "Missed call to conversation",
    result: "A missed call becomes an active conversation instead of a dead end.",
    steps: [
      ["Call missed", "The missed-call event triggers a text-back with consent confirmed."],
      ["Reply received", "The caller replies and the conversation continues in the inbox."],
      ["Assigned", "The thread routes to the right teammate with the full history."],
      ["Followed up", "A workflow schedules a reminder if there's no reply within the window."],
    ] as [string, string][],
  },
  {
    name: "Multi-channel to CRM",
    result: "Every channel, one contact record, one timeline.",
    steps: [
      ["Any channel", "SMS, email, social and webchat all flow into one inbox."],
      ["Matched", "Each message attaches to the same contact by phone or email."],
      ["Context kept", "Notes, calls and appointments join the message timeline."],
      ["Handed off", "A teammate inherits the whole history when you reassign it."],
    ] as [string, string][],
  },
  {
    name: "After-hours to morning",
    result: "After-hours messages handled without burning out your team.",
    steps: [
      ["After hours", "Messages are acknowledged and triaged automatically after close."],
      ["Urgent flagged", "Anything flagged urgent alerts the right person; routine waits."],
      ["Draft queued", "A reply is drafted and waiting for review before it sends."],
      ["Morning review", "Your team approves or edits the queue and replies in minutes."],
    ] as [string, string][],
  },
];

export const modules = [
  { name: "Inbox", body: "Every connected channel — SMS, email, social, webchat — in one place." },
  {
    name: "Contact match",
    body: "Messages attach to the right CRM record by phone or email automatically.",
  },
  {
    name: "AI triage",
    body: "AI summarizes intent, sets priority, and drafts replies for human review.",
  },
  { name: "Routing", body: "Conversations route to the right teammate or queue by your rules." },
  {
    name: "Workflows",
    body: "Follow-up reminders, re-engagement, and no-reply triggers run on their own.",
  },
  {
    name: "Compliance",
    body: "Consent tracking, opt-out handling, and channel rules built into every send.",
  },
];

/** Ask AI actions for the unified inbox. */
export const actions = [
  {
    name: "Triage a new message",
    prompt:
      "Read this inbound message, summarize the intent, set a priority, and draft a reply I can review.",
    context: "Connected inbox · contact history · approved brand voice · response guidelines",
    plan: [
      "Pull the message and the contact's conversation history",
      "Summarize the intent and flag a priority level",
      "Draft a reply in your brand voice for your review",
    ],
    title: "A triaged message, ready for your review.",
    draft:
      "Thanks for reaching out! Here's what I see: you're asking about availability this week. I've flagged this as a priority and drafted a reply for you to review and send. Want me to offer the next two open slots?",
    guard:
      "AI drafts are reviewed by a person before sending. No live sends, no external actions, and no PHI or sensitive data in this preview.",
  },
  {
    name: "Draft a follow-up",
    prompt:
      "If I don't get a reply by tomorrow, draft a friendly follow-up on the same channel and remind me.",
    context: "Last-message timestamp · contact consent · channel preference · approved tone",
    plan: [
      "Check the last message and the no-reply window",
      "Draft a warm, no-pressure follow-up in the contact's preferred channel",
      "Queue it for your review and set a reminder",
    ],
    title: "A follow-up, ready when you are.",
    draft:
      "Hi — just following up on your message from yesterday. No rush at all, just wanted to make sure it didn't get buried. Happy to pick it back up whenever you're ready, or I can answer any questions you have.",
    guard:
      "Follow-up messages require consent and suppression checks. No message is sent in this preview — drafts are queued for your approval.",
  },
  {
    name: "Summarize a thread",
    prompt:
      "Summarize this entire conversation so my teammate can pick it up without re-reading it.",
    context: "Full conversation history · contact record · prior notes and appointments",
    plan: [
      "Read the full thread across all channels",
      "Summarize the issue, what's been agreed, and what's next",
      "Add the summary as a note on the contact for your team",
    ],
    title: "A handoff summary, ready to go.",
    draft:
      "Summary: Client first messaged Tuesday about availability, we offered two slots, they're comparing dates. No commitment yet. Next step: confirm a time by Friday or offer a quick call. Full history is on the contact record.",
    guard:
      "Summaries use only the conversation on the contact record. No external data is accessed and nothing is sent in this preview.",
  },
  {
    name: "Flag urgent messages",
    prompt:
      "After hours, flag any message that looks urgent and alert me — but don't send anything on my behalf.",
    context: "After-hours routing · urgency rules · alert contacts · approval gate",
    plan: [
      "Read incoming messages after hours for urgency",
      "Flag urgent ones and alert the right person",
      "Draft a reply and leave it for review — never auto-send",
    ],
    title: "Urgent flagged, nothing sent without you.",
    draft:
      "After-hours rule: messages mentioning 'today,' 'urgent,' or a deadline are flagged and you get an alert. A reply is drafted and waiting — you approve before anything goes out.",
    guard:
      "No outbound messages are sent automatically. Urgency flags and drafts are reviewed by a person before any action is taken.",
  },
  {
    name: "Route by topic",
    prompt:
      "When a message is about billing, route it to our finance queue and draft an acknowledgment.",
    context: "Routing rules · team queues · approved acknowledgment copy · consent",
    plan: [
      "Read the message and detect the topic",
      "Route it to the matching queue or teammate",
      "Draft a consented acknowledgment and queue it for review",
    ],
    title: "Routed to the right person, automatically.",
    draft:
      "Thanks for your message about billing! I've routed this to our finance team and they'll follow up. If it's urgent, just reply here and we'll move it to the top of the list.",
    guard:
      "Routing happens, but the acknowledgment is reviewed before it sends. No external systems are changed in this preview.",
  },
  {
    name: "Check consent before send",
    prompt:
      "Before I text this contact, confirm whether we have SMS consent and show me their opt-out status.",
    context: "Contact consent record · opt-out history · channel rules · carrier requirements",
    plan: [
      "Look up the contact's SMS consent status and timestamp",
      "Check for any opt-out or suppression flags",
      "Show the result and block the send if consent is missing",
    ],
    title: "Consent checked, send gated on approval.",
    draft:
      "Consent check: this contact opted in to SMS on March 4, no opt-out on file. You're clear to send — but the message still waits for your approval before it goes out. Consent is recorded on the contact record.",
    guard:
      "Consent and opt-out checks are informational in this preview. No message is sent without explicit human approval, and no consent records are changed.",
  },
];

/** Stats for the hero / E-E-A-T signals. */
export const stats = [
  { value: "8+", label: "channels in one inbox" },
  { value: "< 2 min", label: "first acknowledgment, configured" },
  { value: "1", label: "contact record, every channel" },
  { value: "0", label: "auto-sends without review" },
];
