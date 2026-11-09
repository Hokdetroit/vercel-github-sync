"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { features } from "@/components/features/feature-data";
import { journeys } from "./dify-data";
import s from "@/components/features/features.module.css";
import c from "@/components/features/capability-guide.module.css";

export function DifyJourney() {
  const [active, setActive] = useState(0);
  const [search, setSearch] = useState("");
  const journey = journeys[active];
  const matching = features.filter((f) =>
    `${f.title} ${f.summary} ${f.problem} ${f.solution}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  function choose(index: number) {
    setActive(index);
    if (window.matchMedia("(max-width: 760px)").matches)
      requestAnimationFrame(() =>
        document.getElementById("build-story")?.scrollIntoView({
          block: "start",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        }),
      );
  }
  return (
    <section id="journey" className={`${s.explorer} ${c.guide}`}>
      <div className={s.sectionIntro}>
        <div>
          <span className={s.eyebrow}>Start with what's on your plate</span>
          <h2>
            Tell us what's slowing you down.
            <br />
            <span>We'll build the way around it.</span>
          </h2>
        </div>
        <p>
          You don't need a list of tools. You need the work done. Pick what sounds familiar and
          we'll scope the build.
        </p>
      </div>
      <div className={c.layout}>
        <nav className={c.choices} aria-label="Choose your build">
          <span className={c.caption}>What do you need built?</span>
          {journeys.map((item, index) => (
            <button
              key={item.id}
              onClick={() => choose(index)}
              aria-pressed={index === active}
              aria-controls="build-story"
            >
              <span>{item.label}</span>
              <ArrowRight size={18} />
            </button>
          ))}
          <p>
            Start with any one. We scope the rest from there.
            <br />
            Every build is quoted to your business.
          </p>
        </nav>
        <div id="build-story" className={c.story}>
          <div className={c.storyIntro} aria-live="polite" aria-atomic="true">
            <span className={c.caption}>What we build for you</span>
            <h3>{journey.goal}</h3>
            <p>{journey.after}</p>
          </div>
          <div className={c.change}>
            <div>
              <span className={c.caption}>What's in the way</span>
              <p>{journey.before}</p>
            </div>
            <div>
              <span className={c.caption}>Why this works</span>
              <p>{journey.why}</p>
            </div>
          </div>
          <div className={c.path}>
            <span className={c.caption}>Here's how we get you there</span>
            <ol>
              {journey.steps.map(([title, body], index) => (
                <li key={title}>
                  <span className={c.step}>{index + 1}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className={c.tools}>
            <div className={c.toolsHeading}>
              <span className={c.caption}>What gets built</span>
              <span>Select one to learn more</span>
            </div>
            <div key={journey.id}>
              {journey.ids.map((id) => {
                const f = features.find((feature) => feature.id === id)!;
                return (
                  <details key={id}>
                    <summary>
                      {f.title}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <div>
                      <p>{f.solution}</p>
                      <p>
                        <strong>Picture this:</strong> {f.example}
                      </p>
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
          <div className={c.storyFooter}>
            <p>Let's scope this to your business.</p>
            <a className={s.primary} href="/schedule-demo">
              Get a build quote <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
      <details className={c.directory}>
        <summary>
          <div>
            <span className={c.caption}>Know what you're looking for?</span>
            <h3>Browse every capability we build.</h3>
          </div>
          <span className={c.directoryToggle} aria-hidden="true">
            +
          </span>
        </summary>
        <div className={c.directoryBody}>
          <label className={s.search}>
            <Search size={18} />
            <span className={s.srOnly}>Search all capabilities</span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tools, tasks or challenges…"
            />
          </label>
          <p className={s.count} role="status">
            {matching.length} {matching.length === 1 ? "capability" : "capabilities"}
          </p>
          <div className={c.directoryList}>
            {matching.map((f) => (
              <details key={f.id}>
                <summary>
                  <span>
                    {f.title}
                    <small>{f.category}</small>
                  </span>
                  <span aria-hidden="true">+</span>
                </summary>
                <div>
                  <p>{f.summary}</p>
                  <p>{f.solution}</p>
                  <p>
                    <strong>In practice:</strong> {f.example}
                  </p>
                </div>
              </details>
            ))}
          </div>
          {matching.length === 0 && (
            <p>
              No matches. Try a different term or{" "}
              <button className={c.clear} onClick={() => setSearch("")}>
                clear your search
              </button>
              .
            </p>
          )}
        </div>
      </details>
      <p className={s.note}>
        Every build is scoped and quoted before work begins. Capabilities, integrations and
        availability vary by plan, provider and configuration. <a href="/pricing">See pricing →</a>
      </p>
    </section>
  );
}
