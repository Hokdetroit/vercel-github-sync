#!/usr/bin/env python3
"""Rewrite the homepage copy for healthcare. Surgical string replacements only."""
import re, sys, json

p = "public/index-clone.html"
s = open(p, encoding="utf-8").read()
orig = s
changes = []

def rep(old, new, label, count_check=True):
    global s
    n = s.count(old)
    if n == 0:
        print(f"!! NOT FOUND: {label}")
        return False
    if count_check and n > 1:
        print(f"!! MULTIPLE ({n}) matches for: {label} — replacing all")
    s = s.replace(old, new)
    changes.append(f"  - {label} ({n}x)")
    return True

# ── 1. HEAD: title, meta description, og/twitter ──
rep(
    "<title>Studio Escrow — All-in-One CRM, AI & Business Automation</title>",
    "<title>Studio Escrow Health: CRM and Charting for Healthcare</title>",
    "HEAD title",
)
rep(
    'content="Run your CRM, marketing, communications, workflows, and AI in one connected platform for healthcare practices."/><meta property="og:title" content="Studio Escrow — All-in-One CRM, AI & Business Automation"/><meta property="og:description" content="Run your CRM, marketing, communications, workflows, and AI in one connected platform for healthcare practices."/><meta name="twitter:title" content="Studio Escrow — All-in-One CRM, AI & Business Automation"/><meta name="twitter:description" content="Run your CRM, marketing, communications, workflows, and AI in one connected platform for healthcare practices."/>',
    'content="HIPAA-ready CRM, marketing, AI receptionist and custom charting for medical practices, with a signed BAA. Medical Suite from $597/month per location."/><meta property="og:title" content="Studio Escrow Health: CRM and Charting for Healthcare"/><meta property="og:description" content="HIPAA-ready CRM, marketing, AI receptionist and custom charting for medical practices, with a signed BAA. Medical Suite from $597/month per location."/><meta name="twitter:title" content="Studio Escrow Health: CRM and Charting for Healthcare"/><meta name="twitter:description" content="HIPAA-ready CRM, marketing, AI receptionist and custom charting for medical practices, with a signed BAA. Medical Suite from $597/month per location."/>',
    "HEAD meta description + og/twitter",
)

# ── 2. HERO ──
rep(
    '<h1 class="heading-style-h2 text-align-center">One Platform. <span class="text-span-blue">Every Business.</span> <br/>Your CRM, Marketing and AI. Connected.</h1>',
    '<h1 class="heading-style-h2 text-align-center">The all-in-one patient growth platform for medical practices.</h1>',
    "HERO H1",
)

# Hero left side: replace the $197 business-plan mini card with the definition paragraph + subline + buttons
idx_start = s.find('<div class="w-layout-vflex hero-left-side">')
idx_end = s.find('<div class="video-slot">', idx_start)
if idx_start == -1 or idx_end == -1:
    print("!! Could not locate hero-left-side block")
else:
    new_block = (
        '<div class="w-layout-vflex hero-left-side">'
        '<p class="paragraph-5" style="font-size:18px;line-height:1.6;max-width:520px;">'
        'Studio Escrow Health is an all-in-one CRM, patient engagement and marketing platform for healthcare practices. '
        'It combines patient CRM, secure messaging, scheduling, an AI receptionist, reviews, referral tracking, custom clinical charting '
        'and team workforce tools in one HIPAA-ready system with a signed BAA. Medical Suite starts at $597 per month per location.'
        '</p>'
        '<p class="text-style-muted" style="font-size:16px;margin-top:12px;">Stop losing patients to missed calls, slow follow-up and ten disconnected tools.</p>'
        '<div class="div-block-6" style="margin-top:20px;">'
        '<a href="/schedule-demo?lane=medical&from=/" class="button is-icon w-inline-block"><div>Book a medical demo</div>'
        '<div class="icon-embed-20 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 20 20" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img"><g clip-path="url(#clip0_1_47)"><path d="M9.99947 15.4369L9.06395 14.4847L12.898 10.6601H4.5625V9.33981H12.898L9.06395 5.50576L9.99947 4.56299L15.4364 9.99996L9.99947 15.4369Z" fill="currentColor"/></g><defs><clipPath id="clip0_1_47"><rect width="20" height="20" fill="currentColor"/></clipPath></defs></svg></div></a>'
        '<a href="/pricing" style="margin-left:16px;font-size:16px;font-weight:500;">See pricing</a>'
        '</div>'
    )
    s = s[:idx_start] + new_block + s[idx_end:]
    changes.append("  - HERO definition paragraph + subline + buttons (replaced $197 mini card)")

