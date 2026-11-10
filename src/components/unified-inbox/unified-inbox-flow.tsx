"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  Mail,
  MessageSquare,
  Phone,
  Globe,
  Send,
  Inbox,
} from "lucide-react";
import s from "@/components/features/features.module.css";
import u from "./unified-inbox.module.css";
import { channels, pipeline } from "./unified-inbox-data";

const channelIcon: Record<string, typeof Mail> = {
  sms: MessageSquare,
  email: Mail,
  whatsapp: MessageSquare,
  fb: MessageSquare,
  ig: MessageSquare,
  webchat: Globe,
  gbm: Globe,
  call: Phone,
};

export function UnifiedInboxFlow() {
  const [active, setActive] = useState(0);
  const [stage, setStage] = useState(0);
  const channel = channels[active];
  const Icon = channelIcon[channel.id] ?? Inbox;

  function pickChannel(i: number) {
    setActive(i);
    setStage(0);
  }

  return (
    <section id="flow" className={`${s.connected} ${u.flow}`}>
      <div className={s.sectionIntro}>
        <div>
          <span className={s.eyebrow}>How a message moves through the inbox</span>
          <h2>
            Pick a channel.
            <br />
            <span>Watch it unify.</span>
          </h2>
        </div>
        <p>
          Every connected channel follows the same path: arrive, match to a contact, get triaged,
          route to the right person, and wait for your review. Tap a channel to trace a message end
          to end.
        </p>
      </div>

      <div className={u.flowBoard}>
        <div className={u.channelRail}>
          <span className={s.eyebrow}>Message sources</span>
          <div className={u.channelGrid}>
            {channels.map((ch, i) => {
              const ChIcon = channelIcon[ch.id] ?? Inbox;
              return (
                <button
                  key={ch.id}
                  aria-pressed={active === i}
                  onClick={() => pickChannel(i)}
                  className={u.channelBtn}
                >
                  <ChIcon size={20} />
                  <span>{ch.name}</span>
                </button>
              );
            })}
          </div>
          <div className={u.sampleMessage} aria-live="polite">
            <Icon size={18} />
            <div>
              <span className={u.fromLabel}>{channel.name}</span>
              <p>{channel.message}</p>
            </div>
          </div>
        </div>

        <div className={u.arrowFlow} aria-hidden="true">
          <ArrowRight size={28} />
        </div>

        <div className={u.inboxCore}>
          <div className={u.inboxHeader}>
            <Inbox size={22} />
            <strong>Unified Inbox</strong>
            <span className={u.liveBadge}>live preview</span>
          </div>
          <ol className={u.stages}>
            {pipeline.map((p, i) => (
              <li
                key={p.id}
                className={u.stage}
                data-active={i === stage}
                data-complete={i < stage}
                onClick={() => setStage(i)}
              >
                <span className={u.stageIndex}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{p.name}</strong>
                  <p>{p.body}</p>
                </div>
                {i < pipeline.length - 1 && <ArrowDown className={u.stageConnector} size={16} />}
              </li>
            ))}
          </ol>
          <div className={u.stageDetail}>
            <span className={u.detailLabel}>
              Stage {stage + 1} of {pipeline.length}
            </span>
            <h4>{pipeline[stage].name}</h4>
            <p>{pipeline[stage].body}</p>
            <div className={u.stageControls}>
              <button onClick={() => setStage(Math.max(0, stage - 1))} disabled={stage === 0}>
                Back
              </button>
              <button
                onClick={() => setStage(Math.min(pipeline.length - 1, stage + 1))}
                disabled={stage === pipeline.length - 1}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={u.outcomes}>
        <div>
          <Send size={18} />
          <strong>Routed to the right person</strong>
          <p>
            By rules you set — queue, topic, hours, or team member — with the full contact history
            attached.
          </p>
        </div>
        <div>
          <Inbox size={18} />
          <strong>Tied to one contact record</strong>
          <p>
            Every message across every channel lives on the same CRM record, so context never gets
            lost.
          </p>
        </div>
        <div>
          <ArrowRight size={18} />
          <strong>Reviewed before it sends</strong>
          <p>
            AI drafts and triages; a person approves or edits. Nothing auto-sends without your
            review.
          </p>
        </div>
      </div>

      <p className={s.note}>
        Interactive diagram illustrates the unified-inbox pipeline. Channels, AI capabilities,
        consent and routing rules are configured during your build. No live messages are sent or
        stored in this preview.
      </p>
    </section>
  );
}
