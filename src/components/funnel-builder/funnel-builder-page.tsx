import React, { useState } from "react";
import {
  House,
  ChevronRight,
  ArrowRight,
  Check,
  Code2,
  Layers,
  Globe2,
  PanelsTopLeft,
  Sparkles,
  Smartphone,
  Monitor,
  Zap,
  MousePointerClick,
  ShoppingCart,
  Send,
  Workflow,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import { href } from "@/lib/routes";
import s from "./funnel-builder.module.css";

interface PromptPreset {
  id: string;
  chipLabel: string;
  prompt: string;
  aiResponse: string;
  previewHeading: string;
  previewSub: string;
  previewTag: string;
  formType: "lead" | "booking" | "checkout";
  buttonText: string;
}

const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: "real-estate",
    chipLabel: "Real Estate Open House",
    prompt:
      "Build a 3-step lead funnel for a real estate open house. I need an exclusive landing page, calendar booking step, and instant SMS confirmation.",
    aiResponse:
      "Generating high-conversion open house funnel... Connecting CRM calendar widget... Setting up SMS auto-reply workflow... Brand styling applied.",
    previewHeading: "Exclusive Property Viewing",
    previewSub: "Register now to secure your VIP spot for this Saturday's private open house tour.",
    previewTag: "OPEN HOUSE",
    formType: "lead",
    buttonText: "Register for Tour",
  },
  {
    id: "medical-intake",
    chipLabel: "Medical Patient Intake",
    prompt:
      "Create a HIPAA-compliant consultation booking funnel for our wellness clinic with medical intake form and reminder workflows.",
    aiResponse:
      "Applying HIPAA-ready styling... Generating multi-step medical intake form... Routing booking calendar to Athenahealth/CRM sync... Live in 12s.",
    previewHeading: "New Patient Consultation",
    previewSub:
      "Schedule your comprehensive wellness evaluation with our certified clinicians today.",
    previewTag: "CLINICAL INTAKE",
    formType: "booking",
    buttonText: "Book Consultation",
  },
  {
    id: "mortgage-refi",
    chipLabel: "Mortgage Refi Calculator",
    prompt:
      "Build a high-converting rate-drop mortgage refinance funnel with rate estimation slider and instant loan officer alert.",
    aiResponse:
      "Assembling 2-step refi qualification quiz... Wiring lead notification into Loan Officer round-robin... Setting up rate-drop triggers.",
    previewHeading: "Calculate Your Lower Monthly Rate",
    previewSub:
      "See how much you can save per month with current mortgage rates. Zero credit impact to check.",
    previewTag: "RATE DROP FUNNEL",
    formType: "lead",
    buttonText: "Check My Rate",
  },
  {
    id: "course-checkout",
    chipLabel: "Course & 1-Click Upsell",
    prompt:
      "Build a sales page with order bump for my VIP coaching mastermind, video background hero, and 1-click Stripe upsell.",
    aiResponse:
      "Building checkout layout with Stripe element... Adding 1-click $47 order bump... Integrating post-purchase portal access email.",
    previewHeading: "Mastermind Accelerator",
    previewSub:
      "Join our 8-week intensive program to scale your practice to 7 figures. Limited to 20 seats.",
    previewTag: "VIP ENROLLMENT",
    formType: "checkout",
    buttonText: "Claim Your Spot ($297)",
  },
];

const FUNNEL_STEPS = [
  {
    step: "01",
    title: "AI & Drag-and-Drop Creation",
    desc: "Describe what you need to Claude Code or drag and drop elements. Custom responsive layouts generated in seconds.",
  },
  {
    step: "02",
    title: "1-Click Order Bumps & Upsells",
    desc: "Increase average cart value seamlessly. Add pre-purchase order bumps and one-click post-purchase upsells with Stripe.",
  },
  {
    step: "03",
    title: "Direct CRM Pipeline Wiring",
    desc: "No Zapier or webhooks required. Form submissions, quiz results, and purchases update your CRM pipelines instantly.",
  },
  {
    step: "04",
    title: "Automated Omni-Channel Nurture",
    desc: "Leads trigger multi-step SMS, email, and task sequences immediately to book calls and open escrows automatically.",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Claude Code AI website builder built directly into CRM",
    studio: true,
    clickfunnels: false,
    wordpress: false,
  },
  {
    feature: "Zero-latency native CRM pipeline synchronization",
    studio: true,
    clickfunnels: false,
    wordpress: false,
  },
  {
    feature: "Unlimited websites, funnels, domains & hosting included",
    studio: true,
    clickfunnels: false,
    wordpress: false,
  },
  {
    feature: "Built-in 2-way SMS, email & missed-call follow up",
    studio: true,
    clickfunnels: false,
    wordpress: false,
  },
  {
    feature: "1-Click Stripe order bumps & upsells",
    studio: true,
    clickfunnels: true,
    wordpress: false,
  },
  {
    feature: "A/B split testing & conversion tracking per step",
    studio: true,
    clickfunnels: true,
    wordpress: false,
  },
  {
    feature: "No Zapier or 3rd-party webhook connectors required",
    studio: true,
    clickfunnels: false,
    wordpress: false,
  },
];

