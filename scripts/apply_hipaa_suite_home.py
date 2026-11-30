#!/usr/bin/env python3
# Apply single-offer (HIPAA Suite $697/mo) replacements to index-clone.html
import re

HTML_PATH = "public/index-clone.html"
html = open(HTML_PATH, encoding="utf-8").read()
orig = html

HIPAA_RESP = "Your practice remains responsible for its own HIPAA compliance program."

# 1) Head meta description (all occurrences: name, og, twitter)
html = html.replace(
    "HIPAA-ready CRM, marketing, AI receptionist and custom charting for medical practices, with a signed BAA. Medical Suite from $597/month per location.",
    "One HIPAA-ready platform for medical practices: CRM, patient messaging, AI receptionist, scheduling, reviews, patient portals, custom charting and team tools, with a signed BAA. $697/month.",
)

# 2) Title
html = html.replace(
    "<title>Studio Escrow Health: CRM and Charting for Healthcare</title>",
    "<title>Studio Escrow Health: HIPAA Suite \u2014 CRM, AI & Charting for Healthcare</title>",
)
html = html.replace(
    'content="Studio Escrow Health: CRM and Charting for Healthcare"',
    'content="Studio Escrow Health: HIPAA Suite \u2014 CRM, AI & Charting for Healthcare"',
)

# 3) Hero price badge
html = html.replace(
    '<div class="text-block-9">$97</div><div>Growth plan / month</div></div><div class="text-style-muted">One connected business platform</div>',
    '<div class="text-block-9">$697</div><div>HIPAA Suite / month</div></div><div class="text-style-muted">HIPAA-ready CRM, patient messaging, AI receptionist, scheduling, reviews and team tools \u2014 with a signed BAA</div>',
)

# 4) JSON-LD SoftwareApplication offers -> single HIPAA Suite offer
new_offers = '"offers":{"@type":"Offer","name":"HIPAA Suite","price":697,"priceCurrency":"USD","url":"https://studioescrowhealth.com/pricing"}'
m = re.search(r'"offers":\[.*?\]', html)
if m:
    html = html[: m.start()] + new_offers + html[m.end():]
    print("Replaced JSON-LD offers (regex)")
else:
    print("WARN: JSON-LD offers not found")

# 5) JSON-LD FAQPage replacement
faq_start = html.find('"FAQPage"')
if faq_start != -1:
    faq_end = html.find("</script>", faq_start)
    new_faq = (
        '"FAQPage", "mainEntity": ['
        '{"@type":"Question","name":"What is the HIPAA Suite?","acceptedAnswer":{"@type":"Answer","text":"The HIPAA Suite is an all-in-one CRM, patient engagement and marketing platform for healthcare practices, with custom clinical charting, team workforce tools, HIPAA-ready messaging and a signed BAA. It is the only plan we sell, at $697/month."}},'
        '{"@type":"Question","name":"Who is the HIPAA Suite for?","acceptedAnswer":{"@type":"Answer","text":"Medical practices, including wellness clinics, med spas, cosmetic and plastic surgery practices, hormone and men\\u2019s health clinics, telehealth and regenerative medicine."}},'
        '{"@type":"Question","name":"How much does the HIPAA Suite cost?","acceptedAnswer":{"@type":"Answer","text":"The HIPAA Suite is $697/month. It is the only plan we sell. Onboarding is quoted on the demo call. Calls, texts, email and AI usage are billed by usage."}},'
        '{"@type":"Question","name":"Is the HIPAA Suite HIPAA compliant?","acceptedAnswer":{"@type":"Answer","text":"The HIPAA Suite is HIPAA-ready and comes with a signed BAA. ' + HIPAA_RESP + '"}},'
        '{"@type":"Question","name":"Does it replace my EMR?","acceptedAnswer":{"@type":"Answer","text":"No. It works alongside your EMR, and can add custom-built clinical charting if you want charting in the same system."}},'
        '{"@type":"Question","name":"Who builds and sets it up?","acceptedAnswer":{"@type":"Answer","text":"We build and configure it with you, and optional ongoing management is available. Onboarding is quoted on your demo call."}}'
        "]} "
    )
    html = html[:faq_start] + new_faq + html[faq_end:]
    print("Replaced JSON-LD FAQPage")

# 6) Visible FAQ heading
html = html.replace("Your Studio Escrow Questions, Answered", "Your HIPAA Suite Questions, Answered")

