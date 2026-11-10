import React, { useState } from "react";
import {
  House,
  ChevronRight,
  Star,
  Search,
  MapPin,
  ArrowRight,
  Check,
  Sparkles,
  BarChart3,
  Bot,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Globe2,
} from "lucide-react";
import { href } from "@/lib/routes";
import s from "./reputation.module.css";

const DIRECTORIES = [
  { name: "Google Business", category: "Primary" },
  { name: "Apple Maps", category: "Mobile" },
  { name: "Bing Places", category: "Search" },
  { name: "Yelp", category: "Consumer" },
  { name: "Facebook Places", category: "Social" },
  { name: "Nextdoor", category: "Hyperlocal" },
  { name: "YellowPages", category: "Directory" },
  { name: "MapQuest", category: "Navigation" },
  { name: "Better Business Bureau", category: "Trust" },
  { name: "TripAdvisor", category: "Travel/Dining" },
  { name: "Angi (Angie's List)", category: "Home Services" },
  { name: "Healthgrades / Zocdoc", category: "Medical" },
];

export function ReputationPage() {
  const [selectedStars, setSelectedStars] = useState<number>(5);

  return (
    <main id="main" className={s.page}>
      {/* Breadcrumb Bar */}
      <div className={s.breadcrumbBar}>
        <div className={s.breadcrumbInner}>
          <a href="/" className={s.breadcrumbLink}>
            <House size={14} />
            <span>Home</span>
          </a>
          <ChevronRight size={14} />
          <span className={s.breadcrumbCurrent}>Reputation &amp; Local SEO</span>
        </div>
      </div>

      {/* Dark Hero Section with Original Video */}
      <section className={s.hero}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className={s.videoBg}
          src="https://assets.cdn.filesafe.space/JAXPlqCHZQhSX12yfVWI/media/6a371741f2131051b8193a04.mp4"
        />
        <div className={s.heroGradientBottom} />
        <div className={s.heroGradientSide} />
        <div className={s.heroGlow} />

        <div className={s.heroInner}>
          <div className={s.heroContent}>
            <div className={s.eyebrow}>
              <Star size={14} />
              <span>Reputation &amp; Local SEO</span>
            </div>
            <h1 className={s.heroTitle}>
              Dominate local search. <br />
              <em>Automate 5-star reviews.</em>
            </h1>
            <p className={s.heroSub}>
              Your Google ranking is dictated by review velocity and volume. Automate review
              requests after every job, manage listings across 70+ directories, and rank #1 in your
              local market.
            </p>
            <div className={s.heroActions}>
              <a href={href("scheduleDemo")} className={s.btnPurple}>
                Boost your SEO <ArrowRight size={15} />
              </a>
              <a href={href("pricing")} className={s.btnOutlineLight}>
                View Plans
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Never Ask for a Review Manually Again */}
      <section className={s.autoReviewSection}>
        <div className={s.autoReviewInner}>
          <div>
            <span className={s.sectionEyebrowDark}>Review Automation</span>
            <h2 className={s.sectionHeading}>Never ask for a review manually again.</h2>
            <p className={s.sectionSubText}>
              When you move a deal to "Closed Won" or mark an appointment as "Completed", Studio
              Escrow automatically sends a personalized SMS and Email asking for a review. It even
              follows up if they forget.
            </p>

            <ul className={s.featureList}>
              <li className={s.featureItem}>
                <div className={s.featureIconCircle}>
                  <Star size={18} />
                </div>
                <div className={s.featureText}>
                  <strong>Review Gating:</strong>
                  <span>Internalize negative feedback before it hits Google or public forums.</span>
                </div>
              </li>

              <li className={s.featureItem}>
                <div className={s.featureIconCircle}>
                  <Search size={18} />
                </div>
                <div className={s.featureText}>
                  <strong>SEO Boost:</strong>
                  <span>
                    Consistent new reviews signal to Google that your business is active, trusted,
                    and authoritative.
                  </span>
                </div>
              </li>

              <li className={s.featureItem}>
                <div className={s.featureIconCircle}>
                  <MapPin size={18} />
                </div>
                <div className={s.featureText}>
                  <strong>Yext Integration:</strong>
                  <span>
                    Sync your NAP (Name, Address, Phone) data across 70+ local directories
                    instantly.
                  </span>
                </div>
              </li>
            </ul>

            <a href={href("scheduleDemo")} className={s.btnPurple}>
              Start Automating Reviews <ArrowRight size={14} />
            </a>
          </div>

          <div className={s.analyticsGraphicWrap}>
            <div className={s.analyticsBackdropGlow} />
            <img
              src="https://vibe.filesafe.space/1779929904809499892/attachments/460b4555-d9fa-4385-bdeb-4a4af0c925d2.png"
              alt="Studio Escrow Organic Growth and Google Ranking Analytics"
              className={s.analyticsImg}
            />
          </div>
        </div>
      </section>

      {/* Interactive Review Funnel Simulator */}
      <section className={s.funnelSection}>
        <div className={s.funnelInner}>
          <div className={s.funnelHead}>
            <span className={s.eyebrow}>Interactive Review Flow</span>
            <h2 className={s.funnelTitle}>
              See how <em>Smart Review Gating</em> works
            </h2>
            <p className={s.funnelSub}>
              Select a star rating below to preview how Studio Escrow directs happy customers to
              Google while routing unhappy feedback privately to your management team.
            </p>
          </div>

          <div className={s.interactiveFunnelGrid}>
            <div className={s.phoneCard}>
              <div className={s.phoneHeader}>
                <span className={s.phoneHeaderTitle}>
                  <MessageSquare size={16} /> Automated Customer SMS
                </span>
                <span className={s.liveTag}>Automated</span>
              </div>

              <div className={s.smsBubble}>
                "Hi Alex, thank you for choosing Studio Escrow today! How would you rate your
                experience with our team?"
              </div>

              <div className={s.starRatingPicker}>
                <div className={s.starPrompt}>Customer Taps A Rating:</div>
                <div className={s.starsRow}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={s.starBtn}
                      onClick={() => setSelectedStars(star)}
                      aria-label={`Select ${star} stars`}
                    >
                      <Star
                        size={28}
                        fill={star <= selectedStars ? "#eab308" : "none"}
                        color={star <= selectedStars ? "#eab308" : "rgba(255,255,255,0.3)"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {selectedStars >= 4 ? (
                <div className={`${s.funnelOutcomeBox} ${s.funnelOutcomePositive}`}>
                  <strong>✓ 5-Star Direct Link Triggered</strong>
                  <p style={{ margin: "6px 0 0" }}>
                    Redirects directly to your Google Business Profile review dialog with pre-filled
                    5-star prompt for instant posting.
                  </p>
                </div>
              ) : (
                <div className={`${s.funnelOutcomeBox} ${s.funnelOutcomeGate}`}>
                  <strong>⚠️ Private Feedback Gating Activated</strong>
                  <p style={{ margin: "6px 0 0" }}>
                    Customer is routed to an internal manager feedback form. An urgent notification
                    is dispatched to resolve the issue before a public 1-star review is posted.
                  </p>
                </div>
              )}
            </div>

            <div className={s.funnelExplanationCard}>
              <div className={s.funnelSteps}>
                <div className={s.funnelStep}>
                  <div className={s.stepNum}>1</div>
                  <div className={s.stepInfo}>
                    <h4>Pipeline Trigger</h4>
                    <p>
                      Triggered automatically when CRM stage changes to "Job Completed", "Closed
                      Won", or "Payment Processed".
                    </p>
                  </div>
                </div>

                <div className={s.funnelStep}>
                  <div className={s.stepNum}>2</div>
                  <div className={s.stepInfo}>
                    <h4>Smart Multi-Touch Followup</h4>
                    <p>
                      If no review is submitted within 48 hours, an automated friendly follow-up
                      message nudges the customer via their preferred channel.
                    </p>
                  </div>
                </div>

                <div className={s.funnelStep}>
                  <div className={s.stepNum}>3</div>
                  <div className={s.stepInfo}>
                    <h4>Instant AI Review Responses</h4>
                    <p>
                      Every new Google review is read by AI and auto-responded to within minutes,
                      further improving your Google Maps local SEO score.
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "24px" }}>
                <a href={href("features")} className={s.btnOutlineLight}>
                  Explore Full CRM Automations <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: AI Content & Auto-Posting */}
      <section className={s.aiPostingSection}>
        <div className={s.aiPostingInner}>
          <div className={s.aiPostingHead}>
            <span className={s.sectionEyebrowDark}>Organic Growth Engine</span>
            <h2 className={s.sectionHeading}>AI Content &amp; Auto-Posting</h2>
            <p className={s.sectionSubText}>
              Supercharge your local SEO by keeping your Google Business Profile and website active
              with fresh, AI-generated content.
            </p>
          </div>

          <div className={s.cardsGrid}>
            {/* Card 1 */}
            <div className={s.aiCard}>
              <div className={s.aiCardDeco} />
              <div className={s.aiCardIcon}>
                <BarChart3 size={26} />
              </div>
              <h3 className={s.aiCardTitle}>Google Business Auto-Posting</h3>
              <p className={s.aiCardDesc}>
                Keep your Google Business Profile active to signal relevance to search engines.
                Automatically post images, videos, and updates directly to your profile to increase
                your local ranking and attract more clicks.
              </p>
              <ul className={s.aiCardList}>
                <li className={s.aiCardListItem}>
                  <span className={s.aiCardDot} /> Schedule image &amp; video posts in advance
                </li>
                <li className={s.aiCardListItem}>
                  <span className={s.aiCardDot} /> Post seasonal offers, events, and company updates
                </li>
                <li className={s.aiCardListItem}>
                  <span className={s.aiCardDot} /> Drive local search engagement and map pack
                  rankings
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className={s.aiCard}>
              <div className={s.aiCardDeco} />
              <div className={s.aiCardIcon}>
                <Bot size={26} />
              </div>
              <h3 className={s.aiCardTitle}>AI Blog &amp; Content Creator</h3>
              <p className={s.aiCardDesc}>
                Use our built-in Content AI to instantly generate SEO-enhanced blog articles. Target
                specific keywords and local search terms to build domain authority and capture
                long-tail organic traffic.
              </p>
              <ul className={s.aiCardList}>
                <li className={s.aiCardListItem}>
                  <span className={s.aiCardDot} /> SEO-optimized longform blog generation
                </li>
                <li className={s.aiCardListItem}>
                  <span className={s.aiCardDot} /> Local keyword targeting &amp; metadata
                  optimization
                </li>
                <li className={s.aiCardListItem}>
                  <span className={s.aiCardDot} /> Publish directly to your website CMS with one
                  click
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Directory Listings Network */}
      <section className={s.directorySection}>
        <div className={s.directoryInner}>
          <div className={s.directoryHead}>
            <span className={s.sectionEyebrowDark}>70+ Network Directories</span>
            <h2 className={s.sectionHeading}>
              One-Click Sync Across All <em>Major Local Directories</em>
            </h2>
            <p className={s.sectionSubText}>
              Inconsistent NAP (Name, Address, Phone) citations hurt your search rankings. Studio
              Escrow locks and syncs your verified business info across the entire web.
            </p>
          </div>

          <div className={s.directoryGrid}>
            {DIRECTORIES.map((dir) => (
              <div key={dir.name} className={s.dirItem}>
                <span className={s.dirName}>{dir.name}</span>
                <span className={s.dirStatus}>
                  <Check size={12} /> Live Sync
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Call to Action */}
      <section className={s.closingCta}>
        <div className={s.closingInner}>
          <h2 className={s.closingTitle}>
            Ready to rank #1 in <em>your local market?</em>
          </h2>
          <p className={s.closingSub}>
            Set up review automation, directory sync, and Google Business auto-posting in under 15
            minutes with Studio Escrow.
          </p>
          <div className={s.closingActions}>
            <a href={href("scheduleDemo")} className={s.btnPurple}>
              Book a Strategy Call <ArrowRight size={15} />
            </a>
            <a href={href("pricing")} className={s.btnOutlineLight}>
              Explore Pricing &amp; Plans
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
