import { ArrowUpRight } from "lucide-react";
import { PatientPortalsHero } from "./pp-hero";
import { ArchitectureExplorer, EmrSystem } from "./pp-architecture";
import { PatientPortals, CloudAndHipaa } from "./pp-portals";
import { PatientJourney, PortalIntegrations, ClosingCta } from "./pp-journey";
import s from "@/components/features/features.module.css";

export function PatientPortalsContent() {
  return (
    <main id="main" className={`${s.page} font-sans`}>
      <PatientPortalsHero />
      <nav className={s.sectionNav} aria-label="Patient portals page sections">
        <a href="#architecture">Architecture</a>
        <a href="#emr">EMR system</a>
        <a href="#portals">Patient portals</a>
        <a href="#cloud">Cloud storage</a>
        <a href="#hipaa">HIPAA &amp; security</a>
        <a href="#journey">Patient journey</a>
        <a href="/medical-suite">
          Medical Suite <ArrowUpRight size={15} />
        </a>
      </nav>
      <ArchitectureExplorer />
      <EmrSystem />
      <PatientPortals />
      <CloudAndHipaa />
      <PatientJourney />
      <PortalIntegrations />
      <ClosingCta />
    </main>
  );
}
