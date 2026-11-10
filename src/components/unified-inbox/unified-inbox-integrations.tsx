"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { integrations, logoUrl } from "@/components/features/feature-data";
import { FeatureIcon } from "@/components/features/feature-universe";
import s from "@/components/features/features.module.css";

const STEPS = [
  {
    index: "01",
    title: "Discovery",
    body: "We learn which channels your business uses and what routing your team needs.",
  },
  {
    index: "02",
    title: "Build",
    body: "We connect channels, match contacts, set up AI triage, routing and consent rules.",
  },
  {
    index: "03",
    title: "Launch",
    body: "We test the inbox with you, confirm consent, and go live.",
  },
  {
    index: "04",
    title: "Support",
    body: "We help you add channels and adjust routing as you grow.",
  },
];

export function UnifiedInboxIntegrations() {
  const [filter, setFilter] = useState("All connections");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[] | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const visible = integrations.filter(
    ([name, , group]) =>
      (filter === "All connections" || filter === group) &&
      name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <section id="connections" className={s.integrations}>
        <div className={s.sectionIntro}>
          <div>
            <span className={s.eyebrow}>We connect the channels you already use</span>
            <h2>
              Your channels.
              <br />
              <span>One inbox.</span>
            </h2>
          </div>
          <p>
            As part of your build, we connect SMS, email, social, webchat and voice — and confirm
            the right APIs, consent and routing before we go live.
          </p>
        </div>
        <div className={s.toolbar}>
          <div className={s.filters}>
            {["All connections", ...new Set(integrations.map((i) => i[2]))].map((g) => (
              <button key={g} onClick={() => setFilter(g)} aria-pressed={g === filter}>
                {g}
              </button>
            ))}
          </div>
          <label className={s.search}>
            <Search size={18} />
            <span className={s.srOnly}>Search integrations</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find your channels…"
            />
          </label>
        </div>
        <p className={s.count} aria-live="polite">
          {visible.length} connections we can build with
        </p>
        {selected && (
          <div className={s.connectionDetail} role="status">
            <div>
              <strong>
                {selected[0]} · {selected[2]}
              </strong>
              <p>
                We'll confirm available APIs or native connectors, account permissions, supported
                events, consent requirements and any third-party costs during your build. This
                listing is not a guarantee of native integration or healthcare suitability.
              </p>
              <a href="/schedule-demo">
                Include this in my inbox <ArrowUpRight size={16} />
              </a>
            </div>
            <button onClick={() => setSelected(null)} aria-label="Close integration details">
              <span aria-hidden="true">×</span>
            </button>
          </div>
        )}
        <div className={s.integrationGrid}>
          {visible.map(([name, slug, group]) => (
            <button
              key={name}
              aria-pressed={selected?.[0] === name}
              onClick={() => setSelected([name, slug, group])}
            >
              {slug && !failed.includes(slug) ? (
                <img
                  src={logoUrl(slug)}
                  alt=""
                  width={38}
                  height={38}
                  loading="lazy"
                  onError={() => setFailed((f) => [...f, slug])}
                />
              ) : (
                <FeatureIcon
                  index={group === "Communication" ? 2 : group === "AI & automation" ? 4 : 1}
                />
              )}
              <span>{name}</span>
              <ArrowUpRight size={14} />
            </button>
          ))}
        </div>
        {!visible.length && <p>No channels match your search. Try a different name or category.</p>}
        <p className={s.note}>
          Brand marks belong to their respective owners; inclusion does not imply partnership or
          endorsement. Logos sourced from theSVG.org. Category artwork represents capabilities, not
          third-party brand marks. All connections require scope and consent review.
        </p>
      </section>

      <section className={s.suites}>
        <span className={s.eyebrow}>How an inbox build works</span>
        <h2>
          From kickoff
          <br />
          to one inbox.
        </h2>
        <div>
          {STEPS.map((step) => (
            <a key={step.index} href="/schedule-demo">
              <span>{step.index}</span>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>

      <section className={s.cta}>
        <span className={s.eyebrow}>Ready to unify your inbox?</span>
        <h2>
          You bring the channels.
          <br />
          We'll build the inbox.
        </h2>
        <p>
          Tell us where your messages come from. We'll scope the channels, contact matching, AI
          triage, routing and consent rules — and hand over one inbox your team can run from.
        </p>
        <div>
          <a className={s.primary} href="/schedule-demo">
            Scope my inbox <ArrowUpRight size={18} />
          </a>
          <a href="/pricing">
            See pricing <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