export function FunnelBuilderPage() {
  const [selectedPreset, setSelectedPreset] = useState<PromptPreset>(PROMPT_PRESETS[0]);
  const [activeDevice, setActiveDevice] = useState<"desktop" | "mobile">("desktop");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>("");

  const handleSendPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    // Switch to custom interactive response
    setSelectedPreset({
      id: "custom",
      chipLabel: "Custom Prompt",
      prompt: customPrompt,
      aiResponse: `Analyzing layout requirements... Generating custom section modules for "${customPrompt.slice(0, 40)}..." Syncing with Studio Escrow CRM forms.`,
      previewHeading: "Custom Generated Showcase",
      previewSub:
        "Built live with Claude Code integration. All fields connect directly to your CRM pipeline.",
      previewTag: "AI GENERATED",
      formType: "lead",
      buttonText: "Submit & Open Pipeline",
    });
    setCustomPrompt("");
    setSubmitted(false);
  };

  return (
    <main id="main" className={s.page}>
      {/* Breadcrumb */}
      <div className={s.breadcrumbBar}>
        <div className={s.breadcrumbInner}>
          <a href="/" className={s.breadcrumbLink}>
            <House size={14} />
            <span>Home</span>
          </a>
          <ChevronRight size={14} />
          <span className={s.breadcrumbCurrent}>Website &amp; Lead Funnel Builder</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className={s.hero}>
        <div className={s.heroGridBg} />
        <div className={s.heroGlow} />

        <div className={s.heroInner}>
          <div className={s.eyebrow}>
            <PanelsTopLeft size={16} className={s.eyebrowIcon} />
            <span>Website &amp; Lead Funnel Builder</span>
          </div>

          <h1 className={s.heroTitle}>
            Build high-converting sites <br />
            <em>directly in your CRM.</em>
          </h1>

          <p className={s.heroSub}>
            Create stunning websites and lead-generating funnels. Powered by Claude Code
            integration, you can build custom websites simply by describing them directly in the
            CRM.
          </p>

          <div className={s.heroActions}>
            <a href={href("scheduleDemo")} className={s.btnGreen}>
              See it in action <ArrowRight size={15} />
            </a>
            <a href={href("pricing")} className={s.btnGhost}>
              View pricing
            </a>
          </div>
        </div>
      </section>

      {/* Claude Code Interactive Simulator Section */}
      <section className={s.simulatorSection}>
        <div className={s.simulatorInner}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>
              Claude Code <em>Integration.</em>
            </h2>
            <p className={s.sectionSub}>
              Build custom websites using Claude Code directly in the CRM. Describe what you need,
              and the AI generates it instantly.
            </p>
          </div>

          {/* IDE Window */}
          <div className={s.ideWindow}>
            {/* Left: Chat / Prompt Assistant */}
            <div className={s.assistantPanel}>
              <div className={s.assistantHeader}>
                <span className={s.assistantLabel}>
                  <Code2 size={14} /> Claude Code Assistant
                </span>
                <span className={s.liveTag}>Live in CRM</span>
              </div>

              {/* Quick Presets */}
              <div className={s.promptPresets}>
                <div className={s.promptPresetLabel}>Try a preset prompt:</div>
                <div className={s.presetChips}>
                  {PROMPT_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className={`${s.presetChip} ${selectedPreset.id === preset.id ? s.presetChipActive : ""}`}
                      onClick={() => {
                        setSelectedPreset(preset);
                        setSubmitted(false);
                      }}
                    >
                      {preset.chipLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat bubbles */}
              <div className={s.chatMessages}>
                <div className={s.userPromptBubble}>{selectedPreset.prompt}</div>

                <div className={s.aiResponseBubble}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <Sparkles size={14} color="#2e6e47" />
                    <strong style={{ fontSize: 11, textTransform: "uppercase", color: "#2e6e47" }}>
                      Claude Code
                    </strong>
                  </div>
                  <div>{selectedPreset.aiResponse}</div>
                  <ul className={s.aiResponseSteps}>
                    <li>✓ Responsive Tailwind / Manrope styling generated</li>
                    <li>✓ Connected CRM calendar &amp; custom fields</li>
                    <li>✓ Instant SMS &amp; Email lead trigger active</li>
                  </ul>
                </div>
              </div>

              {/* Input bar */}
              <form onSubmit={handleSendPrompt} className={s.inputBar}>
                <input
                  type="text"
                  placeholder="Type a prompt to build a funnel..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className={s.inputField}
                />
                <button type="submit" aria-label="Generate Funnel" className={s.inputSendBtn}>
                  <Send size={13} />
                </button>
              </form>
            </div>

            {/* Right: Live Preview */}
            <div className={s.previewPanel}>
              <div className={s.browserHeader}>
                <div className={s.windowDots}>
                  <div className={`${s.dot} ${s.dotRed}`} />
                  <div className={`${s.dot} ${s.dotYellow}`} />
                  <div className={`${s.dot} ${s.dotGreen}`} />
                </div>

                <div className={s.deviceIcons}>
                  <button
                    type="button"
                    onClick={() => setActiveDevice("desktop")}
                    className={activeDevice === "desktop" ? s.deviceIconActive : ""}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "inherit",
                    }}
                    aria-label="Desktop Preview"
                  >
                    <Monitor size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDevice("mobile")}
                    className={activeDevice === "mobile" ? s.deviceIconActive : ""}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "inherit",
                    }}
                    aria-label="Mobile Preview"
                  >
                    <Smartphone size={16} />
                  </button>
                </div>

                <div className={s.publishBadge}>
                  <CheckCircle2 size={12} /> Publish Live
                </div>
              </div>

              {/* Rendered Page Preview */}
              <div
                className={s.previewContent}
                style={{
                  maxWidth: activeDevice === "mobile" ? "360px" : "100%",
                  margin: "0 auto",
                  transition: "max-width 0.3s ease",
                }}
              >
                <div className={s.previewWatermark}>{selectedPreset.previewTag}</div>
                <h3 className={s.previewTitle}>{selectedPreset.previewHeading}</h3>
                <p className={s.previewSub}>{selectedPreset.previewSub}</p>

                {submitted ? (
                  <div className={s.previewCardForm} style={{ textAlign: "center" }}>
                    <div style={{ color: "#48bb78", fontSize: 24, marginBottom: 8 }}>✓</div>
                    <strong style={{ fontSize: 16 }}>Lead Successfully Captured!</strong>
                    <p
                      style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", margin: "4px 0 12px" }}
                    >
                      Opportunity created in Studio Escrow CRM. Automated SMS confirmation
                      dispatched.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className={s.previewSubmitBtn}
                    >
                      Reset Form
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className={s.previewCardForm}
                  >
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      defaultValue="Alex Morgan"
                      className={s.previewInput}
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      defaultValue="alex@example.com"
                      className={s.previewInput}
                    />
                    {selectedPreset.formType === "booking" && (
                      <input
                        type="text"
                        placeholder="Preferred Date / Time"
                        defaultValue="Tomorrow at 2:00 PM EST"
                        className={s.previewInput}
                      />
                    )}
                    <button type="submit" className={s.previewSubmitBtn}>
                      {selectedPreset.buttonText}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Capability Columns */}
      <section className={s.featuresSection}>
        <div className={s.featuresInner}>
          <div className={s.featuresGrid}>
            {/* Col 1 */}
            <div className={s.featureCard}>
              <div className={`${s.featureIconWrap} ${s.iconGreen}`}>
                <Code2 size={24} />
              </div>
              <h3 className={s.featureTitle}>Claude Code Built-In</h3>
              <p className={s.featureDesc}>
                Use the power of Claude directly in your CRM to write custom code, build complex
                layouts, and generate entire websites from a single prompt.
              </p>
              <ul className={s.featureBulletList}>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>Prompt-to-funnel generation in seconds</span>
                </li>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>Custom HTML, CSS, &amp; JavaScript injection</span>
                </li>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>Auto-responsive mobile and tablet scaling</span>
                </li>
              </ul>
            </div>

            {/* Col 2 */}
            <div className={s.featureCard}>
              <div className={`${s.featureIconWrap} ${s.iconGold}`}>
                <Layers size={24} />
              </div>
              <h3 className={s.featureTitle}>Lead Funnels</h3>
              <p className={s.featureDesc}>
                Create multi-step funnels with upsells, downsells, and order bumps. Track conversion
                rates at every step to optimize your sales process.
              </p>
              <ul className={s.featureBulletList}>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>Pre-purchase 1-click order bumps</span>
                </li>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>Post-purchase upsells and downsells</span>
                </li>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>A/B split-testing on every funnel step</span>
                </li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className={s.featureCard}>
              <div className={`${s.featureIconWrap} ${s.iconBlue}`}>
                <Globe2 size={24} />
              </div>
              <h3 className={s.featureTitle}>Native CRM Connection</h3>
              <p className={s.featureDesc}>
                Every form, calendar, and survey on your new site is automatically wired into your
                Studio Escrow CRM. Leads flow straight into your pipeline.
              </p>
              <ul className={s.featureBulletList}>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>Zero-latency lead contact creation</span>
                </li>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>Automated round-robin sales assignment</span>
                </li>
                <li className={s.featureBulletItem}>
                  <Check size={14} className={s.bulletCheck} />
                  <span>Instant SMS and email nurture sequences</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Drive Online Demand Graphic Section */}
      <section className={s.demandSection}>
        <div className={s.demandInner}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>
              Drive Online <em>Demand.</em>
            </h2>
            <p className={s.sectionSub}>
              Your new funnels are built to convert. Drive traffic from Facebook, Google Ads,
              TikTok, and more directly into your Studio Escrow landing pages to open more escrows
              automatically.
            </p>
          </div>

          <div className={s.demandGraphicWrap}>
            <div className={s.demandGlow} />
            <img
              src="https://vibe.filesafe.space/1779929904809499892/attachments/b875ccb4-4344-4b34-837f-9ad21969b96e.png"
              alt="Mortgage &amp; Real Estate Marketing drives online demand through Studio Escrow"
              className={s.demandImg}
            />
          </div>
        </div>
      </section>

      {/* 4-Step Funnel Journey */}
      <section className={s.flowSection}>
        <div className={s.flowInner}>
          <div className={s.sectionHead}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#2e6e47",
                display: "block",
                marginBottom: 8,
              }}
            >
              The Studio Escrow Advantage
            </span>
            <h2 className={s.sectionTitle}>
              How High-Converting Funnels <em>Actually Work</em>
            </h2>
            <p className={s.sectionSub}>
              From traffic click to funded deal — see how every page element connects directly to
              automated revenue.
            </p>
          </div>

          <div className={s.flowStepsGrid}>
            {FUNNEL_STEPS.map((step) => (
              <div key={step.step} className={s.flowStepCard}>
                <div className={s.flowStepNumber}>{step.step}</div>
                <h3 className={s.flowStepTitle}>{step.title}</h3>
                <p className={s.flowStepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table vs Traditional Tools */}
      <section className={s.comparisonSection}>
        <div className={s.comparisonInner}>
          <div className={s.sectionHead}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#6b6b6b",
                display: "block",
                marginBottom: 8,
              }}
            >
              Built to Consolidate
            </span>
            <h2 className={s.sectionTitle}>
              Studio Escrow vs. <em>Disconnected Builders</em>
            </h2>
            <p className={s.sectionSub}>
              Stop paying for ClickFunnels, WordPress hosting, Zapier, and third-party CRM plugins.
              Studio Escrow includes everything in one subscription.
            </p>
          </div>

          <div className={s.compTableWrap}>
            <table className={s.compTable}>
              <thead>
                <tr>
                  <th style={{ width: "50%" }}>Capability</th>
                  <th style={{ textAlign: "center" }}>Studio Escrow</th>
                  <th style={{ textAlign: "center" }}>ClickFunnels</th>
                  <th style={{ textAlign: "center" }}>WordPress + Plugins</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.feature}</td>
                    <td style={{ textAlign: "center" }}>
                      {row.studio ? (
                        <span className={s.checkMark}>✓ Included</span>
                      ) : (
                        <span className={s.crossMark}>✕</span>
                      )}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {row.clickfunnels ? (
                        <span className={s.checkMark}>✓</span>
                      ) : (
                        <span className={s.crossMark}>✕</span>
                      )}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {row.wordpress ? (
                        <span className={s.checkMark}>✓</span>
                      ) : (
                        <span className={s.crossMark}>✕</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={s.closingCta}>
        <div className={s.closingInner}>
          <h2 className={s.closingTitle}>
            Ready to build high-converting funnels <em>directly in your CRM?</em>
          </h2>
          <p className={s.closingSub}>
            Schedule a 1-on-1 walkthrough. We'll show you how to generate a custom funnel with
            Claude Code and connect it to your pipelines in minutes.
          </p>
          <div className={s.closingActions}>
            <a href={href("scheduleDemo")} className={s.btnGreen}>
              Book a Strategy Call <ArrowRight size={15} />
            </a>
            <a href={href("pricing")} className={s.btnGhost}>
              Explore Pricing &amp; Plans
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
