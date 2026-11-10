import React, { useState, useMemo } from "react";
import { House, ChevronRight, ArrowRight, Check, TrendingUp } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend as RLegend,
  Cell,
} from "recharts";
import { href } from "@/lib/routes";
import { CASE_STUDIES, AGGREGATE_STATS, type CaseStudy } from "./case-study-data";
import s from "./case-studies.module.css";

const INDUSTRIES = [
  "All",
  "Telehealth & Primary Care",
  "Mortgage & Refinance",
  "Multi-Location Dental",
  "HVAC & Plumbing",
];

const tooltipStyle = {
  borderRadius: 10,
  border: "1px solid #e3e3e3",
  fontSize: 12,
  boxShadow: "0 8px 24px -8px rgba(0,0,0,0.12)",
};

export function CaseStudiesPage() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.industry === active)),
    [active],
  );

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
          <span className={s.breadcrumbCurrent}>Case Studies</span>
        </div>
      </div>

      {/* Hero */}
      <section className={s.hero}>
        <div className={s.heroGlow} />
        <div className={s.heroInner}>
          <div className={s.eyebrow}>
            <span className={s.eyebrowLine} />
            Customer outcomes
            <span className={s.eyebrowLine} />
          </div>
          <h1 className={s.heroTitle}>
            Real businesses. <em>Real momentum.</em>
          </h1>
          <p className={s.heroSub}>
            How companies across healthcare, mortgage, dental, and home services consolidated their
            stack onto Studio Escrow — and what happened to their pipeline, response times, and
            revenue in the months that followed.
          </p>

          <div className={s.statStrip}>
            {AGGREGATE_STATS.map((stat) => (
              <div key={stat.label} className={s.statCard}>
                <div className={s.statValue}>{stat.value}</div>
                <div className={s.statLabel}>{stat.label}</div>
                <div className={s.statSub}>{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter */}
      <div className={s.filterBar}>
        <div className={s.filterInner}>
          {INDUSTRIES.map((ind) => (
            <button
              key={ind}
              className={`${s.chip} ${active === ind ? s.chipActive : ""}`}
              onClick={() => setActive(ind)}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* Case study cards */}
      <div className={s.listSection}>
        {filtered.map((cs) => (
          <CaseStudyCard key={cs.id} cs={cs} />
        ))}

        <div className={s.disclaimer}>
          Company names, individuals, and figures are illustrative composites created to demonstrate
          typical Studio Escrow outcomes. They are not actual customer records.
        </div>
      </div>

      {/* Closing */}
      <section className={s.closing}>
        <div className={s.closingInner}>
          <h2 className={s.closingTitle}>
            Want results like these? <em>Let's build yours.</em>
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

function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  return (
    <article className={s.card}>
      {/* Head */}
      <div className={s.cardHead}>
        <div className={s.logo} style={{ background: cs.logoColor }}>
          {cs.logoInitials}
        </div>
        <div className={s.cardHeadText}>
          <h2 className={s.company}>{cs.company}</h2>
          <span className={s.industry}>{cs.industry}</span>
        </div>
        <div className={s.tags}>
          {cs.tags.map((t) => (
            <span key={t} className={s.tag}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className={s.cardBody}>
        <p className={s.blurb}>{cs.blurb}</p>

        <div className={s.metaRow}>
          <div className={s.metaItem}>
            <span className={s.metaLabel}>Location</span>
            <span className={s.metaValue}>{cs.location}</span>
          </div>
          <div className={s.metaItem}>
            <span className={s.metaLabel}>Team</span>
            <span className={s.metaValue}>{cs.teamSize}</span>
          </div>
          <div className={s.metaItem}>
            <span className={s.metaLabel}>Time to results</span>
            <span className={s.metaValue}>{cs.timeline}</span>
          </div>
        </div>

        {/* Challenge */}
        <div className={s.subHead}>The challenge</div>
        <div className={s.challenge}>{cs.challenge}</div>

        {/* Solution */}
        <div className={s.subHead}>What they built on Studio Escrow</div>
        <ul className={s.solutionList}>
          {cs.solution.map((item, i) => (
            <li key={i} className={s.solutionItem}>
              <span className={s.checkDot}>
                <Check size={14} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Results */}
        <div className={s.subHead}>Results</div>
        <div className={s.resultsGrid}>
          {cs.results.map((r) => (
            <div key={r.label} className={s.resultCard}>
              <div className={s.resultValue}>{r.value}</div>
              <div className={s.resultDelta}>{r.delta}</div>
              <div className={s.resultLabel}>{r.label}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className={s.chartBlock}>
          <h3 className={s.chartTitle}>Monthly revenue trend</h3>
          <p className={s.chartSub}>
            Revenue in $ thousands — before vs. after onboarding Studio Escrow.
          </p>
          <div className={s.chartWrap}>
            <div className={s.legend}>
              <div className={s.legendItem}>
                <span className={s.legendSwatch} style={{ background: "#c8a84b" }} /> Before
              </div>
              <div className={s.legendItem}>
                <span className={s.legendSwatch} style={{ background: "#317ea6" }} /> After
              </div>
            </div>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <AreaChart
                  data={cs.revenueSeries}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id={`grad-after-${cs.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#317ea6" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#317ea6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id={`grad-before-${cs.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c8a84b" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#c8a84b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef0f2" vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "#6b6b6b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#6b6b6b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="before"
                    stroke="#c8a84b"
                    strokeWidth={2}
                    fill={`url(#grad-before-${cs.id})`}
                  />
                  <Area
                    type="monotone"
                    dataKey="after"
                    stroke="#317ea6"
                    strokeWidth={2.5}
                    fill={`url(#grad-after-${cs.id})`}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className={s.chartRow}>
          {/* Lead mix */}
          <div className={s.chartBlock}>
            <h3 className={s.chartTitle}>Lead source mix</h3>
            <p className={s.chartSub}>Share of inbound leads by channel — before vs. after.</p>
            <div className={s.chartWrap}>
              <div style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer>
                  <BarChart
                    data={cs.leadMix}
                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                    barGap={4}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#eef0f2" vertical={false} />
                    <XAxis
                      dataKey="source"
                      tick={{ fontSize: 10, fill: "#6b6b6b" }}
                      axisLine={false}
                      tickLine={false}
                      interval={0}
                      angle={-12}
                      textAnchor="end"
                      height={50}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#6b6b6b" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip contentStyle={tooltipStyle} />
                    <RLegend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="before" name="Before" fill="#c8a84b" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="after" name="After" fill="#317ea6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Response time */}
          <div className={s.chartBlock}>
            <h3 className={s.chartTitle}>Response time (minutes)</h3>
            <p className={s.chartSub}>Manual handling vs. Studio Escrow automation, log scale.</p>
            <div className={s.chartWrap}>
              <div style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer>
                  <BarChart
                    data={cs.responseSeries}
                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                    barGap={4}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#eef0f2" vertical={false} />
                    <XAxis
                      dataKey="stage"
                      tick={{ fontSize: 10, fill: "#6b6b6b" }}
                      axisLine={false}
                      tickLine={false}
                      interval={0}
                      angle={-12}
                      textAnchor="end"
                      height={50}
                    />
                    <YAxis
                      scale="log"
                      domain={[1, 5000]}
                      ticks={[1, 10, 100, 1000]}
                      tick={{ fontSize: 11, fill: "#6b6b6b" }}
                      axisLine={false}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip contentStyle={tooltipStyle} />
                    <RLegend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="manual" name="Manual" fill="#b8543a" radius={[4, 4, 0, 0]} />
                    <Bar
                      dataKey="automated"
                      name="Automated"
                      fill="#2e6e47"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Automation coverage */}
        <div className={s.chartBlock}>
          <h3 className={s.chartTitle}>Automation coverage rollout</h3>
          <p className={s.chartSub}>Percentage of repeatable workflows automated, week by week.</p>
          <div className={s.chartWrap}>
            <div style={{ width: "100%", height: 200 }}>
              <ResponsiveContainer>
                <LineChart
                  data={cs.automationSeries}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef0f2" vertical={false} />
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 11, fill: "#6b6b6b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: "#6b6b6b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line
                    type="monotone"
                    dataKey="coverage"
                    name="Coverage"
                    stroke="#2e6e47"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: "#2e6e47" }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className={s.quote}>
          <span className={s.quoteMark}>&ldquo;</span>
          <p className={s.quoteText}>{cs.quote.text}</p>
          <div className={s.quoteAuthor}>{cs.quote.author}</div>
          <div className={s.quoteRole}>{cs.quote.role}</div>
        </div>
      </div>
    </article>
  );
}
