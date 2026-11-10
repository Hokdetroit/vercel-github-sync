"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowRight, Sparkles, Check, ShieldCheck, RotateCcw } from "lucide-react";
import s from "@/components/features/features.module.css";
import sys from "@/components/features/system-showcase.module.css";
import { actions } from "./unified-inbox-data";

export function UnifiedInboxAskAI() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState(false);
  const a = actions[selected];
  return (
    <section id="ask-ai" className={`${sys.section} ${sys.agent}`}>
      <div className={sys.intro}>
        <div>
          <span className={s.eyebrow}>AI triage, set up for you — safely</span>
          <h2>
            Less sorting.
            <br />
            <span>More replying.</span>
          </h2>
          <p>
            As part of your build, we configure AI that triages incoming messages, drafts replies,
            and routes conversations — with your brand voice and your approval rules built in. You
            review before anything goes out.
          </p>
          <a className={s.primary} href="/schedule-demo">
            Scope AI into my inbox <ArrowUpRight size={17} />
          </a>
        </div>
        <img
          src="/features/ask-ai-workspace.png"
          alt="Unified inbox with AI triage panel drafting a reply beside a contact's message history"
          width={1536}
          height={1024}
          sizes="(max-width:760px) 100vw, 45vw"
        />
      </div>
      <div className={sys.agentWorkspace}>
        <div className={sys.agentMenu}>
          <span className={s.eyebrow}>What would you delegate?</span>
          {actions.map((item, i) => (
            <button
              key={item.name}
              aria-pressed={selected === i}
              aria-controls="ai-action-preview"
              onClick={() => {
                setSelected(i);
                setPreview(false);
              }}
            >
              {item.name}
              <ArrowUpRight size={16} />
            </button>
          ))}
          <p>Example setups. No live AI sends, CRM changes or external actions in this preview.</p>
        </div>
        <div id="ai-action-preview" className={sys.agentDemo}>
          <header>
            <span>
              <Sparkles size={18} /> Ask AI
            </span>
            <span className={sys.demoBadge}>Setup preview</span>
          </header>
          <div className={sys.userPrompt}>
            <span>Your request</span>
            <p>{a.prompt}</p>
          </div>
          <div className={sys.context}>
            <span>What it would need</span>
            <p>{a.context}</p>
          </div>
          <div className={sys.agentPlan}>
            <span className={s.eyebrow}>A clear plan before action</span>
            {a.plan.map((item, i) => (
              <div key={item}>
                <span>{i + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
          {preview ? (
            <div className={sys.draft} aria-live="polite">
              <span>
                <Check size={16} /> Example prepared · not executed
              </span>
              <h3>{a.title}</h3>
              <p>{a.draft}</p>
              <div className={sys.reviewGate}>
                <ShieldCheck size={20} />
                <span>Review and approval come before any connected action.</span>
              </div>
              <button onClick={() => setPreview(false)}>
                <RotateCcw size={15} /> Reset preview
              </button>
            </div>
          ) : (
            <button className={sys.previewButton} onClick={() => setPreview(true)}>
              Preview this example <ArrowRight size={17} />
            </button>
          )}
          <p className={sys.guard}>{a.guard}</p>
        </div>
      </div>
      <div className={sys.agentPromise}>
        {[
          [
            "Built for you",
            "We set up the triage rules, your voice and the approval gates as part of your build.",
          ],
          [
            "Your context, connected",
            "AI works from the contact's message history, notes and approved business information.",
          ],
          [
            "You stay in control",
            "Sensitive sends wait for your review. You decide what can run on its own.",
          ],
        ].map(([title, body]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
      <p className={s.note}>
        Ask AI examples illustrate workflows we can set up, not a claim that every action is
        currently available. Confirm supported channels, consent, integrations and approval rules
        during the build. No messages are sent, CRM records changed, or external actions taken in
        this preview. Do not enter PHI or sensitive personal data.
      </p>
    </section>
  );
}
