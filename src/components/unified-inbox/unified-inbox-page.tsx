import { UnifiedInboxHero } from "./unified-inbox-hero";
import { UnifiedInboxFlow } from "./unified-inbox-flow";
import { UnifiedInboxJourney } from "./unified-inbox-journey";
import { UnifiedInboxConnected } from "./unified-inbox-connected";
import { UnifiedInboxAskAI } from "./unified-inbox-ask-ai";
import { UnifiedInboxIntegrations } from "./unified-inbox-integrations";
import s from "@/components/features/features.module.css";

export function UnifiedInboxContent() {
  return (
    <main id="main" className={`${s.page} font-sans`}>
      <UnifiedInboxHero />
      <UnifiedInboxJourney />
      <UnifiedInboxFlow />
      <UnifiedInboxConnected />
      <UnifiedInboxAskAI />
      <UnifiedInboxIntegrations />
    </main>
  );
}
