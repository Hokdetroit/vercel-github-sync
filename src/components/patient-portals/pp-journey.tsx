"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { integrations, logoUrl } from "@/components/features/feature-data";
import { FeatureIcon } from "@/components/features/feature-universe";
import s from "@/components/features/features.module.css";
import g from "@/components/features/capability-guide.module.css";

const journeys = [
  {
    id: "intake",
    label: "Intake is a clipboard nightmare",
    goal: "Patients arrive prepared, not paperwork-burdened.",
    before:
      "Patients fill out paper forms in the waiting room, your team re-enters the data, and consent documents get lost between visits.",
    after:
      "Imagine a patient completing intake and consent from home through an authenticated portal, with everything already in the record before they arrive.",
    why: "A connected portal moves intake, consent and document collection upstream — so your team spends visit time on care, not data entry.",
    steps: [
      ["Send the invite", "An authenticated portal invitation goes out after scheduling."],
      ["Patient completes intake", "Forms, consent and history are submitted through the portal."],
      ["Documents uploaded", "Insurance, ID and prior records land in encrypted cloud storage."],
      ["Team reviews", "Your care team opens the visit with the full packet already connected."],
    ],
  },
  {
    id: "records",
    label: "Records live in five places",
    goal: "One patient, one connected history.",
    before:
      "Chart notes, labs, imaging and messages are scattered across systems that don't talk to each other — and your provider pieces the story together at every visit.",
    after:
      "Imagine opening one record and seeing charting, labs, messages and documents connected to the same patient — with access scoped to each role.",
    why: "A custom EMR connects charting, diagnostics and communication to a single record, with role-based access and audit logging built in.",
    steps: [
      ["Map the chart structure", "Design intake, notes and fields around your specialty."],
      ["Connect the sources", "Labs, imaging and portal messages route to the same record."],
      ["Scope the access", "Providers, MAs and front desk see only what their role requires."],
      ["Validate before use", "Clinical review and a signed BAA before any PHI is handled."],
    ],
  },
  {
    id: "diagnostics",
    label: "At-home testing is disconnected",
    goal: "Diagnostics that flow into the record.",
    before:
      "At-home blood tests and diagnostic kits produce results that arrive by email or portal upload — disconnected from the patient record your team reviews.",
    after:
      "Imagine an at-home diagnostic kit ordered through our partner, with results routed directly into the patient record for clinical review and follow-up.",
    why: "Integrating at-home diagnostics with the EMR means results are connected to the patient, the care plan and the next follow-up — not stranded in an inbox.",
    steps: [
      ["Order the kit", "An at-home blood test or diagnostic kit is ordered through our partner."],
      [
        "Patient completes at home",
        "The patient collects and returns the sample per instructions.",
      ],
      ["Results routed", "Results flow into the patient record for clinical review."],
      ["Follow-up triggered", "A follow-up task or message is created where indicated."],
    ],
  },
  {
    id: "compliance",
    label: "Compliance is a worry, not a workflow",
    goal: "Compliance built in, not bolted on.",
    before:
      "You worry about who accessed what, whether consent is current, and whether your tools are even approved for PHI — with no clear audit trail.",
    after:
      "Imagine access scoped by role, every action logged, a signed BAA in place and retention policies configured — so compliance is part of how the system works, not a separate scramble.",
    why: "HIPAA-ready projects include eligible hosting, a BAA, access controls, audit logging, encryption and retention — designed into the system from the start.",
    steps: [
      ["Sign the BAA", "Confirm eligible hosting and a signed Business Associate Agreement."],
      ["Scope access", "Role-based, least-privilege access for every user."],
      ["Log everything", "Audit logging for record access, messages and document release."],
      ["Review regularly", "Access reviews, retention policies and breach procedures in place."],
    ],
  },
];