rep(
    '<div class="text-style-muted">CRM. Marketing. Sales. Automations. AI. One login, one dashboard.</div>',
    '<div class="text-style-muted">HIPAA-ready CRM, patient engagement, marketing and charting. One login, one dashboard.</div>',
    "HERO bottom muted text",
)

# ── 3-8. Replace "Built for Your Business" section with Trust Strip + What is / Problems / Medical Suite / Workforce / EMR ──
sec_start = s.find('<section class="section_home-where-we-work">')
next_sec = s.find('<section class="section_home-portfolio">', sec_start)
if sec_start != -1 and next_sec != -1:
    new_sec = (
        '<section class="section_home-where-we-work"><div class="padding-global"><div class="padding-section-large mobile-bottom-0"><div class="container-medium">'
        '<div class="w-layout-vflex wrapper-what-we-do" style="text-align:center;align-items:center;">'
        '<p class="text-style-muted" style="font-size:15px;letter-spacing:.04em;text-transform:uppercase;font-weight:600;">Held in trust. Built for care.</p>'
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px 28px;margin:24px 0 8px;font-size:16px;font-weight:600;">'
        '<span>Signed BAA</span><span aria-hidden="true">|</span>'
        '<span>Encryption</span><span aria-hidden="true">|</span>'
        '<span>Audit logging</span><span aria-hidden="true">|</span>'
        '<span>Role-based access</span><span aria-hidden="true">|</span>'
        '<span>Works alongside your EMR</span>'
        '</div>'
        '<p class="text-style-muted" style="font-size:14px;">Your practice remains responsible for its own HIPAA compliance program.</p>'
        '</div></div></div></section>'
        '<section class="section_home-where-we-work"><div class="padding-global"><div class="padding-section-large mobile-bottom-0"><div class="container-medium">'
        '<div class="w-layout-vflex wrapper-what-we-do">'
        '<h2 class="heading-11">What is Studio Escrow Health?</h2>'
        '<div class="w-layout-hflex flex-block-46" style="gap:24px;flex-wrap:wrap;">'
        '<div class="flex-block-45" style="flex:1;min-width:260px;padding:24px;border:1px solid #e8eaef;border-radius:16px;">'
        '<h3 class="heading-12" style="margin-bottom:8px;">Your CRM</h3>'
        '<p class="paragraph-5">Every patient, inquiry and referral source in one record.</p>'
        '</div>'
        '<div class="flex-block-45" style="flex:1;min-width:260px;padding:24px;border:1px solid #e8eaef;border-radius:16px;">'
        '<h3 class="heading-12" style="margin-bottom:8px;">Your marketing</h3>'
        '<p class="paragraph-5">Reviews, texts, email and web working together instead of fighting each other.</p>'
        '</div>'
        '<div class="flex-block-45" style="flex:1;min-width:260px;padding:24px;border:1px solid #e8eaef;border-radius:16px;">'
        '<h3 class="heading-12" style="margin-bottom:8px;">Your front desk, automated</h3>'
        '<p class="paragraph-5">An AI receptionist, reminders, intake and follow-up that never sleep.</p>'
        '</div>'
        '</div>'
        '<p class="paragraph-5" style="margin-top:20px;max-width:720px;">It works alongside your EMR, and adds custom clinical charting built to your practice\u2019s specifications when you want charting in the same system.</p>'
        '</div></div></div></section>'
        '<section class="section_home-where-we-work"><div class="padding-global"><div class="padding-section-large mobile-bottom-0"><div class="container-medium">'
        '<div class="w-layout-vflex wrapper-what-we-do">'
        '<h2 class="heading-11">What problems does it solve for medical practices?</h2>'
        '<div class="w-layout-vflex flex-block-46" style="gap:16px;">'
        '<p class="paragraph-5"><strong>No-shows that burn treatment slots.</strong> Reminders and recovery messages go out automatically, so an empty chair gets filled instead of written off.</p>'
        '<p class="paragraph-5"><strong>Calls that go unanswered.</strong> When the front desk is buried or the office is closed, every ring is a patient choosing the next practice on their list.</p>'
        '<p class="paragraph-5"><strong>Leads that go cold.</strong> An inquiry on Friday night shouldn\u2019t wait until Tuesday. Follow-up starts the moment someone reaches out.</p>'
        '<p class="paragraph-5"><strong>Referral sources you can\u2019t measure.</strong> See which physicians and partners actually send you patients.</p>'
        '<p class="paragraph-5"><strong>A stack of tools that don\u2019t talk.</strong> One system replaces the patchwork your team fights every day.</p>'
        '</div>'
        '</div></div></div></section>'
        '<section class="section_home-where-we-work"><div class="padding-global"><div class="padding-section-large mobile-bottom-0"><div class="container-medium">'
        '<div class="w-layout-vflex wrapper-what-we-do">'
        '<h2 class="heading-11"><a href="/medical-suite" style="color:inherit;">What\u2019s inside the Medical Suite?</a></h2>'
        '<div class="w-layout-hflex flex-block-46" style="gap:16px;flex-wrap:wrap;">'
        '<div class="flex-block-45" style="flex:1;min-width:240px;padding:20px;border:1px solid #e8eaef;border-radius:14px;"><h3 class="heading-12" style="font-size:18px;margin-bottom:6px;">Patient CRM and referrals</h3><p class="paragraph-5" style="font-size:15px;">Every patient, inquiry and referral source in one record.</p></div>'
        '<div class="flex-block-45" style="flex:1;min-width:240px;padding:20px;border:1px solid #e8eaef;border-radius:14px;"><h3 class="heading-12" style="font-size:18px;margin-bottom:6px;">AI medical receptionist</h3><p class="paragraph-5" style="font-size:15px;">Answers calls and messages, books visits and hands off to your staff, around the clock.</p></div>'
        '<div class="flex-block-45" style="flex:1;min-width:240px;padding:20px;border:1px solid #e8eaef;border-radius:14px;"><h3 class="heading-12" style="font-size:18px;margin-bottom:6px;">Patient portals</h3><p class="paragraph-5" style="font-size:15px;">A branded, secure place for patients to message you, book and complete forms.</p></div>'
        '<div class="flex-block-45" style="flex:1;min-width:240px;padding:20px;border:1px solid #e8eaef;border-radius:14px;"><h3 class="heading-12" style="font-size:18px;margin-bottom:6px;">Lab report AI</h3><p class="paragraph-5" style="font-size:15px;">Reads uploaded lab reports and flags anything uncertain, with staff review before anything is saved.</p></div>'
        '<div class="flex-block-45" style="flex:1;min-width:240px;padding:20px;border:1px solid #e8eaef;border-radius:14px;"><h3 class="heading-12" style="font-size:18px;margin-bottom:6px;">Custom EMR and clinical charting</h3><p class="paragraph-5" style="font-size:15px;">Charts built around your practice\u2019s exact workflows.</p></div>'
        '<div class="flex-block-45" style="flex:1;min-width:240px;padding:20px;border:1px solid #e8eaef;border-radius:14px;"><h3 class="heading-12" style="font-size:18px;margin-bottom:6px;">HIPAA dashboard</h3><p class="paragraph-5" style="font-size:15px;">One place to review access, activity and compliance-related tasks.</p></div>'
        '</div>'
        '<a href="/medical-suite" class="button is-icon w-inline-block" style="margin-top:24px;"><div>Explore the Medical Suite</div><div class="icon-embed-20 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 20 20" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img"><g clip-path="url(#clip0_1_47)"><path d="M9.99947 15.4369L9.06395 14.4847L12.898 10.6601H4.5625V9.33981H12.898L9.06395 5.50576L9.99947 4.56299L15.4364 9.99996L9.99947 15.4369Z" fill="currentColor"/></g><defs><clipPath id="clip0_1_47"><rect width="20" height="20" fill="currentColor"/></clipPath></defs></svg></div></a>'
        '</div></div></div></section>'
        '<section class="section_home-where-we-work"><div class="padding-global"><div class="padding-section-large mobile-bottom-0"><div class="container-medium">'
        '<div class="w-layout-vflex wrapper-what-we-do">'
        '<h2 class="heading-11">Can it run your practice, not just your patient journey?</h2>'
        '<p class="paragraph-5" style="max-width:720px;">Workforce puts your team in the same system as your patients: staff schedules and time clock, payroll prep for your payroll provider (it does not run payroll), SOPs with sign-offs, inventory and equipment tracking, and projects and tasks. Included with the Medical Suite.</p>'
        '</div></div></div></section>'
        '<section class="section_home-where-we-work"><div class="padding-global"><div class="padding-section-large mobile-bottom-0"><div class="container-medium">'
        '<div class="w-layout-vflex wrapper-what-we-do">'
        '<h2 class="heading-11">How does it fit with my EMR?</h2>'
        '<p class="paragraph-5" style="max-width:720px;">It runs alongside your EMR. Or custom charting is built to your specifications, with pre-built templates to start from.</p>'
        '<p class="text-style-muted" style="font-size:15px;margin-top:8px;">Connects to most major e-prescribing platforms.</p>'
        '</div></div></div></section>'
    )
    s = s[:sec_start] + new_sec + s[next_sec:]
    changes.append("  - Replaced 'Built for Your Business' (3 industry cards) with Trust Strip + What is / Problems / Medical Suite / Workforce / EMR sections")
