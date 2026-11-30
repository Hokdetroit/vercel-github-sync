import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { routes, href } from "@/lib/routes";
import { House, ChevronRight, Check, X, ArrowRight } from "lucide-react";
import s from "@/components/compare/compare.module.css";

// Competitor comparison data replicating https://studioescrow.cloud/compare
interface CompetitorData {
  id: string;
  name: string;
  startingPrice: string;
  totalCost: string;
  features: {
    crm: boolean;
    workflowAutomations: boolean;
    advancedWorkflows: boolean;
    websiteFunnelBuilder: boolean;
    emailMarketing: boolean;
    twoWaySms: boolean;
    reputationManagement: boolean;
    idxIntegration: boolean;
    claudeAiAgents: boolean;
    unifiedInbox: boolean;
    coursesCommunities: boolean;
    documentSigning: boolean;
  };
}

const FEATURE_LABELS: Array<{ key: keyof CompetitorData["features"]; label: string }> = [
  { key: "crm", label: "CRM & Pipeline" },
  { key: "workflowAutomations", label: "Workflow Automations" },
  { key: "advancedWorkflows", label: "Advanced Workflows" },
  { key: "websiteFunnelBuilder", label: "Website & Funnel Builder" },
  { key: "emailMarketing", label: "Email Marketing" },
  { key: "twoWaySms", label: "2-Way SMS" },
  { key: "reputationManagement", label: "Reputation Management" },
  { key: "idxIntegration", label: "IDX Integration" },
  { key: "claudeAiAgents", label: "Native Claude AI Agents" },
  { key: "unifiedInbox", label: "Unified Inbox" },
  { key: "coursesCommunities", label: "Courses & Communities" },
  { key: "documentSigning", label: "Document Signing" },
];

const COMPETITORS: CompetitorData[] = [
  {
    id: "hubspot",
    name: "HubSpot",
    startingPrice: "Starting at $50+/mo",
    totalCost: "$500+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: true,
      emailMarketing: true,
      twoWaySms: false,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: true,
      coursesCommunities: false,
      documentSigning: true,
    },
  },
  {
    id: "followupboss",
    name: "Follow Up Boss",
    startingPrice: "Starting at $149+/mo",
    totalCost: "$149+",
    features: {
      crm: true,
      workflowAutomations: false,
      advancedWorkflows: false,
      websiteFunnelBuilder: false,
      emailMarketing: true,
      twoWaySms: true,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: true,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "lofty",
    name: "Lofty (Chime)",
    startingPrice: "Starting at $499+/mo",
    totalCost: "$499+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: true,
      emailMarketing: true,
      twoWaySms: true,
      reputationManagement: false,
      idxIntegration: true,
      claudeAiAgents: false,
      unifiedInbox: true,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "salesforce",
    name: "Salesforce",
    startingPrice: "Starting at $165+/mo",
    totalCost: "$600+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: true,
      websiteFunnelBuilder: false,
      emailMarketing: false,
      twoWaySms: false,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "bonzo",
    name: "Bonzo",
    startingPrice: "Starting at $199+/mo",
    totalCost: "$199+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: false,
      emailMarketing: true,
      twoWaySms: true,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: true,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "activecampaign",
    name: "ActiveCampaign",
    startingPrice: "Starting at $149+/mo",
    totalCost: "$350+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: true,
      websiteFunnelBuilder: false,
      emailMarketing: true,
      twoWaySms: true,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "clickfunnels",
    name: "ClickFunnels",
    startingPrice: "Starting at $197+/mo",
    totalCost: "$297+",
    features: {
      crm: false,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: true,
      emailMarketing: true,
      twoWaySms: false,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: true,
      documentSigning: false,
    },
  },
  {
    id: "keap",
    name: "Keap",
    startingPrice: "Starting at $249+/mo",
    totalCost: "$399+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: true,
      emailMarketing: true,
      twoWaySms: true,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "linktree",
    name: "LinkTree",
    startingPrice: "Starting at $24/mo",
    totalCost: "$24+",
    features: {
      crm: false,
      workflowAutomations: false,
      advancedWorkflows: false,
      websiteFunnelBuilder: false,
      emailMarketing: false,
      twoWaySms: false,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "kartra",
    name: "Kartra",
    startingPrice: "Starting at $119+/mo",
    totalCost: "$299+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: true,
      emailMarketing: true,
      twoWaySms: false,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: true,
      documentSigning: false,
    },
  },
  {
    id: "vendasta",
    name: "Vendasta",
    startingPrice: "Starting at $399+/mo",
    totalCost: "$499+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: true,
      emailMarketing: true,
      twoWaySms: false,
      reputationManagement: true,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "sharpspring",
    name: "SharpSpring",
    startingPrice: "Starting at $449+/mo",
    totalCost: "$449+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: true,
      websiteFunnelBuilder: true,
      emailMarketing: true,
      twoWaySms: false,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "klaviyo",
    name: "Klaviyo",
    startingPrice: "Starting at $125+/mo",
    totalCost: "$350+",
    features: {
      crm: false,
      workflowAutomations: true,
      advancedWorkflows: true,
      websiteFunnelBuilder: false,
      emailMarketing: true,
      twoWaySms: true,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "leadsquared",
    name: "LeadSquared",
    startingPrice: "Starting at $400+/mo",
    totalCost: "$650+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: false,
      emailMarketing: true,
      twoWaySms: true,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: false,
    },
  },
  {
    id: "zoho",
    name: "Zoho",
    startingPrice: "Starting at $140+/mo",
    totalCost: "$350+",
    features: {
      crm: true,
      workflowAutomations: true,
      advancedWorkflows: false,
      websiteFunnelBuilder: false,
      emailMarketing: true,
      twoWaySms: false,
      reputationManagement: false,
      idxIntegration: false,
      claudeAiAgents: false,
      unifiedInbox: false,
      coursesCommunities: false,
      documentSigning: true,
    },
  },
];

