"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  UserCog,
  Cloud,
  Lock,
  KeyRound,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import s from "@/components/features/features.module.css";
import c from "@/components/features/system-showcase.module.css";

const portalFlows = [
  {
    name: "New patient onboarding",
    result: "A patient arrives prepared — intake, consent and history already in the record.",
    steps: [
      [
        "Portal invitation",
        "An authenticated invite is sent after a patient schedules a first visit.",
      ],
      [
        "Intake & consent",
        "The patient completes intake forms and consents through the approved portal.",
      ],
      [
        "Document upload",
        "Insurance, ID and prior records are uploaded to encrypted cloud storage.",
      ],
      [
        "Care-team review",
        "Your team reviews the completed packet before the visit, with full context.",
      ],
    ],
  },
  {
    name: "Pre-visit prep",
    result: "Less clipboard time. More face-to-face time.",
    steps: [
      ["Pre-visit forms", "The patient completes condition-specific questionnaires from home."],
      [
        "At-home diagnostics",
        "An at-home blood test or diagnostic kit is ordered through our partner.",
      ],
      ["Results routed", "Results flow into the patient record for clinical review."],
      [
        "Visit ready",
        "Your provider opens the visit with intake, history and labs already connected.",
      ],
    ],
  },
  {
    name: "Secure messaging",
    result: "Questions answered between visits — without exposing the record to insecure channels.",
    steps: [
      [
        "Patient message",
        "The patient sends a non-urgent question through the authenticated portal.",
      ],
      ["Triage & routing", "The message is routed to the right role based on content and urgency."],
      ["Provider reply", "An authorized team member responds within the scoped workflow."],
      ["Logged & filed", "The exchange is logged and attached to the patient record."],
    ],
  },
  {
    name: "Results & follow-up",
    result: "Patients stay informed. Your team stays ahead of the next step.",
    steps: [
      ["Results released", "Approved results are released to the patient through the portal."],
      ["Follow-up task", "A follow-up task is created for the care team where indicated."],
      ["Patient acknowledgment", "The patient acknowledges receipt and next steps."],
      ["Record updated", "The record and care plan are updated with the full trail."],
    ],
  },
];

