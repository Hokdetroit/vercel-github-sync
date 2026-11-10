import type { RouteId } from "@/lib/routes";
import { routes, href } from "@/lib/routes";
import { ClosingCta, PageHero, Sheet } from "./sections";
import styles from "./site.module.css";

interface LegalSection {
  id: string;
  title: string;
  subSections?: { title?: string; text: string[] }[];
  content?: string[];
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "1. Policy Overview & Scope",
    content: [
      "This Privacy Policy describes how Studio Escrow ('Studio Escrow,' 'we,' 'us,' or 'our') collects, uses, processes, and protects your personal information when you visit our website at studioescrow.cloud, access our software-as-a-service platform, engage with our AI agents, or use any related tools, forms, and services (collectively, the 'Services').",
      "By accessing or using our Services, you acknowledge that you have read and understood this Privacy Policy. If you do not agree with our practices, please discontinue use of our platform and website immediately.",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information We Collect",
    subSections: [
      {
        title: "Personal Information You Provide Directly",
        text: [
          "Contact details such as your full name, business email address, phone number, physical company address, and role/title when filling out demo requests, onboarding forms, or support inquiries.",
          "Account registration credentials and workspace configuration settings.",
          "Communication records including messages sent via our Unified Inbox, SMS consent records, call recordings, and support desk tickets.",
        ],
      },
      {
        title: "Information Collected Automatically",
        text: [
          "Device and usage data including IP addresses, browser type, operating system, referring URLs, time spent on pages, and navigation paths.",
          "Cookies and performance tracking telemetry used to maintain session persistence, measure campaign attribution, and optimize user experience.",
        ],
      },
    ],
  },
  {
    id: "use-of-information",
    title: "3. How We Use Your Information",
    content: [
      "Provisioning and operating your Studio Escrow CRM, pipelines, automations, and AI agent workflows.",
      "Routing omnichannel communications through SMS, email, webchat, and voice triggers on your behalf.",
      "Ensuring compliance with carrier 10DLC regulations, A2P registration requirements, and TCPA messaging standards.",
      "Improving platform performance, training conversational AI models strictly within tenant privacy boundaries, and diagnosing technical bottlenecks.",
      "Sending essential system notifications, transactional updates, billing alerts, and platform announcements.",
    ],
  },
  {
    id: "disclosure-sharing",
    title: "4. Information Disclosure & Sharing",
    content: [
      "We do not sell, rent, or trade your personal or business data to third parties under any circumstances.",
      "Third-Party Service Providers: We share necessary operational data with trusted infrastructure providers (e.g., cloud hosting, telecommunications gateways for SMS/Voice, payment processing gateways) bound by strict confidentiality and data processing agreements.",
      "Legal Compliance: We may disclose information if required by law, subpoena, court order, or to protect the rights, property, and security of Studio Escrow, our users, or the public.",
    ],
  },
  {
    id: "data-security-hipaa",
    title: "5. Data Security & Medical Suite Standards",
    content: [
      "Studio Escrow implements enterprise-grade administrative, technical, and physical safeguards including AES-256 encryption at rest and TLS 1.3 in transit.",
      "For Medical Suite clients, healthcare data handling complies with HIPAA guidelines. Business Associate Agreements (BAA) are executed for qualified Medical Suite workspaces to ensure PHI security.",
    ],
  },
  {
    id: "cookies-tracking",
    title: "6. Cookies & Tracking Technologies",
    content: [
      "We use essential cookies for session management and authentication, as well as performance cookies for web analytics.",
      "You can configure your web browser to decline non-essential cookies; however, certain interactive features of the platform may experience degraded functionality.",
    ],
  },
  {
    id: "contact-rights",
    title: "7. Your Rights & How to Contact Us",
    content: [
      "Depending on your jurisdiction, you have the right to request access to, correction of, or deletion of your personal data stored within our systems.",
      "For privacy inquiries, data deletion requests, or BAA execution questions, please contact our legal team at: legal@studioescrow.cloud or via our Contact page.",
    ],
  },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "agreement-overview",
    title: "1. Agreement to Terms",
    content: [
      "These Terms of Service ('Terms') constitute a legally binding agreement between you ('Client,' 'User,' or 'you') and Studio Escrow ('Studio Escrow,' 'we,' 'us,' or 'our').",
      "By subscribing to any plan, purchasing a Do-It-For-You setup, or accessing studioescrow.cloud, you agree to comply with and be bound by these Terms. If you do not agree, you must not subscribe or access our platform.",
    ],
  },
  {
    id: "services-provided",
    title: "2. Services & Platform Usage",
    content: [
      "Studio Escrow provides an all-in-one CRM, AI agent orchestration, multi-channel communication suite, marketing automation, and industry-specific workspace solutions.",
      "You are responsible for maintaining the security of your workspace account credentials and for all activities that occur under your account.",
      "You agree not to use the platform for unlawful activities, spam, unauthorized scraping, or sending non-compliant telecommunications messages.",
    ],
  },
  {
    id: "billing-refunds",
    title: "3. Subscriptions, Usage Fees & Refund Policy",
    content: [
      "Subscription Fees: Subscriptions (Growth, Scale, Medical Suite, Mortgage Suite, Enterprise) are billed on a recurring monthly or annual basis as configured during signup.",
      "Usage-Based Carrier Costs: SMS, phone numbers, WhatsApp, and AI voice tokens are usage-based and billed separately according to carrier utility rates.",
      "Refund Policy: Due to immediate resource provisioning, custom workspace configurations, and telecommunications carrier setup, all platform subscription fees and Do-It-For-You build payments are non-refundable once service has commenced.",
    ],
  },
  {
    id: "tcpa-compliance",
    title: "4. TCPA, A2P 10DLC & Messaging Compliance",
    content: [
      "Clients utilizing SMS, WhatsApp, and automated calling triggers are strictly required to obtain proper prior express written consent from leads in accordance with TCPA, CAN-SPAM, and local telecommunications laws.",
      "Studio Escrow reserves the right to suspend accounts attempting to send unverified, cold, or high-complaint messaging blasts that violate carrier regulations.",
    ],
  },
  {
    id: "limitation-liability",
    title: "5. Limitation of Liability & Warranties",
    content: [
      "Studio Escrow provides the platform 'AS IS' without warranties of any kind, express or implied.",
      "In no event shall Studio Escrow be liable for any indirect, punitive, incidental, or consequential damages, including loss of profits, revenue, or business opportunities arising from platform downtime, carrier outages, or third-party platform API changes.",
    ],
  },
  {
    id: "modifications-contact",
    title: "6. Modifications & Contact Information",
    content: [
      "We reserve the right to update or modify these Terms at any time. Material changes will be communicated via email or platform announcement.",
      "Questions regarding these Terms of Service should be directed to: legal@studioescrow.cloud.",
    ],
  },
];

