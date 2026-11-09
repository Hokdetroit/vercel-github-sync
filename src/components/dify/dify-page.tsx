import { DifyHero } from "./dify-hero";
import { DifyJourney } from "./dify-journey";
import { DifyConnected } from "./dify-connected";
import { DifyAskAI } from "./dify-ask-ai";
import { DifyIntegrations } from "./dify-integrations";
import s from "@/components/features/features.module.css";

export function DoItForYouContent() {
  return (
    <main id="main" className={`${s.page} font-sans`}>
      <DifyHero />
      <DifyJourney />
      <DifyConnected />
      <DifyAskAI />
      <DifyIntegrations />
    </main>
  );
}
