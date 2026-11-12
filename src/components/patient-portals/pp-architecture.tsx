"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Server,
  Stethoscope,
  UserCog,
  Cloud,
  ShieldCheck,
  FileText,
  CalendarDays,
  KeyRound,
  FlaskConical,
  Eye,
  Activity,
} from "lucide-react";
import s from "@/components/features/features.module.css";
import c from "@/components/features/system-showcase.module.css";

const archPanels = [
  {
    name: "Custom EMR",
    icon: Stethoscope,
    title: "An EMR shaped to your specialty.",
    description:
      "Design intake, chart structure and clinical workflows around your practice — not a generic template. Specialty-specific fields, role-based access and approved integrations are scoped with your clinical stakeholders.",
    items: [
      "Specialty-specific intake and charting",
      "Role-based access design (provider, MA, front desk)",
      "Approved data and integration mapping",
      "Clinical validation before any PHI is used",
    ],
    label: "Clinical workspace",
    steps: ["Intake received", "Care-team review", "Chart preparation", "Visit complete"],
  },
  {
    name: "Patient portals",
    icon: UserCog,
    title: "A better connection between visits.",
    description:
      "Give patients an authenticated place to complete forms, access documents, message your care team and track their care — all scoped to the access your practice approves.",
    items: [
      "Authenticated, role-scoped patient access",
      "Intake, consent and document workflows",
      "Secure messaging and request handling",
      "Appointment requests and pre-visit prep",
    ],
    label: "Patient workspace",
    steps: ["Complete intake", "Review documents", "Send a message", "Confirm appointment"],
  },
  {
    name: "Cloud storage",
    icon: Cloud,
    title: "Encrypted records, available where you need them.",
    description:
      "Scoped cloud storage for documents, imaging and records with encryption in transit and at rest, retention policies and audit logging designed around your compliance requirements.",
    items: [
      "Encryption in transit and at rest",
      "Retention and lifecycle policies",
      "Versioned document storage",
      "Access-controlled, audit-logged retrieval",
    ],
    label: "Storage layer",
    steps: ["Document uploaded", "Encrypted & stored", "Access logged", "Retrieved on request"],
  },
  {
    name: "HIPAA & security",
    icon: ShieldCheck,
    title: "Compliance is more than a label.",
    description:
      "HIPAA-ready projects include a signed BAA, eligible hosting, access controls, audit logging, encryption, retention policies and staff procedures. Third-party tools and AI are not automatically approved for PHI.",
    items: [
      "Signed Business Associate Agreement (BAA)",
      "Role-based access and least-privilege design",
      "Audit logging and access reviews",
      "Encryption, retention and breach procedures",
    ],
    label: "Compliance layer",
    steps: ["BAA signed", "Access scoped", "Activity logged", "Reviewed regularly"],
  },
];