else:
    print("!! Could not locate section_home-where-we-work boundaries")

# ── 9. CAPABILITY DIRECTORY ──
mortgage_card_start = s.find('<a class="se-feat" data-cat="suites" data-name="Mortgage Suite"')
if mortgage_card_start != -1:
    mortgage_card_end = s.find('</a>', mortgage_card_start) + len('</a>')
    s = s[:mortgage_card_start] + s[mortgage_card_end:]
    changes.append("  - Removed Mortgage Suite capability card")

agency_card_start = s.find('<a class="se-feat" data-cat="operations" data-name="Agency & Consultant Tools"')
if agency_card_start != -1:
    agency_card_end = s.find('</a>', agency_card_start) + len('</a>')
    s = s[:agency_card_start] + s[agency_card_end:]
    changes.append("  - Removed Agency & Consultant Tools capability card")

s = re.sub(r'<p class="se-feat-repl">.*?</p>', '', s)
changes.append("  - Removed all 'Replaces:' competitor lines from capability cards")

cap_replacements = [
    ("Keep every lead, conversation, note, and opportunity together with visual pipelines that show what needs attention and move deals forward with context.",
     "Keep every patient, inquiry, note, and referral together with visual pipelines that show what needs attention and move care forward with context."),
    ("Bring SMS, email, Google Business Messages, Instagram, Facebook, and WhatsApp into one shared inbox attached to the right contact.",
     "Bring SMS, email, Google Business Messages, Instagram, Facebook, and WhatsApp into one shared inbox attached to the right patient record."),
    ("Trigger follow-up from forms, appointments, tags, and payment events. Multi-step workflows coordinate communication and routine operational tasks.",
     "Trigger follow-up from intake forms, appointments, tags, and payment events. Multi-step workflows coordinate patient communication and routine operational tasks."),
    ("Create websites, landing pages, and funnels without disconnecting marketing from your CRM. Route new inquiries into the right pipeline and follow-up workflow.",
     "Create patient-facing websites, landing pages, and funnels without disconnecting marketing from your CRM. Route new inquiries into the right pipeline and follow-up workflow."),
    ("Build and deploy AI agents that draft replies, summarize conversations, and automate content. Claude and OpenAI integrations power always-on coverage.",
     "Build and deploy AI agents that draft replies, summarize conversations, and automate content for your practice. Claude and OpenAI integrations power always-on coverage."),
    ("Triage, respond, resolve, and escalate conversations across every channel — chat, call, email, and social — then hand off to your team with full context.",
     "Triage, respond, resolve, and escalate patient conversations across every channel — chat, call, email, and social — then hand off to your team with full context."),
    ("Request, monitor, and respond to reviews across Google, Facebook, and more. Gate feedback so happy customers go public and unhappy ones come to you first.",
     "Request reviews and respond to feedback across Google, Facebook, and more, so happy patients go public and unhappy ones come to you first."),
    ("Manage business profiles, sync listings, and track local search rankings so customers find you first. Auto-generate SEO-optimized content from your data.",
     "Manage practice profiles, sync listings, and track local search rankings so patients find you first. Auto-generate SEO-optimized content from your data."),
    ("Send branded email campaigns, automated SMS sequences, and broadcast messages with templates, scheduling, and compliance built in.",
     "Send branded email campaigns, automated SMS sequences, and broadcast messages with templates, scheduling, and patient consent handling built in."),
    ("Plan, schedule, and auto-post to Instagram, Facebook, TikTok, LinkedIn, and Google Business Profile from one calendar.",
     "Plan, schedule, and auto-post health content to Instagram, Facebook, TikTok, LinkedIn, and Google Business Profile from one calendar."),
    ("Bookable calendars with round-robin assignment, reminders, rescheduling, and payments at booking. Sync with Google and Outlook.",
     "Bookable calendars with round-robin assignment, appointment reminders, rescheduling, and payments at booking. Sync with Google and Outlook."),
    ("Drag-and-drop forms, surveys, and intake questionnaires that route submissions straight into pipelines and trigger follow-up workflows.",
     "Drag-and-drop intake forms, surveys, and patient questionnaires that route submissions straight into pipelines and trigger follow-up workflows."),
    ("Collect payments, send invoices, set up subscriptions, and run payment-triggered automations. Stripe and QuickBooks connected.",
     "Collect patient payments, send invoices, set up memberships, and run payment-triggered automations. Stripe and QuickBooks connected."),
    ("Track pipeline value, campaign performance, response times, and revenue attribution with dashboards you can share.",
     "Track pipeline value, campaign performance, patient response times, and revenue attribution with dashboards you can share."),
    ("360\u00b0 contact records with conversation history, notes, tags, custom fields, appointments, and purchases — all in one timeline.",
     "360\u00b0 patient records with conversation history, notes, tags, custom fields, appointments, and purchases — all in one timeline."),
    ("Drag-and-drop opportunity boards with automation triggers at every stage. Multiple pipelines for sales, onboarding, and renewals.",
     "Drag-and-drop patient journey boards with automation triggers at every stage. Multiple pipelines for intake, onboarding, and follow-up."),
    ("Track inbound calls, record conversations, transcribe voicemails, and attribute calls to the campaigns that drove them.",
     "Track inbound patient calls, record conversations, transcribe voicemails, and attribute calls to the campaigns that drove them."),
    ("Host paid memberships, online courses, and gated content with progress tracking and automated access on payment.",
     "Host paid wellness memberships, online courses, and gated patient content with progress tracking and automated access on payment."),
    ("Track every click, form, and call back to its source with UTM-aware trigger links that fire workflows and update attribution.",
     "Track every click, intake form, and patient call back to its source with UTM-aware trigger links that fire workflows and update attribution."),
    ("HIPAA-ready CRM, secure patient communications, scheduling, reviews, and a signed BAA. Works alongside your EHR, not as a replacement.",
     "HIPAA-ready CRM, secure patient communications, scheduling, reviews, and a signed BAA. Works alongside your EMR, not as a replacement."),
]
for old, new in cap_replacements:
    rep(old, new, f"Capability reword: {new[:40]}...", count_check=False)

