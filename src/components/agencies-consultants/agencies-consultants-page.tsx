import React, { useState } from "react";
import {
  House,
  ChevronRight,
  ArrowRight,
  Check,
  Target,
  BookOpen,
  Clock,
  Workflow,
  MessageSquare,
  RefreshCw,
  Calculator,
} from "lucide-react";
import { href } from "@/lib/routes";
import s from "./agencies-consultants.module.css";

const FEATURES = [
  {
    icon: Target,
    iconClass: s.iconGreen,
    title: "High-Ticket Funnels",
    desc: "Build VSL (Video Sales Letter) funnels and application pages to qualify leads before they ever get on a call with you.",
  },
  {
    icon: BookOpen,
    iconClass: s.iconBlue,
    title: "Courses & Memberships",
    desc: "Host your video courses and community directly on the platform. No need for Kajabi or Teachable.",
  },
  {
    icon: Clock,
    iconClass: s.iconGold,
    title: "Automated Booking",
    desc: "Replace Calendly. Let prospects book discovery calls directly into your calendar with automated SMS reminders to reduce no-shows.",
  },
  {
    icon: Workflow,
    iconClass: s.iconGreen,
    title: "Email Nurture Sequences",
    desc: "Automatically nurture leads who didn't buy on the webinar with long-term email drip campaigns to maximize conversions.",
  },
  {
    icon: MessageSquare,
    iconClass: s.iconBlue,
    title: "Unified Inbox",
    desc: 'Manage Instagram DMs, Facebook messages, and emails from one place. Perfect for "DM me the word INFO" strategies.',
  },
  {
    icon: RefreshCw,
    iconClass: s.iconGold,
    title: "Automated Billing",
    desc: "Set up recurring subscriptions for your mastermind or coaching program, send invoices, and collect payments automatically.",
  },
];

