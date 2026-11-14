import { href } from "@/lib/routes";
import { MortgagePartners, MortgageIntegrations } from "@/components/mortgage/mortgage-ecosystem";
import { MortgageNurture } from "@/components/mortgage/mortgage-nurture";
import { MortgageCalculator } from "@/components/mortgage/mortgage-calculator";
import { MedicalAdvancedFeatures } from "./medical-advanced";
import s from "../mortgage/mortgage.module.css";

/** Visible FAQ on /medical-suite — exported so the route can feed the FAQPage JSON-LD. */
export const MEDICAL_FAQS: { q: string; a: string }[] = [
  {
    q: "Is the Medical Suite HIPAA-ready?",
    a: "The Medical Suite is HIPAA-ready and comes with a signed Business Associate Agreement (BAA). Your practice remains responsible for its own HIPAA compliance program.",
  },
  {
    q: "Does it replace my EMR?",
    a: "No. It works alongside your EMR, and can add custom clinical charting if you want charting in the same system. Your EMR stays the system of record for clinical care.",
  },
  {
    q: "Which EMR systems does it connect to?",
    a: "Connections are scoped to your practice through API, FHIR, HL7, webhooks and Zapier where your EMR supports them. We confirm the supported events, fields and permissions during setup.",
  },
  {
    q: "What does the AI receptionist handle?",
    a: "Calls and messages: booking, intake and routine administrative questions, with anything clinical or urgent handed to your staff. It never gives medical advice.",
  },
  {
    q: "How does lab report extraction work?",
    a: "It reads uploaded lab reports, extracts test names, values, units and reference ranges, matches the patient, and flags anything uncertain. Your staff reviews the results before anything is saved to the patient record.",
  },
  {
    q: "Can you build custom charting for my specialty?",
    a: "Yes. Charting is custom built to your practice's specifications, with pre-built templates available to start from.",
  },
  {
    q: "What does it cost?",
    a: "The Medical Suite starts at $597 per month per location, plus onboarding quoted on your demo call and usage billed by usage.",
  },
  {
    q: "Who builds and manages it?",
    a: "We build and configure it with you, and optional ongoing management is available.",
  },
];


