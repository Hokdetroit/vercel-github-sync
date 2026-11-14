import { createFileRoute } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { routes, href } from "@/lib/routes";
import s from "@/components/pricing/enterprise-pricing.module.css";

export const Route = createFileRoute("/enterprise-pricing")({
  head: () => {
    const meta = routes.enterprisePricing;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: EnterprisePricingPage,
});

const AUDIENCE = [
  {
    n: "01",
    title: "Larger teams",
    body: "Organizations that need more than a standard plan — custom roles, reporting, and capacity.",
  },
  {
    n: "02",
    title: "Multi-location groups",
    body: "Practices and businesses operating across several locations, each with its own pipelines and accounts.",
  },
  {
    n: "03",
    title: "Complex stacks",
    body: "Teams with existing systems — EHRs, CRMs, dialers, or data warehouses — that need to connect cleanly.",
  },
];

const CUSTOMIZE = [
  {
    label: "Architecture",
    items: [
      {
        t: "Multi-location structure",
        d: "Structure accounts, pipelines, reporting and permissions across every location.",
      },
      {
        t: "Custom integrations",
        d: "Connect the systems your teams already depend on — EHR, telephony, data, payments.",
      },
      {
        t: "Custom portals",
        d: "Portals shaped around your customers, clients, patients, or partners.",
      },
      {
        t: "Data and reporting",
        d: "Dashboards and exports that map to how your leadership reads the business.",
      },
    ],
  },
  {
    label: "Delivery",
    items: [
      {
        t: "Dedicated onboarding",
        d: "A guided rollout planned with your operations and compliance teams.",
      },
      {
        t: "White-glove migration",
        d: "We move contacts, histories, and active pipelines from your old stack.",
      },
      {
        t: "Workflow build-out",
        d: "Automations scoped to your real processes — intake, nurture, follow-up, retention.",
      },
      {
        t: "Ongoing optimization",
        d: "A named partner reviews usage quarterly and tunes your setup as you grow.",
      },
    ],
  },
];

const TIERS = [
  {
    id: "assisted",
    name: "Assisted rollout",
    price: "Quoted on the demo call",
    tagline: "Setup done with you over a few weeks.",
    feats: [
      "Branding, website and CRM configured",
      "Standard integrations connected",
      "Core workflows built and tested",
      "Team training and handover",
    ],
  },
  {
    id: "managed",
    name: "Managed deployment",
    price: "Custom",
    badge: "Most chosen",
    featured: true,
    tagline: "Done-for-you across locations and teams.",
    feats: [
      "Everything in Assisted rollout",
      "Multi-location architecture",
      "Custom integrations and portals",
      "Data migration and reconciliation",
      "Quarterly optimization reviews",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise partnership",
    price: "Custom",
    tagline: "Ongoing partnership with SLA and roadmap.",
    feats: [
      "Everything in Managed deployment",
      "Dedicated account partner",
      "Priority support and SLA",
      "Custom AI agent training",
      "Roadmap and security review",
    ],
  },
];

const STEPS = [
  {
    t: "Discovery call",
    d: "We learn your team, locations, existing systems, and the outcomes you're chasing — no pressure, no script.",
  },
  {
    t: "Scope and quote",
    d: "You receive a written scope with the engagement tier, timeline, integrations, and a fixed or not-to-exceed price.",
  },
  {
    t: "Build and connect",
    d: "We configure the platform, build the workflows, connect your integrations, and migrate the data that matters.",
  },
  {
    t: "Launch and train",
    d: "Your team goes live with training, documentation, and a named partner for the first 30 days.",
  },
  {
    t: "Optimize over time",
    d: "Quarterly reviews tune usage, automations, and AI agents as your business and the platform grow together.",
  },
];

function EnterprisePricingPage() {
  return (
    <div className={s.page}>
      {/* Blue Hero */}
      <section className={s.hero} aria-labelledby="enterprise-title">
        <div className={s.heroInner}>
          <span className={s.eyebrow}>Enterprise pricing</span>
          <h1 id="enterprise-title" className={s.heroTitle}>
            Pricing built around
            <br />
            your organization.
          </h1>
          <p className={s.heroSub}>
            Custom Studio Escrow plans for larger teams, multi-location groups, and complex stacks.
            Scoped with you, billed simply, and delivered with a named partner.
          </p>
          <div className={s.heroActions}>
            <a href={href("scheduleDemo")} className={s.btnPrimary}>
              <span>Book a discovery call</span>
              <ArrowRight size={16} />
            </a>
            <a href={href("pricing")} className={s.btnGhost}>
              <span>See standard plans</span>
            </a>
          </div>
        </div>
      </section>

      {/* Sheet */}
      <div className={s.sheet}>
        <div className={s.container}>
          {/* Who it's for */}
          <section className={s.section} aria-labelledby="who-title">
            <div className={s.sectionHead}>
              <h2 id="who-title" className={s.sectionTitle}>
                Who enterprise <strong>is for</strong>
              </h2>
              <p className={s.sectionSub}>
                Enterprise is right when standard plans stop fitting — more locations, more systems,
                or a team that needs a guided rollout instead of self-serve setup.
              </p>
            </div>
            <ul className={s.audienceGrid}>
              {AUDIENCE.map((a) => (
                <li key={a.n} className={s.audienceCard}>
                  <span className={s.audienceNum}>{a.n}</span>
                  <h3 className={s.audienceTitle}>{a.title}</h3>
                  <p className={s.audienceBody}>{a.body}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* What can be customized */}
          <section className={s.section} aria-labelledby="customize-title">
            <div className={s.sectionHead}>
              <h2 id="customize-title" className={s.sectionTitle}>
                What we can <strong>customize</strong>
              </h2>
              <p className={s.sectionSub}>
                Every enterprise engagement starts from the same platform and bends it to the way
                your organization actually works.
              </p>
            </div>
            <div className={s.capabilities}>
              {CUSTOMIZE.map((group) => (
                <div key={group.label} className={s.capGroup}>
                  <p className={s.capLabel}>{group.label}</p>
                  <ul className={s.capList}>
                    {group.items.map((item) => (
                      <li key={item.t} className={s.capItem}>
                        <span className={s.capItemDot} aria-hidden="true">
                          <Check size={15} strokeWidth={2.5} />
                        </span>
                        <span className={s.capItemText}>
                          <strong>{item.t}</strong>
                          <span>{item.d}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Engagement tiers */}
          <section className={s.section} aria-labelledby="tiers-title">
            <div className={s.sectionHead}>
              <h2 id="tiers-title" className={s.sectionTitle}>
                Choose your <strong>engagement</strong>
              </h2>
              <p className={s.sectionSub}>
                Enterprise pricing is built around the level of delivery and partnership you need —
                not a fixed monthly seat count. Confirm scope and price with our team before
                subscribing.
              </p>
            </div>
            <ul className={s.tiers}>
              {TIERS.map((tier) => (
                <li key={tier.id} className={`${s.tier} ${tier.featured ? s.tierFeatured : ""}`}>
                  {tier.badge ? <span className={s.tierBadge}>{tier.badge}</span> : null}
                  <h3 className={s.tierName}>{tier.name}</h3>
                  <div className={s.tierPrice}>
                    <strong>{tier.price}</strong>
                  </div>
                  <p className={s.tierTagline}>{tier.tagline}</p>
                  <ul className={s.tierFeats}>
                    {tier.feats.map((f) => (
                      <li key={f}>
                        <Check size={16} strokeWidth={2} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={href("scheduleDemo")} className={s.tierCta}>
                    <span>Scope this tier</span>
                    <ArrowRight size={15} />
                  </a>
                </li>
              ))}
            </ul>
            <p className={s.pricingNote}>
              Prices in USD. Enterprise engagements are quoted to scope. Messaging, calling, AI
              usage, and implementation may carry additional charges.
            </p>
          </section>

          {/* How it works */}
          <section className={s.section} aria-labelledby="how-title">
            <div className={s.sectionHead}>
              <h2 id="how-title" className={s.sectionTitle}>
                How an enterprise <strong>engagement works</strong>
              </h2>
              <p className={s.sectionSub}>
                A clear path from first call to ongoing optimization — no surprises in scope or
                price.
              </p>
            </div>
            <ol className={s.timeline}>
              {STEPS.map((step) => (
                <li key={step.t}>
                  <div className={s.timelineBody}>
                    <strong>{step.t}</strong>
                    <p>{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Migration + Security */}
          <section className={s.section} aria-labelledby="migration-security">
            <div className={s.sectionHead}>
              <h2 id="migration-security" className={s.sectionTitle}>
                Migration & <strong>security</strong>
              </h2>
              <p className={s.sectionSub}>
                We move what matters and keep it protected. Healthcare engagements can run on the
                HIPAA-ready Medical Suite with a Business Associate Agreement.
              </p>
            </div>
            <div className={s.infoPair}>
              <div className={s.infoCard}>
                <h3>White-glove migration</h3>
                <p>
                  We migrate contacts, conversation histories, active pipelines, and calendars from
                  your existing stack — with reconciliation so nothing is lost in the move.
                </p>
                <ul className={s.infoCheckList}>
                  <li>
                    <Check size={16} strokeWidth={2} />
                    <span>Contacts, notes, and histories imported</span>
                  </li>
                  <li>
                    <Check size={16} strokeWidth={2} />
                    <span>Active pipelines and open tasks mapped</span>
                  </li>
                  <li>
                    <Check size={16} strokeWidth={2} />
                    <span>Reconciliation against your source data</span>
                  </li>
                </ul>
              </div>
              <div className={s.infoCard}>
                <h3>Security & compliance</h3>
                <p>
                  Enterprise engagements include access controls, audit logging, and a security
                  review. Healthcare teams can add the HIPAA-ready Medical Suite and a BAA.
                </p>
                <ul className={s.infoCheckList}>
                  <li>
                    <Check size={16} strokeWidth={2} />
                    <span>Role-based access and permissions</span>
                  </li>
                  <li>
                    <Check size={16} strokeWidth={2} />
                    <span>Audit trails and exportable logs</span>
                  </li>
                  <li>
                    <Check size={16} strokeWidth={2} />
                    <span>HIPAA-ready Medical Suite with BAA available</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Closing CTA */}
      <section className={s.closing} aria-labelledby="closing-title">
        <div className={s.closingInner}>
          <h2 id="closing-title" className={s.closingTitle}>
            Let's scope
            <strong>your enterprise plan.</strong>
          </h2>
          <div className={s.closingActions}>
            <a href={href("scheduleDemo")} className={s.btnPrimary}>
              <span>Book a demo</span>
              <ArrowRight size={16} />
            </a>
            <a href={href("pricing")} className={s.btnGhost}>
              <span>See standard plans</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
