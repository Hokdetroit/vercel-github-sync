(() => {
  // Built paths come from lib/routes.ts (injected into <head>); anything else resolves to the live site.
  const SITE = window.__SE_SITE__ || 'https://studioescrow.cloud'
  const u = path => (window.__SE_BUILT_PATHS__ || []).includes(path) ? path : `${SITE}${path}`
  const esc = value => String(value).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const external = url => /^https?:/.test(url)
  const attrs = url => `href="${esc(url)}"${external(url) ? ' target="_blank" rel="noopener noreferrer"' : ''}`
  const tabHint = url => external(url) ? '<span class="se-sr"> (opens in a new tab)</span>' : ''

  // Live paths only — planned pages are omitted from the menu entirely.
  const LIVE = new Set(window.__SE_BUILT_PATHS__ || [])
  const isLive = path => LIVE.has(path)

  // A column of links. Only links whose path is live are rendered.
  const col = (heading, links) => ({ type: 'column', heading, links: links.filter(([, , p]) => isLive(p)) })

  // A single "first link" — the hub overview link shown above the columns.
  const hub = (label, description, path) => ({ type: 'hub', label, description, path })

  // A featured card in the style of the existing menu card.
  const feature = (kicker, title, text, path) => ({ type: 'feature', kicker, title, text, path })

  // A mega-menu group with columns + a featured card.
  const mega = (id, label, headline, description, image, hubLink, columns, featured) => ({
    type: 'mega', id, label, headline, description, image, hub: hubLink, columns: columns.filter(c => c.links.length > 0), featured,
  })

  // A plain link group (no dropdown panel) — Pricing.
  const plain = (id, label, path) => ({ type: 'plain', id, label, path })

  const groups = [
    // ---- Medical Suite ----
    mega('medical', 'Medical Suite', 'Care, connected.', 'A HIPAA-ready suite for patient CRM, communications and growth.', '/images/crm/capture.png',
      hub('Medical Suite', 'The HIPAA-ready practice growth suite', '/medical-suite'),
      [
        col('The suite', [
          ['Custom patient portals', 'Secure portals, EMR and cloud storage', '/patient-portals'],
          ['Patient CRM and referrals', 'Track every patient and referral', '/medical-suite/patient-crm'],
          ['AI medical receptionist', 'Answer, triage and schedule', '/medical-suite/ai-receptionist'],
          ['Lab report AI', 'Extract labs with staff review', '/medical-suite/lab-processing'],
          ['Custom EMR and charting', 'Built to your practice', '/medical-suite/custom-emr'],
          ['HIPAA dashboard', 'Access, audit and controls', '/medical-suite/hipaa-dashboard'],
          ['Medical integrations', 'Connect your EMR or EHR', '/medical-suite/integrations'],
        ]),
        col('By specialty', [
          ['Medical and wellness', 'Whole-practice growth', '/medical-wellness'],
          ['Med spas', 'Consults, memberships, follow-up', '/medical-spas'],
          ['Cosmetic surgery', 'Consult scheduling and journeys', '/cosmetic-surgery'],
          ['Hormone clinics', 'Lab workflows and follow-up', '/hormone-clinics'],
          ['Men\u2019s health', 'Patient CRM and receptionist', '/mens-health'],
        ]),
      ],
      feature('Book a medical demo', 'See the Medical Suite for your practice', 'A walkthrough built around your specialty and workflow.', '/schedule-demo?lane=medical')
    ),

    // ---- Platform ----
    mega('platform', 'Platform', 'A little less scattered.', 'One connected workspace. A lot more possibility.', '/features/connected-workspace.png',
      hub('Platform overview', 'Explore the complete platform', '/features'),
      [
        col('Win patients', [
          ['CRM and automations', 'Keep every relationship moving', '/crm-automations'],
          ['Websites and funnels', 'Turn attention into opportunity', '/website-funnel-builder'],
          ['Reputation', 'Request reviews and respond to feedback', '/reputation'],
        ]),
        col('Talk to patients', [
          ['Unified inbox', 'Every conversation, one place', '/unified-inbox'],
          ['Missed call text back', 'Never lose a missed call', '/missed-call-text-back'],
          ['Call tracking', 'Calls connected to your CRM', '/call-tracking'],
        ]),
        col('Build and compare', [
          ['Integrations', 'Connect your tools and EMR', '/integrations'],
          ['Compare tools', 'See the platform side by side', '/compare'],
          ['Savings calculator', 'See what consolidating looks like', '/calculator'],
          ['Do It For You', 'Done-for-you setup and build', '/do-it-for-you'],
          ['Agencies and consultants', 'Run clients from one workspace', '/agencies-consultants'],
        ]),
      ],
      feature('In the spotlight', 'Your entire toolkit. Together.', 'Meet the tools behind your next chapter.', '/features')
    ),

    // ---- AI Agents ----
    mega('ai', 'AI Agents', 'A helping hand for your team.', 'Agents that triage, respond, resolve and escalate.', '/ai-studio/studio-poster.jpg',
      hub('AI agents overview', 'Agents that work around the clock', '/ai-agents'),
      [
        col('AI tools', [
          ['AI Studio with Claude', 'Put your ideas and workflows to work', '/ai-studio'],
          ['AI medical receptionist', 'Answer, triage and schedule', '/medical-suite/ai-receptionist'],
        ]),
      ],
      feature('See what\u2019s possible', 'Explore AI Studio', 'Ask AI, no-code tools and connected agent workflows.', '/ai-studio')
    ),

    // ---- Workforce (hub planned — menu hidden when /workforce is not live) ----
    mega('workforce', 'Workforce', 'Run your team.', 'Admin, projects, SOPs, inventory and time tracking.', '/features/crm-workspace.png',
      hub('Workforce overview', 'Run your team in one place', '/workforce'),
      [
        col('Modules', [
          ['Clockwise', 'Time, schedules and payroll prep', '/workforce/clockwise'],
          ['Projects and whiteboards', 'Plan and ship together', '/workforce/projects'],
          ['SOPs and knowledge', 'Resources with acknowledgment tracking', '/workforce/knowledge'],
          ['Inventory, assets and finance', 'Stock, vendors and manual finance', '/workforce/operations'],
          ['Brand Lab', 'Consistent branding everywhere', '/workforce/brand-lab'],
        ]),
      ],
      feature('Inside the suite', 'Workforce, inside the HIPAA-ready environment', 'Covered by the same signed BAA.', '/workforce')
    ),

    // ---- Pricing (plain link) ----
    plain('pricing', 'Pricing', '/pricing'),

    // ---- Resources (hub: knowledge base, since /resources is planned) ----
    mega('resources', 'Resources', 'Guides, stories and support.', 'Help center, case studies and company info.', '/features/crm-team.png',
      hub('Knowledge base', 'Guides for getting started and growing', '/knowledge-base'),
      [
        col('Help and guides', [
          ['Knowledge base', 'Setup, CRM, messaging and AI guides', '/knowledge-base'],
          ['Case studies', 'Stories from real practices', '/case-studies'],
        ]),
        col('Company', [
          ['About', 'What Studio Escrow Health is building', '/about'],
          ['Contact', 'Talk to the team', '/contact'],
          ['FAQ', 'Common questions answered', '/faq'],
          ['Compliance and security', 'Data protection and HIPAA-ready', '/compliance-security'],
        ]),
        col('Legal', [
          ['Privacy policy', 'How we handle data', '/privacy'],
          ['Terms of service', 'The fine print', '/terms'],
          ['Enterprise pricing', 'Custom pricing for larger teams', '/enterprise-pricing'],
        ]),
      ],
      feature('Need help?', 'Browse the knowledge base', 'Step-by-step guides for every feature.', '/knowledge-base')
    ),
  ]

  const currentPath = location.pathname.replace(/\/mirror\/index\.html$/, '/').replace(/\/+$/, '') || '/'

  const renderMega = (group, index) => `<section class="se-explore-content" id="se-content-${group.id}" role="tabpanel" aria-labelledby="se-tab-${group.id}"${index ? ' hidden' : ''}>
    <div class="se-links-area">
      <div class="se-content-heading"><h2>${esc(group.headline)}</h2><p>${esc(group.description)}</p></div>
      ${group.hub ? `<a class="se-hub-link" ${attrs(u(group.hub.path))}${currentPath === group.hub.path ? ' aria-current="page"' : ''}><span><strong>${esc(group.hub.label)}</strong><span>${esc(group.hub.description)}</span></span><span class="se-link-arrow" aria-hidden="true">\u2192</span>${tabHint(u(group.hub.path))}</a>` : ''}
      <div class="se-columns-wrap">${group.columns.map(column => `<div class="se-column"><h3 class="se-column-heading">${esc(column.heading)}</h3><ul class="se-link-grid">${column.links.map(([label, description, path], i) => `<li style="--se-order:${i}"><a class="se-destination" ${attrs(u(path))}${currentPath === path ? ' aria-current="page"' : ''}><span><strong>${esc(label)}</strong><span>${esc(description)}</span></span><span class="se-link-arrow" aria-hidden="true">\u2192</span>${tabHint(u(path))}</a></li>`).join('')}</ul></div>`).join('')}</div>
    </div>
    ${group.featured ? `<a class="se-story" ${attrs(u(group.featured.path))}><span class="se-story-image"><img src="${group.image}" alt="" width="600" height="450" loading="lazy" decoding="async" onerror="this.style.display='none'"></span><span class="se-story-copy"><span class="se-kicker">${esc(group.featured.kicker)}</span><strong>${esc(group.featured.title)}</strong><span>${esc(group.featured.text)}</span><span class="se-story-cta">Take a look <span aria-hidden="true">\u2192</span></span></span>${tabHint(u(group.featured.path))}</a>` : ''}
  </section>`

  function mount(root) {
    root.classList.add('se-nav')
    const main = document.querySelector('main, #main-content')
    if (main && !main.id) main.id = 'main-content'

    // Filter out mega groups whose hub page is not live; filter out plain links whose page is not live.
    const visibleGroups = groups.filter(g => {
      if (g.type === 'plain') return isLive(g.path)
      if (g.type === 'mega') return g.hub ? isLive(g.hub.path) : true
      return true
    })
    const megaGroups = visibleGroups.filter(g => g.type === 'mega')

    root.innerHTML = `<a class="se-skip" href="#${esc(main?.id || 'main-content')}">Skip to content</a>
      <div class="se-bar"><a class="se-brand" href="/" aria-label="Studio Escrow Health home"><span class="se-mark" aria-hidden="true"></span>Studio Escrow Health</a>
      <span class="se-bar-note">Your practice. Better connected.</span>
      <div class="se-bar-actions">
        <a class="se-login" ${attrs('https://the.studioescrow.cloud/')}>Log in <span aria-hidden="true">\u2192</span>${tabHint('https://the.studioescrow.cloud/')}</a>
        <a class="se-demo-cta" ${attrs(u('/schedule-demo?lane=general&from=' + encodeURIComponent(currentPath)))}>Book a demo <span aria-hidden="true">\u2192</span></a>
        <button class="se-explore-trigger" type="button" aria-expanded="false" aria-controls="se-explore"><span class="se-trigger-label">Menu</span><span class="se-toggle-mark" aria-hidden="true"><i></i><i></i></span></button>
      </div></div>
      <div class="se-backdrop" hidden></div>
      <div class="se-explore" id="se-explore" hidden>
        <div class="se-explore-top"><span class="se-kicker">Make yourself at home</span><a ${attrs('https://the.studioescrow.cloud/')} class="se-sign-in">Log in <span aria-hidden="true">\u2192</span>${tabHint('https://the.studioescrow.cloud/')}</a></div>
        <nav class="se-explore-layout" aria-label="Main navigation">
          <div class="se-categories" role="tablist" aria-label="Explore Studio Escrow" aria-orientation="vertical">
            ${megaGroups.map((g, i) => `<button type="button" role="tab" id="se-tab-${g.id}" aria-controls="se-content-${g.id}" aria-selected="${!i}" tabindex="${i ? '-1' : '0'}"><span>${esc(g.label)}</span><span aria-hidden="true">\u2192</span></button>`).join('')}
            ${visibleGroups.filter(g => g.type === 'plain').map(g => `<a class="se-plain-link" role="tab" ${attrs(u(g.path))}${currentPath === g.path ? ' aria-current="page"' : ''}><span>${esc(g.label)}</span><span aria-hidden="true">\u2192</span>${tabHint(u(g.path))}</a>`).join('')}
          </div>
          <div class="se-panels">${megaGroups.map(renderMega).join('')}</div>
        </nav>
        <div class="se-explore-bottom"><a href="/" class="se-home-link">Back to home <span aria-hidden="true">\u2192</span></a><span>Not sure where to start?</span><a class="se-demo-link" ${attrs(u('/schedule-demo'))}>Let\u2019s talk about your practice <span aria-hidden="true">\u2192</span>${tabHint(u('/schedule-demo'))}</a></div>
      </div>`

    const trigger = root.querySelector('.se-explore-trigger')
    const panel = root.querySelector('.se-explore')
    const backdrop = root.querySelector('.se-backdrop')
    const tabs = [...root.querySelectorAll('[role=tab]')]
    const tablist = root.querySelector('[role=tablist]')
    const narrow = matchMedia('(max-width: 760px)')
    let previousOverflow = ''
    let isOpen = false
    const setOpen = open => {
      if (open === isOpen) return
      isOpen = open
      trigger.setAttribute('aria-expanded', String(open))
      trigger.querySelector('.se-trigger-label').textContent = open ? 'Close menu' : 'Menu'
      panel.hidden = !open
      backdrop.hidden = !open
      root.classList.toggle('has-open', open)
      if (open) {
        previousOverflow = document.documentElement.style.overflow
        document.documentElement.style.overflow = 'hidden'
      } else document.documentElement.style.overflow = previousOverflow
    }
    const selectTab = index => {
      tabs.forEach((tab, i) => {
        if (tab.tagName === 'A') return
        tab.setAttribute('aria-selected', String(i === index))
        tab.tabIndex = i === index ? 0 : -1
        const ctrl = tab.getAttribute('aria-controls')
        if (ctrl) root.querySelector(`#${ctrl}`).hidden = i !== index
      })
    }
    trigger.addEventListener('click', () => setOpen(!isOpen))
    trigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown') { event.preventDefault(); setOpen(true); tabs.find(tab => tab.tabIndex === 0)?.focus() }
    })
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => { if (tab.tagName !== 'A') selectTab(i) })
      tab.addEventListener('keydown', event => {
        const nextKey = narrow.matches ? 'ArrowRight' : 'ArrowDown'
        const previousKey = narrow.matches ? 'ArrowLeft' : 'ArrowUp'
        let next = i
        if (event.key === nextKey) next = (i + 1) % tabs.length
        else if (event.key === previousKey) next = (i - 1 + tabs.length) % tabs.length
        else if (event.key === 'Home') next = 0
        else if (event.key === 'End') next = tabs.length - 1
        else if (event.key === 'Enter' || event.key === ' ') {
          if (tab.tagName === 'A') return
          event.preventDefault(); selectTab(i)
          return
        }
        else return
        event.preventDefault(); selectTab(next); tabs[next].focus()
      })
    })
    const orientation = () => tablist.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical')
    orientation()
    narrow.addEventListener('change', orientation)
    backdrop.addEventListener('click', () => { setOpen(false); trigger.focus() })
    root.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false) })
    root.addEventListener('focusout', event => { if (isOpen && event.relatedTarget && !root.contains(event.relatedTarget)) setOpen(false) })
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen) { setOpen(false); trigger.focus() }
    })
    window.addEventListener('pagehide', () => setOpen(false))
  }

  const init = () => document.querySelectorAll('[data-se-megamenu]:not(.se-nav)').forEach(mount)
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
  else init()
  window.__seMegaMenuInit = init
})()