export function MedicalSuitePage() {
  return (
    <main id="main" className={`${s.page} font-sans`}>
      <section className={s.hero}>
        <div className={s.breadcrumb}>
          <span>Studio Escrow / Industry suites</span>
          <a href="/mortgage-suite">Explore Mortgage Suite →</a>
        </div>
        <span className={s.eyebrow}>
          The healthcare practice platform — HIPAA-ready with a signed BAA
        </span>
        <h1>
          Medical<span>Suite.</span>
        </h1>
        <div className={s.heroBottom}>
          <div>
            <h2>
              Attract patients.
              <br />
              Book the visit. Care for the relationship.
            </h2>
            <p>
              A HIPAA-ready CRM and patient communication system for medical practices, with a
              signed Business Associate Agreement. Bring patient CRM, referral tracking, an AI
              receptionist, patient portals, lab report extraction, custom clinical charting and
              team workforce tools into one platform — without replacing the EMR your practice
              trusts. Starting at $597 per month per location.
            </p>
            <div className={s.actions}>
              <a className={s.primary} href="/schedule-demo?lane=medical&from=medicalSuite">
                Build your medical system <span aria-hidden="true">→</span>
              </a>
              <a className={s.textLink} href="#nurture">
                Explore the patient journey ↓
              </a>
            </div>
          </div>
          <div className={s.heroImage}>
            <img
              src="/icon.svg"
              alt="Studio Escrow mark — connected patient care platform"
              width={1024}
              height={768}
              sizes="(max-width: 760px) 100vw, 45vw"
            />
            <span>One home for every patient relationship.</span>
          </div>
        </div>
        <div className={s.audience}>
          <span>Medical practices</span>
          <span>Med spas</span>
          <span>Hormone clinics</span>
          <span>Wellness centers</span>
        </div>
      </section>
      <MortgagePartners />
      <nav className={s.sectionNav} aria-label="Medical Suite sections">
        <a href="#nurture">The patient journey</a>
        <a href="#features">Your toolkit</a>
        <a href="#clinical-infrastructure">Clinical infrastructure</a>
        <a href="#integrations">Integrations</a>
        <a href="#calculator">Explore the numbers</a>
      </nav>

      {/* Patient journey — interactive scroll-driven, same as mortgage */}
      <MortgageNurture industry="healthcare" />

      {/* Features accordion — mirrors the mortgage feature section */}
      <section id="features" className={`${s.section} ${s.featureSection}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Less chasing. More caring.</span>
          <h2>
            Every signal.
            <br />A thoughtful next step.
          </h2>
          <p>
            Open a capability to see how it fits into your patient workflow. Your practice remains
            responsible for its own HIPAA compliance program.
          </p>
        </div>
        <div className={s.featureList}>
          {[
            [
              "HIPAA-ready patient CRM",
              "Every patient, inquiry and referral source in one record.",
              "Bring patient records, referral tracking and conversation history together in a HIPAA-ready environment covered by a signed BAA. Your team sees the full picture from first call to next visit, without juggling disconnected tools.",
            ],
            [
              "AI medical receptionist",
              "Answers calls and messages around the clock, books visits and hands off to your staff.",
              "The AI receptionist handles booking, intake and routine administrative questions, and hands anything clinical or urgent to your staff. It never gives medical advice — your care team stays in control of every clinical decision.",
            ],
            [
              "Patient portals",
              "A branded, secure place for patients to message you, book and complete forms.",
              "Give patients a white-label, mobile-ready portal on your own domain. They can log in with magic links or biometrics, complete pre-visit intake, view appointments, check lab results and pay co-pays — all in one branded experience.",
            ],
            [
              "Lab report AI",
              "Reads uploaded lab reports and flags anything uncertain, with staff review before anything is saved.",
              "Upload lab reports and the AI extracts test names, values, units and reference ranges, matches the patient, and flags anything uncertain. Your staff reviews the results before anything is saved to the patient record.",
            ],
            [
              "Custom EMR and clinical charting",
              "Charts built around your practice's exact workflows.",
              "Want charting in the same system? We build clinical charts around your practice's specifications, with pre-built templates available to start from. Your care team documents the way they actually work.",
            ],
            [
              "HIPAA dashboard",
              "One place to review access, activity and compliance-related tasks.",
              "See who accessed what, when, and from where. Audit logging, role-based access and activity tracking give your team a clear, centralized view of everything that happens across the platform.",
            ],
            [
              "Smart scheduling & reminders",
              "Multi-provider calendars, automated confirmations and no-show recovery.",
              "Coordinate provider and room calendars, send SMS and email reminders automatically, and trigger no-show recovery sequences. Fewer empty slots, fewer missed visits, fuller schedules.",
            ],
            [
              "Recall, reactivation & retention",
              "Automated recall sequences for refills, touch-ups and annual checks.",
              "Keep patients coming back with recall sequences for aesthetic touch-ups, hormone refills and annual wellness checks. Appointment events trigger the right follow-up at the right time.",
            ],
            [
              "Reputation tools",
              "Request reviews and respond to feedback from one place.",
              "Send review requests at the right moment after a visit and respond to patient feedback from a single inbox. Build a steady, authentic reputation across Google and your practice channels.",
            ],
          ].map(([title, subtitle, body], i) => (
            <details key={title} open={i === 0}>
              <summary>
                <div>
                  <h3>{title}</h3>
                  <p>{subtitle}</p>
                </div>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Clinical infrastructure — custom patient portals, HIPAA EMR, lab integration */}
      <MedicalAdvancedFeatures />

      {/* Integrations directory — healthcare-aware */}
      <MortgageIntegrations industry="healthcare" />

      {/* Calculator — interactive, same as mortgage */}
      <MortgageCalculator />

      <section className={s.cta}>
        <span className={s.eyebrow}>Built for your practice. Managed with you.</span>
        <h2>
          Give your front desk
          <br />a superpower.
        </h2>
        <p>
          Map your patient journey, connect your tools and design a follow-up system your team can
          actually use. We build and configure it with you — so your practice runs itself while you
          focus on care. Your practice remains responsible for its own HIPAA compliance program.
        </p>
        <a className={s.lightButton} href="/schedule-demo?lane=medical&from=medicalSuite">
          Let&apos;s build your Medical Suite <span aria-hidden="true">→</span>
        </a>
      </section>
      <section className={`${s.section} ${s.faq}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Good questions. Clear answers.</span>
          <h2>
            Before you
            <br />
            move forward.
          </h2>
        </div>
        <div>
          {[
            [
              "Is the Medical Suite HIPAA-ready?",
              "The Medical Suite is HIPAA-ready and comes with a signed Business Associate Agreement (BAA). Your practice remains responsible for its own HIPAA compliance program.",
            ],
            [
              "Does it replace my EMR?",
              "No. It works alongside your EMR, and can add custom clinical charting if you want charting in the same system. Your EMR stays the system of record for clinical care.",
            ],
            [
              "Which EMR systems does it connect to?",
              "Connections are scoped to your practice through API, FHIR, HL7, webhooks and Zapier where your EMR supports them. We confirm the supported events, fields and permissions during setup.",
            ],
            [
              "What does the AI receptionist handle?",
              "Calls and messages: booking, intake and routine administrative questions, with anything clinical or urgent handed to your staff. It never gives medical advice.",
            ],
            [
              "How does lab report extraction work?",
              "It reads uploaded lab reports, extracts test names, values, units and reference ranges, matches the patient, and flags anything uncertain. Your staff reviews the results before anything is saved to the patient record.",
            ],
            [
              "Can you build custom charting for my specialty?",
              "Yes. Charting is custom built to your practice's specifications, with pre-built templates available to start from.",
            ],
            [
              "What does it cost?",
              "The Medical Suite starts at $597 per month per location, plus onboarding quoted on your demo call and usage billed by usage.",
            ],
            [
              "Who builds and manages it?",
              "We build and configure it with you, and optional ongoing management is available.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
