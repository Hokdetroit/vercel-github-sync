import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { CtaBand } from "@/components/site/cta-band";
import { FaqBlock, type FaqItem } from "@/components/site/faq-block";
import { JsonLd } from "@/components/site/json-ld";
import { LastUpdated } from "@/components/site/last-updated";
import { Seo } from "@/components/site/seo";
import { PLANS, SITE_NAME, SITE_URL, HIPAA_RESPONSIBILITY } from "@/lib/site-config";
import { canonicalUrl, livePaths } from "@/lib/routes";
import { MedicalEcosystem } from "./medical-ecosystem";
import { MedicalAdvancedFeatures } from "./medical-advanced";
import s from "./suites.module.css";

const TODAY = "2026-11-13";
const PATH = "/medical-suite";
const MEDICAL_PRICE_LABEL = PLANS.medical.label; // "Starting at $597 per month per location"
const CUSTOM_LABEL = PLANS.custom.label; // "Custom pricing"

/** Module cards: title, benefit sentence, target path. Linked only when live. */
const MODULES: { title: string; body: string; href: string }[] = [
  {
    title: "Patient CRM and referrals",
    body: "Every patient, inquiry and referral source in one record.",
    href: "/medical-suite/patient-crm",
  },
  {
    title: "AI medical receptionist",
    body: "Answers calls and messages, books visits and hands off to your staff, around the clock.",
    href: "/medical-suite/ai-receptionist",
  },
  {
    title: "Patient portals",
    body: "A branded, secure place for patients to message you, book and complete forms.",
    href: "/medical-suite/patient-portals",
  },
  {
    title: "Lab report AI",
    body: "Reads uploaded lab reports and flags anything uncertain, with staff review before anything is saved.",
    href: "/medical-suite/lab-processing",
  },
  {
    title: "Custom EMR and clinical charting",
    body: "Charts built around your practice's exact workflows.",
    href: "/medical-suite/custom-emr",
  },
  {
    title: "HIPAA dashboard",
    body: "One place to review access, activity and compliance-related tasks.",
    href: "/medical-suite/hipaa-dashboard",
  },
  {
    title: "Integrations",
    body: "Works alongside your EMR, scoped to your practice.",
    href: "/medical-suite/integrations",
  },
  {
    title: "Workforce",
    body: "Staff schedules, time, SOPs, inventory and projects in the same system.",
    href: "/workforce",
  },
];