# 7) Visible FAQ Q1
html = html.replace(">What does Studio Escrow cost?</p>", ">What does the HIPAA Suite cost?</p>")
html = html.replace(
    '<p class="small-paragraph font-weight-400 qua">Growth is $97/month, Scale is $197/month, and Medical Suite is $597/month per practice location. Mortgage Suite combines Scale at $197/month with a separate one-time buildout starting at $3,000. Messaging, calling, AI usage, and implementation may carry additional charges. Confirm your total cost, limits, and terms before subscribing; no annual savings or unlimited usage is promised here.</p>',
    '<p class="small-paragraph font-weight-400 qua">The HIPAA Suite is $697/month. It is the only plan we sell \u2014 one platform, one monthly price, with a signed BAA. Onboarding is quoted on the demo call. Calls, texts, email and AI usage are billed by usage. Confirm your total cost, limits, and terms before subscribing; no annual savings or unlimited usage is promised here.</p>',
)

# 8) Visible FAQ Q2
html = html.replace(">Which industries is Studio Escrow built for?</p>", ">Which practices is the HIPAA Suite built for?</p>")
html = html.replace(
    '<p class="small-paragraph font-weight-400 qua">Studio Escrow supports real estate, mortgage, medical and wellness, home services, agencies, e-commerce, restaurants, events, and professional services. Industry-specific setups connect your pipeline, communications, and workflows.</p>',
    '<p class="small-paragraph font-weight-400 qua">Medical and wellness practices, med spas, hormone clinics, men\\u2019s health, cosmetic and plastic surgery, telehealth, and regenerative and functional medicine. Your pipeline, communications and workflows connect in one HIPAA-ready system.</p>',
)

# 9) Visible FAQ Q3
html = html.replace(
    '<p class="small-paragraph font-weight-400 qua">Studio Escrow advertises AI tools for reception, conversations, follow-up, content, reporting, and workflow assistance. Scale includes AI Studio and Claude integration. Confirm availability, usage allowances, and charges for your plan. Configure the tools for your business and review AI outputs; they do not replace professional judgment.</p>',
    '<p class="small-paragraph font-weight-400 qua">The HIPAA Suite includes AI tools for reception, conversations, follow-up, content, reporting and workflow assistance, plus AI Studio with Claude. Configure the tools for your practice and review AI outputs; they do not replace professional judgment, and AI features never diagnose or give medical advice.</p>',
)

# 10) Visible FAQ Q4
html = html.replace(">What is included in the Medical Suite?</p>", ">What is included in the HIPAA Suite?</p>")
html = html.replace(
    '<p class="small-paragraph font-weight-400 qua">Medical Suite includes a HIPAA-ready CRM, BAA, encrypted patient communications, AI receptionist, secure scheduling, review generation, and referral tracking. It complements your EHR. Each practice remains responsible for its own comprehensive HIPAA compliance program.</p>',
    '<p class="small-paragraph font-weight-400 qua">The HIPAA Suite includes a HIPAA-ready CRM and patient records, two-way patient messaging, an AI medical receptionist, scheduling and reminders, reviews and reputation tools, patient portals, lab report AI, team workforce tools, AI Studio with Claude, and a signed Business Associate Agreement (BAA). ' + HIPAA_RESP + "</p>",
)

# 11) Visible FAQ Q5
html = html.replace(
    '<p class="small-paragraph font-weight-400 qua">Book a demo to choose your plan and setup. Then connect your brand, import contacts, configure pipelines, and activate your workflows. Migration and implementation needs vary by business; do not cancel existing tools until your new setup is tested.</p>',
    '<p class="small-paragraph font-weight-400 qua">Book a demo to see the platform and scope your setup. Then connect your brand, import contacts, configure pipelines, and activate your workflows. Do not cancel existing tools until your new setup is tested.</p>',
)

open(HTML_PATH, "w", encoding="utf-8").write(html)

# Verify
checks = {
    "old $97 still present": "$97" in html,
    "old $197 still present": "$197" in html,
    "old $597 still present": "$597" in html,
    "Growth plan still present": "Growth plan" in html,
    "new badge $697": '$697</div><div>HIPAA Suite / month' in html,
    "new JSON-LD offer": '"name":"HIPAA Suite","price":697' in html,
    "new cost FAQ": "$697/month. It is the only plan" in html,
    "new FAQ heading": "Your HIPAA Suite Questions, Answered" in html,
}
print("--- verification ---")
for k, v in checks.items():
    flag = "STILL PRESENT" if (v and "old" in k) else ("OK" if v else "MISSING")
    print(f"  {flag}: {k} = {v}")
print("changed:", html != orig)