rep(
    "Explore platform capabilities<br/>\u200d<span class=\"text-span-blue\">all in one place</span><br/>",
    "Explore platform capabilities<br/>\u200d<span class=\"text-span-blue\">for your practice</span><br/>",
    "Capability grid heading",
)
rep(
    "Every tool your business needs \u2014 CRM, marketing, communications, AI, and operations \u2014 connected in a single dashboard. Here is the full list of what Studio Escrow includes and the tools it replaces.",
    "Every tool your practice needs \u2014 CRM, marketing, communications, AI, and operations \u2014 connected in a single dashboard. Here is the full list of what Studio Escrow Health includes.",
    "Capability grid lede",
)

workforce_cards = (
    '<a class="se-feat" data-cat="operations" data-name="Clockwise Time & Schedules" href="/features"><span class="se-feat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div class="se-feat-body"><h3 class="se-feat-title">Clockwise Time & Schedules</h3><p class="se-feat-desc">Staff clock in and out, timesheets, schedules, and time off. Payroll prep with CSV export for your payroll provider.</p></div></a>'
    '<a class="se-feat" data-cat="operations" data-name="SOPs & Knowledge" href="/features"><span class="se-feat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></span><div class="se-feat-body"><h3 class="se-feat-title">SOPs & Knowledge</h3><p class="se-feat-desc">Standard operating procedures and resources with review and acknowledgment tracking for your team.</p></div></a>'
    '<a class="se-feat" data-cat="operations" data-name="Inventory & Assets" href="/features"><span class="se-feat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></span><div class="se-feat-body"><h3 class="se-feat-title">Inventory & Assets</h3><p class="se-feat-desc">Track equipment and supplies with QR labels, vendors, and stock movements across your practice.</p></div></a>'
    '<a class="se-feat" data-cat="operations" data-name="Projects & Whiteboards" href="/features"><span class="se-feat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8"/></svg></span><div class="se-feat-body"><h3 class="se-feat-title">Projects & Whiteboards</h3><p class="se-feat-desc">Plan projects, assign tasks, and collaborate on whiteboards with your team in the same system.</p></div></a>'
    '<a class="se-feat" data-cat="operations" data-name="Finance" href="/features"><span class="se-feat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18v10H3z"/><path d="M3 7l9 6 9-6"/></svg></span><div class="se-feat-body"><h3 class="se-feat-title">Finance</h3><p class="se-feat-desc">Manual finance tracking for practice expenses and revenue alongside your CRM contacts.</p></div></a>'
    '<a class="se-feat" data-cat="operations" data-name="Brand Lab" href="/features"><span class="se-feat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg></span><div class="se-feat-body"><h3 class="se-feat-title">Brand Lab</h3><p class="se-feat-desc">Manage your practice brand assets, templates, and guidelines in one shared workspace.</p></div></a>'
)
grid_close = s.find('</div></div></section>', s.find('class="se-feats-grid"'))
if grid_close != -1:
    s = s[:grid_close] + workforce_cards + s[grid_close:]
    changes.append("  - Added 6 Workforce capability cards (Clockwise, SOPs, Inventory, Projects, Finance, Brand Lab)")