export function AgenciesConsultantsPage() {
  const [clients, setClients] = useState<number>(10);
  const [retainer, setRetainer] = useState<number>(5000);
  const [churnRate, setChurnRate] = useState<number>(15);

  // Calculations
  // Total monthly revenue = clients * retainer
  // Lost to churn = clients * retainer * (churnRate / 100)
  // Projected savings with 40% reduction in churn = lostToChurn * 0.40
  const monthlyRevenue = clients * retainer;
  const lostToChurn = Math.round(monthlyRevenue * (churnRate / 100));
  const projectedSavings = Math.round(lostToChurn * 0.4);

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
          <span className={s.breadcrumbCurrent}>Agencies &amp; Consultants</span>
        </div>
      </div>

      {/* Hero */}
      <section className={s.hero}>
        <div className={s.heroDiagonalGrid} />
        <div className={s.heroGlow} />

        <div className={s.heroInner}>
          {/* Left Text */}
          <div>
            <div className={s.eyebrow}>
              <div className={s.eyebrowLine} />
              <span>For Consultants &amp; Coaches</span>
            </div>

            <h1 className={s.heroTitle}>
              Scale your <em>expertise.</em>
            </h1>

            <p className={s.heroSub}>
              Automate lead generation, sell high-ticket courses, and manage your consulting
              pipeline all from one powerful platform.
            </p>

            <div className={s.heroActions}>
              <a href={href("scheduleDemo")} className={s.btnPrimary}>
                Schedule a Discovery Call <ArrowRight size={14} />
              </a>
              <a href={href("pricing")} className={s.btnSecondary}>
                View Pricing
              </a>
            </div>

            <div className={s.checklist}>
              <div className={s.checkItem}>
                <Check size={14} className={s.checkIcon} />
                <span>High-ticket application funnels</span>
              </div>
              <div className={s.checkItem}>
                <Check size={14} className={s.checkIcon} />
                <span>Course and membership hosting built-in</span>
              </div>
              <div className={s.checkItem}>
                <Check size={14} className={s.checkIcon} />
                <span>Automated calendar booking and reminders</span>
              </div>
            </div>
          </div>

          {/* Right Pipeline Card */}
          <div>
            <div className={s.pipelineCard}>
              <div className={s.windowBar}>
                <div className={`${s.dot} ${s.dotRed}`} />
                <div className={`${s.dot} ${s.dotYellow}`} />
                <div className={`${s.dot} ${s.dotGreen}`} />
                <span className={s.windowTitle}>Consulting CRM — Active Pipeline</span>
              </div>

              <div className={s.pipelineList}>
                {/* Lead 1 */}
                <div className={s.leadRow}>
                  <div className={s.leadLeft}>
                    <div className={`${s.leadIconWrap} ${s.iconWrapBlue}`}>
                      <Target size={16} />
                    </div>
                    <div>
                      <div className={s.leadTitle}>Application Submitted</div>
                      <div className={s.leadSub}>Mastermind Program - John D.</div>
                    </div>
                  </div>
                  <span className={s.tagBlue}>New Lead</span>
                </div>

                {/* Lead 2 */}
                <div className={s.leadRow}>
                  <div className={s.leadLeft}>
                    <div className={`${s.leadIconWrap} ${s.iconWrapGold}`}>
                      <Clock size={16} />
                    </div>
                    <div>
                      <div className={s.leadTitle}>Discovery Call - 2:00 PM</div>
                      <div className={s.leadSub}>1-on-1 Coaching - Sarah M.</div>
                    </div>
                  </div>
                  <span className={s.tagGold}>Scheduled</span>
                </div>

                {/* Lead 3 */}
                <div className={s.leadRow}>
                  <div className={s.leadLeft}>
                    <div className={`${s.leadIconWrap} ${s.iconWrapGreen}`}>
                      <BookOpen size={16} />
                    </div>
                    <div>
                      <div className={s.leadTitle}>Course Purchased</div>
                      <div className={s.leadSub}>Agency Blueprint - Mike R.</div>
                    </div>
                  </div>
                  <span className={s.tagGreen}>$1,997 Collected</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Consultant Features */}
      <section className={s.featuresSection}>
        <div className={s.sectionHead}>
          <div className={s.sectionEyebrow}>
            <div className={s.eyebrowLine} style={{ width: 18 }} />
            <span>Consultant Features</span>
            <div className={s.eyebrowLine} style={{ width: 18 }} />
          </div>
          <h2 className={s.sectionTitle}>
            Monetize your <em>knowledge.</em>
          </h2>
          <p className={s.sectionSub}>
            Everything you need to acquire leads, sell courses, and manage high-ticket consulting
            clients.
          </p>
        </div>

        <div className={s.featuresGrid}>
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className={s.featureCard}>
                <Icon className={`${s.featureIcon} ${feat.iconClass}`} />
                <h3 className={s.featureCardTitle}>{feat.title}</h3>
                <p className={s.featureCardDesc}>{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Churn Reduction ROI Calculator */}
      <section id="roi-calculator" className={s.calcSection}>
        <div className={s.calcInner}>
          <div className={s.sectionHead}>
            <div className={s.sectionEyebrow}>
              <div className={s.eyebrowLine} style={{ width: 18 }} />
              <span>Churn Reduction Calculator</span>
              <div className={s.eyebrowLine} style={{ width: 18 }} />
            </div>
            <h2 className={s.sectionTitle}>
              What is a 40% drop in churn <br />
              <em>worth to your business?</em>
            </h2>
            <p className={s.sectionSub}>
              Clients leave coaching programs when they feel disconnected. By providing a dedicated
              portal and automated follow-ups, consultants see a massive drop in churn.
            </p>
          </div>

          <div className={s.calcCard}>
            <div className={s.calcGrid}>
              {/* Sliders */}
              <div className={s.sliderGroup}>
                {/* Number of Clients */}
                <div className={s.sliderItem}>
                  <div className={s.sliderHeader}>
                    <label className={s.sliderLabel}>Number of Clients</label>
                    <span className={s.sliderValueBadge}>{clients}</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={100}
                    step={1}
                    value={clients}
                    onChange={(e) => setClients(Number(e.target.value))}
                    className={s.rangeInput}
                  />
                </div>

                {/* Average Monthly Retainer */}
                <div className={s.sliderItem}>
                  <div className={s.sliderHeader}>
                    <label className={s.sliderLabel}>Average Monthly Retainer</label>
                    <span className={s.sliderValueBadge}>${retainer.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={20000}
                    step={500}
                    value={retainer}
                    onChange={(e) => setRetainer(Number(e.target.value))}
                    className={s.rangeInput}
                  />
                </div>

                {/* Current Monthly Churn Rate */}
                <div className={s.sliderItem}>
                  <div className={s.sliderHeader}>
                    <label className={s.sliderLabel}>Current Monthly Churn Rate</label>
                    <span className={s.sliderValueBadge}>{churnRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={churnRate}
                    onChange={(e) => setChurnRate(Number(e.target.value))}
                    className={s.rangeInput}
                  />
                </div>
              </div>

              {/* Black Output Box */}
              <div className={s.calcResultBox}>
                <div className={s.calcResultBoxBg} />
                <div className={s.resultContent}>
                  <div className={s.resultRow}>
                    <div className={s.resultRowLabel}>Current Revenue Lost to Churn</div>
                    <div className={s.lostRevenueText}>
                      -${lostToChurn.toLocaleString()}
                      <span>/mo</span>
                    </div>
                  </div>

                  <div className={s.divider} />

                  <div className={s.resultRow}>
                    <div className={s.resultRowLabel} style={{ color: "#48bb78" }}>
                      Projected Savings with Studio Escrow
                    </div>
                    <div className={s.savingsText}>
                      ${projectedSavings.toLocaleString()}
                      <span>/mo</span>
                    </div>
                    <p className={s.savingsSub}>Added back to your bottom line every month</p>
                  </div>

                  <a href={href("pricing")} className={s.btnStopChurn}>
                    Stop client churn <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={s.closing}>
        <div className={s.closingInner}>
          <h2 className={s.closingTitle}>
            Ready to scale your <em>consulting practice?</em>
          </h2>
          <p className={s.closingSub}>
            Book a discovery call to see how Studio Escrow unifies your marketing, high-ticket
            funnels, courses, and automated client retention in one system.
          </p>
          <div className={s.closingActions}>
            <a href={href("scheduleDemo")} className={s.btnGreen}>
              Schedule a Discovery Call <ArrowRight size={14} />
            </a>
            <a href={href("pricing")} className={s.btnGhostDark}>
              Explore Pricing
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