export function PatientPortals() {
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (step === 3) setPlaying(false);
      else setStep(step + 1);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [playing, step]);
  const flow = portalFlows[scenario];
  return (
    <section id="portals" className={`${s.connected} ${c.section}`}>
      <div className={c.intro}>
        <div>
          <span className={s.eyebrow}>
            <UserCog size={16} /> The patient portal
          </span>
          <h2>
            Between visits,
            <br />
            <span>still connected.</span>
          </h2>
          <p>
            An authenticated portal gives patients one approved place to complete forms, access
            documents, message your team and track their care — while your team keeps full control
            of access, scope and the record.
          </p>
          <a className={s.primary} href="/schedule-demo">
            Build your portal <ArrowRight size={18} />
          </a>
        </div>
      </div>
      <div className={c.walkthrough}>
        <div className={c.flowHeading}>
          <div>
            <span className={s.eyebrow}>See the patient journey, step by step</span>
            <h3>Watch one action become the next.</h3>
          </div>
          <button
            className={c.play}
            onClick={() => {
              if (playing) {
                setPlaying(false);
                return;
              }
              if (step === 3) setStep(0);
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setStep((value) => (value + 1) % 4);
                return;
              }
              setPlaying(true);
            }}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            <span>{playing ? "Pause walkthrough" : "Play walkthrough"}</span>
          </button>
        </div>
        <div className={s.filters} aria-label="Choose a portal workflow">
          {portalFlows.map((item, i) => (
            <button
              key={item.name}
              aria-pressed={scenario === i}
              onClick={() => {
                setScenario(i);
                setStep(0);
                setPlaying(false);
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
        <ol className={c.flowNodes}>
          {flow.steps.map(([title], i) => (
            <li key={title}>
              <button
                aria-current={step === i ? "step" : undefined}
                onClick={() => {
                  setStep(i);
                  setPlaying(false);
                }}
                data-complete={i < step}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <strong>{title}</strong>
              </button>
              {i < 3 && <ArrowRight className={c.connector} size={20} aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <div className={c.stepDetail} aria-live="polite">
          <span className={c.stepCount}>STEP {step + 1} OF 4</span>
          <div>
            <h4>{flow.steps[step][0]}</h4>
            <p>{flow.steps[step][1]}</p>
          </div>
          <button
            aria-label={step === 3 ? "Restart workflow" : "Next workflow step"}
            onClick={() => {
              setPlaying(false);
              setStep((step + 1) % 4);
            }}
          >
            {step === 3 ? <RotateCcw size={20} /> : <ArrowRight size={20} />}
          </button>
        </div>
        <p className={c.outcome}>
          <ArrowDown size={18} />
          {flow.result}
        </p>
      </div>
      <p className={s.note}>
        Illustrative portal workflows, not a live patient system. Access scope, messaging, document
        release and diagnostic integrations depend on eligible services, a signed BAA and your
        approved configuration. No real PHI is used in this preview.
      </p>
    </section>
  );
}

const securityLayers = [
  {
    icon: Lock,
    title: "Encryption everywhere",
    body: "Data is encrypted in transit (TLS) and at rest. Documents, imaging and records are stored in scoped, access-controlled storage — never exposed to unauthenticated channels.",
  },
  {
    icon: KeyRound,
    title: "Role-based access",
    body: "Least-privilege access for every role. Providers, MAs and front desk see only what their role requires, with access reviews built into the workflow.",
  },
  {
    icon: ScrollText,
    title: "Audit logging",
    body: "Every record access, message and document release is logged. Review who opened what and when, and surface anomalies before they become incidents.",
  },
  {
    icon: ShieldCheck,
    title: "Signed BAA",
    body: "HIPAA-ready projects include a signed Business Associate Agreement, eligible hosting and the safeguards, retention and breach procedures your compliance requires.",
  },
];

export function CloudAndHipaa() {
  return (
    <section id="cloud" className={s.medical}>
      <div className={s.medicalHeading}>
        <span className={s.eyebrow}>
          <Cloud size={16} /> Cloud storage & HIPAA
        </span>
        <h2>
          Encrypted at rest.
          <br />
          <span>Accountable in use.</span>
        </h2>
        <p>
          Scoped cloud storage for documents, imaging and records — with the encryption, access
          <br /> controls, audit logging and compliance safeguards your practice requires.
        </p>
      </div>
      <div
        id="hipaa"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 24,
          padding: "20px 0",
        }}
      >
        {securityLayers.map((layer) => (
          <div
            key={layer.title}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              padding: 28,
              borderRadius: 18,
              background: "color-mix(in srgb, var(--f-paper) 6%, transparent)",
              border: "1px solid color-mix(in srgb, var(--f-paper) 18%, transparent)",
            }}
          >
            <layer.icon
              size={28}
              style={{ color: "color-mix(in srgb, var(--f-paper) 70%, var(--f-blue))" }}
            />
            <h3 style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.03em" }}>
              {layer.title}
            </h3>
            <p style={{ opacity: 0.78, fontSize: 15, lineHeight: 1.65 }}>{layer.body}</p>
          </div>
        ))}
      </div>
      <div className={s.compliance}>
        <ShieldCheck size={24} />
        <div>
          <strong>A HIPAA-compliant workflow takes more than a feature.</strong>
          <p>
            Before any protected health information is used, confirm the applicable BAA, hosting and
            service eligibility, access controls, audit logging, encryption, retention policies and
            staff procedures. Custom EMRs require clinical validation; third-party tools and AI are
            not automatically approved for PHI. At-home diagnostic integrations depend on partner
            eligibility and clinical review. No patient data is used in this preview.
          </p>
        </div>
      </div>
    </section>
  );
}