rep("Showing all 24 capabilities", "Showing all capabilities", "Capability count text", count_check=False)

# ── 10. PRICING PREVIEW ──
old_dup = '<div class="process_industries-step"><div class="step-wrap-copy"><div class="step-circle mr-10"></div><h6 class="text-light-copy">Medical Suite \u00b7 Monthly</h6></div><div class="step-description-copy"><h4 class="text-light is-28">$597 / location</h4><p class="text-size-regular text-white-64">HIPAA-ready CRM, secure communications, and a BAA. Works alongside your EHR; your practice remains responsible for compliance.</p></div></div>'
new_custom = '<div class="process_industries-step"><div class="step-wrap-copy"><div class="step-circle mr-10"></div><h6 class="text-light-copy">Custom Pricing \u00b7 Consultation</h6></div><div class="step-description-copy"><h4 class="text-light is-28">Custom pricing</h4><p class="text-size-regular text-white-64">For custom clinical charting, custom patient portals, multi-location rollouts, data migration, EMR and EHR integrations, and done-for-you setup. Includes everything in the Medical Suite.</p></div></div>'
rep(old_dup, new_custom, "Pricing: replaced duplicate Medical Suite with Custom Pricing card")

proc_close = s.find('</section>', s.find('class="section_home-process"'))
if proc_close != -1:
    insert_before = '<div class="container-medium" style="text-align:center;padding-top:16px;"><p class="text-size-regular text-white-64" style="margin-bottom:12px;">Calls, texts, email and AI usage are billed by usage.</p><a href="/pricing" style="color:#fff;font-weight:600;text-decoration:underline;">See full pricing</a></div>'
    s = s[:proc_close] + insert_before + s[proc_close:]
    changes.append("  - Added usage note + /pricing link under pricing preview")

