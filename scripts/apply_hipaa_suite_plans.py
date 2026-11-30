#!/usr/bin/env python3
# Replace the Plans for Every Stage section + remaining $597 reference in index-clone.html
import re

HTML_PATH = "public/index-clone.html"
h = open(HTML_PATH, encoding="utf-8").read()
orig = h

# 1) Fix the Built for Your Business healthcare card copy
h = h.replace(
    "Bring patient acquisition, secure communications, scheduling, reviews, and referral tracking into one platform. The Studio Escrow Medical Suite starts at $597/month per practice location and includes a BAA. It works alongside your existing EHR; your practice remains responsible for its own HIPAA compliance program.",
    "Bring patient acquisition, secure communications, scheduling, reviews, and referral tracking into one platform. The HIPAA Suite is $697/month and includes a BAA. It works alongside your existing EHR; your practice remains responsible for its own HIPAA compliance program.",
)

# 2) Replace the entire "Plans for Every Stage" section with a single HIPAA Suite card.
# Find the section by its anchor id="plans" and heading.
i = h.find('id="plans"')
if i == -1:
    print("WARN: id=plans not found")
else:
    sec_start = h.rfind("<section", 0, i)
    sec_end = h.find("</section>", i)
    old_section = h[sec_start:sec_end + len("</section>")]

    # Reuse the section_home-process classes so styling stays consistent.
    new_section = (
        '<section class="section_home-process"><div class="container-medium process_industries-home">'
        '<h2 id="plans" class="heading-size-64 text-color-white max-width-400">One platform. One offer.</h2>'
        '<div class="process-steps"><div class="process_steps">'
        '<div class="step-wrap-copy"><div class="step-circle mr-10"></div>'
        '<h6 class="text-light-copy">HIPAA Suite &middot; Monthly</h6></div>'
        '<div class="step-description-copy">'
        '<h4 class="text-light is-28">$697 / month</h4>'
        '<p class="text-size-regular text-white-64">HIPAA-ready CRM and patient records, two-way patient messaging, an AI medical receptionist, scheduling and reminders, reviews and reputation tools, patient portals, lab report AI, team workforce tools, AI Studio with Claude, and a signed Business Associate Agreement (BAA). Your practice remains responsible for its own HIPAA compliance program.</p>'
        '</div></div></div>'
        '<div class="div-block-6"><div class="text-style-muted">Calls, texts, email and AI usage are billed by usage.</div>'
        '<a href="/schedule-demo?lane=medical&amp;from=/" class="button is-icon w-inline-block"><div>Book a medical demo</div>'
        '<div class="icon-embed-20 w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 20 20" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img"><g clip-path="url(#clip0_1_47)"><path d="M9.99947 15.4369L9.06395 14.4847L12.898 10.6601H4.5625V9.33981H12.898L9.06395 5.50576L9.99947 4.56299L15.4364 9.99996L9.99947 15.4369Z" fill="currentColor"/></g><defs><clipPath id="clip0_1_47"><rect width="20" height="20" fill="currentColor"/></clipPath></defs></svg></div></a>'
        '</div></div></div></section>'
    )
    h = h[:sec_start] + new_section + h[sec_end + len("</section>"):]

open(HTML_PATH, "w", encoding="utf-8").write(h)

# Verify
for token in ["$97", "$197", "$597", "Growth plan", "Plans for Every Stage", "Custom pricing"]:
    n = h.count(token)
    if n:
        print(f"STILL PRESENT ({n}): {token}")
    else:
        print(f"OK gone: {token}")
for token in ["$697 / month", "HIPAA Suite &middot; Monthly", "One platform. One offer."]:
    print(f"{'OK' if token in h else 'MISSING'}: {token}")
print("changed:", h != orig)