import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";

export const Route = createFileRoute("/knowledge-base")({
  head: () => {
    const meta = routes["knowledgeBase"];
    return {
      meta: [
        { title: meta ? meta.title : "Studio Escrow Health" },
        { name: "description", content: meta ? meta.description : "" },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: meta ? meta.title : "Studio Escrow Health" },
        { property: "og:description", content: meta ? meta.description : "" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PageComponent,
});

import { useMemo, useState } from "react";
import { href } from "@/lib/routes";
import s from "@/components/mortgage/mortgage.module.css";

interface KbArticle {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  popular?: boolean;
}

interface KbCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  count: number;
}

const CATEGORIES: KbCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Set up your workspace, connect your tools, and take your first steps.",
    icon: "rocket",
    count: 8,
  },
  {
    id: "crm-pipelines",
    title: "CRM & Pipelines",
    description: "Manage contacts, build pipelines, and track every deal from lead to close.",
    icon: "pipeline",
    count: 12,
  },
  {
    id: "communications",
    title: "Communications",
    description: "Unified Inbox, SMS, email, webchat, and voice — all in one place.",
    icon: "inbox",
    count: 10,
  },
  {
    id: "automations",
    title: "Automations",
    description: "Build workflows that capture, nurture, convert, and retain automatically.",
    icon: "workflow",
    count: 14,
  },
  {
    id: "ai-tools",
    title: "AI Tools",
    description: "Ask AI, AI agents, and the AI Studio — your always-on assistant.",
    icon: "spark",
    count: 9,
  },
  {
    id: "medical-suite",
    title: "Medical Suite",
    description: "HIPAA-ready patient CRM, AI receptionist, scheduling, and intake.",
    icon: "medical",
    count: 11,
  },
];

const ARTICLES: KbArticle[] = [
  {
    id: "a1",
    title: "How to set up your Studio Escrow workspace",
    category: "getting-started",
    excerpt:
      "Create your account, invite your team, and configure your first workspace in under 10 minutes.",
    readTime: "4 min",
    popular: true,
  },
  {
    id: "a2",
    title: "Connecting your first lead source",
    category: "getting-started",
    excerpt:
      "Link forms, landing pages, and ad campaigns so new leads flow straight into your CRM.",
    readTime: "6 min",
    popular: true,
  },
  {
    id: "a3",
    title: "Importing existing contacts",
    category: "getting-started",
    excerpt: "Bulk import contacts from a CSV or migrate from another CRM with field mapping.",
    readTime: "5 min",
  },
  {
    id: "a4",
    title: "Building your first pipeline",
    category: "crm-pipelines",
    excerpt: "Define stages, drag deals forward, and automate handoffs between team members.",
    readTime: "7 min",
    popular: true,
  },
  {
    id: "a5",
    title: "Custom fields and tags",
    category: "crm-pipelines",
    excerpt: "Organize contacts with custom fields, tags, and saved filters for fast segmentation.",
    readTime: "5 min",
  },
  {
    id: "a6",
    title: "Pipeline automations and stage triggers",
    category: "crm-pipelines",
    excerpt:
      "Fire workflows when a deal enters a stage — send a message, assign a task, or move a deal.",
    readTime: "8 min",
  },
  {
    id: "a7",
    title: "Unified Inbox: one view for every channel",
    category: "communications",
    excerpt: "See SMS, email, webchat, and social DMs in a single inbox matched to one contact.",
    readTime: "6 min",
    popular: true,
  },
  {
    id: "a8",
    title: "SMS consent and TCPA compliance",
    category: "communications",
    excerpt:
      "Capture and store prior express written consent before sending any automated message.",
    readTime: "7 min",
  },
  {
    id: "a9",
    title: "Email templates and sequences",
    category: "communications",
    excerpt: "Build reusable templates and multi-step sequences with merge fields and scheduling.",
    readTime: "6 min",
  },
  {
    id: "a10",
    title: "Creating your first automation workflow",
    category: "automations",
    excerpt: "Drag triggers, conditions, and actions onto the canvas to build a no-code workflow.",
    readTime: "9 min",
    popular: true,
  },
  {
    id: "a11",
    title: "Wait, branch, and condition steps",
    category: "automations",
    excerpt: "Add delays, split paths, and route contacts based on field values or behavior.",
    readTime: "8 min",
  },
  {
    id: "a12",
    title: "Workflow analytics and troubleshooting",
    category: "automations",
    excerpt: "See where contacts drop off, fix stuck workflows, and monitor performance.",
    readTime: "6 min",
  },
  {
    id: "a13",
    title: "Ask AI: get answers from your CRM data",
    category: "ai-tools",
    excerpt:
      "Ask questions in plain language and get instant answers from your contacts and pipelines.",
    readTime: "5 min",
    popular: true,
  },
  {
    id: "a14",
    title: "Deploying your first AI agent",
    category: "ai-tools",
    excerpt:
      "Configure an AI agent to triage, respond, and escalate conversations around the clock.",
    readTime: "10 min",
  },
  {
    id: "a15",
    title: "AI Studio overview",
    category: "ai-tools",
    excerpt:
      "Tour the AI Studio — no-code tools, business knowledge, and connected agent workflows.",
    readTime: "7 min",
  },
  {
    id: "a16",
    title: "Medical Suite setup guide",
    category: "medical-suite",
    excerpt: "Provision a HIPAA-ready workspace, sign a BAA, and configure patient intake.",
    readTime: "12 min",
    popular: true,
  },
  {
    id: "a17",
    title: "AI Receptionist for medical practices",
    category: "medical-suite",
    excerpt: "Let an AI receptionist answer calls, book appointments, and route urgent messages.",
    readTime: "9 min",
  },
  {
    id: "a18",
    title: "Patient portal and scheduling",
    category: "medical-suite",
    excerpt: "Enable online booking, intake forms, and secure patient messaging.",
    readTime: "8 min",
  },
];