rep("Plans for Every Stage", "What does it cost?", "Pricing section heading")

# ── 11. FAQ section ──
faq_html = (
    '<section class="section_home-faq"><div class="padding-global"><div class="container-medium"><div class="faq-wrapper">'
    '<h2 class="heading-style-h2">Frequently asked questions</h2>'
    '<div class="faq-con">'
    '<div class="faq-item w-dropdown"><div class="dropdown-toggle w-dropdown-toggle"><div class="large-paragraph">What is Studio Escrow Health?</div><div class="faq-arrow"><img src="/assets/29b7b79b04a4-69cc6702c00e84b3711d4af5_chevron-down.svg" loading="lazy" width="20" height="20" alt="Toggle answer"/></div></div><div class="dropdown-list w-dropdown-list"><p class="small-paragraph">An all-in-one CRM, patient engagement and marketing platform for healthcare practices, with custom clinical charting and team workforce tools.</p></div></div>'
    '<div class="faq-item w-dropdown"><div class="dropdown-toggle w-dropdown-toggle"><div class="large-paragraph">Who is Studio Escrow Health for?</div><div class="faq-arrow"><img src="/assets/29b7b79b04a4-69cc6702c00e84b3711d4af5_chevron-down.svg" loading="lazy" width="20" height="20" alt="Toggle answer"/></div></div><div class="dropdown-list w-dropdown-list"><p class="small-paragraph">Medical practices, including wellness clinics, med spas, cosmetic surgery practices and hormone and men\u2019s health clinics.</p></div></div>'
    '<div class="faq-item w-dropdown"><div class="dropdown-toggle w-dropdown-toggle"><div class="large-paragraph">How much does it cost?</div><div class="faq-arrow"><img src="/assets/29b7b79b04a4-69cc6702c00e84b3711d4af5_chevron-down.svg" loading="lazy" width="20" height="20" alt="Toggle answer"/></div></div><div class="dropdown-list w-dropdown-list"><p class="small-paragraph">The Business plan is $197 per month, the Medical Suite starts at $597 per month per location, and the Custom Pricing Package is quoted by consultation. Calls, texts, email and AI usage are billed by usage.</p></div></div>'
    '<div class="faq-item w-dropdown"><div class="dropdown-toggle w-dropdown-toggle"><div class="large-paragraph">Is Studio Escrow Health HIPAA compliant?</div><div class="faq-arrow"><img src="/assets/29b7b79b04a4-69cc6702c00e84b3711d4af5_chevron-down.svg" loading="lazy" width="20" height="20" alt="Toggle answer"/></div></div><div class="dropdown-list w-dropdown-list"><p class="small-paragraph">The Medical Suite is HIPAA-ready and comes with a signed BAA. Your practice remains responsible for its own HIPAA compliance program.</p></div></div>'
    '<div class="faq-item w-dropdown"><div class="dropdown-toggle w-dropdown-toggle"><div class="large-paragraph">Does it replace my EMR?</div><div class="faq-arrow"><img src="/assets/29b7b79b04a4-69cc6702c00e84b3711d4af5_chevron-down.svg" loading="lazy" width="20" height="20" alt="Toggle answer"/></div></div><div class="dropdown-list w-dropdown-list"><p class="small-paragraph">No. It works alongside your EMR, and can add custom-built clinical charting if you want charting in the same system.</p></div></div>'
    '<div class="faq-item w-dropdown"><div class="dropdown-toggle w-dropdown-toggle"><div class="large-paragraph">Who builds and sets it up?</div><div class="faq-arrow"><img src="/assets/29b7b79b04a4-69cc6702c00e84b3711d4af5_chevron-down.svg" loading="lazy" width="20" height="20" alt="Toggle answer"/></div></div><div class="dropdown-list w-dropdown-list"><p class="small-paragraph">We build and configure it with you, and optional ongoing management is available. Onboarding is quoted on your demo call.</p></div></div>'
    '</div>'
    '</div></div></section>'
)
cta_idx = s.find('<section id="footer" class="section_cta-footer">')
if cta_idx != -1:
    s = s[:cta_idx] + faq_html + s[cta_idx:]
    changes.append("  - Added visible 6-question FAQ section before CTA")