export function LegalPage({ routeId }: { routeId: Extract<RouteId, "privacy" | "terms"> }) {
  const route = routes[routeId];
  const sections = routeId === "privacy" ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <main id="main">
      <PageHero
        routeId={routeId}
        eyebrow="Legal & Governance"
        title={route.name}
        sub="Last updated: November 2026 • Studio Escrow Governance"
      />
      <Sheet>
        <div className="lP4odW_usage">
          <div className={`ma3IoW_container ${styles.legal}`}>
            <nav className={styles.toc} aria-label="Table of contents">
              <span className={styles.tocTitle}>Table of Contents</span>
              <ol>
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`}>{sec.title}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className={styles.legalBody}>
              {sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className={styles.prose}
                  style={{ marginBottom: "40px" }}
                >
                  <h2
                    className="ma3IoW_h3"
                    style={{
                      fontSize: "22px",
                      fontWeight: 600,
                      color: "var(--ink)",
                      marginBottom: "16px",
                    }}
                  >
                    {sec.title}
                  </h2>

                  {sec.content?.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="ma3IoW_bodyL"
                      style={{ color: "var(--grey)", lineHeight: 1.7, marginBottom: "12px" }}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {sec.subSections?.map((sub, sIdx) => (
                    <div key={sIdx} style={{ marginTop: "16px", marginBottom: "16px" }}>
                      {sub.title && (
                        <h3
                          style={{
                            fontSize: "16px",
                            fontWeight: 600,
                            color: "var(--ink)",
                            marginBottom: "8px",
                          }}
                        >
                          {sub.title}
                        </h3>
                      )}
                      <ul
                        style={{
                          paddingLeft: "20px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                        }}
                      >
                        {sub.text.map((item, tIdx) => (
                          <li
                            key={tIdx}
                            className="ma3IoW_bodyL"
                            style={{ color: "var(--grey)", lineHeight: 1.6, listStyleType: "disc" }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </Sheet>

      <ClosingCta
        title="Questions about our policies or data compliance?"
        strong="Contact our legal team."
        secondary={{ href: href("contact"), label: "Contact Us" }}
      />
    </main>
  );
}
