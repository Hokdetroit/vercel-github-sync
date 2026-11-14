import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState } from "react";
import { routes, livePaths } from "@/lib/routes";
import { PLANS, PLAN_LIST, type Plan, type PlanId } from "@/lib/site-config";
import { Check, Minus, ArrowRight, ChevronDown, Plus } from "lucide-react";
import s from "@/components/pricing/pricing.module.css";
import { PageSchema } from "@/components/site/page-schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { LastUpdated } from "@/components/site/last-updated";

export const Route = createFileRoute("/pricing")({
  head: () => {
    const meta = routes.pricing;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PricingPage,
});

type TableValue = boolean | string;

interface ComparisonRow {
  name: string;
  business: TableValue;
  medical: TableValue;
  custom: TableValue;
}

interface ComparisonGroup {
  group: string;
  rows: ComparisonRow[];
}

const COMPARISON: ComparisonGroup[] = [
  {
    group: "Platform",
    rows: [
      { name: "CRM and contact management", business: true, medical: true, custom: true },
      { name: "Two-way messaging (SMS and email)", business: true, medical: true, custom: true },
      { name: "Scheduling, calendars and reminders", business: true, medical: true, custom: true },
      { name: "Funnels, websites and forms", business: true, medical: true, custom: true },
      { name: "Workflows and automations", business: true, medical: true, custom: true },
      { name: "Memberships", business: true, medical: true, custom: true },
      { name: "Reputation tools", business: true, medical: true, custom: true },
      { name: "AI Studio with Claude", business: true, medical: true, custom: true },
    ],
  },
  {
    group: "Medical Suite",
    rows: [
      {
        name: "HIPAA-ready environment with a signed BAA",
        business: false,
        medical: true,
        custom: true,
      },
      { name: "Patient CRM and referral tracking", business: false, medical: true, custom: true },
      { name: "AI medical receptionist", business: false, medical: true, custom: true },
      { name: "Patient portals", business: false, medical: true, custom: true },
      { name: "Lab report AI", business: false, medical: true, custom: true },
      { name: "HIPAA dashboard", business: false, medical: true, custom: true },
      {
        name: "EMR integrations scoped to your practice",
        business: false,
        medical: true,
        custom: true,
      },
      { name: "Full Workforce suite", business: false, medical: true, custom: true },
    ],
  },
  {
    group: "Custom Pricing Package",
    rows: [
      { name: "Custom clinical charting", business: false, medical: false, custom: true },
      { name: "Custom patient portals", business: false, medical: false, custom: true },
      { name: "Multi-location rollouts", business: false, medical: false, custom: true },
      { name: "Data migration", business: false, medical: false, custom: true },
      { name: "EMR and EHR integrations", business: false, medical: false, custom: true },
      { name: "Done-for-you setup", business: false, medical: false, custom: true },
    ],
  },
];

const PLAN_COLUMNS: { id: PlanId; name: string; price: string }[] = [
  { id: "business", name: PLANS.business.name, price: PLANS.business.short },
  { id: "medical", name: PLANS.medical.name, price: PLANS.medical.short },
  { id: "custom", name: PLANS.custom.name, price: PLANS.custom.short },
];

const USAGE_ITEMS = [
  { title: "Messaging", body: "SMS and email sending is billed by usage on top of your plan." },
  { title: "Calling", body: "Voice minutes and phone numbers are charged as you use them." },
  { title: "AI usage", body: "AI agent conversations and generation draw from usage allowances." },
  {
    title: "Onboarding",
    body: "Onboarding is quoted on the demo call. Optional ongoing management is quoted on the demo call.",
  },
];

const FAQS = [
  {
    q: "Which plan should I start with?",
    a: "Most businesses start on the Business plan for the core CRM, two-way messaging, scheduling, funnels and websites, workflows, forms, memberships, reputation tools and AI Studio with Claude. Healthcare practices should look at the Medical Suite, which includes everything in Business plus a HIPAA-ready environment with a signed BAA.",
  },
  {
    q: "Are there usage charges beyond the monthly price?",
    a: "Yes. Calls, texts, email and AI usage are billed by usage, with rates reviewed on the demo call. Optional ongoing management is quoted on the demo call.",
  },
  {
    q: "How is the Medical Suite priced for multiple locations?",
    a: "The Medical Suite is starting at $597 per month per location, and every location is covered by a BAA. It works alongside your existing EMR or EHR, and your practice remains responsible for its own HIPAA compliance program.",
  },
  {
    q: "What is the Custom Pricing Package?",
    a: "The Custom Pricing Package has no public price and is built by consultation. It is for custom clinical charting, custom patient portals, multi-location rollouts, data migration, EMR and EHR integrations and done-for-you setup. It includes everything in the Medical Suite.",
  },
  {
    q: "Can I change plans later?",
    a: "Yes. You can move between plans as your business grows. Talk to the Studio Escrow team to plan the switch so your workflows carry over cleanly.",
  },
];

function PricingPage() {
  const [locations, setLocations] = useState(1);

  return (
    <div className={s.page}>
      <PageSchema routeId="pricing" faqs={FAQS} />
      <Breadcrumbs routeId="pricing" />
      {/* Blue Hero */}
      <section className={s.hero} aria-labelledby="pricing-title">
        <div className={s.heroInner}>
          <span className={s.eyebrow}>Pricing</span>
          <h1 id="pricing-title" className={s.heroTitle}>
            One platform.
            <br />A plan for every stage.
          </h1>
          <p className={s.heroSub}>
            Start with the connected Business plan, add the HIPAA-ready Medical Suite, or choose a
            Custom Pricing Package built by consultation. Simple monthly pricing, no long-term
            contracts.
          </p>
        </div>
      </section>

      {/* Main Sheet */}
      <div className={s.sheet}>
        <div className={s.container}>
          {/* Plan Cards */}
          <ul className={s.cards}>
            {PLAN_LIST.map((plan) => {
              const isMedical = plan.id === "medical";
              const isCustom = plan.id === "custom";
              const numericPrice = plan.price ?? 0;
              const displayedPrice = isMedical ? numericPrice * locations : numericPrice;

              return (
                <li key={plan.id} className={s.card}>
                  <div className={s.cardHead}>
                    <div className={s.cardTitleRow}>
                      <h3 className={s.cardName}>{plan.name}</h3>
                    </div>
                    <p className={s.cardTagline}>{plan.tagline}</p>
                  </div>

                  <div className={s.priceRow}>
                    {isCustom ? (
                      <span className={s.amount}>Custom</span>
                    ) : (
                      <span className={s.amount}>${displayedPrice}</span>
                    )}
                    <span className={s.unit}>
                      {isCustom ? "pricing" : isMedical ? "/ month" : plan.unit}
                    </span>
                  </div>

                  <p className={s.setupText}>{isCustom ? "Built by consultation" : "\u00A0"}</p>

                  {isMedical ? (
                    <div className={s.stepper}>
                      <span className={s.stepperLabel}>Locations</span>
                      <div className={s.stepperControls}>
                        <button
                          type="button"
                          className={s.stepperBtn}
                          disabled={locations <= 1}
                          onClick={() => setLocations((n) => Math.max(1, n - 1))}
                          aria-label="Remove a location"
                        >
                          <Minus size={14} />
                        </button>
                        <span className={s.stepperCount}>{locations}</span>
                        <button
                          type="button"
                          className={s.stepperBtn}
                          onClick={() => setLocations((n) => n + 1)}
                          aria-label="Add a location"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className={s.stepperTotal}>
                        ${displayedPrice}
                        <small style={{ fontSize: "11px", fontWeight: 500, color: "var(--grey)" }}>
                          {" "}
                          / mo
                        </small>
                      </span>
                    </div>
                  ) : null}

                  <p className={s.audience}>{plan.audience}</p>

                  <ul className={s.featureList}>
                    {plan.features.map((feature) => (
                      <li key={feature} className={s.featureItem}>
                        <Check size={16} strokeWidth={2} className={s.checkIcon} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={livePaths.includes(plan.cta.href) ? plan.cta.href : plan.cta.href}
                    className={s.cardCta}
                  >
                    <span>{plan.cta.label}</span>
                    <ArrowRight size={15} />
                  </a>
                </li>
              );
            })}
          </ul>

          <p className={s.pricingNote}>
            Prices in USD. Calls, texts, email and AI usage are billed by usage, with rates reviewed
            on the demo call. Onboarding is quoted on the demo call.
          </p>

          {/* Comparison Table */}
          <section className={s.compareSection} aria-labelledby="compare-title">
            <div className={s.sectionHead}>
              <h2 id="compare-title" className={s.sectionTitle}>
                Compare <strong>every plan</strong>
              </h2>
              <p className={s.sectionSub}>
                See what each plan includes, side by side. Confirm current inclusions and limits
                before subscribing.
              </p>
            </div>

            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "34%" }}>
                      Feature
                    </th>
                    <th scope="col">
                      <span className={s.thName}>{PLANS.business.name}</span>
                      <span className={s.thPrice}>{PLANS.business.short}</span>
                    </th>
                    <th scope="col">
                      <span className={s.thName}>{PLANS.medical.name}</span>
                      <span className={s.thPrice}>{PLANS.medical.short}</span>
                    </th>
                    <th scope="col">
                      <span className={s.thName}>{PLANS.custom.name}</span>
                      <span className={s.thPrice}>{PLANS.custom.short}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((group) => (
                    <Fragment key={group.group}>
                      <tr className={s.groupRow}>
                        <th scope="colgroup" colSpan={4}>
                          {group.group}
                        </th>
                      </tr>
                      {group.rows.map((row) => (
                        <tr key={row.name}>
                          <th scope="row" style={{ fontWeight: 500, color: "var(--ink)" }}>
                            {row.name}
                          </th>
                          <td>
                            <RenderCellValue val={row.business} />
                          </td>
                          <td>
                            <RenderCellValue val={row.medical} />
                          </td>
                          <td>
                            <RenderCellValue val={row.custom} />
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile plan-by-plan comparison */}
            <MobileCompare />
          </section>

          {/* Pay for What You Actually Use */}
          <section className={s.usageSection} aria-labelledby="usage-title">
            <div className={s.sectionHead}>
              <h2 id="usage-title" className={s.sectionTitle}>
                Pay for what you <strong>actually use</strong>
              </h2>
              <p className={s.sectionSub}>
                Your plan covers the platform. Usage-based services are billed separately so you
                never pay for capacity you do not need.
              </p>
            </div>

            <ul className={s.usageGrid}>
              {USAGE_ITEMS.map((item) => (
                <li key={item.title} className={s.usageCard}>
                  <h3 className={s.usageCardTitle}>{item.title}</h3>
                  <p className={s.usageCardBody}>{item.body}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className={s.faqSection} aria-labelledby="faq-title">
            <div className={s.faqGrid}>
              <h2 id="faq-title" className={s.faqTitle}>
                Questions, <strong>answered</strong>
              </h2>
              <div className={s.faqList}>
                {FAQS.map((faq) => (
                  <details key={faq.q} className={s.faqItem}>
                    <summary className={s.faqSummary}>
                      <span>{faq.q}</span>
                      <ChevronDown className={s.faqIcon} />
                    </summary>
                    <p className={s.faqAnswer}>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Closing Call to Action */}
      <section className={s.closing} aria-labelledby="closing-title">
        <div className={s.closingInner}>
          <h2 id="closing-title" className={s.closingTitle}>
            Not sure which plan fits?
            <strong>We will map it with you.</strong>
          </h2>
          <div className={s.closingActions}>
            <a href="/schedule-demo" className={s.btnPrimary}>
              <span>Book a demo</span>
              <ArrowRight size={15} />
            </a>
            <a href="/features" className={s.btnGhost}>
              <span>Explore features</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
      <LastUpdated date={routes.pricing.lastModified} />
    </div>
  );
}

function RenderCellValue({ val }: { val: TableValue }) {
  if (val === true) {
    return <Check size={18} strokeWidth={2} className={s.iconIncluded} />;
  }
  if (val === false) {
    return <Minus size={16} strokeWidth={1.5} className={s.iconNotIncluded} />;
  }
  return <span className={s.valueText}>{val}</span>;
}

function MobileCompare() {
  const [active, setActive] = useState(0);
  const col = PLAN_COLUMNS[active];

  return (
    <div className={s.mobileCompare} aria-label="Plan comparison">
      <div className={s.mobileTabs} role="tablist" aria-label="Choose a plan to compare">
        {PLAN_COLUMNS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={s.mobileTab}
            onClick={() => setActive(i)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className={s.mobilePlanCard} role="tabpanel">
        <div className={s.mobilePlanHead}>
          <span className={s.mobilePlanName}>{col.name}</span>
          <span className={s.mobilePlanPrice}>{col.price}</span>
        </div>
        <div className={s.mobilePlanBody}>
          {COMPARISON.map((group) => (
            <div key={group.group} className={s.mobileGroup}>
              <span className={s.mobileGroupLabel}>{group.group}</span>
              <dl className={s.mobileRows}>
                {group.rows.map((row) => (
                  <div key={row.name} className={s.mobileRow}>
                    <dt>{row.name}</dt>
                    <dd>
                      <RenderCellValue val={row[col.id]} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