const ICONS: Record<string, React.ReactNode> = {
  rocket: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  ),
  pipeline: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="5" height="16" rx="1" />
      <rect x="10" y="4" width="5" height="16" rx="1" />
      <rect x="17" y="4" width="4" height="16" rx="1" />
    </svg>
  ),
  inbox: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  ),
  workflow: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
      <path d="M9 6h6a3 3 0 0 1 3 3v6" />
    </svg>
  ),
  spark: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  medical: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14M5 12h14" />
      <rect x="3" y="3" width="18" height="18" rx="3" />
    </svg>
  ),
};

function PageComponent() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const popularArticles = useMemo(() => ARTICLES.filter((a) => a.popular), []);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      const matchesCategory = !activeCategory || a.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, activeCategory]);

  const categoryName = (id: string) => CATEGORIES.find((c) => c.id === id)?.title ?? id;

  return (
    <main id="main" className={`${s.page} font-sans`}>
      {/* Hero — same structure as /about */}
      <section className={s.hero}>
        <div className={s.breadcrumb}>
          <span>Studio Escrow / Knowledge Base</span>
          <a href={href("contact")}>Can't find it? Contact us →</a>
        </div>
        <span className={s.eyebrow}>Knowledge Base</span>
        <h1>
          How can<span>we help?</span>
        </h1>
        <div className={s.heroBottom}>
          <div>
            <h2>
              Guides, tutorials,
              <br />
              and how-to articles.
            </h2>
            <p>
              Everything you need to run Studio Escrow — from your first workspace to advanced AI
              workflows, automations, and the HIPAA-ready Medical Suite. Search across every
              category, or browse by topic below.
            </p>
            <div className={s.actions}>
              <a className={s.primary} href="#browse">
                Browse articles <span aria-hidden="true">→</span>
              </a>
              <a className={s.textLink} href={href("scheduleDemo")}>
                Book a demo ↓
              </a>
            </div>
          </div>
          <div className={s.heroImage}>
            <div className={s.kbSearchPanel}>
              <label htmlFor="kb-search" className={s.kbSearchLabel}>
                Search the knowledge base
              </label>
              <input
                id="kb-search"
                type="search"
                className={s.kbSearchInput}
                placeholder="Search articles, guides, and tutorials…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <span className={s.kbSearchHint}>
                {query || activeCategory
                  ? `${filteredArticles.length} article${filteredArticles.length === 1 ? "" : "s"} found`
                  : "Search across all categories, or browse below."}
              </span>
            </div>
          </div>
        </div>
        <div className={s.audience}>
          <a href="#getting-started">Getting started</a>
          <a href="#crm-pipelines">CRM & Pipelines</a>
          <a href="#communications">Communications</a>
          <a href="#automations">Automations</a>
          <a href="#ai-tools">AI Tools</a>
          <a href="#medical-suite">Medical Suite</a>
        </div>
      </section>

      {/* Section nav — same as /about */}
      <nav className={s.sectionNav} aria-label="Knowledge base sections">
        <a href="#popular">Popular</a>
        <a href="#browse">Browse</a>
        <a href="#results">Search</a>
        <a href="#support">Support</a>
      </nav>

      {/* Popular articles */}
      {!query && !activeCategory && (
        <section id="popular" className={`${s.section} ${s.featureSection}`}>
          <div className={s.sectionHeading}>
            <span className={s.eyebrow}>Most read</span>
            <h2>
              Popular
              <br />
              articles.
            </h2>
            <p>The guides teams come back to most.</p>
          </div>
          <ul className={s.kbPopularList}>
            {popularArticles.map((article) => (
              <li key={article.id} className={s.kbArticleCard}>
                <span className={s.kbArticleCat}>{categoryName(article.category)}</span>
                <span className={s.kbArticleTitle}>{article.title}</span>
                <span className={s.kbArticleMeta}>{article.readTime} read</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Browse by category */}
      <section id="browse" className={`${s.section} ${s.nurture}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Browse</span>
          <h2>{activeCategory ? categoryName(activeCategory) : "Browse by category."}</h2>
          <p>
            {activeCategory
              ? "Articles in this category."
              : "Pick a topic to see the guides inside."}
          </p>
          {activeCategory && (
            <button
              type="button"
              className={s.textLink}
              onClick={() => setActiveCategory(null)}
              style={{
                background: "transparent",
                border: 0,
                padding: 0,
                cursor: "pointer",
                color: "inherit",
                font: "inherit",
              }}
            >
              ← All categories
            </button>
          )}
        </div>

        {!activeCategory ? (
          <ul className={s.kbCategoryGrid}>
            {CATEGORIES.map((cat) => (
              <li key={cat.id} className={s.kbCategoryCard}>
                <button
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={s.kbCategoryButton}
                >
                  <span className={s.kbCategoryIcon}>{ICONS[cat.icon]}</span>
                  <span className={s.kbCategoryTitle}>{cat.title}</span>
                  <span className={s.kbCategoryDesc}>{cat.description}</span>
                  <span className={s.kbCategoryCount}>{cat.count} articles</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className={s.kbArticleList}>
            {filteredArticles.length === 0 ? (
              <li className={s.kbEmpty}>
                No articles found in this category yet. Check back soon.
              </li>
            ) : (
              filteredArticles.map((article) => (
                <li key={article.id} className={s.kbArticleRow}>
                  <span className={s.kbArticleRowTitle}>{article.title}</span>
                  <span className={s.kbArticleRowExcerpt}>{article.excerpt}</span>
                  <span className={s.kbArticleRowMeta}>{article.readTime} read</span>
                </li>
              ))
            )}
          </ul>
        )}
      </section>

      {/* Search results */}
      {(query || activeCategory) && (
        <section id="results" className={`${s.section} ${s.featureSection}`}>
          <div className={s.sectionHeading}>
            <span className={s.eyebrow}>Results</span>
            <h2>{query ? "Search results." : "All articles."}</h2>
          </div>
          <ul className={s.kbArticleList}>
            {filteredArticles.length === 0 ? (
              <li className={s.kbEmpty}>
                No articles match "{query}". Try a different search term.
              </li>
            ) : (
              filteredArticles.map((article) => (
                <li key={article.id} className={s.kbArticleRow}>
                  <span className={s.kbArticleCat}>{categoryName(article.category)}</span>
                  <span className={s.kbArticleRowTitle}>{article.title}</span>
                  <span className={s.kbArticleRowExcerpt}>{article.excerpt}</span>
                  <span className={s.kbArticleRowMeta}>{article.readTime} read</span>
                </li>
              ))
            )}
          </ul>
        </section>
      )}

      {/* Support CTA — same dark CTA as /about */}
      <section id="support" className={s.cta}>
        <span className={s.eyebrow}>Still need a hand?</span>
        <h2>
          Our team can help with
          <br />
          anything not covered here.
        </h2>
        <p>
          From first-time setup to advanced workflows and the Medical Suite — reach out and we'll
          walk you through it.
        </p>
        <div className={s.actions}>
          <a className={s.lightButton} href={href("contact")}>
            Contact support <span aria-hidden="true">→</span>
          </a>
          <a className={s.lightButton} href={href("scheduleDemo")}>
            Book a demo <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
