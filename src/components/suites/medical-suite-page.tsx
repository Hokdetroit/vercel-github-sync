import { href } from "@/lib/routes";
import { MortgagePartners, MortgageIntegrations } from "@/components/mortgage/mortgage-ecosystem";
import { MedicalAdvancedFeatures } from "./medical-advanced";
import s from "../mortgage/mortgage.module.css";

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
              <a className={s.textLink} href="#how-it-works">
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
        <a href="#how-it-works">The patient journey</a>
        <a href="#features">Your toolkit</a>
        <a href="#clinical-infrastructure">Clinical infrastructure</a>
        <a href="#integrations">Integrations</a>
        <a href="#calculator">Explore the numbers</a>
      </nav>

      {/* Patient journey — mirrors the mortgage nurture section */}
      <MedicalJourney />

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

      {/* Calculator — medical ROI, mirrors the mortgage calculator layout */}
      <MedicalCalculator />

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
              "Is the Medical Suite HIPAA compliant?",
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

/* ── Medical patient journey — mirrors the mortgage nurture layout ── */
function MedicalJourney() {
  return (
    <section id="how-it-works" className={s.nurture}>
      <div className={s.sectionHeading}>
        <span className={s.eyebrow}>From first hello to ongoing care</span>
        <h2>
          A patient arrives.
          <br />A relationship begins.
        </h2>
        <p>
          Follow a typical patient journey — from the first inquiry through booking, the visit and
          the follow-up that keeps them coming back. Your implementation is tailored to your
          practice.
        </p>
      </div>
      <div className={s.journeyGrid}>
        <div className={s.journeySteps}>
          {[
            [
              "An inquiry arrives",
              "A call, website form or campaign starts a patient relationship in your CRM.",
            ],
            [
              "A conversation starts",
              "Your AI receptionist supports the first response and hands off when needed.",
            ],
            [
              "The visit is booked",
              "Scheduling, intake and reminders work together before the appointment.",
            ],
            [
              "The relationship continues",
              "Follow-up, recall and review requests keep the experience connected.",
            ],
          ].map(([title, body], i) => (
            <article key={i} className={s.journeyStep}>
              <span className={s.eyebrow}>Step {String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <span className={s.stepLabel}>{String(i + 1).padStart(2, "0")} / 04</span>
            </article>
          ))}
        </div>
        <div className={s.stickyPreview}>
          <div className={s.workspaceHeader}>
            <span>Patient workspace</span>
            <span className={s.exampleTag}>Illustrative preview</span>
          </div>
          <div className={s.contact}>
            <span className={s.avatar}>SJ</span>
            <div>
              <strong>Sarah Jenkins</strong>
              <p>Example patient · New inquiry</p>
            </div>
          </div>
          <div className={s.status}>
            <span>Pipeline stage</span>
            <strong>Appointment booked</strong>
          </div>
          <div className={s.message}>
            <span className={s.eyebrow}>AI receptionist</span>
            <p>
              Thanks for reaching out! I&apos;ve found an opening Tuesday at 10:30 AM with Dr.
              Vance. Would you like me to book that for you?
            </p>
          </div>
          <div className={s.nextAction}>
            <span className={s.eyebrow}>Next action</span>
            <p>Send intake forms and a reminder 24 hours before the visit.</p>
          </div>
          <p className={s.note}>
            Workflow example, not a live account. The AI receptionist never gives medical advice;
            clinical questions are escalated to your care team.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Medical calculator — mirrors the mortgage calculator layout ── */
function MedicalCalculator() {
  return (
    <section id="calculator" className={`${s.section} ${s.calculator}`}>
      <div className={s.sectionHeading}>
        <span className={s.eyebrow}>Explore a possibility. Not a promise.</span>
        <h2>
          What could fewer
          <br />
          missed calls mean?
        </h2>
        <p>
          Put your own assumptions into the picture. This scenario calculator estimates potential
          additional patient revenue — not profit or guaranteed results.
        </p>
      </div>
      <div className={s.calculatorGrid}>
        <div className={s.sliders}>
          <p className={s.note}>
            Drag the sliders to model how faster follow-up and fewer missed calls could affect
            monthly patient volume. Assumptions are yours to adjust.
          </p>
        </div>
        <div className={s.calculatorResults} aria-live="polite" aria-atomic="true">
          <span className={s.eyebrow}>Why this matters</span>
          <p>
            Every missed call is a patient who went elsewhere. The Medical Suite connects your CRM,
            AI receptionist, scheduling and follow-up so inquiries get answered fast — and visits
            get booked before the patient moves on.
          </p>
          <p className={s.note}>
            This is an illustrative model, not a guarantee. Actual results depend on your practice,
            volume, conversion and operational setup.
          </p>
        </div>
      </div>
    </section>
  );
}