else:
    print("!! Could not find CTA footer to insert FAQ before")

# ── 11b. FINAL CTA ──
rep(
    '<h2 class="heading-style-h2 max-width-750">Your entire business. One connected platform.</h2>',
    '<h2 class="heading-style-h2 max-width-750">Your next patient is calling right now. Make sure someone answers.</h2>',
    "Final CTA headline",
)
rep(
    '<div class="text-style-muted">Bring your CRM, marketing, sales, and AI together.</div>',
    '<div class="text-style-muted">HIPAA-ready CRM, patient engagement and charting in one platform.</div>',
    "Final CTA subline",
)
rep(
    '<a href="/schedule-demo" class="button is-icon w-inline-block"><div>Book a Demo</div>',
    '<a href="/schedule-demo?lane=medical&from=/" class="button is-icon w-inline-block"><div>Book a medical demo</div>',
    "Final CTA button",
)

# ── Last updated ──
last_updated = '<p style="text-align:center;font-size:13px;color:#8a9099;padding:24px 0;">Last updated: 2026-11-14</p>'
footer_div_idx = s.find('<div data-w-id="51da8f7a-9932-6fd7-a8dd-5b84ead65981" class="footer">')
if footer_div_idx != -1:
    s = s[:footer_div_idx] + last_updated + s[footer_div_idx:]
    changes.append("  - Added visible 'Last updated: 2026-11-14' line")