export function ArchitectureExplorer() {
  const [active, setActive] = useState(0);
  const p = archPanels[active];
  return (
    <section id="architecture" className={s.medical}>
      <div className={s.medicalHeading}>
        <span className={s.eyebrow}>
          <Server size={16} /> The connected architecture
        </span>
        <h2>
          Four layers.
          <br />
          <span>One secure system.</span>
        </h2>
        <p>
          A custom EMR, authenticated patient portals, encrypted cloud storage and a HIPAA-ready
          <br /> compliance layer — designed together around the way your practice works.
        </p>
      </div>
      <div className={s.medicalGrid}>
        <div className={s.medicalCopy}>
          <div className={s.filters} aria-label="Architecture layers">
            {archPanels.map((item, i) => (
              <button
                aria-pressed={i === active}
                aria-controls="arch-preview"
                key={item.name}
                onClick={() => setActive(i)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <ul>
            {p.items.map((item) => (
              <li key={item}>
                <Check size={17} />
                {item}
              </li>
            ))}
          </ul>
          <a href="/schedule-demo">
            Scope your system <ArrowUpRight size={17} />
          </a>
        </div>
        <div className={s.medicalPreview} id="arch-preview" aria-live="polite">
          <div className={s.previewTop}>
            <span>STUDIO ESCROW / MEDICAL</span>
            <span>Concept preview</span>
          </div>
          <p.icon size={120} strokeWidth={1.1} />
          <h3>{p.label}</h3>
          <p>A layer shaped to your practice.</p>
          <div className={s.previewSteps}>
            {p.steps.map((step, i) => (
              <div key={step}>
                <span>{i + 1}</span>
                {step}
                <ArrowUpRight size={16} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const emrModules = [
  {
    name: "Charting & notes",
    icon: FileText,
    body: "Specialty-specific chart structure, intake fields and clinical notes — designed with your providers, not forced into a generic template.",
  },
  {
    name: "Scheduling & intake",
    icon: CalendarDays,
    body: "Appointment flow, pre-visit intake and consent collection connected to the same patient record your team reviews.",
  },
  {
    name: "Role-based access",
    icon: KeyRound,
    body: "Provider, medical assistant and front-desk roles with least-privilege access to only the records each role needs.",
  },
  {
    name: "Lab & diagnostics",
    icon: FlaskConical,
    body: "At-home blood test and diagnostic kit integrations with our partner — results routed to the patient record for clinical review.",
  },
  {
    name: "Audit & access logs",
    icon: Eye,
    body: "Every record access is logged. Review who opened what, when, and surface anomalies before they become incidents.",
  },
  {
    name: "Operational dashboards",
    icon: Activity,
    body: "Role-aware dashboards for appointment flow, pending intake and team follow-up — without exposing unnecessary clinical detail.",
  },
];

export function EmrSystem() {
  const [module, setModule] = useState(0);
  return (
    <section id="emr" className={`${s.connected} ${c.section}`}>
      <div className={c.intro}>
        <div>
          <span className={s.eyebrow}>
            <Stethoscope size={16} /> The EMR system
          </span>
          <h2>
            Your specialty.
            <br />
            <span>Your workflow.</span>
          </h2>
          <p>
            Generic records systems force your practice to adapt. A custom EMR starts with your
            clinical workflows — chart structure, intake, access roles and approved integrations —
            and builds the system around them. Clinical validation and compliance review are part of
            the scope, not afterthoughts.
          </p>
          <a className={s.primary} href="/schedule-demo">
            Design your EMR <ArrowRight size={18} />
          </a>
        </div>
      </div>
      <div className={c.map}>
        <div className={c.mapHeader}>
          <span className={s.eyebrow}>Explore the EMR modules</span>
          <span>Select a part of your EMR</span>
        </div>
        <div className={c.mapLayout}>
          <div className={c.moduleColumn}>
            {emrModules.slice(0, 3).map((m, i) => (
              <button
                key={m.name}
                aria-pressed={module === i}
                aria-controls="emr-explanation"
                onClick={() => setModule(i)}
              >
                <m.icon size={21} />
                <span>{m.name}</span>
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
          <div className={c.hub}>
            <FileText size={28} />
            <strong>One record.</strong>
            <span>One patient history.</span>
            <small>Chart · intake · access · audit</small>
          </div>
          <div className={c.moduleColumn}>
            {emrModules.slice(3).map((m, i) => (
              <button
                key={m.name}
                aria-pressed={module === i + 3}
                aria-controls="emr-explanation"
                onClick={() => setModule(i + 3)}
              >
                <m.icon size={21} />
                <span>{m.name}</span>
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
        </div>
        <div id="emr-explanation" className={c.moduleExplanation} aria-live="polite">
          <strong>{emrModules[module].name}</strong>
          <p>{emrModules[module].body}</p>
        </div>
      </div>
      <p className={s.note}>
        Illustrative EMR architecture, not a live clinical system. Custom EMRs require clinical
        validation, eligible hosting and a signed BAA before any PHI is used. Third-party tools and
        AI are not automatically approved for protected health information.
      </p>
    </section>
  );
}