const FAQ: FaqItem[] = [
  {
    q: "Is the Medical Suite HIPAA compliant?",
    a: "The Medical Suite is HIPAA-ready and comes with a signed BAA, and your practice remains responsible for its own HIPAA compliance program.",
  },
  {
    q: "Does it replace my EHR?",
    a: "No. It works alongside your EMR, and can add custom charting if you want charting in the same system.",
  },
  {
    q: "Which EMR systems does it connect to?",
    a: "Connections are scoped to your practice through API, FHIR, HL7, webhooks and Zapier where your EMR supports them.",
  },
  {
    q: "What does the AI receptionist handle?",
    a: "Calls and messages: booking, intake and routine administrative questions, with anything clinical or urgent handed to your staff. It never gives medical advice.",
  },
  {
    q: "How does lab report extraction work?",
    a: "It reads uploaded lab reports, extracts test names, values, units and reference ranges, matches the patient, and flags anything uncertain. Your staff reviews the results before anything is saved.",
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
  const orgId = `${SITE_URL}/#organization`;
  const webId = `${SITE_URL}/#website`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Studio Escrow Medical Suite",
    serviceType: "Healthcare practice CRM and patient communication",
    provider: { "@type": "Organization", "@id": orgId, name: SITE_NAME },
    areaServed: { "@type": "Country", name: "US" },
    offers: {
      "@type": "Offer",
      price: String(PLANS.medical.price),
      priceCurrency: "USD",
      description: MEDICAL_PRICE_LABEL,
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Medical Suite | Studio Escrow",
    description:
      "Connect patient CRM, AI receptionist, scheduling, intake and follow-up with a managed, HIPAA-ready Medical Suite for your practice.",
    url: canonicalUrl(PATH),
    isPartOf: { "@type": "WebSite", "@id": webId },
    publisher: { "@type": "Organization", "@id": orgId },
    dateModified: TODAY,
  };

  return (
    <main id="main" className={`${s.page} font-sans`}>
      <Seo
        routeId="medicalSuite"
        title="Medical Suite | Studio Escrow"
        description="HIPAA-ready CRM, patient communication and charting for medical practices. Patient CRM, AI receptionist, portals, lab AI and a signed BAA."
      />
      <JsonLd data={[serviceSchema, webPageSchema]} />

      {/* 1. Breadcrumb */}
      <div className={s.msCrumb}>
        <Breadcrumbs routeId="medicalSuite" />
      </div>

      {/* 2. Hero */}
      <section className={s.msHero} aria-labelledby="ms-title">
        <p className={s.eyebrow}>The healthcare practice platform</p>
        <h1 id="ms-title" className={s.msH1}>
          Medical Suite: HIPAA-ready CRM, patient communication and charting for medical practices.
        </h1>
        <p className={s.msDefinition}>
          The Studio Escrow Medical Suite is a HIPAA-ready CRM and patient communication system for
          medical practices, with a signed Business Associate Agreement. It brings patient CRM,
          referral tracking, an AI receptionist, patient portals, lab report extraction, custom
          clinical charting and team workforce tools into one platform. {MEDICAL_PRICE_LABEL}.
        </p>
        <p className={s.msPunch}>
          Stop losing patients to missed calls, slow follow-up and a stack of tools that don't talk
          to each other.
        </p>

        <form
          className={s.msForm}
          action="/schedule-demo"
          method="get"
          aria-label="Book a medical demo"
        >
          <input type="hidden" name="lane" value="medical" />
          <input type="hidden" name="from" value={PATH} />
          <div className={s.msFormRow}>
            <label className={s.msField}>
              <span>Name</span>
              <input type="text" name="name" autoComplete="name" required placeholder="Your name" />
            </label>
            <label className={s.msField}>
              <span>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@practice.com"
              />
            </label>
          </div>
          <div className={s.msFormRow}>
            <label className={s.msField}>
              <span>Phone</span>
              <input type="tel" name="phone" autoComplete="tel" placeholder="Phone number" />
            </label>
            <label className={s.msField}>
              <span>Practice name</span>
              <input type="text" name="practice" placeholder="Your practice" />
            </label>
          </div>
          <button type="submit" className={s.msFormBtn}>
            Book a medical demo <span aria-hidden="true">→</span>
          </button>
          <p className={s.msFormNote}>Please don't include any patient information.</p>
        </form>
      </section>

      {/* 3. What's included */}
      <section id="included" className={s.msSection} aria-labelledby="included-title">
        <div className={s.sectionHeading}>
          <p className={s.eyebrow}>Everything in one platform</p>
          <h2 id="included-title">What's included in the Medical Suite?</h2>
        </div>
        <div className={s.features}>
          {MODULES.map((mod) => {
            const live = livePaths.includes(mod.href);
            const inner = (
              <>
                <span className={s.featureMark} aria-hidden="true">
                  →
                </span>
                <h3>{mod.title}</h3>
                <p>{mod.body}</p>
              </>
            );
            return live ? (
              <a key={mod.title} href={mod.href} className={s.msModuleLink}>
                {inner}
              </a>
            ) : (
              <article key={mod.title} className={s.msModuleCard}>
                {inner}
              </article>
            );
          })}
        </div>
      </section>

      {/* Clinical infrastructure (kept from existing page) */}
      <MedicalAdvancedFeatures />

      {/* 4. How it works with EMR */}
      <section id="emr" className={s.msSection} aria-labelledby="emr-title">
        <div className={s.sectionHeading}>
          <p className={s.eyebrow}>Your EMR stays. The experience connects.</p>
          <h2 id="emr-title">How does the Medical Suite work with my EMR?</h2>
          <p>
            The Medical Suite runs alongside your EMR, or adds custom clinical charting built to
            your practice's specifications with pre-built templates to start from.
          </p>
        </div>
        <div className={s.msTwoCol}>
          <div className={s.msCol}>
            <h3>Run it alongside your EMR</h3>
            <p>
              Keep the clinical software your physicians already trust. Studio Escrow handles the
              patient acquisition, communication, scheduling and follow-up around it, so your EMR
              stays the system of record for clinical care while every conversation and appointment
              stays connected in one place.
            </p>
          </div>
          <div className={s.msCol}>
            <h3>Add custom clinical charting</h3>
            <p>
              Want charting in the same system? We build clinical charts around your practice's
              exact workflows, with pre-built templates available to start from. Your care team
              documents the way they actually work, not the way a generic template forces them to.
            </p>
          </div>
        </div>
        <p className={s.msLight}>Connects to most major e-prescribing platforms.</p>
      </section>

      {/* Integrations ecosystem (kept from existing page) */}
      <MedicalEcosystem />

      {/* 5. Onboarding */}
      <section id="onboarding" className={s.msSection} aria-labelledby="onboarding-title">
        <div className={s.sectionHeading}>
          <p className={s.eyebrow}>Built with you, not handed to you</p>
          <h2 id="onboarding-title">How does onboarding work?</h2>
        </div>
        <ol className={s.msSteps}>
          <li>
            <span className={s.msStepNum}>1</span>
            <span>Discovery call: we map your workflows and sign your BAA.</span>
          </li>
          <li>
            <span className={s.msStepNum}>2</span>
            <span>We build and configure your system around your practice.</span>
          </li>
          <li>
            <span className={s.msStepNum}>3</span>
            <span>We train your staff.</span>
          </li>
          <li>
            <span className={s.msStepNum}>4</span>
            <span>You go live.</span>
          </li>
          <li>
            <span className={s.msStepNum}>5</span>
            <span>Optional ongoing management keeps it sharp.</span>
          </li>
        </ol>
        <p className={s.msLight}>Onboarding is quoted on your demo call based on your practice.</p>
      </section>

      {/* 6. HIPAA */}
      <section id="hipaa" className={s.msSection} aria-labelledby="hipaa-title">
        <div className={s.sectionHeading}>
          <p className={s.eyebrow}>Protected by design</p>
          <h2 id="hipaa-title">How does Studio Escrow handle HIPAA?</h2>
        </div>
        <ul className={s.msHipaaList}>
          <li>Signed Business Associate Agreement (BAA)</li>
          <li>Encryption for data at rest and in transit</li>
          <li>Audit logging of access and activity</li>
          <li>Role-based access for your team</li>
          <li>Secure patient messaging</li>
          <li>Workforce inside the same covered environment</li>
        </ul>
        <p className={s.msResponsibility}>{HIPAA_RESPONSIBILITY}</p>
        {livePaths.includes("/compliance-security") ? (
          <a className={s.textLink} href="/compliance-security">
            Read the full compliance and security overview <span aria-hidden="true">→</span>
          </a>
        ) : null}
      </section>

      {/* 7. Cost */}
      <section id="cost" className={s.msSection} aria-labelledby="cost-title">
        <div className={s.sectionHeading}>
          <p className={s.eyebrow}>Clear, config-driven pricing</p>
          <h2 id="cost-title">What does the Medical Suite cost?</h2>
        </div>
        <table className={s.msTable}>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Price</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Medical Suite subscription</td>
              <td>{MEDICAL_PRICE_LABEL}</td>
            </tr>
            <tr>
              <td>Custom Pricing Package</td>
              <td>
                {CUSTOM_LABEL}, for custom charting, portals, multi-location rollout, migration and
                integrations
              </td>
            </tr>
            <tr>
              <td>Onboarding</td>
              <td>Quoted on your demo call</td>
            </tr>
            <tr>
              <td>Optional ongoing management</td>
              <td>Quoted on your demo call</td>
            </tr>
          </tbody>
        </table>
        <p className={s.msLight}>
          Calls, texts, email and AI usage are billed by usage.{" "}
          {livePaths.includes("/pricing") ? (
            <a className={s.textLink} href="/pricing">
              See full pricing <span aria-hidden="true">→</span>
            </a>
          ) : null}
        </p>
      </section>

      {/* 8. FAQ */}
      <FaqBlock items={FAQ} />

      {/* 9. CTA band */}
      <CtaBand
        title="Give your front desk"
        strong="a superpower."
        lane="medical"
        from="medicalSuite"
      />

      {/* 10. Last updated */}
      <div className={s.msLastUpdated}>
        <LastUpdated date={TODAY} />
      </div>
    </main>
  );
}