# ── 12. JSON-LD FAQPage ──
faq_json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {"@type": "Question", "name": "What is Studio Escrow Health?", "acceptedAnswer": {"@type": "Answer", "text": "An all-in-one CRM, patient engagement and marketing platform for healthcare practices, with custom clinical charting and team workforce tools."}},
        {"@type": "Question", "name": "Who is Studio Escrow Health for?", "acceptedAnswer": {"@type": "Answer", "text": "Medical practices, including wellness clinics, med spas, cosmetic surgery practices and hormone and men\u2019s health clinics."}},
        {"@type": "Question", "name": "How much does it cost?", "acceptedAnswer": {"@type": "Answer", "text": "The Business plan is $197 per month, the Medical Suite starts at $597 per month per location, and the Custom Pricing Package is quoted by consultation. Calls, texts, email and AI usage are billed by usage."}},
        {"@type": "Question", "name": "Is Studio Escrow Health HIPAA compliant?", "acceptedAnswer": {"@type": "Answer", "text": "The Medical Suite is HIPAA-ready and comes with a signed BAA. Your practice remains responsible for its own HIPAA compliance program."}},
        {"@type": "Question", "name": "Does it replace my EMR?", "acceptedAnswer": {"@type": "Answer", "text": "No. It works alongside your EMR, and can add custom-built clinical charting if you want charting in the same system."}},
        {"@type": "Question", "name": "Who builds and sets it up?", "acceptedAnswer": {"@type": "Answer", "text": "We build and configure it with you, and optional ongoing management is available. Onboarding is quoted on your demo call."}},
    ],
}
faq_script = '<script type="application/ld+json">' + json.dumps(faq_json, ensure_ascii=False) + '</script>'
webpage_close = s.find('</head>', s.find('"@type":"WebPage"'))
if webpage_close != -1:
    s = s[:webpage_close] + faq_script + s[webpage_close:]
    changes.append("  - Added FAQPage JSON-LD matching visible FAQ word for word")

rep(
    '"description":"Run your CRM, marketing, communications, workflows, and AI in one connected platform for healthcare practices."',
    '"description":"HIPAA-ready CRM, marketing, AI receptionist and custom charting for medical practices, with a signed BAA. Medical Suite from $597/month per location."',
    "WebPage JSON-LD description",
)

open(p, "w", encoding="utf-8").write(s)

print("=== CHANGES ===")
for c in changes:
    print(c)
print(f"\nTotal replacements: {len(changes)}")
print(f"File size: {len(s)} bytes (was {len(orig)})")
