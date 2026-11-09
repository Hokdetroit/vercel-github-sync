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
    body: "We learn how your business runs and what you need from the platform.",
  },
  {
    index: "02",
    title: "Build",
    body: "We set up your branding, website, CRM, connections, agents and workflows.",
  },
  { index: "03", title: "Launch", body: "We test the setup with you and go live." },
  { index: "04", title: "Support", body: "We help you adjust as your business grows." },
];

export function DifyIntegrations() {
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
            <span className={s.eyebrow}>We connect what you already use</span>
            <h2>
              Your tools.
              <br />
              <span>Wired together.</span>
            </h2>
          </div>
          <p>
            As part of your build, we connect the tools your business runs on — and confirm the
            right APIs, permissions and sync direction before we go live.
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
              placeholder="Find your tools…"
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
                events, sync direction and any third-party costs during your build. This listing is
                not a guarantee of native integration or healthcare suitability.
              </p>
              <a href="/schedule-demo">
                Include this in my build <ArrowUpRight size={16} />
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
        {!visible.length && <p>No tools match your search. Try a different name or category.</p>}
        <p className={s.note}>
          Brand marks belong to their respective owners; inclusion does not imply partnership or
          endorsement. Logos sourced from theSVG.org. Category artwork represents capabilities, not
          third-party brand marks. All connections require scope review.
        </p>
      </section>

      <section className={s.suites}>
        <span className={s.eyebrow}>How a build works</span>
        <h2>
          From kickoff
          <br />
          to handed over.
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
        <span className={s.eyebrow}>Ready to hand it off?</span>
        <h2>
          You bring the ambition.
          <br />
          We'll build the platform.
        </h2>
        <p>
          Tell us what's slowing you down. We'll scope the branding, website, CRM, connections, AI
          and workflows — and hand over a workspace ready to run.
        </p>
        <div>
          <a className={s.primary} href="/schedule-demo">
            Scope your build <ArrowUpRight size={18} />
          </a>
          <a href="/pricing">
            See pricing <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
