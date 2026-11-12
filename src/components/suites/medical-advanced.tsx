import { useState } from "react";
import {
  ShieldCheck,
  UserCheck,
  FileSpreadsheet,
  Activity,
  Droplet,
  Lock,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Database,
  Layers,
  HeartPulse,
  Syringe,
  Sparkles,
} from "lucide-react";
import s from "./suites.module.css";

export function MedicalAdvancedFeatures() {
  const [activeTab, setActiveTab] = useState<"portals" | "emr" | "records" | "bloodtest">(
    "portals",
  );

  return (
    <section
      className={s.advancedSection}
      id="clinical-infrastructure"
      aria-labelledby="advanced-title"
    >
      <div className={s.sectionHeading}>
        <span className={s.eyebrow}>Clinical Infrastructure & Modern Care</span>
        <h2 id="advanced-title">
          Custom Patient Portals, HIPAA EMR
          <br />
          <span>& Partner Diagnostics.</span>
        </h2>
        <p>
          Beyond communication, Studio Escrow powers end-to-end clinical workflow: branded
          self-service patient portals, a HIPAA-compliant EMR foundation with signed BAA, encrypted
          patient records management, and seamless at-home blood test diagnostics integration with
          our laboratory partners.
        </p>
      </div>

      {/* Tabs */}
      <div className={s.advTabs} role="tablist" aria-label="Clinical capabilities">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "portals"}
          onClick={() => setActiveTab("portals")}
          className={activeTab === "portals" ? s.advTabActive : s.advTab}
        >
          <UserCheck size={16} />
          <span>Custom Patient Portals</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "emr"}
          onClick={() => setActiveTab("emr")}
          className={activeTab === "emr" ? s.advTabActive : s.advTab}
        >
          <ShieldCheck size={16} />
          <span>HIPAA-Compliant EMR</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "records"}
          onClick={() => setActiveTab("records")}
          className={activeTab === "records" ? s.advTabActive : s.advTab}
        >
          <FileSpreadsheet size={16} />
          <span>Patient Record Management</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "bloodtest"}
          onClick={() => setActiveTab("bloodtest")}
          className={activeTab === "bloodtest" ? s.advTabActive : s.advTab}
        >
          <Droplet size={16} />
          <span>At-Home Blood Test Integration</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className={s.advCard}>
        {activeTab === "portals" && (
          <div className={s.advGrid}>
            <div className={s.advContent}>
              <div className={s.pillTag}>
                <Sparkles size={14} /> White-Label & Custom Domain
              </div>
              <h3>Custom Branded Patient Portals</h3>
              <p>
                Provide patients with a dedicated, mobile-optimized portal carrying your clinic's
                domain, colors, and branding. Patients can review appointments, view treatment
                plans, sign consent forms, and securely message care teams.
              </p>
              <ul className={s.advList}>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>1-Click Mobile Access:</strong> Frictionless magic links & biometric
                    passwordless login.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Self-Service Scheduling & Intake:</strong> Complete pre-visit digital
                    questionnaires before arriving.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Treatment History & Care Plans:</strong> Post-procedure guidance,
                    medication schedules, and aesthetic follow-ups.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Secure Invoicing & Cherry Financing:</strong> Pay co-pays or choose 0%
                    APR financing directly inside the portal.
                  </span>
                </li>
              </ul>
              <div className={s.advMeta}>
                <span>Protected by TLS 1.3 + AES-256</span>
                <span className={s.dot}>•</span>
                <span>Role-based access for multi-provider clinics</span>
              </div>
            </div>
            <div className={s.advVisual}>
              <div className={s.portalMockup}>
                <div className={s.mockupHeader}>
                  <div className={s.mockupDot} />
                  <div className={s.mockupDot} />
                  <div className={s.mockupDot} />
                  <span className={s.mockupUrl}>portal.yourclinic.com</span>
                </div>
                <div className={s.mockupBody}>
                  <div className={s.mockupUser}>
                    <div className={s.userAvatar}>SJ</div>
                    <div>
                      <div className={s.userName}>Sarah Jenkins</div>
                      <div className={s.userSub}>
                        Patient ID: #SE-84920 · Med Spa & Hormone Care
                      </div>
                    </div>
                  </div>
                  <div className={s.mockupStats}>
                    <div className={s.statBox}>
                      <span className={s.statLabel}>Next Visit</span>
                      <span className={s.statVal}>Nov 18, 10:30 AM</span>
                      <span className={s.statSub}>Dr. Vance · TRT Check</span>
                    </div>
                    <div className={s.statBox}>
                      <span className={s.statLabel}>Latest Labs</span>
                      <span className={s.statVal}>Biomarkers Ready</span>
                      <span className={s.statSub}>At-Home Panel (12 Bio)</span>
                    </div>
                  </div>
                  <div className={s.mockupAction}>
                    <span>Complete Pre-Treatment Consent Form</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "emr" && (
          <div className={s.advGrid}>
            <div className={s.advContent}>
              <div className={s.pillTag}>
                <Lock size={14} /> Signed BAA Included
              </div>
              <h3>HIPAA-Compliant EMR System & Architecture</h3>
              <p>
                Operate Studio Escrow either as your core front-desk EMR or bridge it
                bi-directionally with existing systems like DrChrono, Nextech, ModMed, Aesthetic
                Record, and PatientNow. Every Medical Suite deployment includes a executed Business
                Associate Agreement (BAA).
              </p>
              <ul className={s.advList}>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Executed BAA:</strong> Legally binding Business Associate Agreement
                    signed on day one.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Encrypted PHI Storage:</strong> End-to-end encryption at rest (AES-256)
                    and in transit (TLS 1.3).
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Comprehensive Audit Logs:</strong> Timestamped record of every chart
                    view, message sent, and file accessed.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Provider Granular Permissions:</strong> Separate physician, nurse
                    practitioner, aesthetician, and front-desk access scopes.
                  </span>
                </li>
              </ul>
              <div className={s.advMeta}>
                <span>SOC 2 Type II Certified Data Centers</span>
                <span className={s.dot}>•</span>
                <span>Zero PHI advertising pixel leakage</span>
              </div>
            </div>
            <div className={s.advVisual}>
              <div className={s.emrCard}>
                <div className={s.emrHeader}>
                  <ShieldCheck size={28} className={s.emrShield} />
                  <div>
                    <h4>HIPAA Compliance Shield</h4>
                    <p>Continuous verification & BAA status active</p>
                  </div>
                </div>
                <div className={s.emrBadges}>
                  <div className={s.emrBadgeItem}>
                    <Database size={16} />
                    <span>256-Bit Encrypted Database</span>
                  </div>
                  <div className={s.emrBadgeItem}>
                    <Lock size={16} />
                    <span>Signed BAA on File</span>
                  </div>
                  <div className={s.emrBadgeItem}>
                    <Layers size={16} />
                    <span>Audit Trail Log Active</span>
                  </div>
                  <div className={s.emrBadgeItem}>
                    <Activity size={16} />
                    <span>Role-Based Access Control (RBAC)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "records" && (
          <div className={s.advGrid}>
            <div className={s.advContent}>
              <div className={s.pillTag}>
                <FileSpreadsheet size={14} /> Complete Clinical History
              </div>
              <h3>Unified Patient Record Management</h3>
              <p>
                Consolidate notes, consultation recordings, past treatments, before/after photos,
                prescriptions, and billing receipts under a single unified patient timeline. No more
                hopping between fragmented spreadsheets and siloed software.
              </p>
              <ul className={s.advList}>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Unified 360° Timeline:</strong> Calls, SMS, consultation notes, and
                    visits aggregated chronologically.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Clinical Document Vault:</strong> Secure upload of PDFs, lab findings,
                    scan results, and intake forms.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Before & After Visual Records:</strong> High-resolution aesthetic
                    imaging vault with client consent tagging.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Automated Recall Sequences:</strong> Flag patients due for Botox
                    touch-ups, hormone refills, or dental hygiene.
                  </span>
                </li>
              </ul>
              <div className={s.advMeta}>
                <span>FHIR & HL7 compatible export</span>
                <span className={s.dot}>•</span>
                <span>Unlimited patient custom fields</span>
              </div>
            </div>
            <div className={s.advVisual}>
              <div className={s.recordTimeline}>
                <div className={s.timelineItem}>
                  <div className={s.tlDot} />
                  <div className={s.tlContent}>
                    <span className={s.tlDate}>Today · 11:15 AM</span>
                    <span className={s.tlTitle}>AI Receptionist Call Handled</span>
                    <p className={s.tlDesc}>
                      Inquiry about Hormone Replacement Therapy qualified and scheduled for Initial
                      Consultation.
                    </p>
                  </div>
                </div>
                <div className={s.timelineItem}>
                  <div className={s.tlDot} />
                  <div className={s.tlContent}>
                    <span className={s.tlDate}>Nov 10 · 02:40 PM</span>
                    <span className={s.tlTitle}>At-Home Blood Kit Dispatched</span>
                    <p className={s.tlDesc}>
                      Order #BL-4919 partner lab requisition confirmed. Kit en route to patient
                      address.
                    </p>
                  </div>
                </div>
                <div className={s.timelineItem}>
                  <div className={s.tlDot} />
                  <div className={s.tlContent}>
                    <span className={s.tlDate}>Nov 08 · 09:00 AM</span>
                    <span className={s.tlTitle}>Intake Form Submitted</span>
                    <p className={s.tlDesc}>
                      Health history, symptoms list, and signed HIPAA release form completed online.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "bloodtest" && (
          <div className={s.advGrid}>
            <div className={s.advContent}>
              <div className={s.pillTag}>
                <Droplet size={14} /> Diagnostic Partner Ecosystem
              </div>
              <h3>At-Home Blood Test & Lab Integration</h3>
              <p>
                Elevate your clinic or telehealth practice with automated at-home biomarker testing.
                Through our diagnostic partner integrations, patients receive clinical-grade blood
                spot or finger-prick collection kits directly at their doorstep.
              </p>
              <ul className={s.advList}>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Automated Requisition & Drop-Shipping:</strong> When a patient books or
                    pays, an at-home blood test kit is dispatched automatically.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>CLIA-Certified Lab Results Direct to CRM:</strong> Results from
                    accredited labs sync straight into the patient's record and portal.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Hormone, Metabolic & Longevity Panels:</strong> Test testosterone,
                    estrogen, thyroid, lipids, HbA1c, and vitamin levels.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className={s.checkIcon} />
                  <span>
                    <strong>Automated Consultation Scheduling Upon Results:</strong> As soon as lab
                    results post, the patient automatically receives an SMS link to book their
                    physician review.
                  </span>
                </li>
              </ul>
              <div className={s.advMeta}>
                <span>Partnered with accredited diagnostic networks</span>
                <span className={s.dot}>•</span>
                <span>Zero manual lab tracking</span>
              </div>
            </div>
            <div className={s.advVisual}>
              <div className={s.labCard}>
                <div className={s.labHeader}>
                  <Droplet size={24} className={s.dropIcon} />
                  <div>
                    <h4>At-Home Biomarker Journey</h4>
                    <p>Automated kit dispatch to physician review</p>
                  </div>
                </div>
                <div className={s.labSteps}>
                  <div className={s.labStepItem}>
                    <span className={s.stepNum}>1</span>
                    <div>
                      <strong>Patient Orders Test</strong>
                      <p>Via custom patient portal or clinic checkout</p>
                    </div>
                  </div>
                  <div className={s.labStepItem}>
                    <span className={s.stepNum}>2</span>
                    <div>
                      <strong>Kit Delivered to Doorstep</strong>
                      <p>Self-collection finger-prick sample with prepaid return</p>
                    </div>
                  </div>
                  <div className={s.labStepItem}>
                    <span className={s.stepNum}>3</span>
                    <div>
                      <strong>CLIA Lab Analysis</strong>
                      <p>Full biometric panel processed in 48-72 hours</p>
                    </div>
                  </div>
                  <div className={s.labStepItem}>
                    <span className={s.stepNum}>4</span>
                    <div>
                      <strong>Automated Doctor Review Call</strong>
                      <p>Results sync to CRM; calendar trigger books consultation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4 Feature Cards Callout Grid */}
      <div className={s.fourGrid}>
        <div className={s.fourCard}>
          <div className={s.fourIconWrap}>
            <UserCheck size={22} />
          </div>
          <h4>Custom Patient Portals</h4>
          <p>
            Whitelabel branding, digital questionnaires, treatment histories, and self-service
            booking tailored to your clinic.
          </p>
        </div>
        <div className={s.fourCard}>
          <div className={s.fourIconWrap}>
            <ShieldCheck size={22} />
          </div>
          <h4>HIPAA-Compliant EMR</h4>
          <p>
            Executed Business Associate Agreement (BAA), end-to-end encryption, and role-based
            permissions standard.
          </p>
        </div>
        <div className={s.fourCard}>
          <div className={s.fourIconWrap}>
            <FileSpreadsheet size={22} />
          </div>
          <h4>Patient Record Management</h4>
          <p>
            Consolidated 360° patient timelines, before/after photography, consent forms, and
            automated recall reminders.
          </p>
        </div>
        <div className={s.fourCard}>
          <div className={s.fourIconWrap}>
            <Droplet size={22} />
          </div>
          <h4>At-Home Blood Test Integration</h4>
          <p>
            Integrated biomarker kits drop-shipped to patient doors with CLIA lab findings pushed
            directly into charts.
          </p>
        </div>
      </div>
    </section>
  );
}