// Logos for enterprise client marquee
const LOGOS = [
  "https://image-cdn.carrot.com/uploads/2026/02/image-1.png",
  "https://image-cdn.carrot.com/uploads/2026/02/image-5.png",
  "https://image-cdn.carrot.com/uploads/2026/01/image-11.png",
  "https://image-cdn.carrot.com/uploads/2026/01/image-10.png",
  "https://image-cdn.carrot.com/uploads/2026/02/image-4.png",
  "https://image-cdn.carrot.com/uploads/2026/01/image-9.png",
  "https://image-cdn.carrot.com/uploads/2026/01/image-12.png",
  "https://image-cdn.carrot.com/uploads/2026/02/image-2.png",
  "https://image-cdn.carrot.com/uploads/2026/02/image-3.png",
  "https://image-cdn.carrot.com/uploads/2026/02/SImplySold-Logo-new.png",
  "https://image-cdn.carrot.com/uploads/2026/02/wanttosellnow_horizontal.png",
];

export const Route = createFileRoute("/compare")({
  head: () => {
    const meta = routes["compare"];
    return {
      meta: [
        {
          title: "Compare Platforms | Studio Escrow Health vs Competitors",
        },
        {
          name: "description",
          content:
            "See how Studio Escrow Health's HIPAA Suite stacks up against HubSpot, Salesforce, ActiveCampaign and more for healthcare practices.",
        },
        {
          property: "og:title",
          content: "Compare Platforms | Studio Escrow Health vs Competitors",
        },
        {
          property: "og:description",
          content:
            "See how Studio Escrow Health compares to HubSpot, Salesforce, ActiveCampaign and other platforms in features and pricing.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ComparePageComponent,
});

function ComparePageComponent() {
  const [selectedId, setSelectedId] = useState<string>("followupboss");

  const currentCompetitor = COMPETITORS.find((c) => c.id === selectedId) || COMPETITORS[1]; // default Follow Up Boss

  return (
    <main id="main" className={s.page}>
      {/* ── Hero Section ────────────────────────────────────────── */}
      <section className={s.hero}>
        <div className={s.heroDiagonalGrid} />
        <div className={s.breadcrumb}>
          <a href="/">
            <House size={14} style={{ display: "inline", verticalAlign: "middle" }} />
          </a>
          <ChevronRight size={13} />
          <span>Compare</span>
        </div>

        <div className={s.eyebrow}>
          <span className={s.eyebrowLine} />
          Compare Platforms
          <span className={s.eyebrowLine} />
        </div>

        <h1 className={s.heroTitle}>
          See how we stack up against
          <br />
          <em>the competition.</em>
        </h1>

        <p className={s.heroDesc}>
          Why pay for a fragmented tech stack when you can have everything in one place? See how
          Studio Escrow Health compares to HubSpot, Salesforce, ActiveCampaign, and other platforms
          in features and pricing.
        </p>
      </section>

      {/* ── Client Logo Marquee ─────────────────────────────────── */}
      <section className={s.marqueeSection}>
        <p className={s.marqueeLabel}>
          Trusted by top-producing healthcare practices, medical groups &amp; wellness brands
        </p>
        <div className={s.marqueeWrapper}>
          <div className={s.marqueeTrack}>
            {[...LOGOS, ...LOGOS].map((src, idx) => (
              <div key={idx} className={s.marqueeItem}>
                <img
                  src={src}
                  alt="Enterprise Client of Studio Escrow"
                  loading="lazy"
                  width={140}
                  height={40}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Comparison Table ────────────────────────── */}
      <section className={s.tableSection}>
        <div className={s.card}>
          {/* Competitor Selector Pills */}
          <div className={s.pills} role="tablist" aria-label="Select competitor to compare">
            {COMPETITORS.map((c) => {
              const active = c.id === selectedId;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active}
                  onClick={() => setSelectedId(c.id)}
                  className={s.pillBtn}
                >
                  vs {c.name}
                </button>
              );
            })}
          </div>

          {/* Table Header */}
          <div className={s.gridHeader}>
            <div />
            <div className={s.competitorHead}>
              <div className={s.headName}>{currentCompetitor.name}</div>
              <div className={s.headPrice}>{currentCompetitor.startingPrice}</div>
            </div>
            <div className={s.escrowHead}>
              <div className={s.headName}>Studio Escrow Health</div>
              <div className={s.headPrice}>$697 / month</div>
            </div>
          </div>

          {/* Feature Rows */}
          <div className={s.rowList}>
            {FEATURE_LABELS.map((item) => {
              const competitorHas = currentCompetitor.features[item.key];
              return (
                <div key={item.key} className={s.rowItem}>
                  <div className={s.featureName}>{item.label}</div>
                  <div className={s.iconCell}>
                    {competitorHas ? (
                      <Check size={20} strokeWidth={2.5} className={s.checkCompetitor} />
                    ) : (
                      <X size={20} strokeWidth={2.5} className={s.xRed} />
                    )}
                  </div>
                  <div className={`${s.iconCell} ${s.escrowCell}`}>
                    <Check size={22} strokeWidth={3} className={s.checkGreen} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Table Footer: Total Cost */}
          <div className={s.gridFooter}>
            <div />
            <div className={s.competitorCost}>
              <span className={s.costLabel}>Total Cost</span>
              <span className={s.competitorCostValue}>{currentCompetitor.totalCost}</span>
            </div>
            <div className={s.escrowCost}>
              <span className={s.costLabel}>Total Cost</span>
              <span className={s.escrowCostValue}>$697 / mo</span>
              <span className={s.escrowCostNote}>
                The HIPAA Suite is $697/month — one platform, one offer, one signed BAA.
              </span>
            </div>
          </div>

          {/* Bottom Card CTA */}
          <div className={s.ctaWrap}>
            <a href={href("pricing")} className={s.startBtn}>
              Start saving today <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Bottom Closing CTA ─────────────────────────────────── */}
      <section className={s.bottomCta}>
        <div className={s.eyebrow} style={{ color: "var(--paper)", opacity: 0.7 }}>
          <span className={s.eyebrowLine} />
          Make room for what comes next
        </div>
        <h2>
          See the difference
          <br />
          for yourself.
        </h2>
        <p>
          Tell us what is slowing you down. We&apos;ll map the tools, workflows and custom solutions
          around your business.
        </p>
        <div className={s.bottomCtaActions}>
          <a className={s.demoBtn} href={href("scheduleDemo")}>
            Book a Demo <ArrowRight size={16} />
          </a>
          <a className={s.pricingBtn} href={href("pricing")}>
            View Pricing →
          </a>
        </div>
      </section>
    </main>
  );
}
