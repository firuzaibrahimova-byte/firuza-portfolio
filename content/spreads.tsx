/* Generated from the portfolio design. Edit freely: each spread is a left (L) and right (R) page. */
import React from 'react';
import CopyEmail from '@/components/CopyEmail';

export type Spread = { L: React.ReactNode; R: React.ReactNode };

export const spreads: Record<string, Spread> = {
  "index": {
    L: (<>
  <span className="tape" style={{"top":"12px","left":"40%"} as React.CSSProperties}></span>
  <p className="kick">Contents</p>
  <div className="idx">
    <a href="#about">ABOUT <span>/ 01</span></a>
    <a href="#work">SELECTED WORK <span>/ 02</span></a>
    <a className="sub" href="#crm">AgrOne · Contract Management <span>p.</span></a>
    <a className="sub" href="#goals">AgrOne · Goal Management <span>p.</span></a>
    <a className="sub" href="#field">AgrOne · Farmer mobile app <span>p.</span></a>
    <a className="sub" href="#sneeky">Sneeky · AI fashion discovery <span>p.</span></a>
    <a className="sub" href="#research">Trust in mental health apps <span>p.</span></a>
    <a href="#process">PROCESS <span>/ 03</span></a>
    <a href="#community">COMMUNITY <span>/ 04</span></a>
    <a href="#contact">CONTACT <span>/ 05</span></a>
  </div>
</>),
    R: (<>
  <h2>Designing the “aha” into everyday products.</h2>
  <p>I specialize in digital transformation for complex manufacturing operations and large-scale businesses, translating rule-heavy operational processes into simple, intuitive digital products.</p>
  <div className="note hand">4+ years · 15+ products · 1.5+ years leading a design team</div>
  <svg className="strw" viewBox="0 0 60 70" aria-hidden="true"><path d="M30 18C12 14 4 30 10 46c5 13 15 20 20 22 5-2 15-9 20-22 6-16-2-32-20-28z" fill="#e2333b"/><g fill="#ffe08a"><circle cx="20" cy="32" r="1.6"/><circle cx="32" cy="28" r="1.6"/><circle cx="42" cy="36" r="1.6"/><circle cx="25" cy="45" r="1.6"/><circle cx="37" cy="48" r="1.6"/><circle cx="30" cy="58" r="1.6"/></g><path d="M18 18c6-8 18-8 24 0-6 2-18 2-24 0z" fill="#3f9b3a"/><path d="M30 14V4" stroke="#3f9b3a" strokeWidth="3" strokeLinecap="round"/></svg>
</>),
  },
  "about": {
    L: (<>
  <span className="tape pk" style={{"top":"10px","left":"14%"} as React.CSSProperties}></span>
  <p className="kick">About / 01</p>
  <h2>Hi, I’m Firuza.</h2>
  <div className="polaroid me">
    <img src="img/me.jpg" alt="Firuza at her desk in Baku, taking a selfie in Photo Booth" />
    <span className="hand">Baku · UTC+4</span>
  </div>
  <p>Senior Product Designer with <mark className="hl">4+ years of experience</mark>, contributing to 15+ products across enterprise SaaS, mobile and complex business platforms.</p>
  <p>For the last two years I’ve focused on digital transformation in agriculture: turning paper forms into products farmers, operators and managers actually use.</p>
  <p>My strength is <b>designing domain-specific solutions for enterprise platforms</b>: I learn how an industry really works, its rules, roles and data, and shape the product around it.</p>
  <p>I read PRDs, business process models and ERDs, so I work as a real partner to PMs, BAs and engineers.</p>
  <div className="note" style={{"maxWidth":"none","marginTop":"14px","padding":"10px 14px"} as React.CSSProperties}>
    <p style={{"margin":"0","fontSize":"15px"} as React.CSSProperties}><span className="hand" style={{"fontSize":"22px"} as React.CSSProperties}>beyond work ♡</span> I’m a community builder at <b>Friends of Figma Baku</b> and part of the Cursor and Goup communities.</p>
  </div>
</>),
    R: (<>
  <ul className="facts" style={{"marginTop":"0"} as React.CSSProperties}>
    <li><b>Now</b><span>Senior Product Designer &amp; team lead, Prodata</span></li>
    <li><b>Status</b><span>Open to new roles · remote · UTC+4</span></li>
  </ul>
  <div className="nums">
    <div style={{"--c":"#fbe4ee"} as React.CSSProperties}><b>4+</b>years in design</div>
    <div style={{"--c":"#fff1a8"} as React.CSSProperties}><b>15+</b>products</div>
    <div style={{"--c":"#e6f9d8"} as React.CSSProperties}><b>1.5+</b>years leading</div>
    <div style={{"--c":"#dfe5ff"} as React.CSSProperties}><b>8</b>AgrOne systems</div>
  </div>
  <h4>As a design lead</h4>
  <p>I lead a small product design team: setting up design processes, mentoring designers and working hand in hand with PMs, BAs and engineers, while staying hands-on.</p>
  <h4>What I bring to a team</h4>
  <ul className="dots">
    <li>Clarity in rule-heavy domains, from business process to the final screen</li>
    <li>Research that leads to decisions, not just reports</li>
    <li>Design systems and reusable flows that scale</li>
  </ul>
  <h4>Skills</h4>
  <div className="chips"><span style={{"background":"#fbe4ee"} as React.CSSProperties}>UX strategy</span><span style={{"background":"#fbe4ee"} as React.CSSProperties}>Complex workflows</span><span style={{"background":"#fbe4ee"} as React.CSSProperties}>UX research</span><span style={{"background":"#fbe4ee"} as React.CSSProperties}>Design systems</span><span style={{"background":"#fbe4ee"} as React.CSSProperties}>Usability testing</span><span style={{"background":"#fbe4ee"} as React.CSSProperties}>AI product design</span><span style={{"background":"#e6f9d8"} as React.CSSProperties}>Business analysis</span><span style={{"background":"#e6f9d8"} as React.CSSProperties}>BPMN / ERD</span><span style={{"background":"#e6f9d8"} as React.CSSProperties}>Digital transformation</span></div>
  <p className="tl"><b>Tools</b> Figma · FigJam · Useberry · Hotjar · Jira · Confluence · Miro · Notion · Balsamiq · v0 · Stitch · Claude</p>
</>),
  },
  "work": {
    L: (<>
  <p className="kick">Selected work / 02</p>
  <h2>Complexity in, clarity out.</h2>
  <p>Most of my work sits where business rules are dense and the stakes are real: contracts with three verifications, goals that cascade through a company, farmers signing on a phone.</p>
  <p>Every screen links to the full documentation.</p>
  <p className="hand" style={{"marginTop":"18px"} as React.CSSProperties}>tap a card or turn the page →</p>
</>),
    R: (<>
  <div className="wl">
    <a href="#crm" style={{"--c":"#f0a6c8"} as React.CSSProperties}><i>1</i><strong>AgrOne · Contract Management</strong><span>Enterprise web · ~30% fewer tickets</span></a>
    <a href="#goals" style={{"--c":"#fff1a8"} as React.CSSProperties}><i>2</i><strong>AgrOne · Goal Management</strong><span>Enterprise web · ~35% faster approvals</span></a>
    <a href="#field" style={{"--c":"#9fe86b"} as React.CSSProperties}><i>3</i><strong>AgrOne · Farmer mobile app</strong><span>iOS &amp; Android · map-first fields</span></a>
    <a href="#sneeky" style={{"--c":"#d8b4ff"} as React.CSSProperties}><i>4</i><strong>Sneeky · AI fashion discovery</strong><span>Freelance · web</span></a>
    <a href="#research" style={{"--c":"#c9d3ff"} as React.CSSProperties}><i>5</i><strong>Trust in Mental Health Platforms</strong><span>UX research · 8 weeks</span></a>
  </div>
</>),
  },
  "crm": {
    L: (<>
  <span className="tape pk" style={{"top":"8px","right":"14%","transform":"rotate(5deg)"} as React.CSSProperties}></span>
  <p className="kick">Case study 1 · AgrOne · Farmer CRM</p>
  <h2>Contract status everyone can read</h2>
  <div className="meta"><span><b>Role</b>Sr. Product Design Lead</span><span><b>Timeline</b>~8 months</span><span><b>Team</b>PM, BA, 3 designers, 5 devs</span><span><b>Platform</b>Web + mobile</span></div>
  <p>AgrOne is an 8-system platform that digitizes Prime Cotton’s operations. Before it, farmer contracts lived in paper forms, regional Excel files and notes from field visits.</p>
  <h4>Challenge</h4>
  <ul className="dots">
    <li>Farmers, operators and Head Office have different authority over the same contract</li>
    <li>Bank account, contact person and land certificate must all be verified before approval</li>
    <li>Land certificate rules change by ownership type: private, municipal or rental</li>
    <li>Contracts can be signed digitally or on paper with barcode matching</li>
  </ul>
</>),
    R: (<><a className="scr" href="https://docs.google.com/document/d/1Kit1szq46VO-nvY-A-dz7lgkJH_e7bOc/edit#heading=h.ci9uwkksufde" target="_blank" rel="noopener"><img src="img/crm.jpg" alt="Contracts table in the AgrOne farmer portal" loading="lazy" /><span>Open in documentation ↗</span></a>
  <h4>What I did</h4>
  <ul className="dots">
    <li>Mapped every role in the business process and made status a first-class design element</li>
    <li>Used the ERD to build one adaptive land-certificate flow instead of five screens</li>
    <li>Designed reusable sub-flows shared by farmer and operator journeys</li>
    <li>Merged digital and paper signing into one “sign” action, tested with farmers</li>
  </ul>
  <div className="res">
    <div style={{"--c":"#fbe4ee"} as React.CSSProperties}><b>~30%</b>fewer contract support tickets</div>
    <div style={{"--c":"#fff1a8"} as React.CSSProperties}><b>~25%</b>fewer rejections at Head Office</div>
    <div style={{"--c":"#e6f9d8"} as React.CSSProperties}><b>~60%</b>of contracts started by farmers</div>
  </div>
</>),
  },
  "goals": {
    L: (<>
  <span className="tape" style={{"top":"8px","left":"18%"} as React.CSSProperties}></span>
  <p className="kick">Case study 2 · AgrOne · Performance Management</p>
  <h2>Show consequences before they happen</h2>
  <div className="meta"><span><b>Role</b>Sr. Product Design Lead</span><span><b>Timeline</b>~5 months</span><span><b>Team</b>PM, BA, 3 designers, 4 devs</span><span><b>Scope</b>50+ screens, 3 roles</span></div>
  <h4>Business problem</h4>
  <p>Goal Management was heavily process-driven: roles, approvals, conditional paths and goal states. Each role asks one simple question:</p>
  <div className="qs">
    <div style={{"--c":"#fbe4ee"} as React.CSSProperties}><b>Employee</b>“What goals do I have?”</div>
    <div style={{"--c":"#fff1a8"} as React.CSSProperties}><b>Manager</b>“What goals need my attention?”</div>
    <div style={{"--c":"#e6f9d8"} as React.CSSProperties}><b>HR</b>“How is goal setting going across the company?”</div>
  </div>
  <p>The challenge: simplify a highly conditional enterprise workflow without hiding the information people need to decide.</p>
</>),
    R: (<>
  <a className="scr" href="https://docs.google.com/document/d/1Kit1szq46VO-nvY-A-dz7lgkJH_e7bOc/edit#heading=h.6abkb0wbu20n" target="_blank" rel="noopener"><img src="img/goals.jpg" alt="Cascade overview screen in Goal Management" loading="lazy" /><span>Open in documentation ↗</span></a>
  <h4>UX strategy: progressive disclosure</h4>
  <div className="pd">
    <div><b>Shown now</b><span>Goal</span><span>Status</span><span>Progress</span><span>Next action</span></div>
    <div><b>On demand</b><span>History</span><span>Comments</span><span>Workflow details</span><span>Metadata</span></div>
  </div>
  <ul className="dots">
    <li><b>Adaptive form:</b> one flow that adapts to four goal types</li>
    <li><b>Cascade preview:</b> affected child goals shown before cancelling</li>
    <li><b>Dual-track approval:</b> separate “my approval” and “manager’s approval” queues</li>
  </ul>
  <div className="res">
    <div style={{"--c":"#fff1a8"} as React.CSSProperties}><b>~35%</b>faster manager approvals</div>
    <div style={{"--c":"#fbe4ee"} as React.CSSProperties}><b>~90%</b>fewer orphaned records</div>
    <div style={{"--c":"#e6f9d8"} as React.CSSProperties}><b>~75%</b>self-submitted goals</div>
  </div>
</>),
  },
  "field": {
    L: (<>
  <p className="kick">Case study 3 · AgrOne · Farmer mobile app</p>
  <h2>A field is land, not a database row</h2>
  <div className="meta"><span><b>Role</b>Sr. Product Design Lead</span><span><b>Timeline</b>~4 months</span><span><b>Team</b>PM, BA, 2 designers, 3 devs</span><span><b>Platform</b>iOS &amp; Android</span></div>
  <a className="scr" href="https://docs.google.com/document/d/1Kit1szq46VO-nvY-A-dz7lgkJH_e7bOc/edit#heading=h.bpgm2i6pyhk5" target="_blank" rel="noopener"><img src="img/field-app.jpg" alt="Three AgrOne farmer app screens: home with weather and contracts, profile hub, and a field drawn on a satellite map" loading="lazy" /><span>Open in documentation ↗</span></a>
  <p>Farmers manage fields, geozones, field operations and contracts from their phone, while a business process full of validations and approvals runs behind it. I hid that complexity and showed only the right action at the right moment.</p>
</>),
    R: (<>
  <span className="tape pk" style={{"top":"10px","left":"30%"} as React.CSSProperties}></span>
  <h4 style={{"marginTop":"4px"} as React.CSSProperties}>Product highlights</h4>
  <ul className="dots">
    <li><b>One home for the day:</b> weather, contracts and their status in a single glance</li>
    <li><b>One app, one account:</b> personal, partner, bank and field data in one profile</li>
    <li><b>Map-first fields:</b> farmers draw fields on a satellite map and track them in real time</li>
    <li><b>Status, not paperwork:</b> every contract shows where it is and what happens next</li>
  </ul>
  <h4>UX principles</h4>
  <div className="chips" style={{"--c":"#e6f9d8"} as React.CSSProperties}><span>Field boundary on the map</span><span>Selected field always clear</span><span>Map first, details second</span><span>Actions based on state</span><span>Less manual input</span></div>
  <h4>Monitoring that answers three questions</h4>
  <div className="flow"><span style={{"--c":"#fbe4ee"} as React.CSSProperties}>What is happening?</span><em>→</em><span style={{"--c":"#fff1a8"} as React.CSSProperties}>Where?</span><em>→</em><span style={{"--c":"#e6f9d8"} as React.CSSProperties}>What should I do next?</span></div>
  <h4>Contract signing, simplified</h4>
  <div className="flow"><span style={{"--c":"#dfe5ff"} as React.CSSProperties}>Received</span><em>→</em><span style={{"--c":"#dfe5ff"} as React.CSSProperties}>Review</span><em>→</em><span style={{"--c":"#ffb08a"} as React.CSSProperties}>Sign</span><em>→</em><span style={{"--c":"#dfe5ff"} as React.CSSProperties}>Submitted</span><em>→</em><span style={{"--c":"#9fe86b"} as React.CSSProperties}>Active</span></div>
  <h4>My contribution</h4>
  <ul className="dots">
    <li>Found the farmer journeys inside the larger business process</li>
    <li>Designed field, geozone, monitoring and contract flows</li>
    <li>Defined contextual actions for every status</li>
  </ul>
</>),
  },
  "sneeky": {
    L: (<>
  <span className="tape pk" style={{"top":"10px","left":"30%"} as React.CSSProperties}></span>
  <p className="kick">Case study 4 · Freelance · Sneeky</p>
  <h2>From outfit to shopping list</h2>
  <div className="meta"><span><b>Role</b>Freelance Product Designer</span><span><b>Timeline</b>4 months, 2024</span><span><b>Team</b>2 devs, 1 data engineer</span><span><b>Platform</b>Web</span></div>
  <p>Sneeky is an AI-powered fashion discovery platform that turns outfit inspiration into shoppable products.</p>
  <h4>Problem</h4>
  <p>Finding the pieces of an outfit you like is fragmented: search by hand, compare, hunt for alternatives, then decide.</p>
  <h4>Goal</h4>
  <ul className="dots">
    <li>Reduce manual product searching</li>
    <li>Make AI results easy to understand</li>
    <li>Surface similar and affordable alternatives</li>
  </ul>
</>),
    R: (<>
  <a className="scr laptop" href="https://docs.google.com/document/d/1Kit1szq46VO-nvY-A-dz7lgkJH_e7bOc/edit#heading=h.232831xwc34w" target="_blank" rel="noopener"><div className="lid"><img src="img/sneeky.jpg" alt="Sneeky landing page on a laptop" loading="lazy" /></div><div className="base"></div><span>Open in documentation ↗</span></a>
  <h4>How the AI works</h4>
  <div className="flow"><span style={{"--c":"#fbe4ee"} as React.CSSProperties}>Upload any outfit photo</span><em>→</em><span style={{"--c":"#fff1a8"} as React.CSSProperties}>AI detects every item</span><em>→</em><span style={{"--c":"#e6f9d8"} as React.CSSProperties}>Exact match or cheaper alternative</span></div>
  <h4>AI features I designed for</h4>
  <ul className="dots">
    <li><b>Item detection:</b> clothing, shoes and accessories recognized from one photo</li>
    <li><b>Alternatives:</b> similar pieces across 1,000+ stores, ranked by price</li>
    <li><b>Virtual try-on:</b> see the look on yourself or an AI model before buying</li>
  </ul>
  <h4>My contribution</h4>
  <ul className="dots">
    <li>User flows and information architecture</li>
    <li>AI results that feel easy to read and trust</li>
    <li>Product comparison and alternatives</li>
  </ul>
  <p><a className="lnk" href="https://sneekyapp.com/" target="_blank" rel="noopener">See the live product ↗</a></p>
</>),
  },
  "research": {
    L: (<>
  <p className="kick">Case study 5 · UX research</p>
  <h2>What builds trust in mental health apps?</h2>
  <div className="meta"><span><b>Role</b>UX Researcher</span><span><b>Timeline</b>8 weeks, 2025</span><span><b>Team</b>PM, 2 researchers</span><span><b>Methods</b>Audit, interviews, CJM, tests, survey</span></div>
  <p>People want to trust these platforms, but the design factors behind that trust were poorly understood. I audited Calm, Headspace, BetterHelp and Woebot, then went deep on BetterHelp.</p>
  <h4>Top interview themes</h4>
  <div className="bars">
    <div>Privacy anxiety · 7/8<i style={{"width":"87.5%"} as React.CSSProperties}></i></div>
    <div>Plain language · 6/8<i style={{"width":"75%","--c":"#ffb08a"} as React.CSSProperties}></i></div>
    <div>Licensed therapists · 5/8<i style={{"width":"62.5%","--c":"#c9d3ff"} as React.CSSProperties}></i></div>
    <div>Data deletion control · 5/8<i style={{"width":"62.5%","--c":"#9fe86b"} as React.CSSProperties}></i></div>
  </div>
  <p><a className="lnk" href="https://www.figma.com/board/gDtH08M5w6B5zVacUEBFRq/Affinity-Map-for-Trust-in-Mental-Health-Platforms" target="_blank" rel="noopener">Affinity map ↗</a></p>
</>),
    R: (<><a className="scr" href="https://docs.google.com/document/d/1Kit1szq46VO-nvY-A-dz7lgkJH_e7bOc/edit#heading=h.61b9ny5zoulb" target="_blank" rel="noopener"><img src="img/research.jpg" alt="Survey results on general trust attitudes" loading="lazy" /><span>Open in documentation ↗</span></a>
  <div className="quote">“I’ve scrolled to the bottom three times. Where is it?”</div>
  <h4>BetterHelp usability test · 5 users</h4>
  <div className="bars">
    <div>Couldn’t verify therapist licence · 5/5<i style={{"width":"100%","--c":"#e2333b"} as React.CSSProperties}></i></div>
    <div>Struggled to find privacy policy · 4/5<i style={{"width":"80%","--c":"#ffb08a"} as React.CSSProperties}></i></div>
  </div>
  <div className="res" style={{"gridTemplateColumns":"repeat(2,minmax(0,1fr))"} as React.CSSProperties}>
    <div style={{"--c":"#fbe4ee"} as React.CSSProperties}><b>88%</b>feel unsafe with third-party sharing</div>
    <div style={{"--c":"#e6f9d8"} as React.CSSProperties}><b>79%</b>want full data deletion</div>
  </div>
  <h4>Recommendations</h4>
  <p>Verifiable therapist credentials, plain-language privacy summaries and self-serve data deletion.</p>
</>),
  },
  "process": {
    L: (<>
  <span className="tape" style={{"top":"12px","right":"16%","transform":"rotate(6deg)"} as React.CSSProperties}></span>
  <p className="kick">Process / 03</p>
  <h2>Process first, screens second</h2>
  <p>Complexity lives between roles, states and actions, so that’s where I start.</p>
  <ol className="steps">
    <li style={{"--c":"#f0a6c8"} as React.CSSProperties}><i>a</i><div><b>Requirements</b><span>Roles and permissions, with BA and PM</span></div></li>
    <li style={{"--c":"#fff1a8"} as React.CSSProperties}><i>b</i><div><b>Business process</b><span>Handoffs, decisions, edge cases</span></div></li>
    <li style={{"--c":"#9fe86b"} as React.CSSProperties}><i>c</i><div><b>Data model</b><span>Structure from the ERD</span></div></li>
    <li style={{"--c":"#ffb08a"} as React.CSSProperties}><i>d</i><div><b>UX strategy</b><span>Progressive disclosure, reusable flows</span></div></li>
    <li style={{"--c":"#c9d3ff"} as React.CSSProperties}><i>e</i><div><b>Screens</b><span>Every state, not just the happy path</span></div></li>
    <li style={{"--c":"#d8b4ff"} as React.CSSProperties}><i>f</i><div><b>Validation</b><span>Tested with each role, e.g. in Maze →</span></div></li>
    <li style={{"--c":"#ffd36a"} as React.CSSProperties}><i>g</i><div><b>Measure</b><span>Track conversion rate after launch: how many users finish a flow</span></div></li>
  </ol>
</>),
    R: (<>
  <p className="kick">Validation in practice</p>
  <h3>AgrOne sidebar A/B/C test</h3>
  <p className="small" style={{"margin":"0 0 10px"} as React.CSSProperties}>Maze · unmoderated · prototype tests + survey · Farmer CRM and employee self-service</p>
  <figure className="scr" style={{"marginTop":"4px"} as React.CSSProperties}><img src="img/maze.jpg" alt="Maze task path diagram for the AgrOne sidebar A/B/C test, showing success paths and a drop-off" loading="lazy" /></figure>
  <p>With eight systems in one platform, we didn’t pick a sidebar in a meeting. We tested three variants with real tasks, then asked which fits daily work.</p>
  <ul className="dots">
    <li><b>Task paths:</b> how people moved, not just whether they finished</li>
    <li><b>Detours and drop-offs:</b> the exact step where people got lost</li>
    <li><b>Preference:</b> which variant people would choose</li>
  </ul>
  <div className="cr"><b>Conversion rate</b> = completed ÷ started, compared across A, B and C. It turns “which sidebar feels better” into a number.</div>
</>),
  },
  "community": {
    L: (<>
  <p className="kick">Community / 04</p>
  <img className="stk" src="img/stickers.jpg" alt="Friends of Figma Baku sticker pile" loading="lazy" />
  <h2 className="wsu">Where I show up</h2>
  <p>I’ve been part of Baku’s tech community for 3+ years: organizing, volunteering and learning from people who build things.</p>
  <div className="comm">
    <div className="cm" style={{"--c":"#f0a6c8"} as React.CSSProperties}>
      <h3><i></i>Friends of Figma Baku</h3>
      <p>Community builder: local events on design, AI and technology</p>
      <div className="shots">
        <figure className="shot"><img src="img/fof-1.jpg" alt="Firuza with a laptop at a Friends of Figma Baku event" loading="lazy" /><span className="hand">on the floor</span></figure>
        <figure className="shot"><img src="img/fof-2.jpg" alt="Friends of Figma Baku organizing team" loading="lazy" /><span className="hand">the team ♡</span></figure>
      </div>
    </div>
  </div>
  <figure className="shot wide"><img src="img/crowd.jpg" alt="A full room listening to a talk at a Baku community event" loading="lazy" /><span className="hand">full house</span></figure>
</>),
    R: (<>
  <div className="comm">
    <div className="cm" style={{"--c":"#c9d3ff"} as React.CSSProperties}>
      <h3><i></i>Cursor Community</h3>
      <p>Cursor Hackathon 2.0, the first one held in Baku</p>
      <div className="shots">
        <figure className="shot"><img src="img/cursor-1.jpg" alt="Cursor Hackathon 2.0 opening on stage in Baku" loading="lazy" style={{"objectPosition":"50% 30%"} as React.CSSProperties} /><span className="hand">hello Baku!</span></figure>
        <figure className="shot"><img src="img/cursor-2.jpg" alt="Coffee cup with the Cursor logo" loading="lazy" /><span className="hand">coffee break</span></figure>
      </div>
    </div>
    <div className="cm" style={{"--c":"#9fe86b"} as React.CSSProperties}>
      <h3><i></i>GOUP Alliance</h3>
      <p>TechBrains 2026 · 100+ speakers, 10 tracks</p>
      <a className="li" href="https://www.linkedin.com/posts/firuza-ibrahim_with-100-speakers-and-10-tracks-it-was-activity-7530002581771907072-7JQZ" target="_blank" rel="noopener">
        <img src="img/goup-li.jpg" alt="TechBrains 2026 organizing team on stage" loading="lazy" />
        <span className="lit"><b>Firuza Ibrahimova</b> on LinkedIn
          <span className="lix">“With 100+ speakers and 10 tracks, it was definitely a big event.” Seeing new faces and younger speakers take the stage is my favorite part.</span>
          <span className="lnk">Read the post ↗</span></span>
      </a>
    </div>
  </div>
</>),
  },
  "contact": {
    L: (<>
  <p className="kick">Contact / 05</p>
  <h2>Let’s talk.</h2>
  <p>Open to new senior product design roles in enterprise SaaS, complex workflows and AI.</p>
  <p className="hand" style={{"marginTop":"18px","fontSize":"26px"} as React.CSSProperties}>Firuza ♡</p>
</>),
    R: (<>
  <div className="env">
    <h3>Say hi</h3>
    <div className="row"><span>Email</span><span id="mail">ibrahimova.firuza1@gmail.com</span></div>
    <div className="row"><span>Phone</span><span>+994 50 975 05 99</span></div>
    <a href="https://www.linkedin.com/in/firuza-ibrahimova1/" target="_blank" rel="noopener">LinkedIn <span>↗</span></a>
    <div className="row"><span>Location</span><span>Baku, Azerbaijan · remote</span></div>
    <CopyEmail />
  </div>
</>),
  },
};

export const views = ["cover", "index", "about", "work", "crm", "goals", "field", "sneeky", "research", "process", "community", "contact"] as const;
export const tabOf: Record<string, string> = {"index":"cover","crm":"work","goals":"work","field":"work","sneeky":"work","research":"work"};