export function PatientJourney() {
  const [active, setActive] = useState(0);
  const journey = journeys[active];
  function choose(index: number) {
    setActive(index);
    if (window.matchMedia("(max-width: 760px)").matches)
      requestAnimationFrame(() =>
        document.getElementById("journey-story")?.scrollIntoView({
          block: "start",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        }),
      );
  }
  return (
    <section id="journey" className={`${s.explorer} ${g.guide}`}>
      <div className={s.sectionIntro}>
        <div>
          <span className={s.eyebrow}>Start with your everyday</span>
          <h2>
            Less friction around care.
            <br />
            <span>More time for patients.</span>
          </h2>
        </div>
        <p>
          You don't need another records system. You need a better way to care. What would you
          change about your practice?
        </p>
      </div>
      <div className={g.layout}>
        <nav className={g.choices} aria-label="Choose a practice challenge">
          <span className={g.caption}>What sounds familiar?</span>
          {journeys.map((item, index) => (
            <button
              key={item.id}
              onClick={() => choose(index)}
              aria-pressed={index === active}
              aria-controls="journey-story"
            >
              <span>{item.label}</span>
              <ArrowRight size={18} />
            </button>
          ))}
          <p>
            Start anywhere. See the difference.
            <br />
            Then explore the system behind it.
          </p>
        </nav>
        <div id="journey-story" className={g.story}>
          <div className={g.storyIntro} aria-live="polite" aria-atomic="true">
            <span className={g.caption}>Your next chapter</span>
            <h3>{journey.goal}</h3>
            <p>{journey.after}</p>
          </div>
          <div className={g.change}>
            <div>
              <span className={g.caption}>What gets in the way</span>
              <p>{journey.before}</p>
            </div>
            <div>
              <span className={g.caption}>Why this works differently</span>
              <p>{journey.why}</p>
            </div>
          </div>
          <div className={g.path}>
            <span className={g.caption}>Here's how you get there</span>
            <ol>
              {journey.steps.map(([title, body], index) => (
                <li key={title}>
                  <span className={g.step}>{index + 1}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className={g.storyFooter}>
            <p>Let's map this to your practice.</p>
            <a className={s.primary} href="/schedule-demo">
              Scope your system <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
      <p className={s.note}>
        Illustrative workflows, not guaranteed outcomes. Features, integrations and HIPAA
        eligibility vary by plan, provider and configuration. Custom EMRs and portals are scoped
        separately with clinical and compliance review.{" "}
        <a href="/medical-suite">Explore the Medical Suite →</a>
      </p>
    </section>
  );
}

const portalIntegrations: [string, string][] = [
  ["Slack", "slack"],
  ["HubSpot", "hubspot"],
  ["Stripe", "stripe"],
  ["Shopify", "shopify"],
  ["Zapier", "zapier"],
  ["Anthropic Claude", "claude"],
  ["ChatGPT / OpenAI", "openai"],
  ["Google Calendar", "google-calendar"],
  ["Google Sheets", "google-sheets"],
  ["Mailchimp", "mailchimp"],
  ["QuickBooks", "quickbooks"],
  ["WordPress", "wordpress"],
];

export function PortalIntegrations() {
  return (
    <section id="connections" className={s.integrations}>
      <div className={s.sectionIntro}>
        <div>
          <span className={s.eyebrow}>Connected to the tools you keep</span>
          <h2>
            Your practice,
            <br />
            <span>connected.</span>
          </h2>
        </div>
        <p>
          EMR, portals and cloud storage connect to your existing tools — and through Zapier, Make
          and webhooks to thousands more.
        </p>
      </div>
      <div className={s.integrationGrid}>
        {portalIntegrations.map(([name, slug]) => (
          <button key={name} className={s.featureCard} style={{ minHeight: 128 }}>
            {slug ? (
              <img src={logoUrl(slug)} alt={name} width={40} height={40} loading="lazy" />
            ) : (
              <FeatureIcon index={4} />
            )}
            <span>{name}</span>
          </button>
        ))}
      </div>
      <p className={s.note}>
        Integration availability depends on plan, provider and configuration. Healthcare
        integrations require eligible services and a signed BAA before any PHI is exchanged.
      </p>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className={s.cta}>
      <span className={s.eyebrow}>Build around your practice</span>
      <h2>
        Your records system.
        <br />
        <span>Built your way.</span>
      </h2>
      <p>
        Tell us about your specialty, your workflows and the tools you use today. We'll scope a
        custom EMR, patient portal and HIPAA-ready system around your practice.
      </p>
      <div>
        <a className={s.primary} href="/schedule-demo">
          Scope your system <ArrowUpRight size={18} />
        </a>
        <a href="/medical-suite">
          Explore the Medical Suite <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}
