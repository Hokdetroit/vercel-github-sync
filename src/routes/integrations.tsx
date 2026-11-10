import { createFileRoute } from "@tanstack/react-router";
import React, { useState, useMemo } from "react";
import {
  Search,
  House,
  ChevronRight,
  Check,
  ArrowRight,
  Plug,
  Store,
  Zap,
  Wrench,
} from "lucide-react";
import { routes, href } from "@/lib/routes";
import {
  INTEGRATION_CATEGORIES,
  INTEGRATION_DIRECTORY,
  HEALTHCARE_CATEGORIES,
} from "@/lib/integrations-data";
import s from "@/components/integrations/integrations.module.css";

export const Route = createFileRoute("/integrations")({
  head: () => {
    const meta = routes["integrations"];
    return {
      meta: [
        { title: meta ? meta.title : "Integrations & Connections | Studio Escrow" },
        { name: "description", content: meta ? meta.description : "" },
        {
          property: "og:title",
          content: meta ? meta.title : "Integrations & Connections | Studio Escrow",
        },
        { property: "og:description", content: meta ? meta.description : "" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: IntegrationsPage,
});

function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredTools = useMemo(() => {
    return INTEGRATION_DIRECTORY.filter((tool) => {
      const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Group filtered tools by category
  const groupedTools = useMemo(() => {
    const map = new Map<string, typeof INTEGRATION_DIRECTORY>();
    filteredTools.forEach((tool) => {
      if (!map.has(tool.category)) {
        map.set(tool.category, []);
      }
      map.get(tool.category)!.push(tool);
    });
    return map;
  }, [filteredTools]);

  return (
    <main id="main" className={s.page}>
      {/* Breadcrumbs */}
      <div className={s.breadcrumbBar}>
        <div className={s.breadcrumbInner}>
          <a href="/" className={s.breadcrumbLink}>
            <House size={14} />
            <span>Home</span>
          </a>
          <ChevronRight size={14} />
          <span className={s.breadcrumbCurrent}>Integrations</span>
        </div>
      </div>

      {/* Dark Hero Section */}
      <section className={s.hero}>
        <div className={s.heroBackground} />
        <div className={s.heroInner}>
          <div className={s.eyebrow}>
            <span className={s.eyebrowLine} />
            Integrations &amp; connections
            <span className={s.eyebrowLine} />
          </div>
          <h1 className={s.heroTitle}>
            Connect everything <br />
            you <em>already use.</em>
          </h1>
          <p className={s.heroSub}>
            Studio Escrow connects natively with <strong>50+ platforms</strong> and through Zapier,
            Make, and webhooks with <strong>6,000+ apps</strong>. If your business runs on it,
            Studio Escrow can talk to it.
          </p>

          <div className={s.heroStats}>
            <div className={s.statBadge}>
              <span className={s.statNumber}>50+</span>
              <span className={s.statLabel}>Native integrations</span>
            </div>
            <div className={s.statBadge}>
              <span className={s.statNumber}>1,500+</span>
              <span className={s.statLabel}>Marketplace apps</span>
            </div>
            <div className={s.statBadge}>
              <span className={s.statNumber}>6,000+</span>
              <span className={s.statLabel}>Via Zapier &amp; Make</span>
            </div>
            <div className={s.statBadge}>
              <span className={s.statNumber}>&infin;</span>
              <span className={s.statLabel}>Via webhooks &amp; API</span>
            </div>
          </div>

          <div className={s.searchBox}>
            <Search className={s.searchIcon} size={18} />
            <input
              type="text"
              className={s.searchInput}
              placeholder="Search integrations — Stripe, Zapier, Google, Epic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Ecosystem Hub */}
      <section className={s.hubSection}>
        <div className={s.sectionHead}>
          <span className={s.sectionEyebrow}>The Centralized Ecosystem</span>
          <h2 className={s.sectionTitle}>
            Your entire tech stack, <br />
            <em>connected to one hub.</em>
          </h2>
          <p className={s.sectionSub}>
            One unified data layer powering marketing, CRM, patient/client communication, workflows
            and AI agents.
          </p>
        </div>

        <div className={s.hubContainer}>
          <div className={s.hubImageCard}>
            <img
              src="https://vibe.filesafe.space/1779929904809499892/attachments/e19f3ef9-c971-406f-87a2-a3bb33e4a7ff.png"
              alt="Integration Ecosystem Hub"
              className={s.hubImg}
            />
          </div>

          <div className={s.hotspotGrid}>
            <div className={s.hotspotPill}>
              <span className={s.hotspotDot} /> Syncs leads instantly
            </div>
            <div className={s.hotspotPill}>
              <span className={s.hotspotDot} /> Automates workflows
            </div>
            <div className={s.hotspotPill}>
              <span className={s.hotspotDot} /> Tracks marketing ROI
            </div>
            <div className={s.hotspotPill}>
              <span className={s.hotspotDot} /> Triggers SMS alerts
            </div>
          </div>
        </div>
      </section>

      {/* 4 Layers Section */}
      <section className={s.layersSection}>
        <div className={s.sectionHead}>
          <span className={s.sectionEyebrow}>How integrations work</span>
          <h2 className={s.sectionTitle}>
            Four layers of connection. <br />
            <em>One platform.</em>
          </h2>
          <p className={s.sectionSub}>
            Studio Escrow isn't isolated. It's built to plug into your entire business ecosystem —
            whether that's a direct native connection, a marketplace app, an automation bridge, or a
            custom API hook.
          </p>
        </div>

        <div className={s.layerGrid}>
          <div className={s.layerCard}>
            <div className={s.layerAccent} style={{ background: "#2e6e47" }} />
            <div className={s.layerIcon}>
              <Plug color="#2e6e47" size={22} />
            </div>
            <span className={s.layerTag}>Layer 1</span>
            <h3 className={s.layerTitle}>Native integrations</h3>
            <p className={s.layerDesc}>
              Built directly into Studio Escrow. No setup required beyond connecting your account.
              Real-time two-way sync, full platform support.
            </p>
            <span className={s.layerMeta}>50+ tools</span>
          </div>

          <div className={s.layerCard}>
            <div className={s.layerAccent} style={{ background: "#c8a84b" }} />
            <div className={s.layerIcon}>
              <Store color="#c8a84b" size={22} />
            </div>
            <span className={s.layerTag}>Layer 2</span>
            <h3 className={s.layerTitle}>App Marketplace</h3>
            <p className={s.layerDesc}>
              Nearly 1,500 apps built specifically to extend what Studio Escrow can do — AI tools,
              industry-specific apps, niche connectors.
            </p>
            <span className={s.layerMeta}>1,500+ apps</span>
          </div>

          <div className={s.layerCard}>
            <div className={s.layerAccent} style={{ background: "#317ea6" }} />
            <div className={s.layerIcon}>
              <Zap color="#317ea6" size={22} />
            </div>
            <span className={s.layerTag}>Layer 3</span>
            <h3 className={s.layerTitle}>Zapier, Make &amp; Pabbly</h3>
            <p className={s.layerDesc}>
              Bridge Studio Escrow to any tool that isn't natively supported. Zapier alone connects
              to 6,000+ apps. Make adds complex multi-step logic.
            </p>
            <span className={s.layerMeta}>6,000+ apps</span>
          </div>

          <div className={s.layerCard}>
            <div className={s.layerAccent} style={{ background: "#6b6b6b" }} />
            <div className={s.layerIcon}>
              <Wrench color="#6b6b6b" size={22} />
            </div>
            <span className={s.layerTag}>Layer 4</span>
            <h3 className={s.layerTitle}>REST API &amp; Webhooks</h3>
            <p className={s.layerDesc}>
              For developers or custom builds. The full REST API (v2) and inbound/outbound webhooks
              mean virtually any tool or custom system can connect.
            </p>
            <span className={s.layerMeta}>Unlimited</span>
          </div>
        </div>
      </section>

      {/* Directory Section */}
      <section className={s.directorySection} id="directory">
        <div className={s.directoryHead}>
          <span className={s.sectionEyebrow}>Integration directory</span>
          <h2 className={s.sectionTitle}>
            Every tool. <br />
            <em>Already connected.</em>
          </h2>
          <p className={s.sectionSub}>
            Browse by category or search above. Green border = native integration built into Studio
            Escrow. Blue border = connects via Zapier, Make, or webhook.
          </p>
        </div>

        <div className={s.legendBar}>
          <div className={s.legendItem}>
            <span className={`${s.legendBox} ${s.legendGreen}`} />
            <span>Native — built in, zero setup</span>
          </div>
          <div className={s.legendItem}>
            <span className={`${s.legendBox} ${s.legendBlue}`} />
            <span>Via Zapier / Make / Webhook</span>
          </div>
          <div className={s.legendItem}>
            <span className={`${s.legendBox} ${s.legendGrey}`} />
            <span>Marketplace / API</span>
          </div>
        </div>

        <div className={s.filterTabs}>
          {INTEGRATION_CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${s.filterBtn} ${activeCategory === cat ? s.filterBtnActive : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {Array.from(groupedTools.entries()).map(([category, tools]) => (
          <div key={category} className={s.categoryGroup}>
            <div className={s.categoryHead}>
              <h3 className={s.categoryTitle}>{category}</h3>
              <span className={s.categoryCount}>{tools.length} tools</span>
            </div>

            <div className={s.toolGrid}>
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className={`${s.toolCard} ${
                    tool.type === "native"
                      ? s.nativeBorder
                      : tool.type === "zapier"
                        ? s.zapierBorder
                        : s.apiBorder
                  }`}
                >
                  <div className={s.toolIconBox}>
                    {tool.icon ? (
                      <img src={tool.icon} alt={tool.name} className={s.toolIconImg} />
                    ) : (
                      <Plug size={18} color="#6b6b6b" />
                    )}
                  </div>
                  <div className={s.toolMeta}>
                    <div className={s.toolName}>{tool.name}</div>
                    <div className={s.toolSub}>{tool.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Healthcare Integrations */}
      <section className={s.healthcareSection}>
        <div className={s.healthcareInner}>
          <div className={s.healthcareHead}>
            <span className={s.eyebrow} style={{ color: "rgba(255,255,255,0.4)" }}>
              Healthcare Integrations
            </span>
            <h2 className={s.hcTitle}>
              Built to Work Alongside Your <em>Existing Healthcare Software</em>
            </h2>
            <p className={s.hcSub}>
              Studio Escrow isn't designed to replace your Electronic Health Record (EHR), Practice
              Management System, or clinical software. Instead, it becomes the business operating
              system that connects your marketing, patient communication, scheduling, CRM,
              automation, AI, and reporting into one centralized platform.
            </p>
          </div>

          <div className={s.hcCategoryGrid}>
            {HEALTHCARE_CATEGORIES.map((cat) => (
              <div key={cat.name} className={s.hcCategoryCard}>
                <div className={s.hcCategoryName}>
                  {cat.name} ({cat.count})
                </div>
                <div className={s.hcPills}>
                  {cat.items.map((item) => (
                    <span key={item} className={s.hcPill}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={s.hcPowerGrid}>
            <div className={s.hcPowerCard}>
              <h3 className={s.hcPowerTitle}>Patient Acquisition</h3>
              <p className={s.hcPowerBody}>
                Capture leads from websites, Google, Meta, referrals and campaigns.
              </p>
            </div>
            <div className={s.hcPowerCard}>
              <h3 className={s.hcPowerTitle}>AI Receptionist</h3>
              <p className={s.hcPowerBody}>
                Answer calls, qualify patients and schedule appointments automatically.
              </p>
            </div>
            <div className={s.hcPowerCard}>
              <h3 className={s.hcPowerTitle}>Patient Communication</h3>
              <p className={s.hcPowerBody}>
                HIPAA-ready messaging, reminders and follow-ups across channels.
              </p>
            </div>
          </div>

          <div className={s.hcCallout}>
            <h3 className={s.hcCalloutTitle}>
              Keep the Software You Trust. Connect Everything Else.
            </h3>
            <div className={s.hcCalloutActions}>
              <a href={href("medicalSuite")} className={s.btnPrimary}>
                Explore Healthcare Solutions <ArrowRight size={15} />
              </a>
              <a href={href("scheduleDemo")} className={s.btnGhost}>
                Schedule a Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Unlimited Connectors */}
      <section className={s.unlimitedSection}>
        <div className={s.unlimitedInner}>
          <div className={s.sectionHead}>
            <span className={s.sectionEyebrow}>The unlimited connector</span>
            <h2 className={s.sectionTitle}>
              If it exists, <em>we can connect to it.</em>
            </h2>
            <p className={s.sectionSub}>
              Zapier and Make are automation bridges that link Studio Escrow to virtually every tool
              on the internet — one way or another.
            </p>
          </div>

          <div className={s.bridgeGrid}>
            <div className={s.bridgeCard}>
              <div className={s.bridgeIcon}>⚡</div>
              <h3 className={s.bridgeTitle}>Zapier</h3>
              <p className={s.bridgeDesc}>
                Connect Studio Escrow to Slack, Gmail, Notion, Salesforce, HubSpot, Asana, and
                6,000+ others with simple trigger-action workflows.
              </p>
              <span className={s.bridgeBadge}>6,000+ apps &middot; No code required</span>
            </div>

            <div className={s.bridgeCard}>
              <div className={s.bridgeIcon}>🔧</div>
              <h3 className={s.bridgeTitle}>Make (formerly Integromat)</h3>
              <p className={s.bridgeDesc}>
                For more complex multi-step automations with conditional logic, data transformation,
                and visual workflow building.
              </p>
              <span className={s.bridgeBadge}>1,000+ apps &middot; Visual flow builder</span>
            </div>
          </div>

          <div className={s.exampleBox}>
            <div className={s.exampleTitle}>Real example: If a lead fills out a Typeform...</div>
            <div className={s.exampleFlow}>
              <span className={s.flowStep}>Typeform submission</span>
              <span className={s.flowArrow}>&rarr;</span>
              <span className={s.flowStep}>Zapier trigger</span>
              <span className={s.flowArrow}>&rarr;</span>
              <span className={s.flowStep}>Contact created in SE</span>
              <span className={s.flowArrow}>&rarr;</span>
              <span className={s.flowStep}>Tag applied</span>
              <span className={s.flowArrow}>&rarr;</span>
              <span className={s.flowStep}>Nurture sequence starts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className={s.closingCta}>
        <div className={s.closingInner}>
          <h2 className={s.closingTitle}>
            Don't see your tool? <br />
            <strong>We can connect to it.</strong>
          </h2>
          <div className={s.closingActions}>
            <a href={href("scheduleDemo")} className={s.btnPrimary}>
              Book a strategy call <ArrowRight size={15} />
            </a>
            <a href={href("features")} className={s.btnGhost}>
              Explore the platform
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
