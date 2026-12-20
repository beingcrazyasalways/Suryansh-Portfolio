/* Shiv — 3D companion, playable character & bilingual assistant for
   The Builder's Atlas. Self-contained: Three.js model built from
   primitives, procedural animation, rule-based chat with voice in/out.
   CSP-safe: no inline handlers/styles; all text rendered via textContent. */
(function(){
"use strict";
if(window.__shivBooted)return;window.__shivBooted=true; /* duplicate-render guard: shiv.html loads shiv.js directly AND main.js loader may inject it again — boot once only */
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.matchMedia){try{window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',function(e){reduced=e.matches;_lastSpriteSig='';if(spriteEngine)spriteEngine.setReduced(reduced);});}catch(e){}}
var isMobile=function(){return window.innerWidth<=700;};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){return null;}}

/* ================= i18n ================= */
var DICT={
en:{
 'ui.name':'Shiv','ui.tagline':"Suryansh's virtual self",'ui.chat':'Chat with Shiv','ui.ask':'Ask me anything…','ui.send':'Send',
 'ui.tapToTalk':'Tap Shiv to talk','ui.stageImg':"Shiv, Suryansh's animated virtual self",
 'ui.greet':"Hi! I'm Suryansh — well, Shiv, my virtual self. Ask me anything about my work!",
 'ui.greetSub':"I can talk about my projects, skills and experience — or walk you around the Atlas. Type your question below.",
 'ui.draftRestored':'Draft restored','ui.restoredDivider':'Conversation restored','ui.resendAsk':"That one didn't finish — ask again?",'ui.resendBtn':'Ask again','ui.newChat':'New chat',
 'ui.note':"I'm Shiv — my virtual self, scripted from my verified CV facts. For anything else, talk to the real me on email.",
 'ui.privacy':"Shiv answers in text with gestures. Shiv stores no audio.",
 'ui.voiceOn':'Voice: On','ui.voiceOff':'Voice: Off','ui.modeText':'Chat mode','ui.musicOn':'Background music on','ui.musicOff':'Background music off','ui.music':'Music','ui.modeVoice':'Voice mode','ui.modeHint':'Type your question — Shiv answers in text with gestures.','ui.modeTextNote':'Chat mode: silent, typing only.','ui.voiceHint':'Voice mode is on — tap the mic to speak. Shiv answers in my own recorded voice; questions without a recording get a text answer.','ui.silentTip':'Tip: if you can\u2019t hear Shiv, check your device isn\u2019t on silent.','ui.voiceInputUnsupported':'Voice input isn\u2019t supported in this browser — type your question and Shiv will still answer out loud.','ui.voiceOutputUnsupported':'Spoken answers aren\u2019t available in this browser, so Shiv will reply in text.','ui.audioRetry':'Sound couldn\u2019t start in this browser. Tap retry to enable Shiv\u2019s voice.','ui.retry':'Retry sound','ui.musicTitle':'Background music','ui.mic':'Voice input','ui.listening':'Listening… speak now',
 'ui.micDenied':"I couldn't access the microphone — no problem, typing works just as well.",
 'ui.micUnsupported':"Voice input isn't supported in this browser — typing works just as well.",
 'ui.micError':"I didn't catch that. Try again, or type your question.",
 'ui.thinking':'Shiv is thinking…','ui.collapse':'Minimise Shiv','ui.close':'Hide Shiv','ui.backHome':'Back to portfolio','ui.reopen':'Shiv','ui.openChat':'Chat with Shiv',
 'ui.speaking':'Shiv is speaking…','ui.voiceAuto':'Shiv voice','ui.retryVoice':'Play my voice','ui.askShiv':'Ask Shiv →','ui.expand':'Expand chat','ui.pageTitle':'Shiv AI — the Virtual Suryansh','ui.pageSub':"I'm Shiv — Suryansh's virtual self. Ask me anything.",'ui.backAtlas':'← Back to the Atlas','ui.dragHint':'Drag Shiv anywhere — tap him to chat',
 'ui.hintMove':'Use \u2190 \u2192 or tap a zone to move Shiv. Click Shiv to chat.',
 'ui.hintSwipe':'Tap a zone to send Shiv there. Tap Shiv to chat.',
 'ui.fallback':"That's beyond my reach right now.", /* v8.6.24 (user pivot): unexpected questions get the beyond-reach line + suggestion chips */
 'ui.suggest':'Closest matches:',
 'chip.who':'Who are you?','chip.projects':'Show me projects','chip.hire':'Are you available to hire?','chip.cv':'Download CV','chip.contact':'Contact','chip.soc':"What's the SOC demo?",'chip.why':'Why hire you?','chip.tour':'Give me a tour',
 'act.openDemo':'Open demo','act.toggleTheme':'Switch theme','act.switchLang':'Switch to Japanese','act.github':'GitHub','act.cv':'Download CV','act.whatsapp':'WhatsApp','act.email':'Email','act.linkedin':'LinkedIn','act.goZone':'Take me there','act.certs':'See certificates','act.hire':'Hiring page',
 'tip.basecamp':"Welcome to Basecamp! I'm Shiv. Tap a zone on the map and I'll walk you there — or ask me anything.",
 'tip.story':"Story Ridge: support, security and the web — that's my triangle. The short version is in the cards.",
 'tip.projects':"The Workshops! Ten live demos — tap any Live Demo to play with a real working build.",
 'tip.experience':"Route Log: Kochar Tech by day, WordPress builds by night. 60%+ conversion, 100% CSAT.",
 'tip.trophies':"Trophy Shelf — proof, not promises. The Google Cybersecurity Certificate lives here too.",
 'tip.skills':"The Toolbelt: web, AI automation, SEO/GEO, security, support and marketing tools.",
 'tip.library':"The Library: B.Tech CSE (Cyber Security), LPU 2026, CGPA 7.67 — plus seven certificates.",
 'tip.inspection':"Inspection Post: I audited this very page with my own toolkit — SEO 95, GEO 91. Honest scores inside.",
 'tip.faq':"The Noticeboard answers the common questions. Anything else? Ask me!",
 'tip.finale':"Level complete! The next level is a conversation — CV, WhatsApp and email are right here.",
 'tip.certificates':"The Library annex: every certificate, verifiable. Ask me about any of them.",
 'tip.hire':"Hiring page: my roles, availability and the fastest ways to reach me. Ask me anything.",
 'a.greeting':"Hi! I'm Suryansh — Shiv, my virtual self, guiding you around my Atlas. Ask me about my projects, skills, experience or availability — or tap a zone and I'll walk you there.",
 'a.who':"I'm Suryansh Thakur, a Delhi NCR-based technologist working where front-end development, AI automation, SEO/GEO and cybersecurity meet. By day I work as a Customer Support Executive at Kochar Tech in Gurugram (60%+ conversion in my first month, 100% CSAT); I also build WordPress websites as a self-employed developer. I hold a B.Tech in Computer Science (Cyber Security) from Lovely Professional University, 2026, CGPA 7.67/10.",
 'a.background':"My path: B.Tech CSE (Cyber Security) at LPU (2022–2026) with a front-end web and game development focus; three years leading sales and marketing at LPU's Division of Youth Capital; a year running marketing and the website at Vidyut Technology; self-employed WordPress/web and security development since November 2025; and Customer Support Executive at Kochar Tech since August 2026. That mix is why my projects span AI tools, SEO, social media, CRM and security.",
 'a.education':"I completed my B.Tech in Computer Science and Engineering (Cyber Security) at Lovely Professional University, Jalandhar — 2022 to 2026, CGPA 7.67/10. My interdisciplinary focus was front-end web and game development (coursework included Unity, Blender and Maya; my Atlas Runner demo rebuilds that training as browser 3D in Three.js). Before that: CBSE Class XII Science (2022, 70%) and Class X (2020, 70%) at Greenway Modern School, New Delhi.",
 'a.experience':"Four stops on my Route Log: Customer Support Executive at Kochar Tech, Gurugram (Aug 2026–present) — cloud-based dashboard and CRM queries, 60%+ conversion, 100% CSAT. Self-employed WordPress/web and security developer (Nov 2025–present). Head of Sales & Marketing at LPU's Division of Youth Capital (Aug 2023–May 2026). Marketing & Website Manager at Vidyut Technology (Jun 2024–May 2025). Ask me about any one of them.",
 'a.kochar':"At Kochar Tech (Udyog Vihar, Gurugram) I work as a Customer Support Executive — Cloud Dashboard Support (Phygital) since August 2026, handling cloud-based dashboard and CRM queries. My results: 60%+ conversion in my first month and a 100% CSAT score. My CRM dashboard and AI Support Copilot demos come straight from this work.",
 'a.selfemployed':"Since November 2025 I've run a self-employed practice building WordPress websites with security, speed, SEO and UX baked in — customised themes and plugins, events, forms and blogs. My ten Atlas workshops grew out of these experiments.",
 'a.freelanceRate':"For freelance or client website work I price project by project, not from a fixed rate card — scope, pages, features, timeline and support all change the quote, so I won't invent a number here. Send me the brief on WhatsApp or email and I'll come back with a clear scope and price before any work starts.",
 'a.youthcapital':"From August 2023 to May 2026 I was Head of Sales & Marketing at LPU's Division of Youth Capital — three years leading campaigns, outreach and a team. That's where my sales and marketing instincts (and my CRM/ROI demos) come from.",
 'a.vidyut':"At Vidyut Technology (June 2024–May 2025) I was Marketing & Website Manager — fresh content, SEO basics and a consistent online presence. My first taste of owning a web property end to end.",
 'a.projects':"I built ten live, working demos — every one runs in your browser with sample data: ECHO AI (task assistant), SEO+GEO Audit Toolkit, Phishing Awareness Trainer, Social Media Content Planner, CRM Sales Pipeline, AI Workflow Builder, Campaign ROI Planner, AI Support Copilot, the SOC Log Triage Console and Atlas Runner, a playable endless-runner game. Separate from the demos, my client work includes ASN Finserv — a live 15-page finance and loans website with an EMI calculator, booking flow and admin panel. Ask me about it by name. Ask about any by name, or tap Workshops and I'll walk you there.",
 'a.builds':"I build AI automation, websites and security tooling for small businesses — chatbots and WhatsApp automation, full websites with booking and lead systems, SEO/GEO audits, and SOC-style security tooling. My flagship is Shiv AI itself, plus 13 projects with live demos on this portfolio — the ASN Finserv client website, an SEO·GEO audit toolkit, a SOC log triage console, a CRM pipeline and more. I'm co-founder at Sahavia, where we package all of this for small and medium businesses. My cloud-support proof is public too: AWS and Azure lab blueprints (Terraform and Bicep lab designs, not production cloud), incident-response runbooks, an offline-ready support PWA, an SMB ops console and an AI support kit. Ask me about any of them by name — or tap Workshops and I'll walk you there.",
 'a.cloudProof':"My cloud-support proof is public on GitHub — six builds. AWS Cloud Support Lab: a Terraform three-tier blueprint (VPC, ALB/ASG, private RDS, S3, CloudWatch). Azure Cloud Support Lab: a Bicep managed-service design (App Service, PostgreSQL, Key Vault, managed identity, Log Analytics). Both are honest lab designs, not production cloud accounts. Then Cloud Incident Response Runbooks — a Python classifier plus triage runbooks for DNS, TLS, database, auth, rate-limit, deployment and dependency failures; the Cloud Support Companion App, a mobile-first PWA with draft autosave and an offline queue; the SMB Cloud Ops Console, a full-stack Python/SQLite console with leads API, health checks and CSV export; and the AI Support Automation Kit — intent, sentiment and severity classification with safe reply drafts and human escalation. They sit in the Workshops section under Cloud & Support Proof, and every repo is open to inspect.",
 'a.asn':"ASN Finserv is my client project — a 15-page website I built for a Delhi NCR finance and loans consultancy (founder Neeraj Srivastava). It covers six services (housing, property, personal, business and car loans, plus insurance), with an EMI calculator whose maths I verified, an eligibility checker, apply and consultation-booking flows over WhatsApp, email and Google Meet, and a password-protected admin panel with a lead pipeline and CSV export. I also built its SEO/GEO foundations — structured data, sitemap and honest DSA disclaimers. It is a fast static site with zero third-party requests. The live preview is asn-finserv-website.vercel.app. Honest scope: I describe the build, not client results — the client is reviewing the preview before final launch.",
 'a.demo.echo':"ECHO AI — the Dawn Desk (Workshop No. 1) is my B.Tech capstone: an intelligent work assistant that captures tasks, auto-categorises them by type and effort, suggests what to do next, and builds a time-blocked 'Plan my day' with breaks and overload nudges. Built in vanilla JavaScript with localStorage persistence.",
 'a.demo.seo':"The SEO + GEO Audit Toolkit — the Inspector's Ledger (Workshop No. 2) scores pages for both Google and AI answer engines: 11 SEO checks (title, meta, headings, alt text, links) and 10 GEO checks for AI-answer readiness, plus keyword density, readability and a prioritised fix list. It audited this very site — see the Inspection Post (SEO 95/100, GEO 91/100).",
 'a.demo.phishing':"My Phishing Awareness Trainer — the Case File (Workshop No. 3) shows 10 simulated emails and asks you to click the red flags, with scoring and a category breakdown. It grew out of a real phishing awareness campaign I run for a local business (Jan 2026–present). All fictional, zero credential fields.",
 'a.demo.social':"The Social Media Content Planner — the Sticker Studio (Workshop No. 4) is a weekly content calendar for Instagram, LinkedIn, X and YouTube with a composer that enforces real per-platform character limits, hashtag suggestions, content pillars, best-time hints and export.",
 'a.demo.crm':"The CRM Sales Pipeline Dashboard — the Sales Floor (Workshop No. 5) is a 6-stage Kanban with drag-and-drop lead cards, a weighted revenue forecast, stage conversion stats and a due-today/overdue follow-up panel — modelled on my Kochar Tech CRM work.",
 'a.demo.workflow':"The AI Workflow Automation Builder — the Conveyor Works (Workshop No. 6) chains trigger \u2192 AI step \u2192 action from a step library, with three templates (lead follow-up, ticket triage, content repurposing), a run simulation with timestamped logs, and a time-saved estimator.",
 'a.demo.roi':"The Marketing Campaign ROI Planner — the Trading Desk (Workshop No. 7) plans four channels with leads, revenue and ROAS per channel, break-even insights, ROAS-based budget re-allocation and saved scenarios you can compare.",
 'a.demo.copilot':"The AI Support Copilot — the Night-Shift Console (Workshop No. 8) reads support tickets, detects intent and sentiment with confidence scores and highlighted cues, drafts editable replies, flags escalations and tracks CSAT. Honest note: it's rule-based and on-device — no live AI model — modelled on my Kochar support work.",
 'a.demo.soc':"The SOC Log Triage Console — the Watchtower (Workshop No. 9) simulates a Security Operations Center desk: fictional alerts stream in (brute force, malware, DNS tunnelling), each with transparent rule-based severity scoring and a visible breakdown; you acknowledge, escalate or close them in a triage queue with assignments, filters and MTTR-style stats. All data is fictional — it demonstrates SOC L1 triage workflow, not a specific SIEM product.",
 'a.demo.atlas':"Atlas Runner — the Trail Run (Workshop No. 10) is a 3D endless runner built with Three.js: you run behind a mini-Shiv through foggy mountain trails across three lanes — jump, slide, ride ramps and collect stamps as the trail speeds up, with generative music. Under the hood: a fixed-timestep game loop, gravity physics, collision checks and procedural spawning with fairness rules, plus level and zone progression. It comes from my B.Tech game-development focus (coursework included Unity, Blender and Maya) — this is honest browser 3D, not a Unity build, so it runs right in your browser.",
 'a.demoTech':"I hand-built every demo in vanilla HTML, CSS and JavaScript — no build step, no backend, no live AI calls. They run entirely in your browser with sample data and localStorage persistence. The logic is unit-tested, and each demo states its honest limits on the page.",
 'a.skills':"I work across six toolbelts: Web (HTML5, CSS3, JavaScript, WordPress, Three.js/WebGL, Git/GitHub), AI Automation (prompt engineering, workflow automation, AI-assisted support flows), SEO & GEO (technical and on-page SEO, AI-search readiness, content analysis), Security (Nmap, Wireshark, Metasploit, Kali Linux, incident response, log analysis), Support & CRM (CRM-based support, cloud queries, sales pipelines, CSAT-focused service) and Marketing (social planning, campaign ROI, sales leadership) — plus Python, Java and C++.",
 'a.skills.web':"My web skills: HTML5, CSS3, JavaScript, WordPress (themes/plugins customisation), Three.js/WebGL, responsive UI and Git/GitHub workflows. This site itself is my proof — vanilla code, no build step.",
 'a.skills.ai':"My AI automation skills: prompt engineering, workflow automation design, AI-assisted support flows and ECHO AI. My demos are honest about method — rule-based and simulated where labelled, never fake 'live AI' claims.",
 'a.skills.seo':"SEO & GEO: technical SEO, on-page SEO, AI-search (GEO) readiness, content and readability analysis — audited with my own toolkit, which scored this site SEO 95/100 and GEO 91/100.",
 'a.skills.security':"My security skills: Nmap, Wireshark, Metasploit, Kali Linux, Linux, incident response, log analysis and phishing awareness — backed by my Cyber Security degree specialisation and the Google Cybersecurity Professional Certificate (Jan 2026).",
 'a.skills.support':"My support & CRM skills: cloud dashboard and CRM customer support, cloud query handling, sales pipelines, follow-ups and CSAT-focused service — I hit 60%+ conversion and 100% CSAT at Kochar Tech.",
 'a.skills.marketing':"My marketing skills: social media planning, campaign ROI planning, sales leadership and outreach — I spent three years heading sales and marketing at LPU's Division of Youth Capital, plus a year at Vidyut Technology.",
 'a.certifications':"I hold seven certificates: Google Cybersecurity Professional Certificate (Jan 2026), HubSpot Introduction to Sales, Google Digital Garage (Digital Marketing), WordPress Certified Developer, NPTEL Social Networks, Coursera Data Structures & Algorithms, and CipherSchool C++ with DSA. The Library zone and certificates page list them all.",
 'a.availability':"I can join within 15 days — my notice period is 15 days or less, so I can start by early January 2027. I'm actively looking now.",
 'a.salary':"I'd rather discuss salary on a quick call, so we can align on the role, growth and the full package together. I'm flexible for the right opportunity — shall I connect you with the real me?",
 'a.location':"I'm based in Delhi, India, and I'm looking for roles in Noida, Gurgaon or Delhi — on-site or hybrid. I'm happy to discuss the specifics of any role on a call.",
 'a.workstyle':"I prefer a five-day week; six days is acceptable. Night and rotational shifts are fine for me — support roles taught me that rhythm. Weekend working is fine when the roster needs it. I already commute daily to Udyog Vihar, Gurugram for my current role, so regular office hours and daily on-site attendance work for me. I'm currently on a 15-day-or-less notice period.",
 'a.hiring':"Next steps are simple: download my CV, or message me on WhatsApp/email with the role. I reply fast — support work trains you that way — and I can interview promptly, then join within 15 days of an offer.",
 'a.interview':"I'm available for interviews now and I can join within 15 days of an offer. The fastest way to set one up is WhatsApp or email — buttons below.",
 'a.contact':"Fastest way to reach me: WhatsApp +91-8595843182 or email suryanshthakurwk@gmail.com. I'm also on LinkedIn (linkedin.com/in/suryanshthakur1811) and GitHub (github.com/beingcrazyasalways). I reply the same day.",
 'a.socials':"Connect with me everywhere: Instagram @_.suryanshthakur (professional / job-search) and @shivstaysilent (personal). LinkedIn: linkedin.com/in/suryanshthakur1811. GitHub: github.com/beingcrazyasalways (the Atlas + 10 demo repos). WhatsApp: +91 8595843182. Email: suryanshthakurwk@gmail.com. Portfolio: beingcrazyasalways.github.io/Suryansh-Portfolio. Tap any button below.",
 'chip.connect':'Connect','act.instagramPro':'Instagram (pro)','act.instagramPersonal':'Instagram (personal)','act.portfolio':'Portfolio',
 'a.cv':"Here are both my CVs — the English CV (resume.pdf) and the Japanese 履歴書 (resume-ja.pdf), each one page with all ten live demos linked. I also have tailored versions for SOC, front-end, marketing, support and WordPress roles; email me if you'd like a specific one.",
 'a.why':"Why me? Proof over promises: 60%+ conversion and 100% CSAT in customer-facing cloud dashboard support, a Cyber Security degree (7.67 CGPA) plus Google's Cybersecurity Certificate, ten working demos you can click right now, and three years of sales/marketing leadership. I can build the page, explain the page, and stay calm when the page breaks at 2 a.m.",
 'a.github':"My GitHub is github.com/beingcrazyasalways — the Atlas and all ten workshop demos live there as public repos with live Pages demos.",
 'a.linkedin':"My LinkedIn is linkedin.com/in/suryanshthakur1811 — updated with my Kochar Tech role, all certifications, projects and Open-to-Work for Noida, Gurugram and Delhi.",
 'a.tour':"Let's walk the Atlas: Basecamp (proof numbers) \u2192 Story Ridge \u2192 Workshops (10 demos) \u2192 Route Log (experience) \u2192 Trophy Shelf \u2192 Toolbelt (skills) \u2192 Library (education) \u2192 Inspection Post (self-audit) \u2192 Noticeboard (FAQ). Tap any zone on the map, or say 'take me to Workshops' and I'll walk you there.",
 'a.theme':"The site has two palettes — Midnight Atlas (dark) and Daylight Atlas (light). Use the \u25D0 Theme button in the top bar, press T, or tap below and I'll switch it.",
 'a.language':"This site speaks English and Japanese — use the EN / 日本語 switcher in the top bar. I can switch for you below. (I speak English and Hindi fluently; the Japanese site is for Japanese recruiters.)",
 'a.languages':"I speak English and Hindi fluently. The website is also available in Japanese for Japanese recruiters — tap \u65E5\u672C\u8A9E in the top bar.",
 'a.game':"The Atlas is a game: click map zones to discover them, collect VISITED stamps on workshops, and unlock badges as you explore. And yes — I walk with you. Workshop No. 10, Atlas Runner, is a playable endless-runner game built from my game-development focus. There's also a hidden easter egg on my photo… triple-click it.",
 'a.inspection':"At the Inspection Post I audited this page with my own SEO+GEO toolkit method: SEO 95/100 and GEO 91/100, with honest deductions (portrait is JPG not WebP; no speakable markup). Every row is verifiable in the page source.",
 'a.debate':"Fun fact: I'm a zonal debate champion who advanced to district level (2020–2022), debating in Hindi and English. Years of listening first and pitching second — useful in support, sales and interviews alike.",
 'a.hobbies':"My world outside work is mostly building: debating (zonal champion), web and AI-automation experiments like ECHO AI, and game development — it was an interdisciplinary focus of my degree. For anything more personal, ask the real me directly — email below.",
 'a.private':"That's outside what I can share here — I'm scripted from my verified professional facts. Email the real me directly and I'll happily answer.",
 'a.thanks':"Anytime! Anything else — projects, skills, availability — just ask.",
 'a.bye':"See you on the trail! If you'd like to talk to the real me, WhatsApp and email are one tap away.",
 'a.linkFollow':"Here's that one:",
 'a.navDone':"On our way — watch me walk!",
 'chip.hiring':'Hiring?','act.call':'Call me','act.screening':'Start screening chat','act.sendWa':'Send summary on WhatsApp','act.sendMail':'Email summary','act.skip':'Skip','act.done':'Finish','act.yes':'Yes','act.no':'No',
 'h.ask':'Quick question — are you hiring right now?',
 'h.yesOffer':"Great — I'm actively looking. I'm up for a telephonic conversation right now. You can (a) do a quick screening chat with me here — I'll answer as myself and prepare a summary for the real me, or (b) reach the real master of this game directly.",
 'h.noClose':"No problem at all! Feel free to explore my Atlas — the demos are the fun part. And if a role opens up later, my CV is one tap away.",
 'h.s1':"Let's do a quick screening chat. First — what's your name? (You can skip any question.)",
 'h.s2':'Nice to meet you{name}. Which company are you hiring for?',
 'h.s3':'And what role are you hiring for?',
 'h.s4':'Where is the role based — Noida, Gurgaon, Delhi, or remote/hybrid?',
 'h.s5':'What budget range do you have in mind? (Optional — I am flexible; best aligned on a quick call.)',
 'h.s6':'Last one: what\'s your timeline for filling the role?',
 'h.fit':'Quick fit check from my guidebook: I can join within 15 days, I am Delhi NCR based (Noida/Gurgaon/Delhi), salary is best aligned on a call, and I am fine with 5-day weeks (6 acceptable) and night/rotational shifts. Ask me anything about my fit for your role.',
 'h.summaryTitle':'Screening summary for me',
 'h.summaryNote':"I'm Shiv, my virtual self. This summary goes to the real me only if you tap send — nothing is stored or sent automatically.",
 'h.summaryReady':'Here\'s the summary. Send it to the real me with one tap:',
 'h.mockIntro':'Mock telephonic interview mode! Ask me interview questions and I\'ll answer as myself. Try: Tell me about yourself · Your strengths? · Why should we hire you? · Notice period? · Salary expectations? · Walk me through a project.',
 'h.mockPrefix':'',
 'h.name':'Name','h.company':'Company','h.role':'Role','h.location':'Location','h.budget':'Budget','h.timeline':'Timeline','h.skipped':'(skipped)',
 'h.summaryHead':'Hi Suryansh! Shiv (your virtual self on the portfolio) did a screening chat with me. Summary:',
 'h.summaryFoot':'Sent from the Builder\'s Atlas portfolio.',
 'a.roles':"I'm looking for cloud support and cloud dashboard support roles first (including Cloud Architect Associate-track roles), plus front-end and web development, AI automation, SEO/GEO, social and campaign marketing, cybersecurity and technical support roles — in Noida, Gurgaon or Delhi, on-site or hybrid. Five-day weeks preferred (six acceptable), night and rotational shifts fine, and I can join within 15 days.",
 'a.achievements':"My proof points: 60%+ conversion and 100% CSAT in my first month at Kochar Tech; ten live products you can click right now, including a 3D runner game; the Google Cybersecurity Professional Certificate plus six more certificates; three years as Head of Sales & Marketing at LPU; a zonal debate championship; and this bilingual portfolio with an animated voice assistant — me, Shiv. Want the story behind any of them?",
 'a.personality':"I work patiently, clearly and fast — my rule is fewer assumptions, clearer words, faster paths to done. Debating taught me to listen first and pitch second, which serves me in support, sales and interviews alike. And I build: if proof is missing, I make the demo.",
 'a.startup':"Alongside my job search I'm building an AI automation and growth agency for small businesses in Delhi NCR with my co-founder Rudra Singh — he leads sales and clients, I own the tech stack: chatbots, automation, workflows and websites. We start with a sharp wedge (AI automation + growth systems) and validate with real clients first. It makes me a stronger hire, not a distracted one — I think like an owner.",
 'a.future':"My direction: grow into product-minded AI and front-end roles where support insight meets building. I learn continuously — certificates, demos, and shipping real things. Long term, I want to build products and automation that small businesses actually rely on.",
 'a.japanese':"This site speaks English and Japanese, with a full Japanese 履歴書 — I built it for Japanese recruiters. I speak English and Hindi fluently; the Japanese here is my site's second language, and my demos all switch too.",
 'a.whyShiv':"Shiv is my pet name — Suryansh is my full name. Same person! I'm my virtual self here so you can ask me anything, anytime — and the real me is one tap away on WhatsApp or email.",
 'a.virtual':"I'm Shiv — my virtual self, scripted from my verified CV facts. I answer as myself, in my own words, from my real record. Anything beyond my guidebook, the real me answers on email or WhatsApp — same day.",
 'a.workmode':"Right now I work on-site in Gurugram (Udyog Vihar) and I'm based in Delhi, India. For my next role I'm open to on-site or hybrid in Noida, Gurgaon or Delhi; remote is something I'm open to discussing for the right role — let's talk specifics on a call.",
 'a.response':"I reply the same day on WhatsApp and email — support work trained me that way. Interviews: I'm available now, and I can join within 15 days of an offer.",
 'a.relocation':"I'm based in Delhi, India, and work across Delhi NCR — Noida, Gurgaon and Delhi are all home turf for me. My search is focused on NCR roles; for anything beyond that, let's discuss the specifics on a call.",
 'a.securityProjects':"My security builds: a phishing awareness campaign for a local business plus the trainer demo built from it; a ransomware simulation analysed with Wireshark and Sysinternals during my degree; and the SOC Log Triage Console demo — fictional alerts with transparent severity scoring that shows my L1 triage workflow. Honest scope: degree specialisation + Google Cybersecurity Certificate, not a specific SIEM product claim.",
 'a.tools':"My everyday tools: my code editor and Git/GitHub for building; WordPress for client sites; Nmap, Wireshark, Metasploit and Kali Linux for security; CRM systems from my Kochar Tech floor; Three.js for browser 3D like the runner game; and prompt-engineering workflows for AI automation. Ask about any category for depth.",
 'a.strengths':"My strengths: I convert and keep customers happy (60%+ conversion, 100% CSAT), I build proof instead of promises (ten live demos), I communicate clearly under pressure (debate champion, support floor), and I learn fast across tech and business. My growth edge: I'm early-career — which means hungry, coachable and shipping weekly.",
 'a.badge':"Badge unlocked! Nice exploring.",
 'act.cvEn':'CV (English)','act.cvJa':'履歴書（日本語）','chip.runner':'Play the game',
 'a.voiceHelp':"Voice is paused — type your question and I'll answer in text with gestures.",
 "a.pitch60":"I'm Suryansh Thakur — a Delhi NCR technologist who builds proof. B.Tech in Cyber Security from LPU (2026), Customer Support Executive at Kochar Tech with 60%+ conversion and 100% CSAT, and a self-employed web developer. I've shipped ten live products you can click right now — AI tools, a CRM dashboard, a SOC triage console, even a 3D game. I can build the page, explain the page, and stay calm when it breaks. I'm looking for my next role in Noida, Gurgaon or Delhi, and I can join within 15 days.",
 "a.whyChange":"I'm proud of my Kochar Tech results — 60%+ conversion and 100% CSAT — but I want to grow toward building: front-end, AI automation and security work where my demos already point. Support taught me customers; now I want a role that uses both halves of me — the builder and the people person. That's the honest reason I'm looking.",
 "a.weakness":"Honestly? I'm early-career, so my production-scale depth is still growing — I haven't yet run systems serving millions. I close that gap the way I built this portfolio: small real projects, shipped weekly, with honest limits stated. My ten demos are my homework made public. I'm coachable, and I learn in the open.",
 "a.yearsExperience":"Let me total it honestly: three years leading sales and marketing at LPU's Division of Youth Capital (2023–2026), one year as Marketing & Website Manager at Vidyut Technology, self-employed web and security development since November 2025, and Customer Support Executive at Kochar Tech since August 2026 — alongside my B.Tech, completed in 2026. So I'm early-career in formal tech titles, but not a fresher to work, teams or customers.",
 "a.roleFitSoc":"For SOC L1, my fit is: a Cyber Security degree specialisation, the Google Cybersecurity Professional Certificate, hands-on Nmap, Wireshark, Metasploit and Kali Linux, log analysis and incident-response grounding — plus my SOC Log Triage Console demo, which shows my actual triage workflow: acknowledge, escalate, close, with transparent severity scoring. Honest scope: I bring L1 workflow and analysis skills, not a specific SIEM product claim — I'll learn your stack fast.",
 "a.roleFitFrontend":"For front-end: HTML5, CSS3 and JavaScript are my daily tools — this entire portfolio and all ten demos are hand-built vanilla code with responsive UI, no build step. ECHO AI, my B.Tech capstone, shows state, categorisation and planning logic; Atlas Runner shows Three.js 3D. I care about the unglamorous parts too: accessibility, performance and honest error states. Open any demo and inspect the code — it's all public.",
 "a.roleFitWordpress":"For WordPress: I've run a self-employed WordPress practice since November 2025 — building sites with security, speed, SEO and UX baked in, customising themes and plugins, handling forms, events and blogs. My SEO+GEO Audit Toolkit shows how I think about site quality. Honest scope: theme and plugin customisation is my proven lane; I'll be straight with you about anything beyond it and learn it fast.",
 "a.roleFitSupport":"Support is where my numbers live: Customer Support Executive at Kochar Tech handling cloud-based dashboard and CRM queries, 60%+ conversion in my first month and 100% CSAT. My AI Support Copilot and CRM Pipeline demos are modelled directly on that floor — intent detection, escalation flags, follow-up discipline. I stay calm, explain clearly, and close the loop. Night and rotational shifts are fine.",
 "a.roleFitSales":"For sales and business development: three years as Head of Sales & Marketing at LPU's Division of Youth Capital, a year running marketing and the website at Vidyut Technology, and 60%+ conversion on the Kochar support floor. I built a CRM pipeline dashboard and a campaign ROI planner from that experience. I listen first, pitch second — debating trained me — and I follow up until it closes.",
 "a.toolReact":"Straight answer: react, Next.js and Node.js aren't in my proven toolkit yet — I won't pretend otherwise. What I prove daily is vanilla JavaScript: state, DOM, storage and game loops across ten live products, all public on GitHub. Frameworks are syntax on top of those fundamentals, and I'm actively building toward them. Judge me on the working code first.",
 "a.toolElementor":"Honest answer: elementor and WooCommerce aren't tools I've shipped client work in, so I won't claim them. My proven WordPress lane is theme and plugin customisation with security, speed and SEO — real sites since November 2025. Page builders are quick to pick up with that base, and I'll tell you exactly where I stand in our first call.",
 "a.toolSiem":"Honest scope: not a specific SIEM product I've operated in production (like wazuh or splunk) — I won't claim I have. What I bring is the L1 workflow underneath the tools — log analysis, severity triage, escalation judgement — demonstrated in my SOC Log Triage Console, plus Nmap, Wireshark and incident-response grounding from my Cyber Security degree. Give me your stack and I'll be productive on the workflow from week one.",
 "a.toolCloud":"Straight with you: production cloud operations aren't my proven ground yet — but my cloud-support proof is public now. I've built AWS and Azure lab blueprints (a Terraform three-tier design and a Bicep managed-service design — labs, not production accounts), cloud incident-response runbooks with a Python classifier, an offline-ready support PWA and a full-stack ops console, all open on GitHub. Docker, Kubernetes and production databases are still outside my proven toolkit. My proven ground stays front-end and WordPress builds, CRM-based support and cloud queries on the Kochar floor, security tooling, and shipping browser products end to end — now with cloud labs you can inspect.",
 "a.japaneseAbility":"Honest answer: I speak English and Hindi fluently; Japanese is not yet a language I converse in, and I hold no JLPT level. What I did do is build this entire site and my 履歴書 in Japanese for Japanese recruiters — every demo switches too. I'm keen to work with Japanese teams in English while I keep learning the language. The Japanese CV is one tap below.",
 "a.currentSalary":"I'd rather align on my current package and expectations together on a quick call, alongside the role and growth on offer — numbers without context mislead both sides. What I can promise: I'm flexible for the right opportunity and I'll be straightforward once we talk. Shall I connect you with the real me?",
 "a.salaryRange":"Here's a fair way to handle it: share your budget range for the role, and I'll confirm honestly on a quick call whether we align — no games, no wasted rounds. I'm flexible for the right role and growth, and I can join within 15 days, which keeps your timeline short too.",
 "a.offersInHand":"I'm actively interviewing, and my focus is finding the right fit rather than collecting offers. The practical point for you: I can interview promptly and join within 15 days of an offer, so if we align, we can move fast. Let's talk about your role specifically.",
 "a.commute":"I'm based in Delhi, India, and already work across Delhi NCR — my current role is in Gurugram's Udyog Vihar, so the Noida–Gurgaon–Delhi triangle is my daily turf. Daily on-site commute to any of the three works for me.",
 "a.relocationBeyond":"My search is focused on Delhi NCR — Noida, Gurgaon and Delhi are home turf. For an exceptional role beyond NCR, I'm open to discussing the specifics honestly on a call rather than promising blindly here. Tell me about the role and let's see if it fits.",
 "a.noticeDetail":"My notice period is 15 days or less, so I can join within 15 days of an offer — by early January 2027 at the latest. I'll confirm my exact last working day with you directly once we talk, so your planning is based on a firm date, not a guess.",
 "a.interviewTiming":"I'm available for interviews now — telephonic first rounds work well, and I can adjust to your panel's schedule this week. The fastest way to lock a slot is WhatsApp or email; I reply the same day. Buttons below.",
 "a.projectWalkthrough":"Start with ECHO AI, my B.Tech capstone: it captures tasks, auto-categorises them by type and effort, suggests what to do next, and builds a time-blocked day plan with breaks and overload nudges — vanilla JavaScript with localStorage persistence. For security flavour, my SOC Log Triage Console streams fictional alerts with transparent severity scoring through an acknowledge–escalate–close queue. Both run live in your browser; open one and I'll walk you through the decisions behind it.",
 "a.teamwork":"Three examples: I led a sales and marketing team for three years at LPU, so briefs, deadlines and disagreements are familiar ground. On the Kochar support floor I handle frustrated customers daily — 100% CSAT says how that goes. And debating taught me to listen first and pitch second. Under pressure I get clearer, not louder.",
 "a.learning":"Right now I'm deepening the same triangle my demos show — front-end craft, AI automation and security — by shipping small real products weekly and studying toward production-scale depth. This portfolio is the evidence trail: ten demos, each with its honest limits stated. I learn by building, then I show the work.",
 "a.references":"References are available on request once we've had a first conversation and there's mutual interest — I'll share them promptly at that stage so my referees' time is respected. My certificates and project code are public right now if you'd like to verify first.",
 "a.workAuth":"I live in India (Delhi NCR) and can share my documents at the offer stage through your normal verification process. If your process needs anything specific earlier, tell me on a call and I'll arrange it.",
 "a.demoHow":"Every demo follows the same honest recipe: vanilla HTML, CSS and JavaScript, no build step, sample data, localStorage persistence, and unit-tested logic. The hardest parts were the invisible ones — fairness rules so the game never spawns an impossible wall, severity scoring you can actually audit, and character limits that match the real platforms. Each demo states its limits on the page; the code is public if you want the deep dive.",
},
ja:{
 'ui.name':'シヴ','ui.tagline':'スーリヤンシュのガイド','ui.chat':'シヴと話す','ui.ask':'何でも聞いてください…','ui.send':'送信',
 'ui.tapToTalk':'シヴをタップして話そう','ui.stageImg':'スーリヤンシュのバーチャル版、シヴ',
 'ui.greet':'こんにちは！スーリヤンシュです——シヴ、私のバーチャルな分身です。私の仕事について何でも聞いてください！',
 'ui.greetSub':'プロジェクト、スキル、職務経験についてお答えできます。アトラスの案内もお任せください。下に入力してください。',
 'ui.draftRestored':'下書きを復元しました','ui.restoredDivider':'会話を復元しました','ui.resendAsk':'前回の質問が完了しませんでした。もう一度聞きますか？','ui.resendBtn':'もう一度聞く','ui.newChat':'新しいチャット',
 'ui.note':"私はシヴ、私のバーチャルな分身で、確認済みのCV情報に基づいて作られています。その他のご質問はメールでどうぞ。",
 'ui.privacy':"テキストとジェスチャーでお答えします。シヴは音声を保存しません。",
 'ui.voiceOn':'音声：オン','ui.voiceOff':'音声：オフ','ui.modeText':'チャットモード','ui.musicOn':'BGM オン','ui.musicOff':'BGM オフ','ui.music':'音楽','ui.modeVoice':'音声モード','ui.modeHint':'質問を入力してください。シヴはテキストとジェスチャーで答えます。','ui.modeTextNote':'チャットモード：無音、入力のみです。','ui.voiceHint':'音声モードがオンです。マイクをタップして話してください。日本語ではテキストでお答えします。','ui.silentTip':'ヒント：シヴの声が聞こえない場合は、端末が消音になっていないか確認してください。','ui.voiceInputUnsupported':'このブラウザでは音声入力に対応していません。質問を入力してください。テキストでお答えします。','ui.voiceOutputUnsupported':'このブラウザでは音声での回答に対応していないため、シヴはテキストでお答えします。','ui.audioRetry':'このブラウザで音声を開始できませんでした。再試行をタップしてシヴの声を有効にしてください。','ui.retry':'音声を再試行','ui.musicTitle':'BGM','ui.mic':'音声入力','ui.listening':'聞き取り中…話してください',
 'ui.micDenied':'マイクにアクセスできませんでした。入力でのご質問でも問題ありません。',
 'ui.micUnsupported':'このブラウザでは音声入力に対応していません。入力でのご質問でも問題ありません。',
 'ui.micError':'うまく聞き取れませんでした。もう一度お試しいただくか、入力でご質問ください。',
 'ui.thinking':'シヴが考え中…','ui.collapse':'シヴを小さくする','ui.close':'シヴを隠す','ui.backHome':'ポートフォリオに戻る','ui.reopen':'シヴ','ui.openChat':'シヴと話す',
 'ui.speaking':'シヴが話しています…','ui.voiceAuto':'シヴの声','ui.retryVoice':'声を再生','ui.askShiv':'シヴに聞く →','ui.expand':'チャットを広げる','ui.pageTitle':'Shiv AI — バーチャル・スーリヤンシュ','ui.pageSub':'スーリヤンシュについて何でも聞いてください','ui.backAtlas':'← アトラスへ戻る','ui.dragHint':'シヴはドラッグで移動できます。タップで会話',
 'ui.hintMove':'\u2190 \u2192 キー、またはゾーンをタップしてシヴを移動できます。シヴをクリックすると会話できます。',
 'ui.hintSwipe':'ゾーンをタップするとシヴが移動します。シヴをタップすると会話できます。',
 'ui.fallback':'それは今の私の範囲を超えています。', /* v8.6.24 (user pivot): JA beyond-reach line */
 'ui.suggest':'近い候補：',
 'chip.who':'スーリヤンシュとは？','chip.projects':'プロジェクトを見せて','chip.hire':'採用可能ですか？','chip.cv':'CVをダウンロード','chip.contact':'お問い合わせ','chip.soc':'SOCデモとは？','chip.why':'採用する理由は？','chip.tour':'案内して',
 'act.openDemo':'ライブデモ','act.toggleTheme':'テーマを切り替える','act.switchLang':'Switch to English','act.github':'GitHub','act.cv':'CVをダウンロード','act.whatsapp':'WhatsApp','act.email':'メール','act.linkedin':'LinkedIn','act.goZone':'そこへ行く','act.certs':'資格を見る','act.hire':'採用ページ',
 'tip.basecamp':'ベースキャンプへようこそ！シヴです。マップのゾーンをタップするとご案内します。何でも聞いてください。',
 'tip.story':'ストーリー・リッジ：サポート、セキュリティ、ウェブ——スーリヤンシュの三角形です。',
 'tip.projects':'ワークショップです！10のライブデモがあります。ライブデモをタップして実際に触ってみてください。',
 'tip.experience':'ルート・ログ：日中はKochar Tech、夜はWordPress制作。コンバージョン率60%以上、CSAT 100%です。',
 'tip.trophies':'トロフィー棚——約束ではなく実績です。Googleサイバーセキュリティ資格もこちらにあります。',
 'tip.skills':'ツールベルト：ウェブ、AI自動化、SEO/GEO、セキュリティ、サポート、マーケティングのツール群です。',
 'tip.library':'図書室：LPUでコンピュータサイエンス（サイバーセキュリティ）の学士号、2026年、CGPA 7.67。資格は7つあります。',
 'tip.inspection':'検査ポスト：スーリヤンシュが自分のツールキットでこのページを監査しました——SEO 95、GEO 91。正直なスコアです。',
 'tip.faq':'掲示板ではよくある質問にお答えしています。その他は私に聞いてください！',
 'tip.finale':'レベルクリア！次のレベルは会話です。CV、WhatsApp、メールはこちらからどうぞ。',
 'tip.certificates':'図書室別館：すべての資格を確認できます。どれについても聞いてください。',
 'tip.hire':'採用ページ：希望職種、入社可能時期、連絡方法をまとめています。何でも聞いてください。',
 'a.greeting':'こんにちは！アトラスをご案内するシヴです。プロジェクト、スキル、職務経験、入社可能時期について聞いてください。ゾーンをタップすれば歩いてご案内します。',
 'a.who':'私はスーリヤンシュ・タークル、デリーNCRを拠点にフロントエンド開発、AI自動化、SEO/GEO、サイバーセキュリティの交わる領域で活動するテクノロジストです。日中はグルグラムのKochar Techでカスタマーサポート（クラウドダッシュボード／CRM対応）を担当し（初月コンバージョン率60%以上、CSAT 100%）、WordPressウェブサイトの制作も自営で行っています。Lovely Professional Universityでコンピュータサイエンス（サイバーセキュリティ）の学士号を2026年に取得し、CGPAは7.67/10です。',
 'a.background':'経歴：LPUでコンピュータサイエンス（サイバーセキュリティ）の学士号（2022〜2026年、フロントエンドウェブとゲーム開発を重点分野として履修）。LPUのDivision of Youth Capitalで3年間営業・マーケティングを率い、Vidyut Technologyで1年間マーケティングとウェブサイトを担当。2025年11月からは自営でWordPress／ウェブ・セキュリティ開発を行い、2026年8月からはKochar Techでカスタマーサポート担当（クラウドダッシュボード／CRM対応）を務めています。この多様な経験が、AIツール、SEO、SNS、CRM、セキュリティにわたるプロジェクトにつながっています。',
 'a.education':"Lovely Professional University（ジャランダル）でコンピュータサイエンス（サイバーセキュリティ）の学士号を2022〜2026年に取得し、CGPAは7.67/10です。重点分野はフロントエンドウェブ開発とゲーム開発です（履修内容にはUnity、Blender、Mayaを含み、Atlas Runnerデモはその学びを活かしたThree.js製ブラウザ3Dです）。それ以前は、ニューデリーのGreenway Modern SchoolでCBSE第12学年・理系（2022年、70%）と第10学年（2020年、70%）を修了しています。",
 'a.experience':'ルート・ログの4つの停留所：Kochar Tech（グルグラム）のカスタマーサポート担当（2026年8月〜現在）——クラウドダッシュボードとCRMに関する問い合わせ対応、コンバージョン率60%以上、CSAT 100%。自営のWordPress／ウェブ・セキュリティ開発者（2025年11月〜現在）。LPUのDivision of Youth Capitalで営業・マーケティング責任者（2023年8月〜2026年5月）。Vidyut Technologyでマーケティング・ウェブサイト担当（2024年6月〜2025年5月）。どれについても聞いてください。',
 'a.kochar':'Kochar Tech（グルグラム、Udyog Vihar）では2026年8月からクラウドダッシュボードサポート（Phygital）でカスタマーサポート担当を務め、クラウドダッシュボードとCRMに関する問い合わせに対応しています。実績は初月コンバージョン率60%以上、CSAT 100%です。CRMダッシュボードとAIサポートコパイロットのデモはこの実務から生まれました。',
 'a.selfemployed':'2025年11月からは自営で、セキュリティ、速度、SEO、UXを組み込んだWordPressウェブサイトを制作しています。テーマやプラグインのカスタマイズ、イベント、フォーム、ブログに対応します。10のアトラス・ワークショップはこれらの実験から生まれました。',
 'a.freelanceRate':'フリーランスやクライアント向けのウェブサイト制作は、固定の料金表ではなくプロジェクトごとに見積もりします。範囲、ページ数、機能、納期、サポート内容で価格が変わるため、ここで数字をでっち上げることはしません。要件をWhatsAppまたはメールで送っていただければ、作業開始前に明確な範囲と価格をご提示します。',
 'a.youthcapital':'2023年8月から2026年5月まで、LPUの学生団体Division of Youth Capitalで営業・マーケティング責任者を務め、3年間キャンペーン、アウトリーチ、チーム運営を率いました。営業とマーケティングの感覚（そしてCRM／ROIデモの原点）はここで培われました。',
 'a.vidyut':'Vidyut Technology（2024年6月〜2025年5月）ではマーケティング・ウェブサイト担当として、コンテンツ更新、SEOの基礎、オンラインでの一貫した発信を担いました。ウェブ資産を最初から最後まで任された初めての経験です。',
 'a.projects':'10の実際に動作するデモがあります。すべてブラウザ内でサンプルデータを使って動きます：ECHO AI（タスクアシスタント）、SEO+GEO監査ツールキット、フィッシング対策トレーナー、SNSコンテンツプランナー、CRM営業パイプライン、AIワークフロービルダー、キャンペーンROIプランナー、AIサポートコパイロット、SOCログトリアージコンソール、そしてプレイ可能なエンドレスランナーゲーム「Atlas Runner」です。デモとは別に、クライアント案件としてASN Finserv（EMI計算機、予約、管理画面を備えた15ページの金融・融資Webサイト）も公開しています。名前で聞いてください。名前で聞いていただくか、ワークショップへご案内します。',
 'a.builds':'私は中小企業向けに、AI自動化、ウェブサイト、セキュリティツールを構築しています。チャットボットやWhatsApp自動化、予約・リード管理機能を備えた本格的なウェブサイト、SEO/GEO監査、そしてSOC形式のセキュリティツールです。代表作はShiv AIそのもので、このポートフォリオにはライブデモのある13のプロジェクトがあります——クライアント案件のASN Finservウェブサイト、SEO・GEO監査ツールキット、SOCログトリアージコンソール、CRMパイプラインなどです。私はSahaviaの共同創業者で、中小企業向けにこれらすべてをパッケージとして提供しています。クラウドサポートの証明も公開しています。AWSとAzureのラボ設計図（TerraformとBicepによるラボ設計で、本番クラウドではありません）、インシデント対応ランブック、オフライン対応サポートPWA、SMB運用コンソール、AIサポートキットです。名前で聞いてください。ワークショップへご案内します。',
 'a.cloudProof':'私のクラウドサポートの証明はGitHubに公開されています。6つの制作物です。AWSクラウドサポート・ラボ：Terraform三層設計図（VPC、ALB/ASG、プライベートRDS、S3、CloudWatch）。Azureクラウドサポート・ラボ：Bicepマネージドサービス設計（App Service、PostgreSQL、Key Vault、マネージドID、Log Analytics）。どちらも本番クラウドアカウントではなく、正直なラボ設計です。次にクラウド・インシデント対応ランブック：DNS、TLS、データベース、認証、レート制限、デプロイ、依存関係の障害向けPython分類器とトリアージ手順書。クラウドサポート・コンパニオンアプリ：下書き自動保存とオフラインキューを備えたモバイルファーストPWA。SMBクラウド運用コンソール：リードAPI、ヘルスチェック、CSVエクスポート付きのフルスタックPython/SQLiteコンソール。そしてAIサポート自動化キット：意図・感情・深刻度の分類と、安全な返信案、人的エスカレーションです。ワークショップの「クラウド＆サポートの証明」にあり、すべてのリポジトリを検査できます。',
 'a.asn':'ASN Finservは私のクライアント案件です。デリーNCRの金融・融資コンサルタント（創業者Neeraj Srivastava氏）向けに構築した15ページのWebサイトです。住宅・不動産担保・個人・事業・自動車ローンと保険の6サービスを扱い、計算を検証したEMI計算機、適格性チェック、WhatsApp・メール・Google Meetによる申込・相談予約、リードパイプラインとCSV出力付きのパスワード保護管理画面を備えています。構造化データやサイトマップ、正直なDSA免責表示を含むSEO/GEO基盤も構築しました。サードパーティ通信のない高速な静的サイトです。ライブプレビューは asn-finserv-website.vercel.app です。正直にお伝えすると、これは制作物の説明でクライアントの成果を主張するものではありません。現在クライアントがプレビューを確認中です。',
 'a.demo.echo':'ECHO AI（夜明けのデスク、ワークショップ No. 1）は卒業制作のインテリジェント・ワークアシスタントです。タスクを取り込み、種類と工数で自動分類し、次にやることを提案し、休憩と過負荷への配慮を含む「1日の計画」を時間ブロックで作成します。バニラJavaScript製で、localStorageに保存されます。',
 'a.demo.seo':'SEO + GEO監査ツールキット（検査官の台帳、ワークショップ No. 2）は、GoogleとAI回答エンジンの両方に対してページを採点します。SEOチェック11項目（タイトル、メタ、見出し、代替テキスト、リンク）とGEOチェック10項目（AI回答への適合性）に加え、キーワード密度、読みやすさ、優先順位付き改善リストを提供します。このサイト自体も監査済みです——検査ポストをご覧ください（SEO 95/100、GEO 91/100）。',
 'a.demo.phishing':'フィッシング対策トレーナー（事件ファイル、ワークショップ No. 3）は10通の架空メールを表示し、危険信号をクリックして見分ける形式で、スコアとカテゴリ別内訳が表示されます。地元企業向けに実施している実際のフィッシング対策キャンペーン（2026年1月〜現在）から生まれました。すべて架空で、認証情報の入力欄はありません。',
 'a.demo.social':'SNSコンテンツプランナー（ステッカースタジオ、ワークショップ No. 4）は、Instagram、LinkedIn、X、YouTube向けの週間コンテンツカレンダーです。各プラットフォームの文字数制限を実際に適用する投稿作成機能、ハッシュタグ提案、コンテンツピラー、最適な投稿時間のヒント、エクスポートを備えています。',
 'a.demo.crm':'CRM営業パイプラインダッシュボード（営業フロア、ワークショップ No. 5）は6段階のカンバンで、リードカードのドラッグ＆ドロップ、加重売上予測、段階別コンバージョン、期限・期限超過フォローアップパネルを備えています。Kochar TechでのCRM業務をモデルにしています。',
 'a.demo.workflow':'AIワークフロー自動化ビルダー（コンベア工房、ワークショップ No. 6）は、ステップライブラリからトリガー→AIステップ→アクションを連結します。3つのテンプレート（リードフォローアップ、チケットトリアージ、コンテンツ再利用）、タイムスタンプ付きログのシミュレーション実行、時間削減の見積もりを備えています。',
 'a.demo.roi':'マーケティングキャンペーンROIプランナー（トレーディングデスク、ワークショップ No. 7）は4チャネルについてリード、売上、ROASを計画し、損益分岐点の分析、ROASに基づく予算再配分、比較可能な保存シナリオを提供します。',
 'a.demo.copilot':'AIサポートコパイロット（夜勤コンソール、ワークショップ No. 8）はサポートチケットを読み取り、信頼度と根拠のハイライト付きで意図と感情を検出し、編集可能な返信下書きを作成し、エスカレーションをフラグし、CSATを追跡します。正直にお伝えすると、これはルールベースで端末内処理のもので、実際のAIモデルは使っていません。Kochar Techでのサポート業務をモデルにしています。',
 'a.demo.soc':'SOCログトリアージコンソール（見張り台、ワークショップ No. 9）は、セキュリティオペレーションセンターのデスクをシミュレーションします。架空のアラート（ブルートフォース、マルウェア、DNSトンネリング）が流れ、各アラートには内訳が見えるルールベースの重要度スコアが付きます。トリアージキューで確認済み→エスカレーション→クローズを行い、割り当て、フィルター、MTTR形式の統計も備えています。データはすべて架空で、特定のSIEM製品ではなくSOC L1のトリアージ業務を示すものです。',
 'a.demo.atlas':"Atlas Runner（トレイルラン、ワークショップ No. 10）はThree.js製の3Dエンドレスランナーです。霧のかかった山道を3レーンで走り、ジャンプ、スライド、ランプ、スタンプ収集を楽しめます。内部では固定タイムステップのゲームループ、重力物理、衝突判定、公平性ルール付きの手続き的生成を備えています。学士課程のゲーム開発の重点分野（Unity、Blender、Mayaを含む履修）から生まれた、ブラウザで動く正直な3Dです。",
 'a.demoTech':'すべてのデモはバニラHTML、CSS、JavaScriptで手作りされています。ビルド工程もバックエンドも実際のAI呼び出しもありません。ブラウザ内でサンプルデータを使って動作し、localStorageに保存されます。ロジックは単体テスト済みで、各デモには正直な限界が明記されています。',
 'a.skills':"6つのツールベルトがあります。ウェブ（HTML5、CSS3、JavaScript、WordPress、Three.js/WebGL、Git/GitHub）、AI自動化（プロンプトエンジニアリング、ワークフロー自動化、AI支援サポートフロー）、SEO & GEO（テクニカルSEO、オンページSEO、AI検索への適合、コンテンツ分析）、セキュリティ（Nmap、Wireshark、Metasploit、Kali Linux、インシデント対応、ログ分析）、サポート＆CRM（CRMベースのサポート、クラウド問い合わせ対応、営業パイプライン、CSAT重視のサービス）、マーケティング（SNS企画、キャンペーンROI、営業リーダーシップ）。加えてPython、Java、C++も扱えます。",
 'a.skills.web':"ウェブ：HTML5、CSS3、JavaScript、WordPress（テーマ／プラグインのカスタマイズ）、Three.js/WebGL、レスポンシブUI、Git/GitHubワークフロー。このサイト自体がその証拠です——ビルド工程なしのバニラコードです。",
 'a.skills.ai':'AI自動化：プロンプトエンジニアリング、ワークフロー自動化の設計、AI支援サポートフロー、ECHO AI。デモでは手法を正直に示しており、ラベル付きでルールベースやシミュレーションと明記しています。',
 'a.skills.seo':'SEO & GEO：テクニカルSEO、オンページSEO、AI検索（GEO）への適合、コンテンツと読みやすさの分析。自分のツールキットで監査したこのサイトはSEO 95/100、GEO 91/100です。',
 'a.skills.security':'セキュリティ：Nmap、Wireshark、Metasploit、Kali Linux、Linux、インシデント対応、ログ分析、フィッシング対策。サイバーセキュリティ専攻の学位とGoogleサイバーセキュリティ資格（2026年1月）に裏付けられています。',
 'a.skills.support':'サポート＆CRM：クラウドダッシュボード／CRMのカスタマーサポート、クラウド問い合わせ対応、営業パイプライン、フォローアップ、CSAT重視のサービス。Kochar Techでコンバージョン率60%以上、CSAT 100%を達成しています。',
 'a.skills.marketing':'マーケティング：SNS企画、キャンペーンROI企画、営業リーダーシップ、アウトリーチ。LPUのDivision of Youth Capitalで3年間営業・マーケティングを率い、Vidyut Technologyでも1年担当しました。',
 'a.certifications':'資格は7つあります：Googleサイバーセキュリティ専門資格（2026年1月）、HubSpot Introduction to Sales、Google Digital Garage（デジタルマーケティング）、WordPress Certified Developer、NPTEL Social Networks、Coursera Data Structures & Algorithms、CipherSchool C++ with DSA。図書室ゾーンと資格ページにすべて掲載されています。',
 'a.availability':'15日以内に入社可能です。退職通知期間は15日以内で、2027年1月初旬から勤務を開始できます。現在積極的に職を探しています。',
 'a.salary':'給与については、短い電話で職種や成長機会、全体のパッケージを一緒にすり合わせるのが一番だと思います。良い機会であれば柔軟に対応します。本物の私におつなぎしましょうか？',
 'a.location':'私はインドのデリーを拠点に、ノイダ、グルグラム、デリーの職を探しています。出社またはハイブリッド勤務に対応します。詳しくは電話でご相談ください。',
 'a.workstyle':'週5日勤務が希望ですが、週6日も可能です。夜勤やローテーション勤務も問題ありません。週末勤務もシフトに応じて可能です。現在もグルグラムのUdyog Viharへ毎日通勤しているので、通常の勤務時間や毎日の出社にも対応できます。現在、15日以内の退職通知期間中です。',
 'a.hiring':'次のステップは簡単です。CVをダウンロードいただくか、WhatsAppやメールで職種をお知らせください。サポート業務で鍛えられているため返信は早く、オファーから15日以内に入社できます。',
 'a.interview':'現在面接に対応可能で、オファーから15日以内に入社できます。面接設定の最速の方法はWhatsAppまたはメールです。下のボタンからどうぞ。',
 'a.contact':'最速の連絡方法はWhatsApp（+91-8595843182）またはメール（suryanshthakurwk@gmail.com）です。LinkedIn（linkedin.com/in/suryanshthakur1811）とGitHub（github.com/beingcrazyasalways）でもご覧いただけます。',
 'a.socials':"私とつながりましょう。Instagramは仕事用が @_.suryanshthakur、個人用が @shivstaysilent です。LinkedIn：linkedin.com/in/suryanshthakur1811。GitHub：github.com/beingcrazyasalways（アトラスと10のデモリポジトリ）。WhatsApp：+91 8595843182。メール：suryanshthakurwk@gmail.com。ポートフォリオ：beingcrazyasalways.github.io/Suryansh-Portfolio。下のボタンをタップしてください。",
 'chip.connect':'つながる','act.instagramPro':'Instagram（仕事用）','act.instagramPersonal':'Instagram（個人用）','act.portfolio':'ポートフォリオ',
 'a.cv':'CVは2種類あります。英語版CV（resume.pdf）と日本語の履歴書（resume-ja.pdf）で、いずれも1ページに10のライブデモへのリンクが含まれています。SOC、フロントエンド、マーケティング、サポート、WordPress向けの調整版もありますので、必要な場合はメールでお知らせください。',
 'a.why':'私を採用する理由は、約束ではなく実績です。顧客対応のクラウドダッシュボードサポートでコンバージョン率60%以上とCSAT 100%、サイバーセキュリティの学位（CGPA 7.67）とGoogleのサイバーセキュリティ資格、今すぐクリックできる10の動作するデモ、そして3年間の営業・マーケティングのリーダーシップ経験があります。ページを作り、ページを説明し、午前2時にページが壊れても冷静に対応できます。',
 'a.github':'GitHubはgithub.com/beingcrazyasalwaysです。アトラスと10のワークショップデモはすべて公開リポジトリとして、ライブPagesデモ付きで掲載されています。',
 'a.linkedin':'LinkedInはlinkedin.com/in/suryanshthakur1811です。Kochar Techでの職務、すべての資格、プロジェクト、ノイダ・グルグラム・デリー向けのOpen-to-Workが更新されています。',
 'a.tour':'アトラスを歩きましょう：ベースキャンプ（実績の数字）→ストーリー・リッジ→ワークショップ（10のデモ）→ルート・ログ（職務経験）→トロフィー棚→ツールベルト（スキル）→図書室（学歴）→検査ポスト（自己監査）→掲示板（FAQ）。マップのゾーンをタップするか、「ワークショップへ行って」と言ってください。',
 'a.theme':'このサイトにはミッドナイト・アトラス（ダーク）とデイライト・アトラス（ライト）の2つのパレットがあります。上部の◐テーマボタン、Tキー、または下のボタンで切り替えられます。',
 'a.language':"このサイトは英語と日本語に対応しています。上部のEN / 日本語スイッチャーをご利用ください。下のボタンで私が切り替えることもできます。（私は英語とヒンディー語を流暢に話します。日本語版サイトは日本の採用担当者向けです。）",
 'a.languages':'私は英語とヒンディー語を流暢に話します。ウェブサイトは日本の採用担当者向けに日本語でもご覧いただけます。上部の日本語ボタンをタップしてください。',
 'a.game':"アトラスはゲームです。マップのゾーンをクリックして発見し、ワークショップで訪問済みスタンプを集め、探索しながらバッジを解除できます。ワークショップ No. 10のAtlas Runnerは、ゲーム開発の重点分野から生まれたプレイ可能なエンドレスランナーゲームです。写真には隠れたイースターエッグもあります——3回クリックしてみてください。",
 'a.inspection':'検査ポストでは、自分のSEO+GEOツールキットの手法でこのページを監査しました。SEO 95/100、GEO 91/100で、正直な減点理由（肖像画像がWebPではなくJPG、speakableマークアップなし）も示しています。すべての行はページのソースで確認できます。',
 'a.debate':'面白い事実です。私はゾーン（地区ブロック）レベルのディベート優勝者で、地区大会まで進みました（2020〜2022年）。ヒンディー語と英語で討論します。まず聞いてから提案する姿勢は、サポート、営業、面接のいずれにも役立ちます。',
 'a.hobbies':"仕事以外の私の世界は主に「作ること」です。ディベート（ゾーン優勝）、ECHO AIのようなウェブとAI自動化の実験制作、そして学位の重点分野だったゲーム開発です。より個人的なことは、メールで直接聞いてください。",
 'a.private':"それはここでお答えできる範囲外です。私は確認済みの職務上の事実に基づいて作られています。直接メールいただければ喜んでお答えします。",
 'a.thanks':'いつでもどうぞ！プロジェクト、スキル、入社可能時期など、他にも聞いてください。',
 'a.bye':"また道中でお会いしましょう！本物の私と話したい場合は、WhatsAppとメールがワンタップで使えます。",
 'a.linkFollow':'こちらです：',
 'a.navDone':'出発します——歩くところを見てください！',
 'chip.hiring':'採用中ですか？','act.call':'スーリヤンシュに電話','act.screening':'スクリーニングチャット開始','act.sendWa':'WhatsAppで要約を送信','act.sendMail':'要約をメール','act.skip':'スキップ','act.done':'完了','act.yes':'はい','act.no':'いいえ',
 'h.ask':'簡単な質問です——現在採用中ですか？',
 'h.yesOffer':'ありがとうございます。私は現在積極的に職を探しています。今すぐ電話での会話も可能です。(a) ここで私と簡単なスクリーニングチャットを行う（私自身としてお答えし、本物の私への要約を作成します）、または (b) 本物の私に直接連絡する、のどちらかをお選びください。',
 'h.noClose':'まったく問題ありません！アトラスをご自由に探索してください。デモが一番の見どころです。将来職が開いた際は、CVがワンタップで入手できます。',
 'h.s1':'簡単なスクリーニングチャットをしましょう。まず、お名前を教えてください。（どの質問もスキップできます）',
 'h.s2':'{name}さん、よろしくお願いします。どちらの会社で採用されていますか？',
 'h.s3':'どのような職種を採用されていますか？',
 'h.s4':'勤務地はどこですか——ノイダ、グルグラム、デリー、またはリモート／ハイブリッドですか？',
 'h.s5':'予算の範囲はお考えですか？（任意です——柔軟に対応します。短い電話ですり合わせましょう）',
 'h.s6':'最後に、採用のスケジュールはどのようになっていますか？',
 'h.fit':'ガイドブックからの簡単な適合確認です：私は15日以内に入社可能で、デリーNCR（ノイダ／グルグラム／デリー）在住、給与は電話ですり合わせ、週5日勤務（6日も可）と夜勤・ローテーション勤務に対応できます。職種への適合について何でも聞いてください。',
 'h.summaryTitle':'スーリヤンシュ向けスクリーニング要約',
 'h.summaryNote':"私はシヴ、私のバーチャルな分身です。この要約は、送信をタップした場合にのみ本物の私へ送られます。自動で保存・送信されることはありません。",
 'h.summaryReady':'要約ができました。ワンタップでスーリヤンシュへ送信できます：',
 'h.mockIntro':'模擬電話面接モードです！面接の質問をしてください。スーリヤンシュが答えるようにお答えします。例：自己紹介をしてください・強みは？・採用する理由は？・退職通知期間は？・希望給与は？・プロジェクトを説明してください。',
 'h.mockPrefix':'スーリヤンシュならこう答えます：',
 'h.name':'名前','h.company':'会社','h.role':'職種','h.location':'勤務地','h.budget':'予算','h.timeline':'スケジュール','h.skipped':'（スキップ）',
 'h.summaryHead':'スーリヤンシュさん、こんにちは！ポートフォリオガイドのシヴとスクリーニングチャットをしました。要約：',
 'h.summaryFoot':'ビルダーズ・アトラス・ポートフォリオから送信されました。',
 'a.roles':'希望職種は、クラウドサポート／クラウドダッシュボードサポート（クラウド・アーキテクト・アソシエイト系を含む）を中心に、フロントエンド／ウェブ開発、AI自動化、SEO/GEO、SNS・キャンペーンマーケティング、サイバーセキュリティ、テクニカルサポートです。勤務地はノイダ、グルグラム、デリーで、出社またはハイブリッド勤務に対応します。週5日勤務が希望ですが週6日も可能で、夜勤やローテーション勤務も問題ありません。15日以内に入社可能です。',
 'a.achievements':"私の実績です：Kochar Techで初月にコンバージョン率60%以上とCSAT 100%。今すぐクリックできる10のライブ製品（3Dランナーゲーム含む）。Googleサイバーセキュリティ資格ほか6つの資格。LPUで3年間の営業・マーケティング責任者。ゾーン・ディベート優勝。そしてアニメーション音声アシスタント付きのこのバイリンガル・ポートフォリオです。どれか詳しく聞きますか？",
 'a.personality':'私は丁寧に、明確に、速く働きます。私の原則は「仮定を減らし、言葉を明確にし、完了への道を速く」です。ディベートで学んだ「まず聞き、次に提案する」姿勢が、サポートでも営業でも面接でも役立っています。そして、証拠が足りなければデモを作ります。',
 'a.startup':'就職活動と並行して、共同創業者のRudra SinghとデリーNCRの中小企業向けAI自動化・成長支援エージェンシーを構築しています。彼が営業とクライアントを担当し、私がチャットボット、自動化、ワークフロー、ウェブサイトなど技術全般を担当します。まずはAI自動化と成長システムという鋭い切り口から、実クライアントで検証します。オーナー視点で考える分、採用する価値も高まります。',
 'a.future':'私の方向性は、サポートの知見と開発が交わるプロダクト志向のAI・フロントエンド職へ成長することです。資格取得、デモ制作、実物のリリースを通じて学び続けています。長期的には、中小企業が本当に頼れるプロダクトと自動化を作りたいです。',
 'a.japanese':'このサイトは英語と日本語に対応し、日本語の履歴書も用意しています。日本の採用担当者向けに作りました。私は英語とヒンディー語が流暢で、日本語はこのサイトの第二言語です。デモもすべて切り替わります。',
 'a.whyShiv':"シヴは私の愛称で、スーリヤンシュが本名です。同じ人物です！私は私のバーチャルな分身としてここにいるので、いつでも何でも聞いてください。本物の私はWhatsAppやメールでワンタップです。",
 'a.virtual':"私はシヴ、私のバーチャルな分身で、確認済みのCV情報に基づいて作られています。私自身の言葉で、実績に基づいてお答えします。ガイドブックにないことは、本物の私がメールやWhatsAppで当日中に答えます。",
 'a.workmode':'現在はグルグラム（Udyog Vihar）に出社勤務しており、インドのデリー在住です。次の職については、ノイダ、グルグラム、デリーでの出社またはハイブリッド勤務に対応します。リモートについては、良い職であれば相談可能です。詳しくは電話で話しましょう。',
 'a.response':'WhatsAppとメールには当日中に返信します。サポートの仕事で身についた習慣です。面接は現在対応可能で、オファーから15日以内に入社できます。',
 'a.relocation':'私はインドのデリーに住み、デリーNCR全域で働けます。ノイダ、グルグラム、デリーは私の地元です。職探しはNCRに集中しています。それ以外については電話で詳しく話しましょう。',
 'a.securityProjects':'私のセキュリティ制作物です：地元企業向けフィッシング対策キャンペーンと、そこから作ったトレーナーデモ。学位課程でWiresharkとSysinternalsを使って分析したランサムウェア・シミュレーション。そしてSOCログトリアージ・コンソールのデモ——透明な深刻度スコアリング付きの架空アラートで、私のL1トリアージ手順を示します。正直な範囲として、学位の専門分野とGoogleサイバーセキュリティ資格に基づくもので、特定のSIEM製品の経験を主張するものではありません。',
 'a.tools':"私の日常ツールです：開発にはコードエディタとGit/GitHub。クライアントサイトにはWordPress。セキュリティにはNmap、Wireshark、Metasploit、Kali Linux。Kochar Techの現場で使うCRMシステム。ランナーゲームのようなブラウザ3DにはThree.js。AI自動化にはプロンプトエンジニアリングのワークフローです。カテゴリごとに詳しく聞いてください。",
 'a.strengths':'私の強みです：顧客を獲得し満足させる力（コンバージョン率60%以上、CSAT 100%）。約束ではなく証拠を作る力（10のライブデモ）。プレッシャーの中でも明確に伝える力（ディベート優勝、サポート現場）。技術とビジネスの両面で速く学ぶ力。成長の余地は、キャリア初期であること——つまり意欲的で、学びやすく、毎週リリースしています。',
 'a.badge':'バッジ解除！探索ありがとうございます。',
 'act.cvEn':'CV（英語）','act.cvJa':'履歴書（日本語）','chip.runner':'ゲームで遊ぶ',
 'a.voiceHelp':"現在、音声は停止しています。質問を入力してください。テキストとジェスチャーでお答えします。",
 "a.pitch60":"私はスーリヤンシュ・タークルです。証拠を作ることで示す、デリーNCRのテクノロジストです。LPUでサイバーセキュリティの学士号（2026年）を取得し、Kochar Techでカスタマーサポート（クラウドダッシュボード／CRM対応）を担当（コンバージョン率60%以上、CSAT 100%）、自営のウェブ開発者でもあります。今すぐクリックできる10のライブ製品——AIツール、CRMダッシュボード、SOCトリアージコンソール、3Dゲームまで——をリリースしています。ページを作り、説明し、壊れても冷静に対応できます。ノイダ、グルグラム、デリーで次の職を探しており、15日以内に入社可能です。",
 "a.whyChange":"Kochar Techでの実績（コンバージョン率60%以上、CSAT 100%）には誇りを持っていますが、次は「作る」方向——フロントエンド、AI自動化、セキュリティ——へ成長したいのです。サポートで顧客対応を学びました。今は、作り手としての私と人と関わる私の両方を活かせる職を求めています。それが転職を考える正直な理由です。",
 "a.weakness":"正直にお答えします。私はキャリア初期のため、大規模システムの運用経験はまだ成長中です。その差は、このポートフォリオを作ったのと同じ方法で埋めています。小さな実物を毎週リリースし、限界を正直に示すことです。10のデモは私の宿題を公開したものです。学びやすく、オープンに学びます。",
 "a.yearsExperience":"正直に合計します。LPUのDivision of Youth Capitalで営業・マーケティング責任者を3年間（2023〜2026年）、Vidyut Technologyでマーケティング・ウェブサイト担当を1年間、2025年11月から自営でウェブ・セキュリティ開発、2026年8月からKochar Techでカスタマーサポート（クラウドダッシュボード／CRM対応）を担当しています。学士号は2026年に取得しました。正式な技術職の肩書きは初期段階ですが、仕事・チーム・顧客対応の経験は十分にあります。",
 "a.roleFitSoc":"SOC L1への適合です。サイバーセキュリティ専攻の学位、Googleサイバーセキュリティ資格、Nmap・Wireshark・Metasploit・Kali Linuxの実務、ログ分析とインシデント対応の基礎があります。さらにSOCログトリアージコンソールのデモで、確認済み→エスカレーション→クローズという実際のトリアージ手順を、透明な深刻度スコアリング付きで示しています。正直な範囲として、特定のSIEM製品ではなくL1のワークフローと分析力を提供します。御社のスタックは速く習得します。",
 "a.roleFitFrontend":"フロントエンドへの適合です。HTML5、CSS3、JavaScriptが日常のツールで、このポートフォリオ全体と10のデモはすべて手作りのバニラコード、レスポンシブUI、ビルド工程なしです。卒業制作のECHO AIは状態管理と計画ロジックを、Atlas RunnerはThree.jsの3Dを示します。アクセシビリティやパフォーマンスなど地味な部分も大切にします。どのデモもコードは公開されています。",
 "a.roleFitWordpress":"WordPressへの適合です。2025年11月から自営でWordPress制作を行い、セキュリティ・速度・SEO・UXを組み込んだサイトを、テーマやプラグインのカスタマイズ、フォーム、イベント、ブログまで対応しています。SEO+GEO監査ツールキットはサイト品質への考え方を示します。正直な範囲として、テーマ／プラグインのカスタマイズが証明済みの領域です。それ以外は最初の電話で正直にお伝えします。",
 "a.roleFitSupport":"サポートは私の数字が生きる場所です。Kochar TechでCRMベースのデータ・クラウド問い合わせを担当し、初月コンバージョン率60%以上、CSAT 100%を達成しています。AIサポートコパイロットとCRMパイプラインのデモはその現場から生まれました。冷静に、明確に説明し、最後までフォローします。夜勤やローテーション勤務も可能です。",
 "a.roleFitSales":"営業・事業開発への適合です。LPUのDivision of Youth Capitalで営業・マーケティング責任者を3年間、Vidyut Technologyでマーケティングとウェブサイトを1年間担当し、Kocharのサポート現場でもコンバージョン率60%以上を達成しています。その経験からCRMパイプラインダッシュボードとキャンペーンROIプランナーを作りました。まず聞き、次に提案し、決まるまでフォローします。",
 "a.toolReact":"正直にお答えします。react、Next.js、Node.jsはまだ証明済みのツールではありません。ふりはしません。毎日証明しているのはバニラJavaScriptです。10のライブ製品にわたる状態管理、DOM、ストレージ、ゲームループで、すべてGitHubに公開されています。フレームワークはその基礎の上の構文であり、現在習得に向けて取り組んでいます。まず動作するコードで評価してください。",
 "a.toolElementor":"正直にお答えします。elementorとWooCommerceはクライアント案件で使ったことがないため、主張しません。証明済みのWordPress領域は、セキュリティ・速度・SEOを備えたテーマ／プラグインのカスタマイズで、2025年11月から実サイトを制作しています。ページビルダーはその基礎があれば速く習得できます。最初の電話で正確な状況をお伝えします。",
 "a.toolSiem":"正直な範囲です。特定のSIEM製品ではなく、wazuhやsplunkのような本番ツールを運用した経験はなく、あるとは主張しません。提供できるのは、その下にあるL1のワークフロー——ログ分析、深刻度トリアージ、エスカレーション判断——で、SOCログトリアージコンソールで示しています。サイバーセキュリティの学位によるNmap、Wireshark、インシデント対応の基礎もあります。御社のスタックをいただければ、ワークフローは初週から役立ちます。",
 "a.toolCloud":"正直にお答えします。本番クラウド運用はまだ証明済みの領域ではありませんが、クラウドサポートの証明は公開済みです。AWSとAzureのラボ設計図（Terraform三層設計とBicepマネージドサービス設計。本番アカウントではなくラボです）、Python分類器付きのクラウド・インシデント対応ランブック、オフライン対応サポートPWA、フルスタック運用コンソールをGitHubに公開しています。Docker、Kubernetes、本番データベースはまだ証明済みのツールではありません。証明済みの領域はフロントエンドとWordPress制作、CRMベースのサポートとKochar現場でのクラウド問い合わせ対応、セキュリティツール、そしてブラウザ製品を最初から最後までリリースすることです。検査できるクラウドラボが加わりました。",
 "a.japaneseAbility":"正直にお答えします。私は英語とヒンディー語を流暢に話します。日本語はまだ会話できる言語ではなく、JLPTの級も保持していません。私が行ったのは、日本の採用担当者向けにこのサイト全体と履歴書を日本語で作ることです。デモもすべて切り替わります。言語を学びながら、英語で日本のチームと働くことに意欲的です。日本語の履歴書は下のボタンからどうぞ。",
 "a.currentSalary":"現在のパッケージと希望については、職種や成長機会と合わせて短い電話ですり合わせるのが一番だと思います。文脈のない数字は双方を誤解させます。良い機会であれば柔軟に対応し、話し合いの場では率直にお伝えします。本物の私におつなぎしましょうか？",
 "a.salaryRange":"公平な進め方をご提案します。職種の予算範囲を教えていただければ、合致するかどうかを短い電話で正直に確認します。駆け引きも無駄な選考もありません。良い職と成長機会であれば柔軟に対応し、15日以内に入社できるため、御社のスケジュールも短くできます。",
 "a.offersInHand":"現在積極的に面接を受けており、オファーを集めることより、合う職を見つけることに集中しています。実務的な点として、面接にはすぐ対応でき、オファーから15日以内に入社できます。合致すれば速く進められます。御社の職種について具体的に話しましょう。",
 "a.commute":"私はインドのデリーに住み、デリーNCR全域で働いています。現在の職場はグルグラムのUdyog Viharで、ノイダ・グルグラム・デリーは日常の行動範囲です。いずれへの毎日の出社も問題ありません。",
 "a.relocationBeyond":"私の職探しはデリーNCRに集中しています。ノイダ、グルグラム、デリーは地元です。NCR以外の例外的な職については、ここで安易に約束するのではなく、電話で具体的に話し合うことに前向きです。職種について教えてください。",
 "a.noticeDetail":"私の退職通知期間は15日以内で、オファーから15日以内、遅くとも2027年1月初旬までに入社できます。正確な最終出社日は、話し合いの際に直接確認いたします。推測ではなく確定した日付で計画いただけます。",
 "a.interviewTiming":"現在面接に対応可能です。電話での一次面接も問題なく、今週の御社のパネルの日程にも合わせられます。日程調整の最速の方法はWhatsAppまたはメールで、当日中に返信します。下のボタンからどうぞ。",
 "a.projectWalkthrough":"卒業制作のECHO AIからご説明します。タスクを受け取り、種類と工数で自動分類し、次にやることを提案し、休憩と過負荷の注意付きで時間ブロック化された1日の計画を作ります。バニラJavaScriptとlocalStorageで動作します。セキュリティ面では、SOCログトリアージコンソールが透明な深刻度スコアリング付きの架空アラートを確認済み→エスカレーション→クローズのキューで処理します。どちらもブラウザで実際に動きます。開いていただければ、設計判断をご説明します。",
 "a.teamwork":"3つの例があります。LPUで3年間営業・マーケティングチームを率いたため、指示、締切、意見の相違は日常でした。Kocharのサポート現場では不満を持つ顧客に毎日対応し、CSAT 100%がその結果を示しています。ディベートでは「まず聞き、次に提案する」ことを学びました。プレッシャーの中では声が大きくなるのではなく、言葉が明確になります。",
 "a.learning":"現在は、デモが示すのと同じ三角形——フロントエンドの技術、AI自動化、セキュリティ——を深めています。小さな実物を毎週リリースし、大規模運用の深さに向けて学んでいます。このポートフォリオがその証拠の軌跡です。10のデモすべてに正直な限界が明記されています。作ることで学び、成果を示します。",
 "a.references":"推薦は、最初の会話を経て相互に関心が持てた段階で、ご希望に応じて速やかに共有いたします。推薦者の時間を尊重するためです。資格とプロジェクトのコードは現在公開されていますので、先にご確認いただけます。",
 "a.workAuth":"私はインド（デリーNCR）在住で、オファー段階で通常の確認プロセスを通じて書類を共有できます。より早い段階で特定のものが必要な場合は、電話で教えてください。手配いたします。",
 "a.demoHow":"すべてのデモは同じ正直なレシピです。バニラHTML、CSS、JavaScript、ビルド工程なし、サンプルデータ、localStorage保存、単体テスト済みロジックです。難しかったのは目に見えない部分です。ゲームが不可能な壁を生成しない公平性ルール、監査できる深刻度スコアリング、実際のプラットフォームに一致する文字数制限などです。各デモには限界が明記され、コードも公開されています。",
}};
var lang='en';try{var _ql=new URLSearchParams(location.search).get('lang');if(_ql==='ja'||_ql==='en')lang=_ql;}catch(e){}
if(lang!=='ja'&&lang!=='en')lang=(window.AtlasI18n&&window.AtlasI18n.lang)||document.documentElement.getAttribute('data-lang')||ls('atlas-lang')||'en';
if(lang!=='ja')lang='en';
function t(k){var d=DICT[lang]||DICT.en;return d[k]||DICT.en[k]||k;}
var _renderedOnce=false;
function setLang(l){if(l!=='ja'&&l!=='en')return;if(l===lang&&_renderedOnce)return;lang=l;if(typeof state==='undefined'||!state)return;stopSpeaking();stopListening();renderAllText();}
if(window.AtlasI18n&&window.AtlasI18n.onChange)window.AtlasI18n.onChange(setLang);
document.addEventListener('atlas:langchange',function(e){if(e.detail&&e.detail.lang)setLang(e.detail.lang);});
window.addEventListener('atlas:langchange',function(e){if(e.detail&&e.detail.lang)setLang(e.detail.lang);});

/* ================= Knowledge base ================= */
var DEMOS={
 echo:{slug:'echo-ai-assistant',name:'ECHO AI',zone:'#projects'},
 seo:{slug:'seo-geo-audit-toolkit',name:'SEO + GEO Audit Toolkit',zone:'#projects'},
 phishing:{slug:'phishing-awareness-trainer',name:'Phishing Awareness Trainer',zone:'#projects'},
 social:{slug:'social-media-planner',name:'Social Media Content Planner',zone:'#projects'},
 crm:{slug:'crm-pipeline-dashboard',name:'CRM Sales Pipeline',zone:'#projects'},
 workflow:{slug:'ai-workflow-automation',name:'AI Workflow Builder',zone:'#projects'},
 roi:{slug:'campaign-roi-calculator',name:'Campaign ROI Planner',zone:'#projects'},
 copilot:{slug:'ai-support-copilot',name:'AI Support Copilot',zone:'#projects'},
 soc:{slug:'soc-log-triage',name:'SOC Log Triage Console',zone:'#projects'},
 atlas:{slug:'atlas-runner',name:'Atlas Runner',zone:'#projects'}
};
function demoActions(k){var d=DEMOS[k];return[{label:'act.openDemo',href:'https://beingcrazyasalways.github.io/'+d.slug+'/'},{label:'act.github',href:'https://github.com/beingcrazyasalways/'+d.slug}];}
var WA='https://wa.me/918595843182?text='+encodeURIComponent("Hi Suryansh! I found you through your portfolio (Shiv sent me). I'd like to talk about a job opportunity."),MAIL='mailto:suryanshthakurwk@gmail.com?subject='+encodeURIComponent('Job opportunity — Suryansh Thakur'),LI='https://www.linkedin.com/in/suryanshthakur1811',GH='https://github.com/beingcrazyasalways';
var IG_PRO='https://www.instagram.com/_.suryanshthakur',IG_PER='https://www.instagram.com/shivstaysilent',PF='https://beingcrazyasalways.github.io/Suryansh-Portfolio/';
var SOCIAL_ACTS=[{label:'act.instagramPro',href:IG_PRO},{label:'act.instagramPersonal',href:IG_PER},{label:'act.linkedin',href:LI},{label:'act.github',href:GH},{label:'act.whatsapp',href:WA},{label:'act.email',href:MAIL},{label:'act.portfolio',href:PF}];
/* v8.5.3 CONTEXT-GUARD TABLE — bare-topic ownership audit (all intents).
   Rule: a bare topic with NO explicit external subject is implicit-self
   (this chat is about Suryansh). An explicit external subject, a general
   definition, or a third-party place/person NEVER inherits a profile
   intent — it falls back honestly. Enforced by guardScore() +
   isExternalGeneral() in the matcher below.
   - salary/currentSalary/salaryRange: job-comp context only (salary/ctc/
     compensation/package/expected pay); freelance money context -> freelanceRate.
   - freelanceRate: client/project/website money context; project-based, no invented price.
   - availability/noticeDetail: self/job/start context; demo/site availability excluded.
   - location/relocation/relocationBeyondNCR/commute: person or job/office context;
     bare city names need relocation/job context; "where is <place>" -> fallback.
   - language: site-switch context only; loses to any CJK topic (e.g. self-introduction).
   - languages/japaneseAbility: spoken-language context; programming context -> skills/tools.
   - skills/tools/skills.*: programming-language questions route here; definitions -> fallback.
   - toolBoundary.*: experience/know/use context; tutorials/definitions -> fallback.
   - demo.*: proper names + demo/site context; generic definitions (what is phishing/crm/soc) -> fallback.
   - All other profile/site intents (who, pitch60, background, education, experience,
     kochar, selfemployed, youthcapital, vidyut, projects, demoTech, roles, roleFit.*,
     certifications, workstyle, hiring, interview, socials, contact, cv, why, github,
     linkedin, tour, theme, game, inspection, debate, hobbies, voiceHelp, greeting,
     thanks, bye, why_shiv, virtual, achievements, personality, strengths, weakness,
     whyChange, yearsExperience, startup, future, japanese, workmode, response,
     securityProjects, teamwork, learning, references, workAuth, offersInHand,
     interviewTiming, projectWalkthrough, demoHow, private): implicit-self when no
     external subject is named; explicit external subject or definition form -> fallback.
   - CJK: topic nouns (self-introduction, projects, skills, education, contact,
     resume, strengths, weakness, joining, salary, experience, certificates) outrank
     framing (in-Japanese / please-tell-me); framing intents are penalised when a topic is present.
   Matcher API for the AI layer: matchShivIntent(raw) ->
   {intent, confidence (0..1), score, source:'rule'|'fallback', entry?, also?, suggestions?}.
   Guidance: trust the rule answer when score>=1.5 (phrase match); let AI decide when score<1.5 or fallback. */
var KB=[
{id:"pitch60",p:["tell me about yourself","introduce yourself","your introduction","60 second","elevator pitch","自己紹介してください","自己紹介を","あなたのことを教えて",'自己紹介','自己紹介をお願いします','日本語で自己紹介','自己紹介をお願い'],a:"a.pitch60",act:[{label:"act.cv",href:"resume.pdf",dl:1},{label:"act.whatsapp",href:WA}],follow:[{label:"chip.projects",q:"show me projects"},{label:"chip.why",q:"why hire suryansh"}],gesture:"wave"},
{id:"whyChange",p:["why are you leaving","why leave","why change","why are you looking","reason for change","why switch","転職理由","なぜ転職","退職理由","why do you want to change","want to change jobs","change jobs","why switch jobs","switch jobs","why move jobs","move jobs","why leave your job","why are you changing","why change your job","change your job","why do you want to leave","why quit","why are you quitting","why resign","reason for leaving","leaving your current job","why look for a new job","looking for a new job","why do you want a new job","why are you looking for a new job","why change company","change company","why leave kochar","leaving kochar","why leave your current job","転職を考えた理由","なぜ会社を変えたい","転職したい理由"],a:"a.whyChange",act:[{label:"act.whatsapp",href:WA}],follow:[{label:"chip.why",q:"why hire suryansh"}],gesture:"thinking"},
{id:"weakness",p:["weakness","weak point","area of improvement","improve yourself","shortcoming","弱み","改善点","短所"],a:"a.weakness",follow:[{label:"chip.why",q:"why hire suryansh"}],gesture:"thinking"},
{id:"yearsExperience",p:["years of experience","how many years","total experience","fresher","experienced","経験年数","何年の経験","新卒"],a:"a.yearsExperience",act:[{label:"act.cv",href:"resume.pdf",dl:1}],gesture:"counting"},
{id:"roleFit.soc",p:["fit for soc","soc analyst","soc l1","security analyst role","soc role","socアナリスト","セキュリティアナリスト"],a:"a.roleFitSoc",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/soc-log-triage/"},{label:"act.whatsapp",href:WA}],follow:[{label:"chip.soc",q:"what is the soc demo"}],gesture:"point"},
{id:"roleFit.frontend",p:["fit for frontend","front-end role","web developer role","ui developer","frontend developer","フロントエンド職","ウェブ開発職"],a:"a.roleFitFrontend",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/echo-ai-assistant/"},{label:"act.github",href:GH}],follow:[{label:"chip.projects",q:"show me projects"}],gesture:"point"},
{id:"roleFit.wordpress",p:["fit for wordpress","wordpress role","wordpress developer job","wordpress職","wordpress開発者"],a:"a.roleFitWordpress",act:[{label:"act.whatsapp",href:WA}],gesture:"point"},
{id:"roleFit.support",p:["fit for support","tech support role","technical support job","support executive role","サポート職","テクニカルサポート職"],a:"a.roleFitSupport",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/ai-support-copilot/"},{label:"act.whatsapp",href:WA}],gesture:"thumbs-up"},
{id:"roleFit.sales",p:["fit for sales","bda role","business development","sales role","marketing role","営業職","マーケティング職"],a:"a.roleFitSales",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/crm-pipeline-dashboard/"},{label:"act.whatsapp",href:WA}],gesture:"counting"},
{id:"toolBoundary.react",p:["react","next.js","nextjs","node.js","nodejs","angular","vue","reactは","react経験",'react experience','next js experience','node experience','nodejs experience','next js','work with react','work with next js','react and next','can you work with react','use react','know react','work with node','node js','worked with react','worked with angular','worked with vue','build in react','build our front end','front end in react','build with react','build in next','use next js','build our frontend','build the front end','build a front end','develop in react','react front end','front end with react','in react','build in angular','build in vue','maintain our react','maintain react','node','use node','use vue','use angular','code in vue','code in node','code in react','code in angular','in vue','in node','in angular','landing page in vue','page in vue','vue experience','angular experience','node backend','backend in node','build our backend','backend with node','develop in vue','develop in node','write in react','code our','build our landing page'],a:"a.toolReact",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/echo-ai-assistant/"}],gesture:"shrug"},
{id:"toolBoundary.elementor",p:["elementor","woocommerce","shopify","elementorは","woocommerceは",'elementor experience','woocommerce experience'],a:"a.toolElementor",act:[{label:"act.whatsapp",href:WA}],gesture:"shrug"},
{id:"toolBoundary.siem",p:["siem","wazuh","splunk","qradar","sentinel","siem経験","siemは",'siem experience','wazuh experience','splunk experience'],a:"a.toolSiem",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/soc-log-triage/"}],follow:[{label:"chip.soc",q:"what is the soc demo"}],gesture:"thinking"},
{id:"toolBoundary.cloud",p:["aws","azure","docker","kubernetes","database","mysql","mongodb","sql experience","awsは","dockerは","データベース",'aws experience','docker experience','azure experience','kubernetes experience','database experience','cloud experience'],a:"a.toolCloud",act:[{label:"act.whatsapp",href:WA}],gesture:"shrug"},
{id:"japaneseAbility",p:["speak japanese","do you speak japanese","japanese speaking","japanese language ability","japanese language level","speak japanese language","japanese speaking ability","jlpt","japanese level","japanese fluency","日本語を話せ","日本語が話せますか","日本語は話せますか","日本語レベル","jlptは"],a:"a.japaneseAbility",act:[{label:"act.cvJa",href:"resume-ja.pdf",dl:1}],gesture:"wave"},
{id:"currentSalary",p:["current salary","current ctc","current pay","present salary","現在の給与","現在の年収","how much do you earn","do you earn","what do you earn","your earnings","how much do you make","monthly earnings","monthly income","earn per month","how much are you earning","are you earning","take home pay","in hand salary","how much is your salary","what is your salary","how much do you get paid","salary do you get","収入は","月収は","いくら稼いで"],a:"a.currentSalary",act:[{label:"act.whatsapp",href:WA}],gesture:"thinking"},
{id:"salaryRange",p:["salary range","budget fit","within budget","give a range","expected range","給与の範囲","予算内",'budget of','our budget','budget fine','budget ok','budget work','budget acceptable','k budget','budget is','within our budget','your budget'],a:"a.salaryRange",act:[{label:"act.whatsapp",href:WA},{label:"act.email",href:MAIL}],gesture:"beckon"}, /* v8.6.4 (E6): budget phrasings */
{id:"offersInHand",p:["other offers","offer in hand","interviewing elsewhere","other interviews","他のオファー","他社の選考"],a:"a.offersInHand",act:[{label:"act.whatsapp",href:WA}],gesture:"thumbs-up"},
{id:"commute",p:["commute","travel to office","daily travel","distance","how far","gurugram office","in the gurugram office","be in gurugram","reach gurugram","office in gurugram","通勤","通勤時間"],a:"a.commute",act:[{label:"act.whatsapp",href:WA}],gesture:"point"},
{id:"relocationBeyondNCR",p:["relocate to mumbai","mumbai","bangalore","bengaluru","hyderabad","pune","chennai","outside ncr","ムンバイ","バンガロール","他の都市",'can you relocate to mumbai','mumbai relocation','relocate to bangalore','relocate to bengaluru','relocate to pune','relocate to hyderabad'],a:"a.relocationBeyond",act:[{label:"act.whatsapp",href:WA}],gesture:"thinking"},
{id:"noticeDetail",p:["resigned","last working day","notice buyout","buyout","serving notice","immediate joiner","join immediately","退職済み","最終出社日","即入社"],a:"a.noticeDetail",act:[{label:"act.cv",href:"resume.pdf",dl:1},{label:"act.whatsapp",href:WA}],gesture:"thumbs-up"},
{id:"interviewTiming",p:["interview this week","interview tomorrow","weekend interview","telephonic interview","first round","hr round","面接の日程","電話面接","今週面接"],a:"a.interviewTiming",act:[{label:"act.whatsapp",href:WA},{label:"act.email",href:MAIL}],gesture:"beckon"},
{id:"projectWalkthrough",p:["walk me through","best project","favourite project","favorite project","proudest project","explain a project","プロジェクトを説明","一番のプロジェクト",'most proud of','which project','proud of'],a:"a.projectWalkthrough",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/echo-ai-assistant/"},{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/soc-log-triage/"}],follow:[{label:"chip.projects",q:"show me projects"}],gesture:"point"},
{id:"teamwork",p:["teamwork","team player","conflict","work under pressure","difficult customer","チームワーク","プレッシャー","対立",'handle pressure','pressure at work','handling pressure','under pressure','work pressure','pressure','tight deadlines','deadlines','handle stress','stress','handle conflict','conflict in a team','team conflict','good at teamwork','work in a team','working in a team','team member','collaborate','collaboration','work well in a team','good team player','team skills','work well with others','working with others','colleagues','colleague','work well with colleagues','working with colleagues','work with colleagues','difficult colleagues','difficult colleague','working with difficult colleagues','good at working with difficult colleagues','get along with colleagues','get along','get along with others','get along with people','how do you get along','collaborating','collaborating with others','good at collaborating','collaborator','collaborators','good collaborator','collaboration with others','collaborate with colleagues','collaborate with others','working with people','work well with people','good at working with people','difficult people','working with difficult people','other people','work with other people','working with other people','work well with other people','good at working with other people','how well do you work with other people','how well do you work with others','work with others','good at working with others','work with people','how do you work with other people','how do you work with others','enjoy working with others','enjoy working with people','comfortable working with others','comfortable working with people','teammate','teammates','team mate','team mates','coworker','coworkers','co worker','co workers','difficult teammate','tough teammate','difficult teammates','difficult coworkers','difficult coworker','tough coworkers','tough coworker','work with a difficult','work with a tough','working with a difficult','working with a tough','work alongside','working alongside','work alongside difficult','worked alongside','work well with teammates','work well with coworkers','working with teammates','working with coworkers','work with teammates','work with coworkers','working with difficult teammates','working with difficult coworkers','good at working with difficult teammates','good at working with difficult coworkers','team members','difficult team member','tough team member','worked with a team','worked in a team','worked with the team','worked in the team','time you worked','time you worked with a team','time you worked in a team','describe a time you worked','worked with others','worked with colleagues','worked with teammates','worked with coworkers','worked with people','worked as part of a team','as part of a team','part of a team','work with a team','working with a team','work with the team','working with the team','work with teams','working with teams','worked with teams','teamwork example','example of teamwork','team example','in a team environment','team environment','work in teams','working in teams','how do you work in a team','work under stress','work with deadlines','under stress','tight deadline','workload','同僚','同僚と協力','同僚と働く','同僚との協力'],a:"a.teamwork",act:[{label:"act.whatsapp",href:WA}],gesture:"counting"}, /* v8.6.4 (E1) + v8.6.5 (F1) + v8.6.6 (G1-G3): comprehensive teamwork ownership (other people/teammates/coworkers/alongside/behavioural) */
{id:"learning",p:["learning now","currently learning","how do you learn","upskilling","学んでいる","勉強中","学習"],a:"a.learning",act:[{label:"act.github",href:GH}],gesture:"thinking"},
{id:"references",p:["references","reference check","推薦","リファレンス"],a:"a.references",act:[{label:"act.email",href:MAIL}],gesture:"thumbs-up"},
{id:"workAuth",p:["work authorization","work authorisation","eligible to work","visa","documents","就労資格","働く資格","就労許可","ビザ","書類"],a:"a.workAuth",act:[{label:"act.email",href:MAIL}],gesture:"thumbs-up"},
{id:"demoHow",p:["how did you build","hardest part","challenges building","build process","作り方","難しかった"],a:"a.demoHow",act:[{label:"act.github",href:GH}],follow:[{label:"chip.projects",q:"show me projects"}],gesture:"point"},
{id:'greeting',p:['hi','hello','hey','hey there','hello there','hii','namaste','good morning','good afternoon','good evening','yo','sup','whats up','greetings','help','what can i ask','こんにちは','やあ','おはよう','こんばんは','やっほー','もしもし'],a:'a.greeting'},
{id:'who',p:['who is suryansh','who are you','who is he','about you','tell me about suryansh','tell me about yourself','about him','introduce','profile','スーリヤンシュとは','どんな人','誰ですか','あなたは誰','名前は','what is your name','your name is','名前は何ですか','お名前は'],a:'a.who',act:[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}],follow:[{label:'chip.projects',q:'show me projects'},{label:'chip.why',q:'why hire you'}]},
{id:'background',p:['background','journey','career path','history','story','経歴','これまで','歩み','walk me through your background','through your background','your background','background briefly','walk me through your journey','walk me through your career','walk me through your story','how you got here','how did you get here','got here professionally','professional journey','your professional journey','career so far','your career so far','walk me through how you got here','how you got into','professionally','walk me through your experience','walk me through your work history','walk me through your employment history','walk me through your work','walk me through your job history','walk through your experience','through your experience','through your work history','through your employment'],a:'a.background',zone:'#story'},
{id:'education',p:['education','educational background','degree','your degree','qualification','最終学歴','college','university','btech','b.tech','cgpa','study','studied','school','学歴','大学','学位','成績','graduate','graduated','graduation','where did you graduate','graduate from','which college','which university','your college','your university','alma mater','where did you study','where did you go to college','bachelor','bachelors','bachelor s','your bachelor','bachelor degree','bachelors degree','complete your bachelor','completed your bachelor','complete your degree','completed your degree','where did you complete','where did you get your degree','degree from','educated','where were you educated','were you educated','institution','which institution','your schooling','schooling','did your degree','did your btech','your btech','earn your btech','did you earn','earn your degree','earned your degree','earn a degree','earned a degree','btech from','where did you earn','earned your','earn your','get your btech','got your btech','your btech from','earn your bachelor','where did you get your degree','your engineering','engineering degree','engineering from','engineering at','did your engineering','do your engineering','engineering studies','studied engineering','engineering college','completed your engineering','complete your engineering','bachelor of engineering','engineering background','your studies','where did you do your degree','did your studies','where did you study engineering','do your studies','finish your engineering','finished your engineering'],a:'a.education',zone:'#library'}, /* v8.6.4 (E4): engineering/studies phrasings */
{id:'experience',p:['experience','work experience','your experience','work history','仕事経験','jobs','career','worked','職務経験','仕事の経験','職歴','経験を教えて','経験は','work','where have you worked','where did you work','worked before','where were you working','where were you employed','previous employers','previous companies','previous jobs','your last company','last company','your last job','employment history','job history','worked previously','worked earlier','worked so far','before kochar','past employers','former employers','your employers','companies you worked at','前職','前職は','以前の仕事'],a:'a.experience',zone:'#experience'}, /* v8.6.7 (H1): previous-employer phrasings */
{id:'kochar',p:['kochar','where do you work','where are you working','your job','current company','current job','current role','tech support executive','customer support executive','cloud dashboard support','what is your role at kochar','your role at kochar','role at kochar','csat','conversion','現在の仕事','今の仕事','where is your office','your office','office location','office address','workplace','your workplace','where is the office','where is your workplace','is your office in gurugram','office in gurugram','office in gurgaon','work location','your work location','which office','what office','office do you work from','where is your desk','your desk','desk location','base office','place of work','your place of work','work address','your work address','where is your seat','your seat','which location do you work at','what location do you work from','which location do you work from','what location do you work at','location you work at','location you work from','location do you work from','job location','your job location','where do you sit','sit at work','where is your chair','your chair','office you work out of','work out of','which building','building do you work in','building you work in','where do you go to work','where do you go for work','report for work','where do you report','where are you posted','where are you stationed','posting location','your posting','職場はどこ','which place do you work at','what place do you work from','which area do you work in','which locality do you work in','place you work at','area you work in','where exactly do you work','whereabouts do you work','which part of gurugram do you work in','where do you head to work','where do you show up for work','where do you land up for work','where do you travel to work','where are you assigned','where are you deployed','where are you deputed','where are you based for work','where do you commute to','where do you go every day for work','your work place','work place','deployment location','your deployment location','assignment location','where are you employed','where do you currently work','where are you currently employed','where exactly are you employed','where do you work now','where are you employed now','where do you presently work','currently employed','what do you do at kochar','do at kochar','your role at kochar','role at kochar','work at kochar','your work at kochar','job at kochar','your job at kochar','responsibilities at kochar','what is your role at kochar','what do you do in kochar','kochar role','kochar job','your kochar role','daily work at kochar','what does your job involve','what does your role involve','what do you do in your current job','what do you do in your job','what do you do at work','your daily work','daily responsibilities','your responsibilities','job responsibilities','role responsibilities','kocharでの業務','kocharの仕事','現在の職務'],a:'a.kochar',act:demoActions('copilot')}, /* v8.6.8 (I3): office/workplace forms; v8.6.10 (K1-K4): location/sit/building/posted forms; v8.6.11 (L1-L2): place/area/head/posting/commute-to forms */
{id:'selfemployed',p:['freelance','self employed','self-employed','wordpress developer work','own practice','フリーランス','自営'],a:'a.selfemployed',act:demoActions('seo')},
{id:'youthcapital',p:['youth capital','division of youth','sales and marketing head','head of sales','営業責任者'],a:'a.youthcapital',act:demoActions('crm')},
{id:'vidyut',p:['vidyut','marketing manager','website manager'],a:'a.vidyut'},
{id:'builds',p:['what does suryansh build','what do you build','what does he build','what does shiv build','what does sahavia build','what are you building','what is suryansh building','what is he building','what kind of things do you build','what kind of things does suryansh build','what sort of things do you build','what projects do you build','what kind of projects do you build','what type of projects do you build','what do you make','what does suryansh make','what can you build','what you build','what suryansh builds','what he builds','things you build','things suryansh builds','tell me what you build','do you build','does suryansh build','does he build','are you building','is suryansh building','what did you build','what did suryansh build','what did he build','what do you build for clients','what do you build for businesses','what do you build for small businesses','何を作っていますか','何を作ってますか','どんなものを作っていますか','どんなものを作りますか','何を作りますか','何を作っているのですか','何を作っているんですか','どんなプロジェクトを作っていますか','どんな作品を作っていますか','何を制作していますか','何を開発していますか','どんなものを開発していますか','作っているものは何ですか','作っているものを教えて','何を作れますか','何を作ることができますか','何を作りましたか','どんなものを作りましたか'],a:'a.builds',zone:'#projects',act:[{label:'act.goZone',zone:'#projects'},{label:'act.whatsapp',href:WA}],follow:[{label:'chip.projects',q:'show me projects'},{label:'chip.hire',q:'are you available to hire'}],gesture:'present'}, /* v9.0.1: present-tense build family (Rakshak live finding: "What does Suryansh build?" fell to beyond-reach) */
{id:'cloudProof',p:['cloud projects','cloud lab','cloud labs','aws lab','azure lab','terraform','bicep','incident response','incident runbooks','runbooks','runbook','cloud support','cloud proof','support pwa','companion app','ops console','cloud ops','ai support kit','support automation kit','cloud skills','cloud work','cloud portfolio','cloud builds','cloud support projects','cloud support lab','what cloud projects','your cloud projects','show me your cloud','クラウド','クラウドプロジェクト','クラウドラボ','インシデント対応','ランブック','awsラボ','azureラボ','terraform','bicep','pwa','クラウドサポート','運用コンソール','クラウドの証明'],a:'a.cloudProof',zone:'#projects',act:[{label:'act.goZone',zone:'#projects'},{label:'act.github',href:GH}],follow:[{label:'chip.projects',q:'show me projects'},{label:'chip.hire',q:'are you available to hire'}],gesture:'present'}, /* v9.1: cloud-hiring proof family (six public repos, Dec 2026) */
{id:'projects',p:['projects','your projects','what have you built','show me projects','プロジェクトを教えて','portfolio work','what has he built','built','demos','workshops','プロジェクト','作品','デモを見せて',"best work","your work","作品を見せて","制作物",'tell me about your projects','tell me about your work','about your projects','about your work','tell me about his projects','tell me about his work','his projects','his work','show me your work','show me your projects','your portfolio','portfolio','プロジェクトについて教えて','作品について教えて','shipped','what have you shipped','have you shipped','work you have shipped','what work have you shipped','show me the work you have shipped','shipped any websites','shipped any products','products have you shipped','websites have you shipped','what have you delivered','work you have delivered','delivered work','what have you launched','launched any websites','work you have launched'],a:'a.projects',zone:'#projects',act:[{label:'act.goZone',zone:'#projects'}]}, /* v8.6.8 (I1): shipped/delivered/launched forms */
{id:'client.asn',p:['asn finserv','asn','client project','client website','client work','finance website','loan website','fintech website','finance project','loan consultancy','neeraj','have you done client work','any client work','real client','real client project','emi calculator website','asn emi','クライアント案件','金融サイト','融資サイト','ローンサイト','クライアントの仕事','実際のクライアント','who was the client','who is the client','client behind','who was neeraj','neeraj in the asn','who is neeraj','who owns asn','owner of asn','founder of asn','asn founder','asn owner','who is the founder','who founded asn','client for asn','クライアントは誰','クライアントは誰ですか','あなたのクライアント','クライアントについて','創業者は誰','asnの創業者','依頼者は誰','誰がクライアント','クライアントの名前'],a:'a.asn',zone:'#projects',act:[{label:'act.openDemo',href:'https://asn-finserv-website.vercel.app'},{label:'act.goZone',zone:'#projects'}],follow:[{label:'chip.projects',q:'show me projects'}],gesture:'present'},
{id:'demo.echo',demo:'echo',p:['echo','echo ai','task assistant','dawn desk','plan my day','capstone','タスクアシスタント'],a:'a.demo.echo'},
{id:'demo.seo',demo:'seo',p:['seo toolkit','seo audit','geo audit','audit toolkit','inspector ledger','seo tool','seoツール','監査ツール'],a:'a.demo.seo'},
{id:'demo.phishing',demo:'phishing',p:['phishing','phishing trainer','case file','red flags','フィッシング'],a:'a.demo.phishing'},
{id:'demo.social',demo:'social',p:['social media planner','content planner','sticker studio','instagram planner','sns','コンテンツプランナー'],a:'a.demo.social'},
{id:'demo.crm',demo:'crm',p:['crm','sales pipeline','pipeline dashboard','sales floor','kanban','パイプライン'],a:'a.demo.crm'},
{id:'demo.workflow',demo:'workflow',p:['workflow','automation builder','conveyor','ai workflow','ワークフロー'],a:'a.demo.workflow'},
{id:'demo.roi',demo:'roi',p:['roi','campaign roi','trading desk','roas','marketing calculator','キャンペーン'],a:'a.demo.roi'},
{id:'demo.copilot',demo:'copilot',p:['copilot','support copilot','night-shift console','support ticket','サポートコパイロット'],a:'a.demo.copilot'},
{id:'demo.soc',demo:'soc',p:['soc','soc demo','watchtower','log triage','security console','triage','見張り台','トリアージ'],a:'a.demo.soc'},
{id:'demo.atlas',demo:'atlas',p:['atlas runner','endless runner','runner game','trail run','playable game','the game','atlas game','the atlas game','atlas game you built','play the game','game demo','ランナー','エンドレスランナー','ゲームで遊ぶ'],a:'a.demo.atlas'},
{id:'demoTech',p:['how are demos built','tech stack','technology used','built with','real ai','live ai','backend','are the demos real','demos real','real demos','sample data','技術','何で作','デモは本物'],a:'a.demoTech'},
{id:'roles',p:['what roles','roles looking for','roles is he looking','job roles','positions','looking for work','open to work','どんな仕事','希望職種','職種'],a:'a.roles',act:[{label:'act.hire',href:'hire-me.html'},{label:'act.cv',href:'resume.pdf',dl:1}]},
{id:'skills',p:['skills','your skills','skill set','technologies','tools','what can he do','what can you do','python','java','programming languages','languages do you code in','languages you code in','coding languages','programming language','languages do you program in','code in','coding language','languages for coding','スキル','スキルを教えて','できること','技術','プログラミング言語'],a:'a.skills',zone:'#skills'},
{id:'skills.web',p:['web skills','web development','website development','front-end development','frontend development','web developer','frontend skills','front end','javascript','html','css','wordpress','wordpress skills','wordpress clients','worked with wordpress','wordpress client work','wordpress client','ウェブ開発','ウェブ開発スキル','フロントエンド開発','ホームページ制作','build websites','build a website','can you build','make websites','make a website','develop websites','ウェブサイト制作'],a:'a.skills.web'},
{id:'skills.ai',p:['ai skills','ai automation','automation','automation skills','ai tools','prompt engineering','ai自動化','自動化','ai自動化スキル'],a:'a.skills.ai'},
{id:'skills.seo',p:['seo','geo','seo skills','geo skills','seo experience','seoスキル'],a:'a.skills.seo'},
{id:'skills.security',p:['security skills','cybersecurity','cyber security','security experience','security tools','soc skills','cyber skills','nmap','wireshark','metasploit','kali','サイバーセキュリティ','セキュリティスキル','セキュリティ経験'],a:'a.skills.security'},
{id:'skills.support',p:['support skills','crm skills','customer support','サポートスキル'],a:'a.skills.support'},
{id:'skills.marketing',p:['marketing skills','sales skills','social media skills','マーケティングスキル'],a:'a.skills.marketing'},
{id:'certifications',p:['certifications','certificates','google cybersecurity','certified','資格','修了証'],a:'a.certifications',act:[{label:'act.certs',href:'certificates.html'}]},
{id:'availability',p:['available','are you available','availability','notice period','notice','入社可能時期','when can he join','joining','start date','入社可能','いつから','通知期間','いつ入社','入社できます',"immediate joiner","join immediately","when can you start","start immediately","即入社できますか","すぐ入社",'when can you join','when can you join us','join us','how soon can you start','how soon can you join','can you join','when can he start','how soon can he start','when could you start','when could you join','could you join','could you start','could you join us','could you start with us','how soon could you start','how soon could you join','could you join immediately','when could you begin','could you begin','earliest start','join date','joining date','how soon','いつ入社できますか','入社日','開始時期','start tomorrow','can you start','start working','join tomorrow','start immediately tomorrow','how much notice','notice do you need','need to serve','serve notice','notice to serve','入社はいつ頃になります','入社はいつ頃','入社はいつ','いつ頃入社','入社時期','free to start','when are you free','free to join','available to start','when are you free to start','free to start working','いつから働けますか','勤務開始可能','for joining','joining in','joining by','join in','join by','start by','start in','when can you go to work','when could you go to work','how soon can you go to work','when can you go to the office','when can you be in the office','when can you report to the office','when can you start at the office','when can you report for work','when can you show up at the office','when can you be at work','when could you report for work','how soon can you report for work','when can you start work','when can you make it to the office','when can you enter the office','when can you reach here','when can you be here'],a:'a.availability' /* v8.6.10 (K4 neighbour): when-anchored go-to-work is availability, where-anchored is kochar */,act:[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'freelanceRate',p:['freelance rate','freelance rates','freelance charge','freelance charges','charge for a website','charges for a website','website price','website cost','cost of a website','price of a website','price for a website','cost to build a website','how much for a website','how much does a website cost','how much would a website cost','how much do you charge','what do you charge','your charges','website quotation','quotation for a website','quote for a website','project cost','project price','freelance pricing','rate for freelance work','charges for freelance work','price for freelance work','cost for freelance work','how much do you charge for freelance work','website charges','web development cost','web development price','how much did','how much did you charge','what did you charge','how much were you paid','how much did they pay you','how much did you get paid','did you get paid','how much was the project','ウェブサイトの料金','制作費','見積もり','フリーランス料金','ウェブサイト制作費','料金はいくら','did asn pay','asn pay','pay for the website','what did they pay','did they pay','paid for the website','website payment','payment for the website','how much did asn','asn finserv pay','pay you for','did the client pay','client pay','what did the client pay','how much did the client pay','asnの料金','クライアントの料金','asn payment','the asn payment','how much was the payment','payment for asn','asn paid','payment amount','how much was asn paid'],a:'a.freelanceRate',act:[{label:'act.whatsapp',href:WA},{label:'act.email',href:MAIL}],follow:[{label:'chip.projects',q:'show me projects'}]},
{id:'salary',p:['salary','pay','expected salary','expected pay','expected ctc','ctc','compensation','how much salary','how much pay','how much ctc','how much do you expect','how much are you expecting','salary for this role','pay for this role','ctc for this role','salary you expect','pay you expect','ctc you expect','monthly salary','salary per month','job salary','role salary','compensation for this role','給与','年収','希望給与','給料',"package","hike","appraisal","salary expectation","希望年収","給与希望","希望給与は","給与希望は","年収希望",'40k','40 000','40000','k ok','k work','k per month','k month','k salary','k ctc','k a month','k fine','per month','a month','month ok','month work','per month ok','a month work','lpa','lakh','lakhs','per annum','annual package','monthly package','in hand','take home','budget ok','budget work','is that ok','would that work','月給','希望月給','給与はいくら','いくら希望','万ルピー','給与は大丈夫'],a:'a.salary'}, /* v8.6.4 (E6): figure/budget questions route to the figure-free deflection */
{id:'location',p:['location','where','based','relocate','relocation','noida','gurgaon','gurugram','delhi','勤務地','転居','所在地','どこに住んで','住んでいます','home city','your home city','your city','which city do you live in','city do you live in','where do you live in','city are you based in'],a:'a.location'},
{id:'workstyle',p:['working days','five day','5 day','six day','night shift','rotational','shifts','勤務日','夜勤','シフト','weekends','weekend','work weekends','working weekends','work on weekends','weekend work','saturdays','sundays','work hours','working hours','your hours','overtime','work overtime','shift timings','flexible hours','weekend working','週末','週末勤務','土日'],a:'a.workstyle'},
{id:'hiring',p:['hire','hire you','want to hire','hiring process','採用したい','next steps','how to hire','recruit','採用','採用プロセス','次のステップ'],a:'a.hiring',act:[{label:'act.hire',href:'hire-me.html'},{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'interview',p:['interview','interview availability','schedule a call','meet','面接',"schedule interview","interview slot","talk tomorrow","talk about the role","can we talk","talk tomorrow morning","talk this week","speak tomorrow","call tomorrow","talk about the job","first round","hr round","面接の日程調整"],a:'a.interview',act:[{label:'act.whatsapp',href:WA},{label:'act.email',href:MAIL}]},
{id:'socials',p:['instagram','socials','social media','connect','follow','insta','handles','profiles','インスタ','ソーシャル','つながる','フォロー','follow you online','follow you','where can i follow','follow online','find you online','your profiles online'],a:'a.socials',act:SOCIAL_ACTS},
{id:'contact',p:['contact','reach','email','your email','email address','phone','phone number','whatsapp','call','連絡先を教えて','連絡','メール','電話',"get in touch","reach you","how to contact","連絡方法","連絡先"],a:'a.contact',act:SOCIAL_ACTS},
{id:'cv',p:['cv','resume','download cv','download resume','履歴書','cvをダウンロード',"share your cv","send cv","send resume","cvを送って","履歴書を送って","email me your cv","email your cv","email me your resume","email your resume","mail me your cv","mail your cv","mail me your resume","mail your resume","send your cv","send your resume","share your resume","your cv please","your resume please","cv please","resume please","send me your cv","send me the cv","send me the resume","email the cv","mail the resume","forward your cv","forward your resume","attach your cv","attach your resume","drop your cv","share the cv","share the resume","send me your resume please"],a:'a.cv',act:[{label:'act.cv',href:'resume.pdf',dl:1}]},
{id:'why',p:['why hire you','why hire','why should we hire','why should i hire','why suryansh','best candidate','why should we','why pick you','採用する理由','what makes you different','makes you different','stand out','what makes you stand out','different from other candidates','other candidates','why choose you','choose you','unique about you','what is unique','better than other candidates','standout','why you','なぜ採用すべき','なぜあなたを採用','採用すべき理由','他の候補者との違い','選ぶ理由','採用理由','なぜあなたなの','なぜあなた','他の候補者ではなく'],a:'a.why',act:[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'github',p:['github','repos','repositories','code','ソースコード','where is your code','your code','see your code','code online','your repos','see your repos'],a:'a.github',act:[{label:'act.github',href:GH}]},
{id:'linkedin',p:['linkedin','linkedin profile'],a:'a.linkedin',act:[{label:'act.linkedin',href:LI}]},
{id:'tour',p:['tour','guide me','show me around','walk me','案内','ツアー'],a:'a.tour',act:[{label:'act.goZone',zone:'#story'}]},
{id:'theme',p:['theme','dark mode','light mode','dark','light','テーマ','ダークモード'],a:'a.theme',act:[{label:'act.toggleTheme',fn:'theme'}]},
{id:'language',p:['switch language','switch to japanese','switch to english','change language','japanese version','english version','site language','website language','language switch','in japanese','in english','日本語に切り替えて','英語に切り替えて','日本語版','英語版','言語を切り替えて','日本語で答えて','英語で答えて','日本語にしてください','英語にしてください'],a:'a.language',act:[{label:'act.switchLang',fn:'lang'}]},
{id:'languages',p:['languages spoken','spoken languages','languages do you speak','languages you speak','do you speak hindi','speak hindi','hindi fluently','english and hindi','languages can you speak','do you speak english','speak english','english fluently','hindi','話せる言語','何語を話せますか','話せる言葉','ヒンディー語','ヒンディー語を話せますか'],a:'a.languages'},
{id:'game',p:['game','badges','stamps','how does this site work','atlas game','easter egg','バッジ','ゲーム'],a:'a.game'},
{id:'inspection',p:['inspection','audit scores','seo score','geo score','self audit','検査','スコア'],a:'a.inspection',zone:'#inspection',act:[{label:'act.goZone',zone:'#inspection'}]},
{id:'debate',p:['debate','debating','champion','ディベート'],a:'a.debate'},
{id:'hobbies',p:['hobbies','hobby','fun','personal','free time','趣味'],a:'a.hobbies',act:[{label:'act.email',href:MAIL}]},
{id:'voiceHelp',p:['voice','mic','microphone','talk to you','音声','マイク'],a:'a.voiceHelp'},
{id:'thanks',p:['thanks','thank you','thank u','great','awesome','arigato','ありがとう','ありがとうございます'],a:'a.thanks'},
{id:'bye',p:['bye','goodbye','see you','see ya','good night','さようなら','またね','じゃあね'],a:'a.bye',act:[{label:'act.whatsapp',href:WA}]},
{id:'why_shiv',p:['why shiv','why not suryansh','shiv or suryansh','your name','pet name','なぜシヴ','名前の由来'],a:'a.whyShiv'},
{id:'virtual',p:['are you real','are you ai','are you a bot','virtual','real suryansh','本物','AIですか'],a:'a.virtual',act:[{label:'act.whatsapp',href:WA},{label:'act.email',href:MAIL}]},
{id:'achievements',p:['achievements','accomplishments','results','proof','metrics','実績','成果'],a:'a.achievements',zone:'#trophies',follow:[{label:'chip.projects',q:'show me projects'},{label:'chip.hire',q:'are you available to hire'}]},
{id:'personality',p:['personality','work style','how do you work','working style','性格','働き方'],a:'a.personality'},
{id:'strengths',p:['strengths','strength','strong points','強み','good at','what are you good at','best at','your strengths are'],a:'a.strengths',follow:[{label:'chip.projects',q:'show me projects'}]},
{id:'startup',p:['startup','agency','business','rudra','co-founder','cofounder','future plans','起業','事業','将来','スタートアップ'],a:'a.startup'},
{id:'future',p:['future','career goals','goals','where do you see yourself','growth','将来','目標','キャリア'],a:'a.future'},
{id:'japanese',p:['japanese site','japanese cv','rirekisho','japan site','japanese page','in japanese','日本語サイト','履歴書'],a:'a.japanese',act:[{label:'act.cvJa',href:'resume-ja.pdf',dl:1}]},
{id:'workmode',p:['remote','hybrid','work from home','wfh','onsite','on-site','リモート','ハイブリッド','work remotely','remotely','remote or onsite','onsite or remote','remote work','hybrid work','work mode','working mode','remote job','onsite job','work from office','work from the office','office based','remote or hybrid','hybrid or remote','working from home','working remotely','working onsite','working on site','working hybrid','is remote an option','remote an option','wfh option','coming into the office','come into the office','into the office','office every day','in office','work in office','office daily','daily office','attend office','coming to the office','come to the office','every day in office','office attendance','come to office','coming to office','go to office'],a:'a.workmode'},
{id:'response',p:['response time','how fast','reply','respond','返信','対応時間'],a:'a.response',act:[{label:'act.whatsapp',href:WA}]},
{id:'relocation',p:['relocate','relocation','転居','引っ越し','relocation possible','can you relocate','転居できますか','引っ越しできますか'],a:'a.relocation'},
{id:'securityProjects',p:['security projects','phishing campaign','ransomware','soc experience','セキュリティプロジェクト'],a:'a.securityProjects',zone:'#projects'},
{id:'tools',p:['tools','tech stack','stack','software','ツール','技術スタック','tools you use','tools do you use','which tools','your tech stack','tech stack you use','what tools','programming languages you use','coding tools','languages you code with'],a:'a.tools',zone:'#skills'},
{id:'private',p:['age','date of birth','dob','address','home address','family','girlfriend','religion','caste','politics','年齢','住所','家族'],a:'a.private',act:[{label:'act.email',href:MAIL}]}
];
var ZONE_NAV=[
 {zone:'#story',keys:['story','story ridge','about','ストーリー']},
 {zone:'#projects',keys:['workshops','projects','demos','ワークショップ','プロジェクト']},
 {zone:'#experience',keys:['experience','route log','jobs','職務経験','ルート']},
 {zone:'#trophies',keys:['trophies','trophy','achievements','トロフィー','実績']},
 {zone:'#skills',keys:['skills','toolbelt','tools','スキル','ツール']},
 {zone:'#library',keys:['library','education','certificates','図書室','学歴']},
 {zone:'#inspection',keys:['inspection','audit','検査','監査']},
 {zone:'#faq',keys:['faq','noticeboard','questions','掲示板','質問']},
 {zone:'#contact',keys:['contact','finale','trailhead','お問い合わせ']},
 {zone:'#home',keys:['basecamp','home','start','top','ベースキャンプ','最初']},
 {zone:'certificates.html',keys:['certificates page','certificates','資格ページ','資格一覧']},
 {zone:'hire-me.html',keys:['hire me page','hiring page','採用ページ']}
];

/* ================= Matcher (typo-tolerant) ================= */
function norm(s){return String(s||'').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();}
function toks(s){return norm(s).split(' ').filter(Boolean);}
function lev(a,b){if(a===b)return 0;var m=a.length,n=b.length;if(Math.abs(m-n)>2)return 3;var d=[];for(var i=0;i<=m;i++)d[i]=[i];for(var j=0;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++)for(j=1;j<=n;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));}return d[m][n];}
function tokMatch(a,b){if(a===b)return 1;if(a.length>=4&&b.length>=4&&a.charAt(0)===b.charAt(0)){var d=lev(a,b);if(d===1)return .85;if(d===2&&a.length>=6)return .6;}if(a.length>=3&&b.indexOf(a)===0)return .7;return 0;}
function isCJK(s){return /[\u3040-\u30ff\u4e00-\u9fff]/.test(s);}
function scoreEntry(entry,q,qt){
 var best=0,cjk=isCJK(q);
 entry.p.forEach(function(ph){
  var p=norm(ph);
  if(cjk||isCJK(ph)){ var ci=q.indexOf(ph); if(ci<0)ci=norm(q).indexOf(p); if(ci>=0) best=Math.max(best,2.2+Math.min(ph.length/12,.8)+(q.length?0.3*(1-ci/Math.max(1,q.length)):0)); return; } /* longer CJK phrase = more specific intent wins ties */
  /* v8.5 specificity scoring: a matched phrase earns more when it covers
     more of the query and when it starts earlier (the question word
     anchors the intent). Fixes the tie where "why hire you" scored
     'hire you' (hiring) == 'why hire' (why) and KB order picked hiring. */
  var at=(' '+q).indexOf(' '+p);
  /* v8.5.1 (F1): multi-token phrases must end on a word boundary for the
     fast path — 'about you' must not fast-match inside 'about your …',
     which let the generic prefix outrank the topic noun in "tell me
     about your projects". Single tokens keep prefix behaviour
     ('skills' still matches 'skillset'). */
  var endOk=true; if(at>=0&&(toks(ph).length>1||p.length<=3)){var ec=(' '+q).charAt(at+1+p.length); if(ec&&/[\p{L}\p{N}]/u.test(ec))endOk=false;}
  if(p.length>=2&&at>=0&&endOk){var cov=Math.min(1,toks(ph).length/Math.max(1,qt.length));var early=q.length?1-(at/Math.max(1,q.length)):1;best=Math.max(best,2+cov*.6+early*.3+Math.min(p.length/60,.2));return;} /* word-start substring: 'they' must not match 'hey'; 'skillset' still matches 'skills' */
  var pt=toks(ph);if(!pt.length)return;
  var sum=0;pt.forEach(function(w){var m=0;qt.forEach(function(x){m=Math.max(m,tokMatch(x,w));});sum+=m;});
  var sc=sum/pt.length; var strong=pt.some(function(w){return qt.some(function(x){return tokMatch(x,w)>=.85;});}); if(!strong)sc*=.55; if(pt.length>=3&&sum<pt.length-.34)sc*=.6; /* v8.5: a 3+ word phrase missing a content word is a near-miss, not a match ("tell me a joke…" vs "tell me about yourself") */ if(sc>best)best=sc;
 });
 return best;
}
var state={lastDemo:null,lastIntent:null,manualUntil:0,zoneIdx:-1,mode:'idle',speaking:false,listening:false,voiceOn:false,chatMode:'text'};
/* v8.5.1: negation + multi-part handling. "not X, tell me Y" answers Y;
   "Y, not X" answers Y; JA 「XではなくY」 answers Y. Multi-part
   questions answer the main ask and offer the rest as chips. */
/* v8.5.3 context guards: bare topics are implicit-self ONLY when no explicit
   external subject is named. See the guard table above the KB. */
var SELF_CTX=/\b(you|your|yours|yourself|he|his|him|himself|suryansh|shiv)\b/;
var SITE_CTX=/\b(demo|demos|site|website|portfolio|workshop|workshops|atlas|built|build|project|projects|shiv|suryansh|asn|finserv)\b/;
var JOB_CTX=/\b(job|role|roles|hiring|hire|offer|interview|ctc|salary|compensation|package|position|work)\b/;
var CODE_CTX=/\b(code|coding|programming|program|developer|development|python|java|javascript|html|css|wordpress|tech stack|technologies)\b/;
var MONEY_CTX=/\b(charge|charges|charged|rate|rates|price|cost|quote|quotation|fee|fees|budget|how much|pay|paid|payment|payments|amount)\b/;
var FREELANCE_CTX=/\b(freelance|client|clients|website|web site|project|quotation|quote)\b/;
var SALARY_CTX=/\b(salary|ctc|compensation|package|hike|appraisal)\b|\b(expected|expect|expecting)\s+(salary|pay|ctc|compensation)\b|\b(pay|expect|expecting|expected)\b[^.]*\b(role|job|monthly|month)\b|\b(expect|expecting|expected)\b[^.]*\b(salary|pay|ctc|compensation)\b|\b(salary|pay|ctc|compensation)\b[^.]*\b(expect|expecting|expected)\b|\bhow much\b[^.]*\b(expect|expecting)\b|\b\d{2,3}k\b|\b(40 000|40000|lpa|lakh|lakhs|per annum|annual|pa|in hand|take home)\b|\b(budget|afford\w*)\b[^.]*\b(ok|okay|work|works|fine|acceptable|enough)\b/; /* v8.6.4 (E6): figure-mentioning questions route to the figure-free deflection */
function cjkTopicPresent(q){
 var found=false;
 KB.forEach(function(e){ if(e.id==='language'||e.id==='japanese')return; e.p.forEach(function(ph){ if(isCJK(ph)&&ph.length>=3&&q.indexOf(ph)>=0)found=true; }); });
 return found;
}
/* v8.6.5 (F2): generic numeric-figure salary guard. A bare amount
   (4-6 digits; comma-grouped in the raw question -> space-grouped after
   norm; Rs/INR/rupees prefixes; k/LPA/lakh forms) in offer/acceptance
   context ("would X work", "is X ok/fine/enough", "can you accept X",
   per-month/offer wording) is a salary question -> figure-free
   deflection. Exclusions: years 1900-2099 without currency/month
   context, phone-like digit sequences, counts (figure followed by
   projects/demos/tickets/...), CGPA decimals ("7 67" never forms a
   figure: grouped forms need a final 3-digit group). */
/* v8.6.10 (K5): structural count-noun exclusion as a figure-to-frame
   token scan — walk every token after the figure until the frame verb
   (sound/ok/work/fine/...) or the end of the question. Salary-context
   tokens (monthly/total/gross/net/yearly/a month/per month/annual/pa/
   plus/...) are transparent and never rescue a count noun that follows
   them ("48000 monthly visitors" is a count, never an offer); salary
   nouns (salary/pay/ctc/package/...) are transparent (v8.6.11 L4: a
   count noun after a salary noun still vetoes); any other
   token in the span is a count noun, so unlisted count nouns cannot
   leak by construction. */
function figureFollowOk(s,end){
 var toks=s.slice(end).trim().split(/\s+/).filter(Boolean);
 for(var i=0;i<toks.length;i++){
  var t=toks[i].replace(/[^a-z0-9]/g,'');
  if(!t||/^\d+$/.test(t))continue;
  if(/^(salary|pay|ctc|package|compensation|income|amount|figure|wage|wages|stipend|budget|offer)$/.test(t))continue; /* v8.6.11 (L4): salary nouns are transparent — a count noun anywhere later in the span vetoes salary ("48000 monthly salary visitors" is a count); salary-only spans still end true */
  if(/^(sound|sounds|ok|okay|fine|work|works|good|alright|acceptable|enough|look|looks|seem|seems|do|does|is|are|be|will|would|can|could|should|take|takes|accept|how)$/.test(t))return true; /* frame verb reached with no count noun in the span */
  if(t==='for'){ /* purpose frame: "30000 for a website" / "48000 for the job" is an amount, "48000 for visitors" is a count */
   for(var j=i+1;j<toks.length;j++){var n=toks[j].replace(/[^a-z0-9]/g,'');if(/^(a|an|the)$/.test(n))continue;if(/^(website|site|job|role|position|project|joining|working|you|me|us|this|that)$/.test(n))return true;break;}
   continue;
  }
  if(/^(month|monthly|per|annum|annually|year|yearly|annual|pa|pm|lakh|lakhs|lac|lpa|total|gross|net|plus|only|about|a|an|the|in|hand|home|you|your|that|this|it|as|benefits|bonus|variable|rupees|rupee|rs|inr|current|expected|joining|working|me|us|each|every)$/.test(t))continue; /* salary-context token: keep scanning to the frame end */
  return false; /* any other token in the figure-to-frame span is a count noun */
 }
 return true; /* figure at end / only salary-context tokens follow: "would you take 48000" */
}
/* v8.6.9 (J2): true when the question carries a figure followed by a
   count noun (never salary/freelance, never a bare year). */
function countFigurePresent(q){
 var s=' '+q+' ',m=s.match(/\b(\d{1,3}\s?k|\d{1,2}(?:\s\d{2})*\s\d{3}|\d{1,3}\s\d{3}|\d{4,6})\b/);
 if(!m)return false;
 var digits=m[1].replace(/\s/g,'').replace(/k$/,'');
 if(digits.length===4&&+digits>=1900&&+digits<=2099)return false; /* a year */
 return !figureFollowOk(s,m.index+m[0].length);
}
function numericFigure(q){
 var s=' '+q+' ';
 s=s.replace(/\b\d{4,6}\s\d{4,6}\b/g,' '); /* phone-like pairs, e.g. "85958 43182" */
 s=s.replace(/\b\d{7,}\b/g,' '); /* phone/ID-length runs */
 var fig=null,m;
 m=s.match(/\b\d{1,3}\s?k\b/); if(m&&figureFollowOk(s,m.index+m[0].length))fig=m[0]; /* v8.6.9 (J2): "50k visitors" is a count, not an offer */
 if(!fig){m=s.match(/\b\d{1,3}(?:\s\d{1,2})?\s(lpa|lakh|lakhs|lac)\b/); if(m&&figureFollowOk(s,m.index+m[0].length))fig=m[0];}
 if(!fig){
  var re=/\b(\d{1,2}(?:\s\d{2})*\s\d{3}|\d{1,3}\s\d{3}|\d{4,6})\b/g,mm;
  while((mm=re.exec(s))!==null){
   var raw=mm[1],digits=raw.replace(/\s/g,'');
   if(digits.length<4||digits.length>7)continue;
   var val=parseInt(digits,10);
   var before=s.slice(Math.max(0,mm.index-12),mm.index),after=s.slice(mm.index+raw.length,mm.index+raw.length+28);
   var currency=/\b(rs|inr|rupees|rupee)\s*$/.test(before)||/^\s*(rs|inr|rupees|rupee)\b/.test(after);
   var monthCtx=/^\s*(per month|monthly|a month|per annum|annually|in hand|take home)\b/.test(after);
   if(val>=1900&&val<=2099&&digits.length===4&&!currency&&!monthCtx)continue; /* a year, not an amount */
   if(!figureFollowOk(s,mm.index+raw.length))continue; /* v8.6.9 (J2): count noun after the figure */
   fig=raw;break;
  }
 }
 if(!fig)return false;
 if(/\b(rs|inr|rupees|rupee)\b/.test(q))return true;
 if(/\b(per month|monthly|a month|per annum|annually|annual|pa|yearly|in hand|take home|salary|ctc|compensation|package|offer|offering|offered|budget|pay|paying|plus|benefits)\b/.test(q))return true; /* v8.6.10 (K6): annual/pa are salary contexts */
 if(/\b(ok|okay|fine|alright|acceptable|enough|look|looks|seem|seems)\b/.test(q))return true; /* v8.6.9 (J2): bare acceptance context is safe once count nouns are structurally excluded */
 if(/\b(would|will|can|could|is|are|do|does)\b[^.]*\b(work|works|ok|okay|fine|acceptable|enough|accept|agree|doable|manageable|suit|suitable|good|alright)\b/.test(q))return true;
 if(/\b(accept|acceptable|enough|ok with|okay with|happy with|comfortable with|fine with|work for you|works for you|good for you|sound good|sounds good)\b/.test(q))return true;
 if(/\b(sound|sounds)\b/.test(q))return true; /* v8.6.7 (H3): "how does 48000 sound?" is a salary offer */
 if(/\b(join|joining|start|starting|begin|beginning)\b/.test(q))return true; /* v8.6.6 (G4): join/start for a figure is a salary offer (years/counts excluded above) */
 if(/\b(what about|how about)\b/.test(q))return true; /* v8.6.6 (F2 ext): "what about 38000?" */
 if(/\b(would|will|can|could)\b[^.]*\b(take|accept)\b/.test(q))return true; /* v8.6.6 (F2 ext): "would you take 48000?" */
 if(/\b(will|would)\b[^.]*\bdo\b/.test(q))return true; /* v8.6.6 (F2 ext): "will 55000 do?" */
 if(/\b(website|web site|project|freelance|client|clients)\b/.test(q)&&/\b(build|develop|design|make|create|charge|quote|cost|price)\b/.test(q))return true; /* priced build ask */
 return false;
}
function numericSalaryFigure(q){
 if(!numericFigure(q))return false;
 /* website/client/project amounts are freelance pricing, not job salary,
    unless a job context is also present */
 if(/\b(freelance|client|clients|website|web site|project|quotation|quote)\b/.test(q)&&!/\b(job|role|offer|offering|offered|salary|ctc|compensation|per month|monthly|a month|join|joining|position|hiring|interview)\b/.test(q))return false;
 return true;
}
function numericFreelanceFigure(q){
 if(!numericFigure(q))return false;
 return /\b(freelance|client|clients|website|web site|project|quotation|quote)\b/.test(q)&&!/\b(job|role|offer|offering|offered|salary|ctc|compensation|per month|monthly|a month|join|joining|position|hiring|interview)\b/.test(q);
}
/* v8.6.6 (G1-G3): comprehensive teamwork topic ownership. Internal-people
   contexts (other people/others, colleagues, teammates, coworkers, team
   members, alongside forms, past-tense behavioural "time you worked..."
   forms) belong to teamwork. Customer/client/stakeholder scenarios stay
   AI territory (situational guard), so they are excluded here unless an
   internal-people noun is also named. */
function teamworkContext(q){
 if(/\b(customer|client|stakeholder|ticket|incident|phishing|complaint|user|caller|visitor)\b/.test(q)&&!/\b(colleagues?|teammates?|team mates?|coworkers?|co workers?|other people|team members?)\b/.test(q))return false;
 if(/\b(teamwork|team player|team skills|team member|team members|teammates?|team mates?|coworkers?|co workers?|colleagues?|collaborat\w*|get along|getting along)\b/.test(q))return true;
 if(/\b(other people)\b/.test(q))return true;
 if(/\b(work|working|worked|works|collaborat\w*|get along|getting along|alongside|enjoy|comfortable)\b[^.]*\b(others|people|team|teams|other people|group|groups)\b/.test(q))return true;
 if(/\b(work|working|worked)\s+(with|in|alongside|as part of)\b/.test(q)&&/\b(team|teams|others|people|colleagues?|teammates?|coworkers?|group|groups)\b/.test(q))return true;
 if(/\b(group work|in a group|with a group|as a group|group setting|group project|group projects|group collaboration|working in groups|in groups)\b/.test(q))return true; /* v8.6.8 (I2): group framings are teamwork */
 if(/\b(work|working|worked)\s+alongside\b/.test(q))return true;
 if(/\b(difficult|tough|challenging)\s+(teammates?|team mates?|coworkers?|co workers?|colleagues?|team members?|people|person)\b/.test(q))return true;
 if(/\b(time|example|instance|occasion|situation)\b[^.]*\b(worked|working|collaborat\w*|teamed|led)\b/.test(q)&&/\b(team|teams|others|colleagues?|teammates?|coworkers?|people|group|groups)\b/.test(q))return true;
 if(/\b(part of a team|in a team|team environment|in teams)\b/.test(q))return true;
 return false;
}
/* v8.6.7 (H1): previous-employer / work-history ownership. "where have
   you worked before" and friends belong to experience (the Route Log
   answer names Kochar current + Youth Capital + Vidyut), never to the
   home-base location answer. Present-tense "where do you work / where
   are you working" stays kochar; behavioural team questions stay
   teamwork (guarded at the boost). */
/* v8.6.13 (N1): present work-location frame — where-anchor + present
   aux + subject + ANY adverbial filler + work/working/employed family.
   Adverbs (currently/exactly/now/presently/...) may sit anywhere between
   the where-anchor and the work verb; the frame, not an adverb list,
   owns the question. Past/history markers, work-on (projects),
   work-with (teamwork/tools) and from-home/remote controls excluded. */
function currentWorkLocationFrame(q){
 if(!/\bwhere\b/.test(q))return false;
 if(/\b(worked|were|was|did|have|had|before|previously|earlier|past|former|previous|history|last)\b/.test(q))return false;
 if(/\bwork(ing)? on\b/.test(q))return false;
 if(/\b(work|working) with\b/.test(q))return false;
 if(/\b(from home|remotely|remote|hybrid|onsite|on-site|wfh)\b/.test(q))return false;
 if(/\bwhere\b[^.]*\b(do|does|are|is)\s+(you|he|suryansh|shiv)\b[^.]*\b(work|working|employed)\b/.test(q))return true;
 if(/\bwhere\b[^.]*\b(you|he)\s+(work|working|employed)\b/.test(q))return true;
 if(/\bwhere\s+(exactly|precisely|specifically|currently|presently|now)\b[^.]*\b(work|working|employed)\b/.test(q))return true;
 return false;
}
/* v8.6.13 (N2): work-destination frame — where-anchor + subject + ANY
   verb phrase + destination anchor (to/in + for-work/to-work/office, a
   bare for-work anchor, or a habitual frequency anchor every
   morning/day/daily). The verb is deliberately unconstrained
   (ride/cycle/trek/swipe in/nonsense verbs all route alike); distance
   and how forms never carry the where-anchor, and live/based/school/
   home destinations carry no work anchor. */
function workDestinationFrame(q){
 if(!/\bwhere\b/.test(q))return false;
 if(/\b(school|college|university|gym|home|market|hospital|temple|church)\b/.test(q)&&!/\b(for work|to work|office|workplace)\b/.test(q))return false;
 if(/\bwhere\b[^.]*\b(do|does)\s+(you|he|suryansh|shiv)\b[^.]*\b(to|in|into|in to)\b[^.]*\b(for work|to work|office|workplace|every morning|every day|each morning|each day|daily|weekdays?)\b/.test(q))return true;
 if(/\bwhere\b[^.]*\b(do|does)\s+(you|he|suryansh|shiv)\b[^.]*\b(for work)\b/.test(q))return true;
 if(/\bwhere\b[^.]*\b(do|does)\s+(you|he|suryansh|shiv)\b[^.]*\b(every morning|every day|each morning|each day|daily)\b/.test(q))return true;
 return false;
}
function workHistoryContext(q){
 /* shipped-work and worked-with-tool/client questions are projects/skills
    territory, not previous-employer questions */
 if(/\b(shipped|built|demos|projects|portfolio)\b/.test(q)&&!/\b(employers?|companies|jobs?|before|previous|previously|earlier|where)\b/.test(q))return false;
 if(/\b(worked|working|work) with\b/.test(q)&&!/\b(where|employers?|companies)\b/.test(q))return false;
 if(currentWorkLocationFrame(q))return false; /* v8.6.13 (N1): present where+work/employed is the current office, not history */
 if(/\b(worked|employed|employment|employers?)\b/.test(q)&&/\b(before|previously|earlier|past|former|previous|so far|last|history|where|companies|company|jobs?|employers?)\b/.test(q))return true;
 if(/\bwhere (have|did|were|was) you\b[^.]*\b(work|worked|working|employed|job|jobs)\b/.test(q))return true;
 if(/\b(worked|working|employed)\b[^.]*\b(before|previously|earlier|so far|in the past|anywhere else|elsewhere)\b/.test(q))return true;
 if(/\b(did|have) you work\b[^.]*\b(before|previously|earlier)\b/.test(q))return true;
 if(/\b(before|previously|earlier)\b[^.]*\b(worked|working|employed)\b/.test(q))return true;
 if(/\b(previous|past|former|earlier|last)\s+(job|jobs|company|companies|employer|employers|role|roles|work|employment)\b/.test(q))return true;
 if(/\b(work history|job history|employment history|previous employers|previous companies|companies you have worked|companies have you worked|worked at|been working|been employed|before kochar)\b/.test(q))return true;
 return false;
}
/* v8.6.8 (I1): shipped-work ownership. "what work have you shipped" and
   delivered/launched/released forms ask for the work itself (projects:
   ten demos + ASN client work), never the employer Route Log. */
function shippedContext(q){
 if(/\b(shipped|shipping)\b/.test(q))return true;
 if(/\b(delivered|launched|released|published)\b/.test(q)&&/\b(work|products?|websites?|sites?|projects?|apps?|demos?|portfolio|you|your|he|his)\b/.test(q))return true;
 if(/\bship\b/.test(q)&&/\b(work|products?|websites?|sites?|projects?|apps?|demos?|you|your)\b/.test(q))return true;
 return false;
}
/* v8.6.11 (L3): when-anchored office/work timing ownership. "when can
   you report for work / go to the office / be at work" asks for the
   joining date (availability), never the current-job description.
   Come-to-office attendance forms stay workmode ("start coming" is
   timing); past-tense start questions stay history; schedule
   (weekend/shift) questions stay workstyle. */
/* v8.6.14 (O2): how-soon communication timing. "how soon can you get
   back to me / reply / call me" asks for the response time, never the
   joining date. Reply-class verbs (reply/respond/get back/answer...)
   are bare-ok; reach-class verbs (reach/call/message...) need a
   person object or end the question. Joining verbs and physical
   destinations (here/office) stay out. */
/* v8.6.15 (P1-c): work-object communication. A comm verb whose object
   is a ticket/client/customer/complaint/case is a work scenario (AI
   territory), never the response-time rule answer and never the
   joining date. The recruiter's own comms (my email/message/
   application) are not work objects and stay response timing. */
function workObjectComm(q){
 /* v8.6.16 (Q2): comm verb + with/to/on + work object (customer/
    client/user/complaint/ticket...) is a work scenario for the AI
    layer — follow-up/circle-back/check-in with-forms, loop-in,
    get-hold-of and keep-posted alongside the direct-object forms.
    Recruiter objects (me/us, my email) never match. */
 var obj='(the\\s+|a\\s+|an\\s+|our\\s+|your\\s+|that\\s+|this\\s+|any\\s+)?(ticket|tickets|client|clients|customer|customers|complaint|complaints|case|cases|stakeholder|stakeholders|caller|callers|visitor|visitors|user|users|lead|leads|issue|issues|problem|problems|enquiry|enquiries|inquiry|inquiries)';
 if(new RegExp('\\b(follow up|reach out|circle back|loop back|check in|touch base|connect|get back|report back|get in touch|stay in touch|keep in touch|be in touch|respond|reply|call|contact|update|inform|notify|buzz|message|email|ring|ping|text|whatsapp|dm|write|talk|speak|chat|meet|handle|deal|phone|mail|revert|acknowledge|voice note|direct message)\\s+(with|to|on)\\s+'+obj+'\\b').test(q))return true;
 if(new RegExp('\\b(follow up on|reach out to|respond to|reply to|get back to|call|contact|update|inform|notify|buzz|message|email|ring|ping|text|touch base with|circle back to|loop back to|connect with|write to|talk to|speak to|handle|deal with|dm|whatsapp|phone|mail|voice note|acknowledge|answer|revert|direct message|call back|ring back|text back|message back|write back|meet)\\s+'+obj+'\\b').test(q))return true;
 if(new RegExp('\\b(loop|bring) in\\s+'+obj+'\\b').test(q))return true;
 if(new RegExp('\\b(loop|bring)\\s+'+obj+'\\s+in\\b').test(q))return true;
 if(new RegExp('\\bget (a )?hold of\\s+'+obj+'\\b').test(q))return true;
 if(new RegExp('\\bkeep\\s+'+obj+'\\s+(posted|updated|informed|in the loop)\\b').test(q))return true;
 if(new RegExp('\\blet\\s+'+obj+'\\s+know\\b').test(q))return true;
 if(new RegExp('\\b(share|send|give|provide|drop)\\s+'+obj+'\\s+(an\\s+|the\\s+)?update\\b').test(q))return true;
 /* v8.6.17 (R1): direct-object comm forms — drop/send the client a
    message, confirm/acknowledge receipt to the client. Recruiter
    objects (me/us) never match, so drop-me-a-message / answer-me /
    revert-to-me stay response timing. */
 if(new RegExp('\\b(drop|send|give|shoot)\\s+'+obj+'\\s+(a\\s+|an\\s+|the\\s+)(message|line|note|mail|email|text|dm|voice note|call)\\b').test(q))return true;
 if(new RegExp('\\b(send|drop|share|give)\\s+(a\\s+|an\\s+|the\\s+)(message|line|note|mail|email|text|voice note|update)\\s+(to|with|for)\\s+'+obj+'\\b').test(q))return true;
 if(new RegExp('\\b(confirm|acknowledge)\\s+(receipt|receiving)\\s+(to|for|from)\\s+'+obj+'\\b').test(q))return true;
 if(new RegExp('\\b(confirm|acknowledge)\\s+(receipt|receiving)\\s+of\\s+'+obj+'\\b').test(q))return true;
 return false;
}
/* v8.6.20 (U1 structural): inverted how-soon ownership. Under a timing
   anchor (how soon/quickly/when + modal), availability requires POSITIVE
   joining evidence — start/join/begin + work/team/us/office-arrival,
   work-with + people, be-available/free statives, notice vocabulary.
   Every other verb phrase (any verb + any object, pronoun objects,
   start+gerund work actions, nonsense verbs) is a work scenario for
   the AI layer, so the bare "how soon can you" availability phrase can
   never capture it. Known non-availability families keep their own
   routing: recruiter-object comms (me/us) -> response, meet/talk +
   manager/recruiter/team and call scheduling -> interview, office
   comms -> contact, explicit demo/skills/topic asks keep their topic,
   send-me-your-resume -> cv, recurring-schedule/workmode forms keep
   workstyle/workmode, onboard/train + team keeps joining semantics. */
function workObjectTiming(q){
 var m=q.match(/\b(?:how soon|how quickly|how fast|how rapidly|how swiftly|when)\b[^.]*?\b(?:can|could|will|would)\s+(?:you|he|we)\s+(.+)$/);
 if(!m)return false;
 var rest=m[1].trim().replace(/^(possibly|realistically|actually|just|please)\s+/,'');
 /* recurring-schedule / workmode frames keep workstyle/workmode */
 if(recurringDayContext(q))return false;
 if(/\b(weekend|weekends|shift|shifts|night shift|rotational|overtime|working hours|work hours)\b/.test(rest))return false;
 if(/\b(work|working)\s+from\s+(home|the office|office)\b/.test(rest))return false;
 if(/\b(remote|remotely|hybrid|wfh|onsite|on-site)\b/.test(rest))return false;
 /* statives keep S3/U3 routing (availability / interview / response) */
 if(/^(be|stay|remain|keep)\s+(available|free|around|reachable|contactable|ready|set|prepared|open|reached)\b/.test(rest))return false;
 if(/^(be|stay|keep|remain)\s+in\s+(touch|contact)\b/.test(rest))return false;
 if(/^make time\b/.test(rest))return false;
 if(/^be on call\b/.test(rest))return false;
 if(/^keep\s+(your\s+|the\s+)?(phone|mobile)\s+number\b/.test(rest))return true; /* v8.6.22 (W3): keep-number is not the reachable stative — AI-eligible fallback, never the joining date */
 if(/^keep\s+(your\s+|the\s+)?(phone|mobile)\b/.test(rest))return false; /* v8.6.20 (U3-c): phone/mobile reachability stative */
 /* joining evidence: start/begin + work/team/us/dates; start+gerund work actions are situational */
 if(/^(start|begin)\s+working\s+(with|for)\b/.test(rest))return false;
 if(/^(start|begin)\s+working\s*(tomorrow|today|immediately|soon|next|this|on\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow)|in\s+\d+|by\s+\w+)?\s*$/.test(rest))return false;
 if(/^(start|begin)\s+(the\s+|your\s+)?(job|work|role|position)\b/.test(rest))return false;
 if(/^(start|begin)\s+(tomorrow|today|immediately|soon|next|this|on\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow)|in\s+\d+|by\s+\w+|with|at|for|coming|come)\b/.test(rest))return false;
 if(/^(start|begin)\s*$/.test(rest))return false;
 if(/^(join|joining)\b/.test(rest))return false; /* join us/team/company/office; join-a-call is interview (U3-b) */
 if(/^(work|working)\s+(with|for)\b/.test(rest))return false; /* work-with people/team is joining semantics */
 if(/^work(ing)?\s*$/.test(rest))return false;
 if(/^(onboard|train)\b[^.]*\bteams?\b/.test(rest))return false; /* onboard/train + team is joining semantics (T1 control) */
 if(/\bnotice\b/.test(rest))return false; /* serve/complete notice is joining vocabulary */
 /* arrival destinations keep availability/workmode (whenWorkTiming) */
 if(/\b(office|workplace)\b/.test(rest))return false; /* office mention under a timing anchor is arrival/contact territory */
 if(/\b(to|into|in to|at|in|for)\s+(the\s+|our\s+|your\s+)?work\b/.test(rest))return false;
 if(/^(go|report|be|get|head|come|enter|reach|arrive|show up|turn up|make it|present|appear|walk in)\b[^.]*\b(work|here)\b/.test(rest))return false;
 if(/^(come|coming)\b/.test(rest))return false;
 /* interview family */
 if(/^(meet|talk|speak|chat)\b/.test(rest)&&/\b(managers?|recruiters?|teams?|hiring manager|me|us)\b/.test(rest)&&!/\b(clients?|customers?|stakeholders?|users?|callers?|visitors?|vendors?|partners?|applicants?|candidates?|leads?)\b/.test(rest))return false;
 if(/^(schedule|arrange|book|set up|setup|attend)\s+(a|an|the)\s+[\w-]+\b/.test(rest))return false; /* v8.6.23 (X3): event-scheduling verbs + any noun are scheduling, not a work scenario */
 if(/^(do|have|join|take|call)\s+(a|an|the)\s+([\w-]+\s+){0,2}?(call|chat|meeting|interview|webinar|conference|sync|catch up|demo|presentation|workshop|screening|one on one|round|breakfast|brunch|seminar|session|briefing|orientation|town hall|discussion|meet|zoom|huddle|standup|walkthrough|tour|kickoff|retrospective|review|onboarding|meetup|gathering)\b/.test(rest))return false; /* v8.6.22 (W4): the event-noun family generally is scheduling, not a work scenario */
 if(/^(hop|jump|get|be|join)\s+(on\s+)?(a|the)\s+([\w-]+\s+){0,2}?call\b(?!\s+(centre|center))/.test(rest))return false; /* v8.6.20 (U3-b): adjective-tolerant on-a-call */
 if(/^(talk|speak|chat|meet)\s*$/.test(rest))return false;
 if(/^(talk|speak|chat)\s+(to|with)\s+(me|us)\b/.test(rest))return false;
 if(/^(talk|speak|chat|meet)\s+(tomorrow|today|tonight|later|soon|this week|next week)\b/.test(rest))return false;
 if(/^(call|chat)\s+(tomorrow|today|tonight|this week|next week)\b/.test(rest))return false;
 /* walk-through: work topics are situational (U1-f); profile topics keep their answer */
 if(/^(walk me through|take me through|run me through)\b/.test(rest)&&/\b(client|clients|customer|customers|ticket|tickets|issue|issues|problem|problems|case|cases|complaint|complaints|account|accounts|request|requests|stakeholder|stakeholders|user|users|caller|callers|visitor|visitors|vendor|vendors|partner|partners|lead|leads|enquiry|enquiries|inquiry|inquiries|situation|incident|escalation)\b/.test(rest))return true;
 /* explicit demo/skills/topic asks keep their topic */
 if(/^(show|open|see|view|demo|showcase|present|send|share|give|tell|list|explain|describe|walk me through|take me through|run me through)\b/.test(rest)&&/\b(demo|demos|projects?|skills?|skill set|cv|resume|portfolio|experience|education|certifications?|certificates?|certs?|background|yourself|about you|crm|phishing|copilot|echo|atlas|soc|seo|toolkit|trainer|planner|workflow|roi|asn|finserv|website|site|game|your work|his work|linkedin|github|instagram|references?|salary|contact details|email address|phone number|mobile number|contact number|whatsapp number|date of birth|home address|your address|your age)\b/.test(rest))return false; /* v8.6.21 (V2): named-topic send asks (certificates/linkedin/contact details/salary) keep their topic; v8.6.22 (W2/W6): contact-object and sensitive-personal objects keep their contact/private routing, never situational */
 /* recruiter-object comms keep response timing */
 /* v8.6.21 (V2): the send family is object-aware — send/share/drop/
    give/forward/pass/shoot/write + me/us keeps response timing only
    for comm-noun objects; any other object (offer letter, documents,
    contract, invoice...) is not joining evidence and routes to the
    AI-eligible fallback, never the joining date. Modified "details"
    (bank/personal/account/contact...) is not a comm noun (V2-b);
    named topics already returned false above. */
 if(/^(send|share|drop|give|forward|pass|shoot|write)\s+(me|us)\b/.test(rest)){
  if(/^(send|share|drop|give|forward|pass|shoot|write)\s+(me|us)\s*$/.test(rest))return false; /* bare write/send-me keeps comm timing */
  if(/\b(note|line|message|mail|email|text|update|report|summary|heads up|calendar invite|invite|thoughts|reply|dm|voice note|call)\b/.test(rest))return false;
  if(/\bdetails\b/.test(rest)&&!/\b(bank|personal|account|payment|salary|pan|id|identity|contact)\s+details\b/.test(rest))return false;
  return true;
 }
 if(/^(reply|respond|revert|get back|write back|call back|ring back|message back|text back|answer|call|email|message|text|ping|whatsapp|dm|write|reach|contact|phone|ring|mail|brief|reassure|update|inform|notify|tell|let|keep|follow up|reach out|circle back|loop back|check in|touch base|connect|confirm|acknowledge|buzz|voice note|direct message)\s+(to\s+|with\s+|for\s+)?(me|us)\b/.test(rest))return false;
 if(/^(send|share|drop|give|write|forward|pass|shoot)\s+(a|an|the|your)\s+([\w-]+\s+){0,3}?(note|line|message|mail|email|text|update|details|report|summary|heads up|calendar invite|invite|thoughts|reply|call|dm|voice note)\s+(to|with|for)\s+(me|us)\b/.test(rest))return false;
 if(/^(reply|respond|answer|get back|write back|revert|call back|ring back|message back|text back|call|email|message|text|ping|whatsapp|phone|ring|mail|contact|reach|follow up)\s+(to\s+|with\s+|on\s+)?(my|our)\s+(email|mail|message|application|call|text|enquiry|inquiry|question)\b/.test(rest))return false;
 if(/^(reply|respond|answer|get back|write back|revert|revert back|call back|ring back|message back|text back)\s*(soon|quickly|today|tomorrow)?\s*$/.test(rest))return false;
 if(/^(reply|respond|revert|get back|write back)\s+about\b/.test(rest))return false; /* reply-about-a-topic is comm timing ("reply about the start date") */
 if(/^(respond|reply|answer|revert)\s+(to\s+)?(emails|messages|mails|texts|queries|questions)\b/.test(rest))return false; /* generic plural comm objects are comm timing; customer-qualified forms stay situational */
 if(/^(call|email|message|text|ping|whatsapp|phone|ring|mail|contact|reach|connect|report back|circle back|loop back|follow up|reach out|touch base|check in)\s*$/.test(rest))return false;
 if(/^(confirm|acknowledge)\s+(receipt|receiving)\b/.test(rest))return false;
 if(/^let\s+(me|us)\s+know\b/.test(rest))return false;
 if(/^keep\s+(me|us)\s+(posted|updated|informed|in the loop)\b/.test(rest))return false;
 if(/^get\s+(a\s+)?hold\s+of\s+(me|us)\b/.test(rest))return false;
 if(/^loop\s+(me|us)\s+in\b/.test(rest))return false;
 if(/^(share|send|give|provide|drop)\s+(an\s+|the\s+)?update\b/.test(rest))return false;
 if(/^get in touch\b/.test(rest))return false;
 /* bare help asks keep greeting territory (U1-g) */
 if(/^help\s+(me|us)\b/.test(rest))return false;
 if(/^help\s*$/.test(rest))return false;
 /* everything else under a timing anchor is a work scenario */
 return true;
}
/* v8.6.19 (T1-d): timing + work-with + team is joining semantics
   ("how soon can you work with our team"), never the teamwork topic. */
function workWithTeamTiming(q){
 return /\b(how soon|how quickly|how fast|how rapidly|how swiftly|when)\b[^.]*\b(can|could|will|would)\s+(you|he|we)\s+((start|begin)\s+)?(work|working)\s+(with|for)\s+((our|the|your|my)\s+)?(team|teams)\b/.test(q);
}
/* v8.6.15 (P2): recurring-weekday schedule context. Plural/every/
   alternate day names ("on sundays", "every sunday", "on weekdays")
   ask whether that schedule is acceptable (workstyle), never the
   joining date. Specific-date forms (tomorrow, this/next sunday,
   next week, bare singular "on sunday") stay availability. */
function recurringDayContext(q){
 if(/\b(tomorrow|today|tonight)\b/.test(q))return false;
 if(/\b(this|next|coming|upcoming)\s+(sunday|monday|tuesday|wednesday|thursday|friday|saturday|weekend|week|month)\b/.test(q))return false;
 if(/\b(on|every|each|alternate|alternating|all)\s+(sundays|saturdays|mondays|tuesdays|wednesdays|thursdays|fridays|weekends|weekdays)\b/.test(q))return true;
 if(/\b(every|each|alternate|alternating)\s+(sunday|monday|tuesday|wednesday|thursday|friday|saturday|weekend|weekday)\b/.test(q))return true;
 if(/\b(sundays|saturdays|mondays|tuesdays|wednesdays|thursdays|fridays|weekdays)\b/.test(q)&&/\b(work|working|available|availability|free|come|coming|attend|ok|okay|fine|possible|open)\b/.test(q))return true;
 return false;
}
function commTimingContext(q){
 var howSoon=/\bhow soon\b/.test(q);
 var howQuickly=/\bhow (quickly|fast|rapidly|swiftly)\b/.test(q); /* v8.6.16 (Q1-b): "how quickly" carries the same comm-timing frame as "how soon" for the get-in-touch/reach-out/statives families */
 /* v8.6.15 (P1): i-subject/update families also carry response timing
    under a when-anchor ("when will i hear from you", "when will you
    update me"); reach/call when-forms stay contact via phrases. */
 var whenComm=/\bwhen\b/.test(q)&&(/\bhear from (you|him|her|them)\b/.test(q)||/\blet (me|us) know\b/.test(q)||/\b(update|inform|notify) (me|us)\b/.test(q)||/\bkeep (me|us) (posted|updated|informed)\b/.test(q)||/\bconfirm (receipt|receiving)\b/.test(q)||/\b(be|stay|keep|remain) in (touch|contact)\b/.test(q)||/\breachable\b/.test(q)||/\bcontactable\b/.test(q)||/\b(send|shoot|drop|give|share|write|forward|pass) (me|us)\b/.test(q)||/\b(brief|reassure) (me|us)\b/.test(q)||/\bhelp (me|us)\b/.test(q)||/\bkeep (your |the )?(phone|mobile) (?!number\b)[\w-]+\b/.test(q)||/\btell (me|us) (about|on|regarding) (the |a |an |our |your |that |this )?(client|clients|customer|customers|ticket|tickets|account|accounts|request|requests|issue|issues|problem|problems|case|cases|complaint|complaints|vendor|vendors|partner|partners|applicant|applicants|candidate|candidates|manager|managers|recruiter|recruiters|lead|leads|enquiry|enquiries|inquiry|inquiries|stakeholder|stakeholders|user|users|caller|callers|visitor|visitors|delay|situation|status)\b/.test(q)||/\bexpect\b[^.]*\b(hear|reply|response|update)\b/.test(q)); /* v8.6.18 (S2/S3): contactable + send-me families carry when-anchor response timing too */
 if(!howSoon&&!whenComm&&!howQuickly)return false;
 if(interviewTimingContext(q))return false;
 if(/\b(can|could|will|would|do|does)\s+(you|he)\s+(start|join|begin)\b/.test(q))return false; /* joining as the main verb stays availability; "reply about joining" is response timing */
 if(workObjectComm(q))return false; /* v8.6.15 (P1-c) + v8.6.16 (Q2): ticket/client comms are situational, never response/contact timing */
 if(workObjectTiming(q))return false; /* v8.6.18 (S1): timing + work object is situational regardless of verb, never response/contact timing */
 if(contactObjectAsk(q))return 'contact'; /* v8.6.22 (W2): contact-object asks under a timing anchor are the contact card, never reply timing */
 if(/\b(call|phone|ring|email|mail|contact|buzz|reach out|follow up|message|text|ping|whatsapp|dm)\b/.test(q)&&/\b(office|workplace)\b/.test(q))return 'contact'; /* v8.6.15 (P1-b): buzzing/reaching the office is communication, not arrival */
 if(/\b(here|office|workplace)\b/.test(q))return false;
 if(/\b(reply|respond|response|get back|write back|revert|call back|ring back|message back|text back|hear back)\b/.test(q))return 'response';
 if(/\banswer\b/.test(q))return 'response';
 if((howSoon||whenComm)&&/\b(reach|contact|call|message|email|mail|phone|ring|text|ping|whatsapp)\s+(me|us|you|him|her|them)\b/.test(q))return 'response'; /* v8.6.16 (Q1-b): quickly+reach-me stays the contact control; quickly parity covers get-in-touch/reach-out/statives */
 if(/\b(write|get in touch|drop (me|us) a (line|message|mail|note))\b/.test(q)&&/\b(me|us|you)\b/.test(q))return 'response';
 if(/\b(be|stay|keep|remain) in (touch|contact)\b/.test(q))return 'response'; /* v8.6.16 (Q1): in-touch statives ask reply timing, never the joining date */
 if(/\bbe reached\b/.test(q))return 'response';
 if(/\breachable\b/.test(q))return 'response'; /* v8.6.17 (R2): be-reachable stative asks reply reachability, never the joining date */
 if(/\bcontactable\b/.test(q))return 'response'; /* v8.6.18 (S3): be/stay-contactable is the reachable synonym — reply reachability, never the joining date */
 /* v8.6.15 (P1): phrasal/update comm families — reach out, let me
    know, follow up, buzz, hear from you, touch base, connect, get
    hold of, confirm receipt, circle/loop back, keep me posted,
    update/inform/notify me, share/send an update, dm, voice note. */
 if(/\breach out\b/.test(q))return 'response';
 if(/\blet (me|us|him|her|them) know\b/.test(q))return 'response';
 if(/\bfollow up\b/.test(q))return 'response';
 if(/\bbuzz\b/.test(q))return 'response';
 if(/\bhear from (you|him|her|them)\b/.test(q))return 'response';
 if(/\btouch base\b/.test(q))return 'response';
 if(/\bconnect\b/.test(q)&&/\b(me|us|we)\b/.test(q))return 'response';
 if(/\bget (a )?hold of (me|us)\b/.test(q))return 'response';
 if(/\b(confirm|acknowledge) (receipt|receiving)\b/.test(q))return 'response';
 if(/\b(circle back|loop back|loop (me|us) in)\b/.test(q))return 'response';
 if(/\bkeep (me|us) (posted|updated|informed|in the loop)\b/.test(q))return 'response';
 if(/\b(update|inform|notify) (me|us)\b/.test(q))return 'response';
 if(/\b(share|send|give|provide|drop) (me |us )?(an |the )?update\b/.test(q))return 'response';
 /* v8.6.18 (S2): me/us send/shoot family — send/shoot/drop/give/share/
    write + me/us + note/line/details (and details/update + with/to +
    me/us) ask reply timing, never the joining date. Work-object
    forms ("send the client a note") already returned false above. */
 /* v8.6.19 (T2): optional adjective(s) between article and noun
    ("a quick note", "a short line"), report/summary/heads-up/
    calendar-invite/thoughts nouns and forward/pass verbs join the
    me/us send family. "send me your resume" stays cv (resume is not
    a comm noun here); work-object forms returned false above. */
 if(/\b(bank|personal|account|payment|salary|pan|id|identity|contact)\s+details\b/.test(q))return false; /* v8.6.21 (V2-b): modified "details" (bank/personal/contact...) is not comm timing — sensitive forms are private-deflected in matchShivIntent, contact details keep the contact card */
 if(/\b(send|shoot|drop|give|share|write|forward|pass)\s+(me|us)\s+(a|an|the|your)?\s?(?:[\w-]+\s+){0,3}?(note|line|message|mail|email|text|update|details|dm|voice note|report|summary|heads up|calendar invite|invite|thoughts|reply)\b/.test(q))return 'response'; /* v8.6.20 (U2): 0-3 word adjective slot, noun-anchored */
 if(/\b(share|send|give|drop|write|forward|pass)\s+(the\s+|an\s+|a\s+|your\s+)?(?:[\w-]+\s+){0,3}?(details|update|note|line|message|mail|email|text|report|summary|thoughts|heads up|calendar invite|invite|reply)\s+(with|to|for)\s+(me|us)\b/.test(q))return 'response'; /* v8.6.20 (U2): 0-3 word adjective slot, noun-anchored */
 if(/\b(brief|reassure)\s+(me|us)\b/.test(q))return 'response'; /* v8.6.19 (T1-c): brief/reassure + me/us (+ about/on + work topic) is recruiter comm timing */
 if(/\btell\s+(me|us)\s+(about|on|regarding)\s+(the\s+|a\s+|an\s+|our\s+|your\s+|that\s+|this\s+)?(client|clients|customer|customers|ticket|tickets|account|accounts|request|requests|issue|issues|problem|problems|case|cases|complaint|complaints|vendor|vendors|partner|partners|applicant|applicants|candidate|candidates|manager|managers|recruiter|recruiters|lead|leads|enquiry|enquiries|inquiry|inquiries|stakeholder|stakeholders|user|users|caller|callers|visitor|visitors|delay|situation|status)\b/.test(q))return 'response'; /* v8.6.20 (U1-e): tell + me/us + about/on + work topic is recruiter comm timing; yourself/projects stay pitch/projects */
 if(/\bhelp\s+(me|us)\b/.test(q))return 'response'; /* v8.6.20 (U1-g neighbour): timing + help-me asks reply timing; bare help asks stay greeting */
 if(/\bkeep\s+(your\s+|the\s+)?(phone|mobile)\s+(?!number\b)[\w-]+\b/.test(q))return 'response'; /* v8.6.19 (T3-d) + v8.6.20 (U3-c) + v8.6.21 (V3): keep-phone/mobile + any state word (on/switched on/charged/ready/handy/nearby/with you/close) is the reachable stative, never the joining date; keep-laptop/calendar forms stay fallbacks */
 if(/\b(dm|direct message) (me|us)\b/.test(q))return 'response';
 if(/\bvoice note\b/.test(q)&&/\b(me|us|send|drop|share)\b/.test(q))return 'response';
 if(/\bcheck in\b/.test(q)&&/\b(me|us)\b/.test(q))return 'response';
 if(/\breport back\b/.test(q))return 'response';
 if((howSoon||whenComm)&&/\b(call|email|message|text|ping|contact|reach|mail|phone|ring|whatsapp)\s*$/.test(q.trim()))return 'response';
 return false;
}
/* v8.6.14 (O2 neighbour): interview/call scheduling timing. "how soon
   can you do an interview / join a call / call a meeting" asks for
   interview availability, never the joining date or response time. */
/* v8.6.23 (X3 structural): join-frame allowlist inversion.
   Joining-evidence objects (team/company/office/dates/places/
   immediately/as-a-role...) stay availability; every other noun in
   the join frame is an event -> interview. Salary figures, social
   nouns (party/game/trip) and conjunction continuations carve out. */
/* v8.6.24 (Y5): social/leisure objects are recognised object-based —
   the social noun anywhere in the object span (compounds included:
   "office party", "dinner party", "cricket match", "birthday party")
   makes the whole object social. In join, stative-for and attend
   frames a social object is an AI-eligible fallback, never the
   joining date, interview scheduling or the private deflection.
   "game" is excluded: the game intent delivers on-topic substance. */
function socialObject(rest){
 if(/\b(football|cricket|soccer|basketball|tennis|badminton|volleyball|hockey|baseball|rugby|golf|kabaddi|chess|carrom|squash|boxing|swimming|marathon)\b/.test(rest))return true; /* v8.6.25 (Z3): sport objects and sport+game/match compounds ("football game") are social, never interview scheduling */
 if(/\bboard game\b/.test(rest))return true; /* v8.6.25 (Z3): board-game objects are social leisure */
 return /\b(party|parties|trip|trips|picnic|movie|movies|celebration|celebrations|outing|match|matches|birthday|get[-\s]?together|barbecue|bbq|concert|reunion|festival)\b/.test(rest);
}
function socialEventFallback(q){
 if(isCJK(q))return false;
 if(numericSalaryFigure(q)||numericFreelanceFigure(q))return false;
 var jm=q.match(/\bjoin\s+(?:(us|me)\s+)?(?:(for|on|in|at)\s+)?(?:(a|an|the|our|your|my)\s+)?(.+)$/);
 if(jm&&socialObject((jm[4]||'').trim()))return true;
 var sm=q.match(/\b(be free|free|make time|be around|around|be ready|ready|be set|set|be prepared|prepared|be available|available|be open|open)\s+for\s+(?:(a|an|the|our|your|my)\s+)?(.+)$/);
 if(sm&&socialObject(sm[3].trim()))return true;
 var am=q.match(/\battend\s+(?:a|an|the)\s+(.+)$/);
 if(am&&socialObject(am[1].trim()))return true;
 return false;
}
function joinEventContext(q){
 if(numericSalaryFigure(q)||numericFreelanceFigure(q))return false;
 var m=q.match(/\bjoin\s+(?:(us|me)\s+)?(?:(for|on|in|at)\s+)?(?:(a|an|the|our|your|my)\s+)?(.+)$/);
 if(!m)return false;
 var prep=m[2]||'',rest=(m[4]||'').trim();
 if(!rest)return false; /* bare join / join us */
 if(/^(us|me)\b/.test(rest))return false; /* bare join-us (regex backtrack leaves us/me as the rest) */
 if(/^(and|but|or)\b/.test(rest))return false; /* conjunction continuation carries no event object */
 if(socialObject(rest))return false; /* v8.6.24 (Y5): social objects fall back (socialEventFallback), never interview/availability */
 if(/^(game|games)\b/.test(rest))return false; /* the game intent delivers substance */
 var fm=rest.match(/\bfor\s+(a|an|the)\s+(.+)$/);
 if(fm&&!/^(role|job|position|work)\b/.test(fm[2]))return true; /* "join the team for a demo" is the event, not the joining */
 /* v8.6.24 (Y4): in the for-frame the object is the event unless it is
    joining evidence itself (work/role/job, the bare office, dates);
    an event head noun ("office tour") outranks joining-evidence
    modifiers ("office") inside the same object. */
 if(prep==='for'){
  if(/^(working|work)\s+(remotely|remote|from home)\b/.test(rest)||/^(from home|remotely working|remote working|work from home|working from home)\b/.test(rest))return false; /* v8.6.25 (Z2): working-remotely/from-home forms are joining evidence */
  if(/^(remote|hybrid|onsite|on-site|full time|full-time|part time|part-time)\s+(role|job|position|work)\b/.test(rest))return false; /* v8.6.25 (Z2): remote/hybrid role objects are joining evidence */
  if(/^(work|role|job|position|joining|starting)\b/.test(rest))return false;
  if(/^(office|workplace)(\s+(in|at|on)\s+[\w\s]+)?$/.test(rest))return false;
  if(/^(next|this|tomorrow|today|tonight|immediately|soon|early|full time|full-time|part time|part-time|monday|tuesday|wednesday|thursday|friday|saturday|sunday|in \d|by |from |as )\b/.test(rest))return false;
  return true;
 }
 if(/\b(tour|walkthrough|review|demo|meeting|call|session|standup|huddle|kickoff|retrospective|onboarding|meetup|gathering|briefing|workshop|presentation|webinar|interview|sync|discussion|orientation|training|brainstorm|check in|sync up)\s*$/.test(rest))return true; /* v8.6.24 (Y4): event head noun outranks joining-evidence modifiers */
 if(prep==='on')return !/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|today|\d)/.test(rest);
 if(prep==='in')return !/^(gurgaon|gurugram|delhi|noida|ghaziabad|india|office|person|morning|afternoon|evening|a week|\d|team|teams|company|organisation|organization|remote|hybrid|onsite|on-site)/.test(rest); /* v8.6.25 (Z2): in-a-remote-role is joining evidence */
 if(prep==='at')return !/^(office|gurgaon|gurugram|delhi|noida|ghaziabad|home|\d)/.test(rest);
 if(/^(team|teams|company|organisation|organization|office|work|workplace|role|job|position|client team)\b/.test(rest))return false;
 if(/^(next|this|tomorrow|today|tonight|immediately|soon|early|full time|full-time|part time|part-time|monday|tuesday|wednesday|thursday|friday|saturday|sunday|in \d|by |from |as |for work|for the role|for this role|for the job|for the position|working remotely|work remotely|working from home|work from home|from home|remotely working|remote working|remotely|remote|in person|onsite|on-site|hybrid)\b/.test(rest))return false; /* v8.6.25 (Z2): working-remotely/from-home forms are joining evidence, never an event */ /* v8.6.24 (Y4): remotely/remote are joining evidence (workmode of the joining), never an event */
 return true;
}
/* v8.6.23 (X3 structural): stative-for allowlist inversion —
   availability statives (work/role/persons/dates) stay availability;
   every other event noun is interview scheduling. */
function stativeEventContext(q){
 var m=q.match(/\b(be free|free|make time|be around|around|be ready|ready|be set|set|be prepared|prepared|be available|available|be open|open)\s+for\s+(?:(a|an|the|our|your|my)\s+)?(.+)$/);
 if(!m)return false;
 var rest=m[3].trim();
 if(/^(work|role|job|position|joining|starting|working remotely|work remotely|working from home|work from home|from home|tomorrow|today|tonight|next|this|monday|tuesday|wednesday|thursday|friday|saturday|sunday|immediately|soon|client|clients|customer|customers|team|teams|manager|managers|recruiter|recruiters|us|me)\b/.test(rest))return false; /* v8.6.25 (Z2): remotely statives stay availability */
 if(socialObject(rest))return false; /* v8.6.24 (Y5): social stative objects fall back, never interview scheduling */
 if(/^(game|games)\b/.test(rest))return false;
 return true;
}
/* v8.6.23 (X2): work-authorisation forms own the workAuth answer at
   trust level; past-tense history ("have you worked in India") stays
   experience and non-work "authorised" forms are unaffected. */
function workAuthContext(q){
 if(isCJK(q))return false;
 if(/\bworked\b/.test(q)&&!/\b(authorised|authorized|eligible|legally|permit|visa|sponsorship|authorization|authorisation)\b/.test(q))return false;
 if(/\b(authorised|authorized)\s+(to\s+)?(work|working)\b/.test(q))return true;
 if(/\b(authorisation|authorization)\b/.test(q))return true;
 if(/\blegally\s+(able\s+to\s+|allowed\s+to\s+|eligible\s+to\s+|entitled\s+to\s+)?(work|working)\b/.test(q))return true;
 if(/\b(work|working)\s+legally\b/.test(q))return true; /* v8.6.24 (Y3): adverb-after-verb forms ("work legally") are authorisation, never history */
 if(/\blegal\s+for\s+(you|him)\s+to\s+(work|working)\b/.test(q))return true; /* v8.6.24 (Y3): "is it legal for you to work" */
 if(/\blegally\s+(eligible|entitled)\b/.test(q))return true; /* v8.6.24 (Y3): bare legally-eligible/entitled */
 if(/\b(eligible|allowed|permitted|entitled)\s+to\s+(work|working)\b/.test(q))return true;
 if(/\b(permission|right)\s+to\s+(work|working)\b/.test(q))return true;
 if(/\bwork\s+(permit|visa)\b/.test(q))return true;
 if(/\b(visa|permit)\s+(status|validity|requirements?)\b/.test(q))return true;
 if(/\bvisa\s+sponsorship\b/.test(q))return true;
 if(/\bsponsorship\b/.test(q)&&/\b(visa|work|need|require|required|requirement)\b/.test(q))return true;
 if(/\b(can|could|are)\s+you\s+work\s+in\s+(india|the uk|the us|the usa|uk|us|usa|canada|australia|germany|europe)\b/.test(q))return true;
 return false;
}
/* v8.6.23 (X3): bare joining-evidence and availability statives keep
   the joining answer at trust level (restores v8.6.21 bare forms). */
function joiningEvidenceContext(q){
 if(numericSalaryFigure(q)||numericFreelanceFigure(q))return false;
 var m=q.match(/\bjoin\s+(?:(us|me)\s+)?(?:(for|on|in|at)\s+)?(?:(a|an|the|our|your|my)\s+)?(.+)$/);
 if(!m)return false;
 var rest=(m[4]||'').trim();
 if(!rest||/^(us|me|and|but|or)\b/.test(rest))return false;
 if(socialObject(rest))return false; /* v8.6.24 (Y5): social join objects are never joining evidence */
 if(/^(game|games)\b/.test(rest))return false;
 return !joinEventContext(q);
}
function availabilityStativeContext(q){
 var m=q.match(/\b(be free|free|make time|be around|around|be ready|ready|be set|set|be prepared|prepared|be available|available|be open|open)\s+(for\s+(?:(a|an|the|our|your|my)\s+)?(.+)|to\s+(join|start|begin)\b.*|(tomorrow|today|tonight|next|this|monday|tuesday|wednesday|thursday|friday|saturday|sunday|immediately|soon)\b.*)$/);
 if(!m)return false;
 if(m[4])return /^(work|role|job|position|joining|starting|working remotely|work remotely|working from home|work from home|from home|tomorrow|today|tonight|next|this|monday|tuesday|wednesday|thursday|friday|saturday|sunday|immediately|soon|client|clients|customer|customers|team|teams|manager|managers|recruiter|recruiters|us|me)\b/.test(m[4].trim()); /* v8.6.25 (Z2) */
 return true;
}
function interviewTimingContext(q){
 if(/\bavailable to (talk|chat|speak|meet|call|discuss)\b/.test(q))return true; /* v8.6.17 (R2-b): be-available-to-talk is call scheduling, never the joining date; bare available stays availability */
 if(stativeEventContext(q))return true; /* v8.6.23 (X3): stative-for inversion — event nouns generally are interview scheduling; work/role/person/date statives stay availability */
 /* v8.6.18 (S3-b): free/make-time/around + to-talk/chat/speak/meet/
    discuss and free-for-a-call are call-scheduling frames like
    available-to-talk; free-to-join / make-time-to-join /
    around-to-start stay availability (join/start not in the list). */
 /* v8.6.19 (T3/T3-b): be-ready joins the scheduling statives, and a
    time adverbial (tomorrow/this week/on Monday/today) may sit
    between the stative and "to talk". Free-to-join / be-free-tomorrow
    (no to-talk) stay availability. */
 if(/\b(be free|make time|be around|be available|be ready|be set|be prepared|free|around|ready|set|prepared|available)\s+(?:(?!\b(?:join|start|begin|joining|starting)\b)[\w']+\s+){0,4}?to\s+(talk|chat|speak|meet|discuss|call)\b/.test(q))return true; /* v8.6.20 (U3): generalised time-phrase slot + set/prepared statives; free-to-join / ready-to-start stay availability */
 /* v8.6.19 (T3-c): on-a-call forms are call scheduling like
    free-for-a-call, never the reply-time answer. */
 if(/\b(be available|be free|be open|be ready|be set|available|free|open|ready|set|hop|jump|get|be|join)\s+on\s+(a|the)\s+(?:[\w-]+\s+){0,2}?call\b(?!\s+(centre|center))/.test(q))return true; /* v8.6.20 (U3-b): adjective-tolerant on-a-call */
 if(/\b(join|hop|jump|get)\s+(a|the)\s+(?:[\w-]+\s+){0,2}?call\b(?!\s+(centre|center))/.test(q))return true; /* v8.6.20 (U3-b): join-a-quick-call is call scheduling */
 if(joinEventContext(q))return true; /* v8.6.23 (X3): join-frame inversion — joining-evidence objects stay availability, every other noun is an event */
 /* v8.6.24 (Y4): attend + event object is scheduling with or without a
    timing anchor ("can you attend a tour tomorrow" is never the site
    tour). The bare office/workplace object (attendance) and social
    objects (AI fallback) are excluded. */
 var am=q.match(/\battend\s+(?:a|an|the)\s+(.+)$/);
 if(am&&!socialObject(am[1].trim())&&!/^(office|workplace)(\s+(daily|every day|regularly|tomorrow|today))?\s*$/.test(am[1].trim()))return true;
 if(!/\b(when|how soon|how quickly|how fast|how early|what time|by when)\b/.test(q))return false; /* v8.6.16 (Q1-b): quickly+join-a-call stays interview scheduling */
 if(/\b(interview|meeting)\b/.test(q))return true;
 if(/\b(schedule|arrange|book|set up|setup|attend)\s+(a|an|the)\s+[\w-]+\b/.test(q))return true; /* v8.6.23 (X3): event-scheduling verbs + any noun are scheduling */
 if(/\b(do|have|join|take|call)\s+(a|an|the)\s+(?:[\w-]+\s+){0,2}?(call|chat|meeting|interview|webinar|conference|sync|catch up|demo|presentation|workshop|screening|one on one|round|breakfast|brunch|seminar|session|briefing|orientation|town hall|discussion|meet|zoom|huddle|standup|walkthrough|tour|kickoff|retrospective|review|onboarding|meetup|gathering)\b/.test(q))return true; /* v8.6.20 (U3-b): adjective slot in scheduling forms; v8.6.22 (W4): event nouns generally */
 if(/\b(can|could|will|would|do)\s+(we|you)\s+(talk|speak|chat|meet)\b/.test(q))return true;
 if(/\b(call|chat)\s+(tomorrow|this week|today)\b/.test(q))return true;
 if(/\bbe on call\b/.test(q))return true; /* v8.6.19 (T3-c): timing + be-on-call is call scheduling */
 return false;
}
function whenWorkTiming(q){
 if(!/\b(when|how soon|how quickly|how fast|how early|from when|by when|what date|what time)\b/.test(q))return false; /* v8.6.16 (Q1): how-quickly is a timing opener like how-soon for arrival destinations */
 if(/\b(did|was|were|had)\b/.test(q))return false;
 if(!/\b(can|could|will|would|soon|early|able)\b/.test(q))return false;
 if(/\b(weekend|weekends|shift|shifts|night|overtime|hours)\b/.test(q))return false;
 if(recurringDayContext(q))return false; /* v8.6.15 (P2): recurring-weekday forms ask about the schedule (workstyle), never the joining date */
 if(/\b(every day|daily|every morning|each day|every weekday|weekdays)\b/.test(q)&&!/\b(start|starting|begin|beginning|join|joining)\b/.test(q))return false; /* v8.6.14 (O1): daily-frequency forms are the daily pattern (workstyle/workmode), never the joining date */
 if(workObjectTiming(q))return false; /* v8.6.20 (U1): timing + non-joining verb phrase is situational, never arrival */
 if(commTimingContext(q))return false; /* v8.6.14 (O2): how-soon communication timing is response territory, not arrival */
 if(interviewTimingContext(q))return false; /* v8.6.14 (O2 neighbour): interview/call scheduling is not arrival */
 if(/\b(come|coming)\b/.test(q)&&!/\b(start|starting|begin|beginning|join|joining)\b/.test(q)){
  /* v8.6.14 (O1): come+work is joining timing ("when can you come into
     work"); come+office stays attendance-mode (workmode) and bare come
     stays out. The work destination must follow the come verb. */
  if(/\b(office|workplace)\b/.test(q))return true; /* v8.6.21 (V5): timing-anchor come-to/into-office is arrival timing (availability); daily/recurring attendance forms are excluded above and stay workmode/workstyle */
  if(/\b(come|coming)\b[^.]*\b(to|into|in to|for|over to|over|in)\s+work\b/.test(q)||/\bcome\s+(and\s+)?work\b/.test(q))return true;
  if(/\bcome\s+(in\s+|over\s+|down\s+|by\s+|along\s+|through\s+|back\s+)?and\s+work(ing)?\b/.test(q))return true; /* v8.6.15 (P2-c): come+conjunction+work ("come in and work") is joining timing */
  return false;
 }
 if(/\b(call|phone|ring|email|contact|speak|talk|leave|depart|quit|exit)\b/.test(q))return false; /* v8.6.13 (N3): communication/leaving verbs are not arrival */
 if(/\bwork(ing)? (from|in|at) (the )?(office|workplace)\b/.test(q))return true; /* "from when can you work from office" asks the start date */
 /* v8.6.13 (N3): destination-based when-anchor — when/how-soon + modal +
    ANY verb phrase + destination (office/workplace via to/into/at/in or
    as direct object, at/to/for work, or deictic here). The verb is
    deliberately unconstrained (make it to/enter/appear/present
    yourself/walk in to/nonsense verbs all route alike). */
 if(/\b(to|into|in to|at|in)\s+(the\s+|our\s+|your\s+)?(office|workplace)\b/.test(q))return true;
 if(/\b(can|could|will|would)\s+(you|he)\b[^.]*\b\w+\s+(the\s+|our\s+|your\s+)?(office|workplace)\b/.test(q))return true; /* transitive arrival: enter/reach/join the office */
 if(/\b(at|to|for|into|in)\s+work\b/.test(q))return true;
 if(/\b(can|could|will|would)\s+(you|he)\b[^.]*\bhere\b/.test(q))return true; /* deictic destination: reach/be/get here */
 if(/\b(start|starting|begin|beginning|join|joining|report|show up|turn up|be|get|go|head)\b[^.]*\b(office|work|workplace)\b/.test(q))return true;
 return false;
}
/* v8.6.12 (M3): daily office-arrival time ownership. Habitual present
   forms ("what time do you reach office", "when do you arrive every
   day") ask about the daily pattern (workstyle: office hours + daily
   on-site attendance), never the contact card or the joining date.
   Joining forms (modal can/could) stay availability via whenWorkTiming. */
function dailyWorkTiming(q){
 if(whenWorkTiming(q))return false;
 if(/\bwhere\b/.test(q))return false; /* v8.6.13 (N3): where-anchored questions are destinations (kochar), never daily timing */
 if(/\b(did|was|were|had)\b/.test(q))return false;
 if(/\b(call|phone|ring|email|contact|speak|talk|leave|depart|quit|exit)\b/.test(q))return false; /* v8.6.13 (N3): communication/leaving verbs are not arrival */
 if(teamworkContext(q))return false; /* v8.6.13 (N3): team-context timing belongs to teamwork */
 if(/\bwork(ing)? on\b/.test(q))return false; /* v8.6.13 (N3): work-on timing belongs to projects */
 /* v8.6.13 (N3): destination-based daily frame — habitual present
    (what time / when+do you / every-day frequency) + office/work/here
    destination, any verb (enter/make it to/walk in to route alike).
    Bare "when do you work" carries no destination and stays out. */
 var dest=/\b(office|workplace|here)\b/.test(q)||/\b(at|to|for|into|in)\s+(the\s+)?work\b/.test(q)||/\b(start|starting|begin|beginning|reach|arrive|enter|join|report)\s+(the\s+)?work\b/.test(q);
 if(!dest)return false;
 if(/\b(every day|daily|every morning|each day|every weekday|weekdays)\b/.test(q)&&/\b(when|how soon|how early|what time)\b/.test(q)&&!/\b(start|starting|begin|beginning|join|joining)\b/.test(q))return true; /* v8.6.14 (O1): when-anchored daily-frequency arrival is the daily pattern */
 if(/\b(what time|when)\b/.test(q)&&/\b(do you|does he|do i)\b/.test(q))return true;
 if(/\bwhat time\b/.test(q))return true;
 return false;
}
/* v8.6.8 (I3): office-location ownership. "where is your office" asks
   for the Kochar office (Udyog Vihar, Gurugram), not the home-base
   answer. Distance/commute framings stay commute territory. */
function officeContext(q){
 if(/\b(distance|how far|commute|travel|reach)\b/.test(q)&&/\b(office|workplace|desk|work location|job location)\b/.test(q)&&!/\bwhere\b/.test(q))return false; /* v8.6.13 (N2): where-anchored travel/reach is a destination question, not distance */
 if(/\b(distance|how far)\b/.test(q)&&/\b(work|job|office|workplace|desk)\b/.test(q))return false; /* v8.6.11 (L2 control): distance-to-work stays commute */
 if(whenWorkTiming(q))return false; /* v8.6.11 (L3): when-anchored office/work questions are availability, not kochar */
 if(dailyWorkTiming(q))return false; /* v8.6.12 (M3): daily arrival-time is workstyle, not the office answer */
 if(/\b(school|college|university|gym|home|market|hospital|temple|church)\b/.test(q)&&!/\b(for work|to work|office|workplace|work)\b/.test(q))return false; /* v8.6.13 (N2): non-work destinations are not the office */
 if(/\b(call|phone|ring|email|contact|speak|talk)\b/.test(q))return false; /* v8.6.13 (N3): communication questions are not office-location questions */
 if(currentWorkLocationFrame(q))return true; /* v8.6.13 (N1): present where+work/employed frame names the Kochar office */
 if(workDestinationFrame(q))return true; /* v8.6.13 (N2): where+any-verb destination frame names the Kochar office */
 /* v8.6.12 (M1): place-noun + work-verb pattern — (which|what|where) +
    place noun-phrase (zone/sector/district/corner/end/pocket/...) +
    work span names the Kochar office. Live/based/from controls carry
    no work verb and stay location; tool/team/shift noun-phrases are
    excluded (skills/teamwork/workstyle territory). */
 if(/\b(which|what)\b[^.]*\b(place|area|locality|location|zone|sector|district|town|region|neighbourhood|neighborhood|corner|end|pocket|part|side|spot|city|block|colony|suburb|vicinity|quarter|belt|hub|enclave|stretch|address)\b[^.]*\b(work|working|job)\b/.test(q))return true;
 if(/\b(which|what)\s+\w+\b[^.]*\b(work|working)\s+(in|at|from|on|out of)\b/.test(q)&&!/\b(which|what)\s+(do|are|is|did)\b/.test(q)&&!/\b(tool|tools|technology|technologies|tech|language|languages|framework|frameworks|software|stack|project|projects|demo|demos|team|teams|people|client|clients|customer|customers|shift|shifts|day|days|hour|hours|time)\b/.test(q))return true;
 if(/\b(place|area|locality|location|zone|sector|district|town|region|neighbourhood|neighborhood|corner|end|pocket|part|side|spot|city|block|colony|suburb|vicinity|quarter|belt|hub|enclave|stretch)\b[^.]*\b(work|working)\b/.test(q)&&/\b(you|your|where|which|what)\b/.test(q))return true;
 if(/\b(part|side|corner|end|pocket) of\b[^.]*\b(work|working)\b/.test(q))return true;
 if(/\bwhereabouts\b[^.]*\b(work|working|job|office)\b/.test(q))return true;
 if(/\bwhere\s+(exactly|precisely|specifically)\b[^.]*\b(work|working|job|office)\b/.test(q))return true;
 if(/\b(exactly|precisely|specifically)\s+where\b[^.]*\b(work|working|job|office)\b/.test(q))return true;
 if(/\bwhere\b[^.]*\b(work|working)\b[^.]*\b(exactly|precisely|specifically)\b/.test(q))return true;
 if(/\bbased\b[^.]*\bfor work\b/.test(q))return true; /* based-for-work is the office base; bare "where are you based" stays location */
 /* v8.6.12 (M2): go-to-work verb family — where-anchored destination
    verbs (make your way/end up/journey/set off/walk/drive/head/show
    up/land up/turn up/travel/go/commute/report) + work/office/frequency
    span name the Kochar office; clock-in idioms imply the workplace.
    How-anchored distance forms stay commute (excluded above). */
 if(/\bwhere\b[^.]*\b(make (your|his) way|end up|journey|set off|walk|drive|head|show up|land up|turn up|travel|go|commute|report)\b[^.]*\b(work|office|morning|daily|every day|each day|weekdays?)\b/.test(q))return true;
 if(/\bwhere\b[^.]*\b(clock in|punch in|sign in|check in)\b/.test(q))return true;
 if(/\bwhere\b[^.]*\b(show up|land up|turn up)\b/.test(q))return true;
 if(/\bwhere\b[^.]*\b(assigned|deployed|deputed)\b/.test(q))return true;
 if(/\b(assigned|deployed|deputed)\b/.test(q)&&/\b(where|location|posting)\b/.test(q))return true;
 if(/\bwhere\b[^.]*\bcommute to\b/.test(q))return true;
 if(/\bcommute to\b[^.]*\bfor work\b/.test(q))return true;
 if(/\bwork place\b/.test(q)&&/\b(your|his|where|you|location|address)\b/.test(q))return true; /* v8.6.11 (L1): "your work place" is the workplace */
 if(/\b(deployment|assignment|posting)\b[^.]*\b(location|where)\b/.test(q))return true; /* v8.6.11 (L2): deployment/assignment location nouns */
 if(/\blocation\b[^.]*\b(deployment|assignment|posting)\b/.test(q))return true;
 /* v8.6.9 (J1): work-location / which-office / desk forms name the Kochar office */
 if(/\b(work|workplace) location\b/.test(q))return true;
 if(/\b(place of work|work address)\b/.test(q))return true; /* v8.6.9 (J1): place-of-work / work-address forms */
 if(/\b(which|what) office\b/.test(q))return true;
 if(/\boffice\b[^.]*\b(based|work from|working from)\b/.test(q)&&!/\b(home|prefer|every day|daily)\b/.test(q))return true;
 if(/\b(desk|workstation|cubicle)\b/.test(q)&&/\b(your|his|where|you|location|address)\b/.test(q))return true;
 if(/\b(your|his) seat\b/.test(q)||/\bwhere is (your|his|the) seat\b/.test(q))return true; /* v8.6.9 (J1): possessive seat only — a "SOC L1 seat" is a role, not furniture */
 if(/\b(base office|office base)\b/.test(q))return true;
 if(/\b(come|coming|daily|every day|work from home|working from home|from office|from the office|prefer|remote|hybrid|onsite|on-site)\b/.test(q))return false; /* workmode territory: "coming into the office every day" */
 /* v8.6.10 (K1): "location … work at/from" paraphrases + bare job location */
 if(/\bjob location\b/.test(q))return true;
 if(/\blocation\b[^.]*\b(work|working|job)\b/.test(q))return true;
 if(/\b(work|working|job)\b[^.]*\blocation\b/.test(q))return true;
 /* v8.6.10 (K2): sit/chair desk forms */
 if(/\bwhere do you sit\b/.test(q))return true;
 if(/\bsit(s|ting)?\b[^.]*\b(work|office|desk)\b/.test(q))return true;
 if(/\bchair\b/.test(q)&&/\b(your|yours|his|where|work|office|desk)\b/.test(q))return true;
 /* v8.6.10 (K3): bare office-out-of + building-you-work-in forms (building as a noun: gerund "building websites" must not fire) */
 if(/\boffice\b[^.]*\bwork out of\b/.test(q))return true;
 if(/\bwork out of\b/.test(q)&&/\b(office|building)\b/.test(q))return true;
 if(/\bbuilding\b[^.]*\bwork (in|at|from)\b/.test(q))return true;
 if(/\bbuilding\b[^.]*\bwhere\b/.test(q))return true; /* "building where you work" */
 if(/\b(which|what|your|the|office) building\b/.test(q)&&/\b(work|where|located|in|at)\b/.test(q))return true;
 /* v8.6.10 (K4): go/report/posted work-location forms (where-anchored: "when can you go to work" stays availability) */
 if(/\bwhere\b[^.]*\bgo (to|for) work\b/.test(q))return true;
 if(/\bwhere do you report\b/.test(q))return true;
 if(/\breport\b[^.]*\bwork\b/.test(q)&&/\b(where|report for|report to|report at)\b/.test(q))return true;
 if(/\bwhere are you (posted|stationed)\b/.test(q))return true;
 if(/\bposting location\b/.test(q))return true;
 if(/\b(posted|stationed)\b/.test(q)&&/\b(where|location)\b/.test(q))return true;
 if(/\b(where is|where's|where are|location of|address of|located|situated)\b[^.]*\b(office|workplace)\b/.test(q))return true;
 if(/\b(office|workplace)\b[^.]*\b(location|address|where|located|situated|city|area)\b/.test(q))return true;
 if(/\b(your|his|kochar)\s+(office|workplace)\b/.test(q))return true; /* v8.6.13 (N3): bare "the office" mentions are not office-location questions */
 return false;
}
/* v8.6.22 (W1): send/share/give-me + document-object forms. A document
   whose name contains a topic noun ("experience letter", "degree
   certificate", "project report") must not be captured by that topic
   intent or by the how-soon availability capture: the topic answer
   never addresses sending the document, so the ask is an AI-eligible
   fallback. Exceptions where the topic answer itself delivers the
   substance: bare/skill certificates (the list), references policy
   (recommendation letters), background-verification documents
   (workAuth), resume/cv, portfolio link. */
/* v8.6.23 (X1 structural): send-frame allowlist inversion. In the
   send/share/give/provide/forward/pass/shoot/show/drop/attach/mail/
   email/upload + (me|us|your|his|with me|to me|for me) frame, only
   allowlisted objects keep their routing: contact objects -> contact,
   comm nouns -> response, sensitive-personal -> private, office
   address -> kochar, and substance-delivering topics (cv, certificates
   list, references, workAuth documents, portfolio/linkedin/github,
   salary, projects/skills/experience/education bare topics, pitch,
   tour, demo topics). EVERY other object (documents/proof/details
   with topic nouns, letters, samples, paperwork, contracts,
   transcripts, files, links...) scores 0 -> AI-eligible fallback.
   Timing-anchored topic-details and timing-anchored bare documents
   also fall back; bare education/experience/job details keep their
   topic answer, bare documents keep workAuth. */
function sendFrameFallback(q){
 if(isCJK(q))return false;
 if(!/\b(send|share|give|provide|forward|pass|shoot|show|drop|attach|mail|email|upload|tell)\b/.test(q))return false; /* v8.6.24 (Y1): tell-me frames carry document objects too */
 if(!/\b(send|share|give|provide|forward|pass|shoot|show|drop|attach|mail|email|upload)\b/.test(q)&&!/\b(documents?|docs|proof|records?|paperwork|documentation|certificates?|letter|transcripts?|marksheet|details)\b/.test(q))return false; /* v8.6.24 (Y1): a tell-only frame is a send frame only with a document/details object — tell-me-about topics keep their answers */
 if(!/\b(me|us|your|his|with me|to me|for me)\b/.test(q)&&!/\b(documents?|docs|proof|records?|paperwork|documentation|certificates?|letter|transcripts?|marksheet)\b/.test(q))return false; /* v8.6.24 (Y1): a document object needs no me/us ("share proof of education") */
 var timing=/\b(how soon|how quickly|how fast|how rapidly|how swiftly)\b/.test(q)||/\bwhen (can|could|will|would) (you|he|we)\b/.test(q);
 var docNouns=/\b(letter|certificate|certificates|cert|report|documents?|proof|transcripts?|marksheet|marksheets|degree|diploma|copy|files?|documentation|paperwork|samples?|records?|contract|nda|agreement)\b/.test(q);
 if(contactObjectAsk(q))return false; /* contact card delivers */
 if(sensitivePersonalAsk(q))return false; /* private deflection delivers */
 if(/\boffice address\b/.test(q))return false; /* kochar delivers */
 /* v8.6.24 (Y2): "details of your X" under a timing anchor is a
    document/details ask, never reply timing; bare forms keep their
    topic answer (education/experience deliver substance). */
 if(timing&&/\bdetails of (your|his)\b/.test(q)&&!/\b(salary|ctc|compensation)\b/.test(q))return true;
 /* v8.6.24 (Y1, object-based): ANY documents/docs/proof/records/
    paperwork/documentation object in the send frame falls back,
    whatever its topic qualifier — the topic answer never addresses
    sending the document. Substance exceptions only: proof of work
    (projects deliver), internship/training/course/project/demo/
    academic documents and bare documents (workAuth delivers). */
 if(/\b(documents?|docs|proof|records?|paperwork|documentation)\b/.test(q)){
  if(/\bproof of work\b/.test(q))return false;
  if(/\b(background verification|bgv|document verification)\b/.test(q))return false; /* v8.6.25 (Z1): verification-framed documents keep the workAuth substance */
  if(/\b(education|educational|schooling|matriculation|postgraduate|undergraduate|graduate|graduation|degree|diploma|university|college|btech|school|qualification|qualifications|academic|student|studies|study|marks|marksheet|class|board|semester|intermediate|master|masters|bachelor|bachelors|secondary|primary|phd|doctorate|mtech|mba|mca|bca|bsc|msc|bcom|mcom|bba|pg|ug|10th|12th|tenth|twelfth|plus two)\b/.test(q))return true; /* v8.6.25 (Z1) + v8.6.26 (AA1): education-family + education-level qualifier documents are AI-eligible fallbacks, never workAuth/education */
  if(/\b(documents?|docs)\b/.test(q)&&/\b(internship|training|course|project|projects|demo|demos)\b/.test(q))return false; /* v8.6.25 (Z1): workAuth exception restricted to internship/training/course/project/demo documents */
  if(/\b(documents?|docs)\b/.test(q)&&!timing&&!/\b(experience|job|work|employment|service|company)\b/.test(q))return false; /* bare documents -> workAuth */
  return true;
 }
 if(/\b(resume|cv|curriculum vitae)\b/.test(q))return false;
 if(/\b(recommendation|reference) letter\b/.test(q))return false; /* references policy delivers */
 if(/\breferences?\b/.test(q))return false;
 if(/\bbackground verification\b/.test(q))return false; /* workAuth delivers */
 if(/\b(salary|ctc|compensation|expected pay)\b/.test(q)&&!/\b(certificate|certificates|letter|slip|payslip|documents?|proof)\b/.test(q))return false; /* figure-free salary delivers; salary certificates fall back */
 if(/\b(portfolio|linkedin|github|instagram)\b/.test(q)&&!/\b(samples?|files?|documents?|proof|details)\b/.test(q))return false;
 if(/\b(elevator pitch|introduction|intro)\b/.test(q))return false;
 if(/\bpitch\b/.test(q)&&!/\b(deck|slides|presentation)\b/.test(q))return false;
 if(/\b(tour|around)\b/.test(q)&&/\b(show|give)\b/.test(q))return false;
 if(/\b(shipped|delivered|launched|built)\b/.test(q))return false;
 if(/\bproof of work\b/.test(q))return false; /* projects/achievements deliver the proof */
 if(/\b(example|examples|instance|overview|reason|reasons|idea|ideas|brief|gist|rundown|walkthrough)\b/.test(q)&&!/\b(samples?|files?|documents?|proof|letter|certificate|certificates|contract|nda|paperwork)\b/.test(q))return false; /* example/overview asks are topic asks, not document objects */
 if(/\b(projects?|demos?|skills?|skill set)\b/.test(q)&&!/\b(details|samples?|report|files?|documentation|links?|documents?|proof)\b/.test(q))return false;
 if(/\b(crm|phishing|copilot|echo|atlas|soc|seo|toolkit|trainer|planner|workflow|roi|asn|finserv|game)\b/.test(q)&&!/\b(details|samples?|report|files?|documentation|links?|documents?|proof)\b/.test(q))return false;
 if(/\b(certificates?|certifications?|certs?)\b/.test(q)&&!/\b(experience|relieving|appointment|joining|offer|degree|education|educational|schooling|matriculation|postgraduate|undergraduate|graduation|academic|school|college|university|birth|google|internship|training|completion|participation|achievement|merit|character|conduct|transfer|migration|provisional|bonafide|income|salary|employment|service|work|qualification|copy|scan|scanned|intermediate|master|masters|bachelor|bachelors|secondary|primary|phd|doctorate|mtech|mba|mca|bca|bsc|msc|bcom|mcom|bba|pg|ug|10th|12th|tenth|twelfth|diploma|student|studies|study|marks|marksheet|class|board|semester|btech|graduate|qualifications)\b/.test(q))return false; /* certificates list delivers; topic-qualified certificates fall back */
 if(/\b(experience|education)\b/.test(q)&&!docNouns&&!(timing&&/\bdetails\b/.test(q)))return false;
 if(/\bqualifications\b/.test(q)&&!docNouns&&!/\bdetails\b/.test(q))return false;
 if(/\b(background|yourself)\b/.test(q)&&!docNouns&&!/\bdetails\b/.test(q))return false;
 if(/\b(your|his) work\b/.test(q)&&!/\b(details|samples?|report|files?|documentation|documents?|proof)\b/.test(q))return false;
 if(/\bjob details\b/.test(q)&&!timing)return false; /* kochar delivers */
 /* v8.6.24 (Y1): the documents rule is subsumed by the object-based
    document-object block above */
 if(/\b(note|line|message|mail|email|text|update|summary|heads up|calendar invite|invite|thoughts|reply|response|dm|voice note|call)\b/.test(q)&&!docNouns)return false; /* comm nouns -> response timing; document objects fall back */
 if(/\breport\b/.test(q)&&!/\b(project|projects|work|experience|performance|internship|training)\s+report\b/.test(q))return false; /* detailed/final report -> response; topic reports fall back */
 if(/\bdetails\b/.test(q)&&!/\b(bank|personal|account|payment|salary|pan|id|identity|contact|education|educational|schooling|matriculation|postgraduate|undergraduate|qualification|project|projects|work|demo|demos|experience|job|degree|diploma|college|university|school|course|academic|training|internship|employment|service|company|client|customer|team|manager|intermediate|master|masters|bachelor|bachelors|secondary|primary|phd|doctorate|mtech|mba|mca|bca|bsc|msc|bcom|mcom|bba|pg|ug|10th|12th|tenth|twelfth|graduate|graduation|semester|board|class|student|studies|study|marks|marksheet)\s+details\b/.test(q))return false; /* unqualified "the details" -> response; topic-qualified details fall back */
 if(/\b(send|share|give|provide|forward|pass|shoot|show|drop|attach|mail|email|upload)\s+(me|us)\s*$/.test(q))return false;
 if(/\b(email|mail|message|text|whatsapp|dm|call|ping|phone|ring|contact)\s+(me|us)\b/.test(q)&&!/\b(your|his)\s+[\w-]+\s+(details|documents?|letter|certificate|report|samples?|files?|link|proof)\b/.test(q))return false;
 return true;
}
/* v8.6.22 (W2): contact-object asks (email address, phone/mobile/
   contact number) under send/give/tell-me frames ask for the contact
   card, never reply timing or the joining date. Comm-action forms
   ("send me an email", "email me") carry no contact object and stay
   response timing. */
function contactObjectAsk(q){
 if(isCJK(q))return false;
 if(/\bkeep\s+(your\s+|the\s+|his\s+)?(phone|mobile)\b/.test(q))return false; /* W3: keep-phone forms are reachability/keep-number, never a contact-object ask */
 if(/\bkeep\s+(your\s+|the\s+|his\s+)?(same\s+)?number\b/.test(q))return false; /* W3: keep-your-number likewise */
 if(/\b(open|read|check|look at|go through|see|view|browse|scan)\b[^.]*\b(email|mail|inbox|message|application|dm)\b/.test(q)&&!/\b(reply|respond|answer|send|write|forward)\b/.test(q))return false; /* V6: open/read-email frames ask about the recruiter's message, not the contact card */
 var obj=/\b(email address|e mail address|mail address|phone number|mobile number|contact number|whatsapp number|telephone number|cell number|contact details|your email|his email|your phone|his phone|your mobile|his mobile|your whatsapp|his whatsapp|your number|his number)\b/.test(q)||/\b(email|phone|mobile|whatsapp|contact) (address|number|id)\b/.test(q);
 if(!obj)return false;
 return /\b(send|give|tell|share|provide|drop|pass|forward|shoot|show|what|whats|your|his|me|us|please|need|have|get)\b/.test(q);
}
/* v8.6.22 (W3): keep-(phone|mobile)+number asks to retain the same
   number — neither the reachable stative (response) nor a joining
   date; it falls back to the AI layer. */
function keepNumberContext(q){
 return /\bkeep\s+(your\s+|the\s+|his\s+)?(same\s+)?(phone|mobile)\s+number\b/.test(q);
}
/* v8.6.22 (W6): sensitive personal asks (date of birth, home address,
   age) get the private deflection under any frame, matching the bare
   forms; "email address" and office-address forms are not personal. */
function sensitivePersonalAsk(q){
 if(isCJK(q))return false;
 if(/\bbirthday\s+party\b/.test(q)&&!/\b(date of birth|dob|birth date)\b/.test(q))return false; /* v8.6.24 (Y5): a birthday party is an event object, never a date-of-birth ask */
 if(/\b(date of birth|dob|birth date|birthday|home address|residential address|permanent address|current address|personal address)\b/.test(q))return true;
 if(/\b(your|his)\s+(address|age)\b/.test(q))return true;
 if(/\bhow old (are you|is he|is suryansh)\b/.test(q))return true;
 return false;
}
/* v8.6.25 (Z4): why-change/leave/switch/move-job forms own the
   whyChange answer at trust level; the Route Log never answers why. */
function whyChangeContext(q){
 if(isCJK(q))return /(転職を考えた理由|なぜ会社を変えたい|転職したい理由)/.test(q);
 if(/\bwhy\b[^.]*\b(change|changing|switch|switching|move|moving|leave|leaving|quit|quitting|resign|resigning)\b/.test(q))return true;
 if(/\b(reason|reasons)\b[^.]*\b(change|changing|leaving|leave|switch|move|resign)\b/.test(q))return true;
 if(/\b(want|wants|looking|look|planning|plan|thinking|considering)\b[^.]*\b(change|switch|move|leave)\b[^.]*\b(job|jobs|company|kochar|role)\b/.test(q))return true;
 if(/\b(change|switch|move)\s+(jobs|job|company)\b/.test(q)&&/\bwhy\b/.test(q))return true;
 if(/\bwhat made you\b[^.]*\b(change|look|leave|switch|move|apply|search)\b/.test(q))return true; /* v8.6.25 (Z4) */
 if(/\b(looking|look|searching|hunting) for a change\b/.test(q))return true; /* v8.6.26 (AA2 neighbour): looking-for-a-change is the why-change answer */
 if(/\bwhy\b/.test(q)&&/\b(job hunting|job hunt|job search|hunting|searching for (a )?(job|role|work)|looking for a change)\b/.test(q))return true; /* v8.6.25 (Z4) */
 return false;
}
/* v8.6.25 (Z4): what-do-you-do / role / responsibilities at Kochar (or
   in the current job) is the Kochar answer at trust level. */
function kocharRoleContext(q){
 if(isCJK(q))return /(kocharでの業務|kocharの仕事|現在の職務)/.test(q);
 if(/\b(before|prior|previous|previously|earlier|past|former|formerly)\b/.test(q))return false; /* v8.6.25 (Z4): before-Kochar history stays experience */
 if(/\bkochar\b/.test(q)&&/\b(do|does|did|role|work|working|job|responsibilit\w*|duties|duty|handle|handling|day to day|daily|involve|involves)\b/.test(q))return true;
 if(/\bwhat do you do\b[^.]*\b(at work|in your (current )?job|in your (current )?role|day to day|daily)\b/.test(q))return true;
 if(/\b(your|his)\s+(daily work|responsibilities|duties|day to day work|current role|current job duties)\b/.test(q))return true;
 if(/\bwhat does your (job|role) involve\b/.test(q))return true;
 return false;
}
/* v8.6.25 (Z4): earn/make/income forms asking current pay are the
   figure-free currentSalary deflection. Degree-earn ("earn your
   BTech") and expected-pay forms are excluded. */
function earnContext(q){
 if(isCJK(q))return /(収入は|月収は|稼いで)/.test(q);
 if(/\b(expect\w*|want|wants|looking for|hope|hoping|wish)\b/.test(q))return false;
 if(numericSalaryFigure(q)||numericFreelanceFigure(q))return false; /* v8.6.25 (Z4): numeric offers stay the salary deflection */
 if(/\b(degree|btech|bachelor|diploma|university|college|graduat\w*)\b/.test(q))return false;
 if(/\b(asn|finserv|client|clients|freelance|website|web site)\b/.test(q))return false; /* v8.6.25 (Z4): client/freelance money stays freelanceRate, never current pay */
 if(/\bearnings\b/.test(q))return true;
 if(/\bhow much\b[^.]*\b(earn|earns|earning|make|makes|making|income|get paid|paid)\b/.test(q))return true;
 if(/\bdo you earn\b/.test(q)||/\bwhat do you earn\b/.test(q)||/\bare you earning\b/.test(q))return true;
 if(/\b(earn|earns|earning)\b[^.]*\b(per month|monthly|a month|salary|pay|money|income|ctc|package)\b/.test(q))return true;
 if(/\b(monthly|per month|a month)\b[^.]*\b(income|pay|earnings|salary)\b/.test(q)||/\b(income|pay|earnings|salary)\b[^.]*\b(monthly|per month|a month)\b/.test(q))return true;
 if(/\b(take home|in hand)\b/.test(q)&&/\b(pay|salary|income|earn|make|get)\b/.test(q))return true;
 if(/\bhow much (is|was) your (salary|pay|ctc|package)\b/.test(q))return true;
 if(/\bhow much salary do you get\b/.test(q)||/\bsalary do you get\b/.test(q))return true;
 if(/\bhow much (pay|salary|ctc|package|money)\b/.test(q))return true; /* v8.6.25 (Z4): how-much-pay forms ask current pay */
 return false;
}
/* v8.6.25 (Z5): a CV/resume object outranks the email/send frame —
   the contact card never delivers the CV. */
function cvObjectContext(q){
 if(/\b(cv|resume|curriculum vitae)\b/.test(q))return true;
 if(isCJK(q)&&/(履歴書)/.test(q))return true;
 return false;
}
/* v8.6.25 (Z5): imperative code-writing asks are beyond-reach, never
   the GitHub pitch. Named boundary tools keep their honest boundary;
   skill questions ("can you write code in python") keep skills. */
function codeWritingAsk(q){
 if(isCJK(q))return /(コードを書|プログラムを書|スクリプトを書)/.test(q);
 if(/\b(react|vue|angular|node|next|figma|elementor|woocommerce|siem|wazuh|splunk|aws|azure|docker|kubernetes)\b/.test(q))return false;
 if(/\b(can|could|do|does|know|experience|skills?|proficient|familiar)\b/.test(q)&&/\b(python|java|javascript|html|css|code|coding|programming)\b/.test(q)&&!/\b(write|code|program|programme|script|generate|implement|solve)\b[^.]*\b(for|to|a|an|the|me)\b/.test(q))return false;
 if(/^\s*(code|program|programme|script)\s+(a|an|the|me|for|in)\b/.test(q))return true;
 if(/\b(write|writing|generate|create|implement|code|program|programme|script)\b[^.]*\b(code|program|programme|script|algorithm|function|snippet|sorting|binary search|fibonacci|linked list|recursion|loop)\b/.test(q))return true;
 if(/\b(solve|debug)\b[^.]*\b(coding problem|algorithm|code|bug)\b/.test(q))return true;
 if(/\bfix\b[^.]*\b(bug|bugs|code|error|errors|crash)\b/.test(q))return true; /* v8.6.25 (Z5): fix-my-code asks are beyond-reach */
 return false;
}
/* v8.6.25 (Z5): translate/say-in-language frames are beyond-reach,
   never the greeting. Language switching ("switch to japanese")
   carries no translate frame and keeps its intent. */
function translateFrame(q){
 if(isCJK(q))return /翻訳/.test(q);
 if(/\b(translate|translation|translated|translating)\b/.test(q))return true;
 if(/\bhow do you say\b/.test(q))return true;
 if(/\bsay\b[^.]*\bin\s+(french|spanish|german|hindi|japanese|english|italian|portuguese|chinese|korean|arabic|russian|urdu|punjabi|bengali|tamil|telugu|marathi|gujarati|kannada|malayalam)\b/.test(q))return true;
 if(/\bwhat does\b[^.]*\bmean in\b/.test(q))return true;
 if(/\bword for\b[^.]*\bin\s+(french|spanish|german|hindi|japanese|english|italian|portuguese|chinese|korean|arabic|russian)\b/.test(q))return true;
 return false;
}
/* v8.6.26 (AA2): job-hunting forms are the roles answer at trust
   level. Why/change forms stay whyChange; scenario forms are not
   boosted (the situational guard still owns scenarios). */
function jobHuntingContext(q){
 if(isCJK(q))return /(仕事を探していますか|仕事を探して|転職活動中|求職中)/.test(q);
 if(/\bwhy\b/.test(q))return false;
 if(/\b(change|switch|leave|leaving|quit|resign)\b/.test(q))return false;
 if(/\b(are you|you are|you re|do you)\b[^.]*\b(looking|searching|hunting|seeking)\b[^.]*\b(job|jobs|role|roles|work|position|opportunit\w*)\b/.test(q))return true;
 if(/\b(are you|you are|you re)\b[^.]*\b(job hunting|job hunt|job searching|job search|in the job market|on the job market|actively looking|currently looking|open to work|open to new roles|open to new opportunities|open to new jobs|open for work|available for work)\b/.test(q))return true;
 if(/\bjob hunting\b/.test(q)&&/\b(you|your)\b/.test(q))return true;
 if(/\b(actively|currently)\s+(looking|searching|hunting)\b/.test(q)&&/\b(job|jobs|role|roles|work|opportunit\w*)\b/.test(q))return true;
 if(/\b(do you|are you)\b[^.]*\bwant\b[^.]*\b(new )?(job|jobs|role|roles|work|position)\b/.test(q))return true; /* v8.6.26 (AA2): want-a-new-job forms */
 return false;
}
/* v8.6.26 (AA2): good-fit / suitable / why-hire variants are the why
   answer at trust level. Named-role fit stays roleFit.*; health-fit
   forms carry no role noun and are not boosted. */
function goodFitContext(q){
 if(isCJK(q))return /(適任|この職に合|この仕事に合|なぜあなたが適)/.test(q);
 if(/\bfit\b/.test(q)&&/\b(soc|frontend|front end|wordpress|support|sales|marketing|security analyst|web developer|ui developer|bda)\b/.test(q))return false;
 if(/\b(good|right|strong|perfect|best|ideal|suitable)\s+(fit|candidate|person|match)\b/.test(q))return true;
 if(/\bwhat makes you\b[^.]*\b(fit|suitable|qualified|right|strong|best|ideal|different|stand out)\b/.test(q))return true;
 if(/\bwhy\b[^.]*\b(fit|suitable|right person|right candidate|qualified)\b/.test(q))return true;
 if(/\b(are you|you are)\b[^.]*\b(fit|suitable|qualified|right)\b[^.]*\b(role|job|position|this|our|us|team|company)\b/.test(q))return true;
 if(/\bwhy should (we|i|you|anyone) (hire|choose|pick|select|take) (you|him|suryansh)\b/.test(q))return true;
 if(/\bwhy (hire|choose|pick|select) (you|him|suryansh)\b/.test(q))return true;
 if(/\b(fit|suitable|qualified) for (this|the|our) (role|job|position|team|company)\b/.test(q))return true;
 return false;
}
/* v8.6.26 (AA2): city-from / based / hometown forms are the location
   answer at trust level. Work/office location forms stay kochar. */
function cityFromContext(q){
 if(isCJK(q))return /(出身は|出身地|どこの出身|どこから来|住んでいる都市|住んでいる街)/.test(q);
 if(/\b(kochar|office|workplace|company|desk|for work)\b/.test(q))return false;
 if(/\b(from home|work from home|remotely|remote|hybrid|wfh)\b/.test(q))return false; /* v8.6.26 (AA2): work-from-home forms stay workmode */
 if(/\b(work|working|job|employed)\b/.test(q)&&!/\b(from|based|live|living|hometown|come from)\b/.test(q))return false; /* v8.6.26 (AA2): work-city forms stay kochar */
 if(/\b(which|what) (city|town|place)\b[^.]*\b(from|based|live|living|come)\b/.test(q))return true;
 if(/\bwhere (are you|is he|is suryansh|do you|does he)\b[^.]*\b(from|based|live|lives|living|come from|hometown)\b/.test(q))return true;
 if(/\bwhere are you from\b/.test(q)||/\bwhere do you come from\b/.test(q))return true;
 if(/\b(your|his) (hometown|home town|native place|home city|city)\b/.test(q))return true;
 if(/\b(hometown|home town|native place)\b/.test(q))return true;
 if(/\bcity (are you|do you|is he)\b/.test(q))return true;
 return false;
}
/* v8.6.26 (AA2): kind/type-of-roles and which-roles-interest forms
   are the roles answer at trust level. */
function roleTypeContext(q){
 if(isCJK(q))return /(どんな職種|どんな仕事を探|希望する職種|興味のある職種|どんな職を探)/.test(q);
 if(/\bwhy\b/.test(q))return false;
 if(/\b(what|which)\b[^.]*\b(roles?|jobs?|positions?|work|opportunit\w*)\b[^.]*\b(looking|interested|want|seeking|after|applying|searching|hunting|open)\b/.test(q))return true;
 if(/\b(kind|type|sort) of (roles?|jobs?|positions?)\b/.test(q))return true;
 if(/\b(roles?|jobs?|positions?) (interest|interests) you\b/.test(q))return true;
 if(/\b(roles?|jobs?|positions?) (that|which) (interest|interests) you\b/.test(q))return true; /* v8.6.26 (AA2) */
 if(/\binterested in\b[^.]*\b(roles?|jobs?|positions?|work)\b/.test(q)&&/\b(what|which)\b/.test(q))return true;
 return false;
}
/* v8.6.26 (AA2 opportunistic): brief/short-introduction asks are the
   pitch60 answer at trust level. */
function introContext(q){
 if(isCJK(q))return /(自己紹介をお願い|短く自己紹介|簡単に自己紹介|自己紹介して)/.test(q);
 if(/\b(give|provide|share|do|start with|begin with)\b[^.]*\b(brief|short|quick|small)?\s*(introduction|intro)\b/.test(q))return true;
 if(/\b(brief|short|quick) (introduction|intro)\b/.test(q))return true;
 if(/\bintroduce (yourself|himself|suryansh)\b/.test(q))return true;
 if(/\bbriefly introduce\b/.test(q))return true;
 return false;
}
function guardScore(e,q,s){
 var id=e.id;
 if(countFigurePresent(q))return 0; /* v8.6.9 (J2): a count-figure question belongs to no rule intent (AI-eligible miss / guard fallback) */
 if(sendFrameFallback(q)||keepNumberContext(q))return 0; /* v8.6.23 (X1): send-frame non-allowlisted objects are AI-eligible fallbacks, never a topic or joining answer */ /* v8.6.22 (W1/W3): document-object and keep-number asks are AI-eligible fallbacks, never a topic or joining answer */
 if(socialEventFallback(q))return 0; /* v8.6.24 (Y5): social-event objects in join/stative/attend frames are AI-eligible fallbacks, never availability/interview/private */
 if(codeWritingAsk(q))return 0; /* v8.6.25 (Z5): imperative code-writing asks are beyond-reach, never github */
 if(translateFrame(q))return 0; /* v8.6.25 (Z5): translate frames are beyond-reach, never greeting */
 if(isCJK(q)&&/(証明書|証書)/.test(q)&&/送/.test(q))return 0; /* v8.6.24 (Y1): JA certificate-send asks （学歴の証明書を送って) are AI-eligible fallbacks, never the education topic */
 if(isCJK(q)&&/(大学院|専門学校|大学|卒業|高校|学校|学歴|教育|学位|成績)/.test(q)&&/(書類|証明書|証書)/.test(q)&&!/(身元確認|本人確認|背景確認|経歴確認)/.test(q))return 0; /* v8.6.27 (AB1): JA education-qualifier documents (with or without a send frame) never take a topic answer; sensitiveDocRequest deflects them rule-only; bare 書類 keeps workAuth */
 if(id==='contact'&&contactObjectAsk(q))return Math.max(s,2.95); /* v8.6.22 (W2): contact-object asks are the contact card at trust level */
 if(id==='private'&&sensitivePersonalAsk(q))return Math.max(s,2.95);
 if(id==='workAuth'&&workAuthContext(q))return Math.max(s,2.90); /* v8.6.23 (X2): authorised/legally/eligible-to-work forms are workAuth at trust level */ /* v8.6.22 (W6): sensitive personal asks are the private deflection at trust level */
 if(id==='workAuth'&&isCJK(q)&&/(身元確認|本人確認|背景確認|経歴確認)/.test(q)&&/(書類|証明書|証書)/.test(q))return Math.max(s,2.90); /* v8.6.27 (AB1): verification-framed JA documents keep workAuth at trust level */
 if(id==='references'&&/\b(recommendation|reference) letter\b/.test(q))return Math.max(s,2.85); /* v8.6.22 (W1): the references policy answers recommendation-letter asks */
 /* v8.6.5 (F2): numeric-figure amounts route at trust level even when
    no salary phrase scored ("is 45000 ok" has no salary token). */
 if(id==='salary'&&numericSalaryFigure(q))return Math.max(s,2.45);
 if(id==='freelanceRate'&&numericFreelanceFigure(q))return Math.max(s,2.45);
 if(id==='whyChange'&&whyChangeContext(q))return Math.max(s,2.90); /* v8.6.25 (Z4) */
 if(id==='experience'&&whyChangeContext(q))return 0; /* v8.6.25 (Z4): the Route Log never answers why */
 if(id==='kochar'&&kocharRoleContext(q))return Math.max(s,2.90); /* v8.6.25 (Z4) */
 if(id==='currentSalary'&&earnContext(q))return Math.max(s,2.90); /* v8.6.25 (Z4): earn forms are the figure-free current-package deflection */
 if(id==='cv'&&cvObjectContext(q))return Math.max(s,2.95); /* v8.6.25 (Z5): the CV object outranks the email/send frame */
 if(id==='contact'&&cvObjectContext(q))return 0; /* v8.6.25 (Z5): the contact card never delivers the CV */
 if(id==='roles'&&(jobHuntingContext(q)||roleTypeContext(q)))return Math.max(s,2.90); /* v8.6.26 (AA2): job-hunting + role-type forms are the roles answer at trust level */
 if(id==='why'&&goodFitContext(q))return Math.max(s,2.90); /* v8.6.26 (AA2): good-fit/suitable/why-hire variants are the why answer at trust level */
 if(id==='location'&&cityFromContext(q))return Math.max(s,2.90); /* v8.6.26 (AA2): city-from/based/hometown forms are the location answer at trust level */
 if(id==='pitch60'&&introContext(q))return Math.max(s,2.90); /* v8.6.26 (AA2): brief-introduction asks are the pitch at trust level */
 if(id==='teamwork'&&teamworkContext(q)&&!workWithTeamTiming(q)&&!workObjectTiming(q))return Math.max(s,2.85); /* v8.6.6 (G1-G3): teamwork owns internal-people contexts at trust level; v8.6.20 (U1-c): timing + work-action verb is situational */
 if(id==='experience'&&workHistoryContext(q)&&!teamworkContext(q)&&!shippedContext(q))return Math.max(s,2.85); /* v8.6.7 (H1): previous-employer questions are experience at trust level */
 if(id==='projects'&&shippedContext(q))return Math.max(s,2.85); /* v8.6.8 (I1): shipped-work questions are projects at trust level */
 if(id==='kochar'&&officeContext(q))return Math.max(s,2.85); /* v8.6.8 (I3): office-location questions name the Kochar office at trust level */
 if(id==='availability'&&workWithTeamTiming(q))return Math.max(s,2.85); /* v8.6.19 (T1-d): work-with-team timing is the joining date at trust level */
 if(id==='availability'&&whenWorkTiming(q)&&!workObjectTiming(q)&&!numericSalaryFigure(q)&&!commTimingContext(q)&&!interviewTimingContext(q))return Math.max(s,2.85); /* v8.6.11 (L3): when-anchored office/work timing is availability at trust level; v8.6.20 (U1): positive joining evidence required */
 if(id==='interview'&&interviewTimingContext(q))return Math.max(s,2.90);
 if(id==='availability'&&(joiningEvidenceContext(q)||availabilityStativeContext(q)))return Math.max(s,2.85); /* v8.6.23 (X3): bare joining-evidence/statives are the joining answer at trust level */ /* v8.6.14 (O2 neighbour): interview/call scheduling timing at trust level */
 if(id==='response'&&commTimingContext(q)==='response')return Math.max(s,2.85); /* v8.6.14 (O2): how-soon communication timing is the response-time answer at trust level */
 if(id==='response'&&/\bkeep\s+(your\s+|the\s+)?(phone|mobile)\s+(?!number\b)[\w-]+\b/.test(q))return Math.max(s,2.85); /* v8.6.21 (V3): keep-phone/mobile + any state word is reachability (response) with or without a timing anchor */
 if(id==='contact'&&commTimingContext(q)==='contact')return Math.max(s,2.85); /* v8.6.14 (O2): phoning the office is the contact answer at trust level */
 if(id==='workmode'&&/\b(come|coming)\b/.test(q)&&/\b(every day|daily|every morning|each day)\b/.test(q)&&/\b(can|could|will|would)\b/.test(q)&&!/\b(what time|do you|does he)\b/.test(q)&&!whenWorkTiming(q))return Math.max(s,2.90); /* v8.6.14 (O1): modal come+daily is attendance capability (workmode), habitual time forms stay workstyle; v8.6.21 (V5): timing-anchor arrival is availability */
 if(id==='workmode'&&/\b(come|coming)\b/.test(q)&&/\b(office|workplace)\b/.test(q)&&/\b(can|could|will|would)\b/.test(q)&&!/\b(start|starting|begin|beginning|join|joining)\b/.test(q)&&!/\b(what time|do you|does he)\b/.test(q)&&!whenWorkTiming(q))return Math.max(s,2.85); /* v8.6.14 (O1): modal come+office is attendance-mode (workmode), habitual time forms stay workstyle; v8.6.21 (V5): how-soon/when come-to-office is arrival timing (availability), daily forms stay workmode */
 if(id==='workstyle'&&dailyWorkTiming(q))return Math.max(s,2.85); /* v8.6.12 (M3): daily arrival-time is workstyle at trust level */
 if(id==='workstyle'&&recurringDayContext(q))return Math.max(s,/\b(office|workplace)\b/.test(q)?2.80:2.90); /* v8.6.15 (P2): recurring-weekday schedule is workstyle at trust level; office-destination forms stay workmode */
 if(id==='workstyle'&&/\b(which|what)\b[^.]*\b(days|shift|shifts)\b[^.]*\bwork\b/.test(q))return Math.max(s,2.85); /* v8.6.12 (M1 neighbour): which-days/shift schedule questions are workstyle */
 if(id==='projects'&&/\b(what|where) (do|are) you (work|working) on\b/.test(q))return Math.max(s,2.85); /* v8.6.13 (N1): where-work-on asks for the work itself */ /* v8.6.12 (M1 neighbour): "what do you work on" asks for the work itself */
 if(s<=0)return s;
 var self=SELF_CTX.test(q), site=SITE_CTX.test(q), job=JOB_CTX.test(q), code=CODE_CTX.test(q), cjk=isCJK(q);
 if(id==='salary'||id==='currentSalary'||id==='salaryRange'){
  if(id==='salary'&&earnContext(q))return 0; /* v8.6.25 (Z4): current-pay earn asks are currentSalary, never expected salary */
  if(FREELANCE_CTX.test(q)&&MONEY_CTX.test(q)&&!SALARY_CTX.test(q))return 0;
  if(id==='salaryRange'){ if(!/\b(budget|range|salary|ctc|compensation)\b/.test(q)&&!/(給与の範囲|予算内)/.test(q))return 0; }
  else if(id==='currentSalary'){ if(!(/\b(current|present)\b/.test(q)&&/\b(salary|pay|ctc|compensation)\b/.test(q))&&!/(現在の給与|現在の年収)/.test(q)&&!earnContext(q))return 0; } /* v8.6.25 (Z4): earn forms belong to currentSalary */
  else if(!SALARY_CTX.test(q)&&!numericSalaryFigure(q)&&!/^(salary|ctc|compensation)$/.test(q)&&!cjk)return 0;
  /* v8.6.8 (I4): a k-figure that is a count ("50k lines of code") is
     never a salary question, even though SALARY_CTX matches the k-form. */
  if(id==='salary'&&/\b\d{2,3}k\b/.test(q)&&!numericSalaryFigure(q))return 0;
  /* v8.6.9 (J2): a bare figure that is not a salary figure (a count noun
     follows it) must never reach the salary deflection on phrase score,
     even when SALARY_CTX matches the figure form itself ("40000"). */
  if(id==='salary'&&(/(\b\d{4,6}\b|\b\d{1,3}\s\d{3}\b|\b\d{2,3}k\b)/.test(q))&&!numericSalaryFigure(q)&&!/\b(salary|ctc|compensation|package|budget|offer|offering|offered|pay|per month|monthly|a month|rupees|rs|inr|lakh|lpa|per annum|annual|pa|yearly)\b/.test(q))return 0;
  /* v8.6.4 (E6): any digit-k figure with ok/work/month context is a salary
     question — route it to the figure-free deflection at trust level. */
  if(id==='salary'&&/\b\d{2,3}k\b/.test(q)&&numericSalaryFigure(q)&&/\b(ok|okay|work|works|fine|month|per|salary|pay|budget|acceptable|enough|a month|sound|sounds|alright|good)\b/.test(q))return Math.max(s,2.3); /* v8.6.7 (H3): "how does 50k sound?" */
 }
 if(id==='freelanceRate'){
  if(SALARY_CTX.test(q)&&!FREELANCE_CTX.test(q))return 0;
  if(/\b(earn|earned|earning|earnings)\b/.test(q)&&!FREELANCE_CTX.test(q)&&!/\b(asn|finserv)\b/.test(q))return 0; /* v8.6.25 (Z4): ASN payment asks stay freelanceRate */ /* v8.6.2: earnings questions are salary territory, not freelance pricing */
  if(!MONEY_CTX.test(q)&&!cjk)return 0;
 }
 if(id==='client.asn'){
  /* v8.6.2 (ASN KB patch): money questions about the client project route
     to freelanceRate/salary deflection, never to the build description. */
  if(MONEY_CTX.test(q)&&/\b(charge|charges|charged|price|cost|pay|paid|payment|payments|amount|fee|fees|quote|quotation|rate)\b/.test(q))return 0;
 }
 if(id==='socials'){
  /* v8.6.2 (R2): bare verb "handle" must not match the "handles" pattern —
     socials requires an actual social/connect context. */
  if(!/\b(instagram|insta|social|socials|social media|connect|follow|handles|profiles|linkedin|online presence)\b/.test(q)&&!/(インスタ|ソーシャル|つながる|フォロー)/.test(q))return 0;
 }
 if(id==='skills.web'||id==='skills'){
  /* v8.6.5 (F2): a priced build ask ("build a website for 50000") is
     freelance pricing, not the capability list */
  if(numericFreelanceFigure(q))return 0;
  /* v8.6.2 (F5-R): a named boundary tool asked about with build/use/work
     context belongs to toolBoundary.*, not the generic skills list. */
  if(/\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb)\b/.test(q)&&/\b(build|use|using|work|maintain|develop|code|write|experience|know|can you|could you|do you|have you|worked with)\b/.test(q))return 0;
 }
 if(id==='workmode'){
  if(recurringDayContext(q)&&!/\b(office|workplace)\b/.test(q))return 0; /* v8.6.15 (P2): recurring-weekday schedule belongs to workstyle */
  if(whenWorkTiming(q))return 0; /* v8.6.11 (L3): when-anchored timing is availability (come-to-office forms excluded in whenWorkTiming) */
  if(dailyWorkTiming(q))return 0; /* v8.6.12 (M3): daily arrival-time is workstyle */
  /* v8.6.2: commute/distance questions belong to commute, not workmode,
     unless a remote/hybrid mode is actually named. */
  if(/\b(distance|how far|commute|travel|reach)\b/.test(q)&&!/\b(remote|remotely|hybrid|wfh|work from home|working from home|onsite|on-site)\b/.test(q))return 0;
 }
 if(id==='location'){
  var personLoc=/\b(where are you|where do you live|where is he|where is suryansh|where is shiv|your location|his location)\b/.test(q)||(self&&/\b(where|based|live|lives|living|located|location|from|relocate|relocation|home|city)\b/.test(q));
  var jobLoc=job&&/\b(noida|gurgaon|gurugram|delhi|ncr|location|based|office)\b/.test(q);
  var bareLoc=/^(location|where|based|relocate|relocation|noida|gurgaon|gurugram|delhi)$/.test(q);
  var jaLoc=/(勤務地|所在地|どこに住んで|住んでいます)/.test(q);
  if(!(personLoc||jobLoc||bareLoc||jaLoc))return 0;
 }
 if(id==='relocationBeyondNCR'){
  var enOk=/\b(relocate|relocation|move|moving|shift|job|role|work|office|outside ncr|beyond ncr)\b/.test(q);
  var jaOk=/(転居|引っ越し|仕事|勤務)/.test(q);
  if(!(enOk||jaOk))return 0;
 }
 if(id==='relocation'){
  if(!self&&!/^(relocate|relocation|relocation possible)$/.test(q)&&!/(転居|引っ越し)/.test(q))return 0;
 }
 if(id==='commute'){
  if(dailyWorkTiming(q))return 0; /* v8.6.12 (M3): daily reach-time is workstyle; distance forms stay commute */
  if(officeContext(q))return 0; /* v8.6.8 (I3): office-location questions belong to kochar (distance forms excluded in officeContext) */
  if(!/\b(commute|travel|office|distance|how far|reach|gurugram|gurgaon|noida|delhi)\b/.test(q))return 0;
  if(/\b(distance|how far)\b/.test(q)&&!/\b(office|gurugram|gurgaon|noida|delhi|you|your|he|his|suryansh|work|job)\b/.test(q))return 0;
  if(/\b(distance|how far)\b/.test(q)&&/\b(office|workplace|desk|work|job|gurugram|gurgaon|noida|delhi|you|your|he|his)\b/.test(q))return Math.max(s,2.85); /* v8.6.10 (K1 control): "distance to your office" is commute at trust level */
 }
 if(id==='language'){
  if(code&&/\b(code|coding|programming|program)\b/.test(q))return 0;
  if(cjk&&cjkTopicPresent(q))return s*0.35;
  if(!/\b(switch|version|site|website|language|japanese|english)\b/.test(q)&&!/(切り替えて|日本語版|英語版|で答えて|にしてください)/.test(q))return 0;
 }
 if(id==='languages'){
  if(/\b(code|coding|programming|program)\b/.test(q))return 0;
  if(!/\b(speak|spoken|languages|hindi)\b/.test(q)&&!/(話せる|ヒンディー語|何語)/.test(q))return 0;
 }
 if(id==='japaneseAbility'){
  if(!/\b(speak|speaking|ability|jlpt|level|fluency|fluent|converse)\b/.test(q)&&!/(話せ|日本語レベル|jlpt)/.test(q))return 0;
 }
 if(id==='japanese'){
  if(cjk&&cjkTopicPresent(q)&&!/(日本語サイト|履歴書|日本語版)/.test(q))return s*0.35;
 }
 if((id==='projects'||id==='skills.web'||id==='builds')&&MONEY_CTX.test(q)&&/\b(charge|charges|price|cost|quote|quotation|rate|fee|fees)\b/.test(q))return 0;
 if(id==='github'){
  if(/\b(code in|coding|programming languages|program in)\b/.test(q))return 0;
  /* v8.6.8 (I4): a count-figure question ("50k lines of code") is not a code-location ask */
  if(/(\b\d{2,3}k\b|\b\d{4,6}\b)/.test(q)&&/\b(lines|code|words|pages|files|commits|bugs|features)\b/.test(q)&&!/\b(github|repo|repos|repository|repositories|follow|profile|profiles|online)\b/.test(q))return 0;
  /* v8.6.3 (D5): build/code asks naming a boundary tool belong to toolBoundary.* */
  if(/\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb)\b/.test(q)&&/\b(build|code|coding|develop|write|use|using|maintain|can you|could you|do you|worked with|work with)\b/.test(q))return 0;
 }
 if(id==='demoTech'){
  /* v8.6.3 (D5): "use Node for our backend" is a boundary question, not a demo-stack question */
  if(/\\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb)\b/.test(q)&&/\b(build|use|using|backend|front end|frontend|code|develop|maintain|can you|could you|do you|worked with|work with|experience)\b/.test(q))return 0;
 }
 if(id==='teamwork'&&workWithTeamTiming(q))return 0; /* v8.6.19 (T1-d): work-with-team timing is joining, never the teamwork topic */
 if(id==='teamwork'&&workObjectTiming(q))return 0; /* v8.6.20 (U1-c): timing + work-action verb (help/brief/train + colleague/teammate) is situational, never the teamwork examples */
 if(id==='bye'){
  if(/\b(email|mail|inbox|message|application|dm|text)\b/.test(q))return 0; /* v8.6.21 (V6): "see my email" is a message frame, never a farewell */
 }
 if(id==='greeting'){
  if(workObjectTiming(q))return 0; /* v8.6.20 (U1-g): timing + work object is situational, never the greeting */
  if(/\bhelp\s+(the|a|an|our|your|that|this|him|her|them|it)\b/.test(q))return 0; /* v8.6.20 (U1-g): bare "help" owns only bare help asks (help / help me / i need help) */
  if(/\bhelp\s+with\s+(the|a|an|our|your|that|this)\b/.test(q))return 0;
 }
 if(id==='availability'){
  if(workObjectTiming(q))return 0; /* v8.6.18 (S1): timing + work object is situational, never the joining date */
  if(/\b(show|open|see|view|send|share|give|tell|list|explain|describe)\b[^.]*\b(demo|demos|projects?|skills?|skill set|cv|resume|portfolio|experience|education|certifications?|certificates?|background|crm|phishing|copilot|echo|atlas|soc|seo|toolkit|trainer|planner|workflow|roi|asn|finserv|linkedin|github|instagram|references?|salary|contact details|email address|phone number|mobile number|contact number|whatsapp number|date of birth|home address|your address|your age)\b/.test(q))return 0; /* v8.6.18 (S1) + v8.6.20 (U1) + v8.6.21 (V2): explicit demo/skills/topic asks under a timing anchor keep their topic, never the joining date; v8.6.22 (W2/W6): contact-object and sensitive-personal objects likewise */
  if(numericSalaryFigure(q))return 0; /* v8.6.6 (G4): join/start for a bare figure is a salary offer, not a notice-period question */
  if(commTimingContext(q))return 0; /* v8.6.14 (O2): how-soon communication timing belongs to response/contact, never the joining date */
  if(interviewTimingContext(q))return 0; /* v8.6.14 (O2 neighbour): interview/call scheduling belongs to interview, never the joining date */
  if(dailyWorkTiming(q))return 0; /* v8.6.14 (O1): daily-frequency arrival belongs to workstyle/workmode, never the joining date */
  if(recurringDayContext(q))return 0; /* v8.6.15 (P2): recurring-weekday schedule belongs to workstyle, never the joining date */
  if(/\b(work from home|working from home|remote|remotely|hybrid|wfh|onsite|on-site|from home)\b/.test(q)&&!/\b(start|starting|join|joining|begin|beginning)\b/.test(q))return 0; /* v8.6.20 (U1): workmode-vocab timing asks belong to workmode, never the joining date */
  if(/\b(demo|site|website|game|product|app)\b/.test(q)&&!self&&!job)return 0;
 }
 if(id==='response'){
  if(/\bhow fast\b/.test(q)&&!/\b(reply|respond|response|you|your|he|his|suryansh)\b/.test(q))return 0;
 }
 if(id.indexOf('toolBoundary.')===0){
  if(/\b(how to|tutorial|install|learn|documentation|docs)\b/.test(q)&&!self)return 0;
 }
 /* v8.6.1 (auditor F1–F5): topic-ownership guards so a generic early token
    ("work", "where", "walk me through") cannot outrank the asked topic. */
 if(id==='projects'){
  if(/\b(experience|work experience|work history|jobs|career)\b/.test(q)&&!/\b(project|projects|demo|demos|built|portfolio|workshop|workshops|shipped|delivered|launched)\b/.test(q))return 0;
  if(officeContext(q))return 0; /* v8.6.9 (J1): "your work location" is kochar, not the demos pitch */
  if(/\byour work\s+(location|place|address|city|area)\b/.test(q))return 0; /* v8.6.9 (J1): location noun after "your work" */
 }
 if(id==='builds'){
   /* v9.0.1: the generic build overview yields to a named demo, client, tool, language or topic */
   if(/\b(echo|phishing|social media planner|content planner|crm|workflow|roi|copilot|soc|seo|geo|atlas runner|runner game|game|games|asn|finserv|neeraj|seo toolkit|geo audit|seo audit|audit toolkit|log triage|support copilot|task assistant|kochar|vidyut|youth capital|website|websites)\b/.test(q))return 0;
   if(/\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb|python|java|javascript|wordpress|three js|html|css|terraform|bicep|runbook|runbooks|cloud|pwa|incident)\b/.test(q))return 0; /* v9.1: cloud asks belong to cloudProof/toolBoundary.cloud */
   if(/\b(how did you build|how do you build|best project|favourite project|favorite project|proudest project|walk me through|tech stack|built with)\b/.test(q))return 0;
   if(/(フィッシング|トリアージ|アトラスランナー|タスクアシスタント|監査ツール|パイプライン|ワークフロー|キャンペーン|サポートコパイロット|見張り台|クライアント案件|金融サイト|融資サイト|ローンサイト|作り方|一番のプロジェクト|プロジェクトを説明)/.test(q))return 0;
   var _bfig=q.match(/\b\d{1,3}\s?k\b|\b\d{1,3}\s\d{3}\b|\b\d{4,6}\b/g);
   if(_bfig&&_bfig.some(function(f){var d=f.replace(/[\s]/g,'');return !(/^\d{4}$/.test(d)&&+d>=1900&&+d<=2099);}))return 0; /* v9.0.1: a figure-bearing build ask is pricing/salary territory, not the overview */
   if(/\b(charge|charges|price|cost|quote|quotation|rate|fee|fees|budget|how much)\b/.test(q))return 0; /* v9.0.1: priced build asks belong to freelanceRate */
 }
 if(id==='cloudProof'){
   /* v9.1: cloud proof yields to tutorials, boundary-tool experience asks, pricing and salary figures */
   if(/\b(how to|tutorial|install|learn|documentation|docs)\b/.test(q)&&!self)return 0;
   if(/\b(docker|kubernetes|database|mysql|mongodb)\b/.test(q))return 0; /* toolBoundary.cloud owns still-unproven tools */
   if(/\bexperience\b/.test(q)&&/\b(aws|azure|cloud)\b/.test(q))return 0; /* experience framing belongs to toolBoundary.cloud (updated answer) */
   if(/\b(charge|charges|price|cost|quote|quotation|rate|fee|fees|budget|how much)\b/.test(q))return 0;
   if(numericSalaryFigure(q))return 0;
 }
 if(id==='experience'){
  if(workAuthContext(q))return 0; /* v8.6.23 (X2): work-authorisation asks belong to workAuth, never the Route Log */
  if(/\b(remote|remotely|onsite|on-site|hybrid|wfh|work from home|work from office|work from the office|from the office|working from home|working remotely|working onsite|working hybrid|from home|into the office|office every day|in office|come to office|daily office)\b/.test(q)&&!/\b(experience|history|years|worked|jobs)\b/.test(q))return 0;
  /* v8.6.3 (D4): schedule questions (weekends/shifts/hours) belong to workstyle */
  if(/\b(weekend|weekends|saturdays?|sundays?|mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|weekdays|shift|shifts|night shift|rotational|overtime|working hours|work hours|five day|six day|5 day|6 day|which days|what days|days do you work|days you work)\b/.test(q)&&!/\b(experience|history|years|worked|jobs)\b/.test(q))return 0; /* v8.6.15 (P2-b): all recurring day names belong to workstyle */
  if(/\bwhat (do|are) you (work|working) on\b/.test(q))return 0; /* v8.6.12 (M1 neighbour): current-work questions belong to projects */
  if(/\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb)\b/.test(q)&&/\b(work with|know|use|using|experience|can you|could you|do you|worked with|build|develop|maintain|code|write)\b/.test(q))return 0;
  /* v8.6.4 (E6): figure/budget questions and bare demo follow-ups are not experience */
  if(/\b\d{2,3}k\b|\b(lpa|lakh|lakhs|per annum|budget)\b/.test(q)&&!/\b(experience|history|years|worked|jobs)\b/.test(q))return 0;
  /* v8.6.6 (G1-G3): comprehensive teamwork ownership — other-people/
     teammate/coworker/alongside and past-tense behavioural contexts belong
     to teamwork; "worked" no longer exempts team-context questions (only
     explicit history/years/jobs/career/employment asks keep experience) */
  if(teamworkContext(q)&&!/\b(history|years|jobs|career|employment)\b/.test(q))return 0;
  if(shippedContext(q)&&!/\b(history|years|jobs|career|employment|experience)\b/.test(q))return 0; /* v8.6.8 (I1): shipped-work questions belong to projects */
  if(officeContext(q)&&!workHistoryContext(q))return 0; /* v8.6.9 (J1): office/work-location questions belong to kochar */
  if(/\b(when|how soon|how early)\b[^.]*\b(go to work|start|join|begin)\b/.test(q)&&!/\b(experience|history|years|worked|jobs)\b/.test(q))return 0; /* v8.6.10 (K4 neighbour): when-can-you-go-to-work is availability */
  if(whenWorkTiming(q)&&!/\b(experience|history|years|worked|jobs)\b/.test(q))return 0; /* v8.6.11 (L3): when-anchored office/work timing is availability, not the Route Log */
  if(dailyWorkTiming(q)&&!/\b(experience|history|years|worked|jobs)\b/.test(q))return 0; /* v8.6.12 (M3): daily arrival-time is workstyle, not the Route Log */
  if((numericSalaryFigure(q)||numericFreelanceFigure(q))&&!/\b(experience|history|years|worked|jobs)\b/.test(q))return 0;
  if(countFigurePresent(q)&&!/\b(experience|history|years|worked|jobs|career)\b/.test(q))return 0; /* v8.6.9 (J2): a count-figure question ("48000 visitors") is not experience */
  if(/\b(demo|demos)\b/.test(q)&&!/\b(experience|history|years|worked|jobs)\b/.test(q))return 0;
 }
 if(id==='location'){
  if(/\b(graduate|graduated|graduation|college|university|degree|study|studied|school|alma mater|bachelor|bachelors|educated|institution|schooling|complete your|completed your|degree from|btech|b tech|earn|earned|qualification|engineering|studies|bachelor of engineering)\b/.test(q))return 0; /* v8.6.4 (E4): engineering/studies context */
 }
 if(id==='location'){
  /* v8.6.3 (D5): follow/code/online contexts belong to socials/github, not location */
  if(/\b(follow|code|github|repos|repositories|online|social|socials|instagram|linkedin|connect|profiles)\b/.test(q)&&!/\b(live|lives|living|based|relocate|relocation|located|from|noida|gurgaon|gurugram|delhi)\b/.test(q))return 0;
 }
 if(id==='location'){
  /* v8.6.7 (H1): previous-employer contexts belong to experience, not the home-base answer */
  if(workHistoryContext(q))return 0;
 }
 if(id==='location'){
  /* v8.6.8 (I3): office/workplace location belongs to kochar, not the home-base answer */
  if(officeContext(q))return 0;
  if(whenWorkTiming(q))return 0; /* v8.6.11 (L3): when-anchored timing is availability */
  if(dailyWorkTiming(q))return 0; /* v8.6.12 (M3): daily arrival-time is workstyle */
 }
 if(id==='kochar'){
  if(whenWorkTiming(q))return 0; /* v8.6.11 (L3): when-anchored office/work timing is availability, never the current-job description */
  if(dailyWorkTiming(q))return 0; /* v8.6.12 (M3): daily arrival-time is workstyle, never the current-job description */
  /* v8.6.7 (H1): "before Kochar / previous employer" framings belong to experience */
  if(workHistoryContext(q)&&/\b(before|previous|previously|earlier|former|past|last)\b/.test(q))return 0;
  /* v8.6.10 (K1 control): distance/how-far office questions belong to commute, not the office answer */
  if(/\b(distance|how far|commute)\b/.test(q)&&/\b(office|workplace|desk|work location|job location|gurugram|gurgaon|noida|delhi)\b/.test(q))return 0;
  if(/\bwork(ing)? on\b/.test(q))return 0; /* v8.6.13 (N1): work-on questions belong to projects */
  if(teamworkContext(q))return 0; /* v8.6.13 (N1): work-with-people questions belong to teamwork */
  if(/\b(from home|remotely|remote|hybrid|wfh|work from home|working from home)\b/.test(q)&&!/\b(office|workplace|kochar|gurugram|gurgaon)\b/.test(q))return 0; /* v8.6.13 (N1): remote/home mode questions belong to workmode */
 }
 if(id==='who'){
  /* v8.6.3 (D7): JA client questions belong to client.asn, not self-introduction */
  if(/クライアント/.test(q))return 0;
 }
 if(id==='projectWalkthrough'){
  if(workObjectTiming(q))return 0; /* v8.6.20 (U1-f): walk-through yields under a timing anchor + work topic (client issue), never the ECHO pitch */
  if(/\b(background|journey|career path|history|story|yourself|about you|briefly|got here|professional journey|career so far|professionally|how you got|your path|path so far|experience|employment|work history|job history|career|your work|your job)\b/.test(q)&&!/\b(project|projects|demo|demos|echo|built|app|capstone)\b/.test(q))return 0;
 }
 if(id==='tour'){
  if(/\b(background|journey|career path|got here|professional journey|career so far|professionally|how you got|history|experience|employment|work history|job history|career|story|through your|walk me through)\b/.test(q))return 0;
 }
 if(id==='strengths'){
  /* v8.6.4 (E1): "good at X" must not hijack topic X — strengths yields
     when a specific named topic is being asked about. */
  if(teamworkContext(q)||/\b(teamwork|team player|team|colleagues?|collaborat\w*|get along|working with others|working with colleagues|working with people|working with difficult|work well with|working in a team|conflict|pressure|stress|difficult customer|difficult people|difficult colleagues|seo|security|cybersecurity|support|sales|marketing|coding|programming|python|javascript|design|communication|leadership|public speaking|debate|debating)\b/.test(q))return 0;
 }
 if(id==='personality'){
  /* v8.6.6 (G1/G5): teamwork-context and pressure/stress/deadline questions
     belong to teamwork, not the working-manner answer ("how do you work
     with other people / under pressure"); bare "how do you work" stays */
  if(teamworkContext(q))return 0;
  if(/\b(pressure|stress|deadline|deadlines|workload|under pressure|tight deadlines)\b/.test(q))return 0;
 }
 if(id==='projects'){
  /* v8.6.5 (F2): a website/project amount is freelance pricing */
  if(numericFreelanceFigure(q))return 0;
 }
 if(id==='contact'){
  /* v8.6.12 (M3): reach/arrive + office/work is timing (availability joining / workstyle daily), never the contact card */
  if(/\b(reach|arrive)\b/.test(q)&&/\b(office|work|workplace)\b/.test(q))return 0;
  if(/\b(reach|arrive)\b/.test(q)&&/\bhere\b/.test(q)&&(whenWorkTiming(q)||dailyWorkTiming(q)))return 0; /* v8.6.13 (N3): reach+here under a when-anchor is joining timing, never the contact card */
  if(whenWorkTiming(q)||dailyWorkTiming(q))return 0;
  /* v8.6.4 (E5): customer-call scenario context is AI territory, not the contact card */
  if(/\b(customer|client|user|stakeholder|caller|visitor)\b/.test(q)&&/\b(delay|delayed|unhappy|angry|furious|upset|dissatisfied|frustrated|complaint|problem|issue|ticket|incident|explain|handle|deal|respond|calm|apologise|apologize)\b/.test(q))return 0;
  /* v8.6.21 (V6): open/read/check-email frames ask about the recruiter's
     message, not for the contact card; reply/answer/send forms keep
     response timing, bare email/contact asks keep the card. */
  if(/\b(open|read|check|look at|go through|see|view|browse|scan)\b[^.]*\b(email|mail|inbox|message|application|dm)\b/.test(q)&&!/\b(reply|respond|answer|send|write|forward)\b/.test(q))return 0;
  if(/\bkeep\s+(your\s+|the\s+)?(phone|mobile)\s+(?!number\b)[\w-]+\b/.test(q))return 0; /* v8.6.21 (V3): keep-phone reachability belongs to response */
 }
 return s;
}
function isExternalGeneral(q){
 if(isCJK(q))return false; /* CJK: topic guards + phrase ownership decide */
 if(countFigurePresent(q))return true; /* v8.6.11 (L4): count-figure questions stay rule-only guard fallbacks even when a salary noun sits in the span ("48000 monthly salary visitors") */
 var self=SELF_CTX.test(q), site=SITE_CTX.test(q);
 if(/\b(capital of|population of|president of|prime minister of|weather in|how many people live|tallest|longest river|largest country|how far is|how fast is)\b/.test(q)&&!self&&!site&&!/\b(office|workplace|kochar|gurugram|gurgaon|noida)\b/.test(q))return true; /* v8.6.8 (I3): office-distance questions are commute, not GK */
 if(/\b(where is|where are|where was|where were)\b/.test(q)&&!/\b(where is he|where is suryansh|where is shiv|where are you|where is your|where is his)\b/.test(q)&&!(/\b(where were you|where did you)\b/.test(q)&&/\b(educated|study|studied|school|college|university|degree|bachelor|graduate|learn|institution|earn|earned|btech|b tech|qualification|engineering|studies)\b/.test(q))&&!workHistoryContext(q)&&!officeContext(q)&&!/\b(kochar|vidyut|youth capital|asn|finserv)\b/.test(q))return true; /* v8.6.4 (E4) + v8.6.7 (H1) + v8.6.8 (I3): work-history, office and named-employer where-questions are profile questions */
 if(/\b(who is|who was|who were)\b/.test(q)&&!/\b(who is he|who is suryansh|who is shiv|who is rudra|who is neeraj|who is asn)\b/.test(q)&&!/\b(asn|finserv|neeraj|client|sonia|srivastava)\b/.test(q))return true; /* v8.6.3 (D7): ASN/client who-questions are profile questions */
 if(/\b(when was|when did)\b/.test(q)&&!self&&!site)return true;
 if(/^(what is|what are|whats|define|explain|meaning of|how does|how do|how to use|how to install|how to learn)\b/.test(q)){
  if(self||site)return false;
  if(/\b(echo|atlas runner|soc demo|seo toolkit|phishing trainer|social media planner|crm pipeline|workflow builder|roi planner|support copilot|notice period|salary|degree|education|skills|projects|experience|background|availability)\b/.test(q))return false;
  if(numericSalaryFigure(q)||(/\b\d{2,3}k\b/.test(q)&&/\b(sound|sounds|ok|okay|work|works|fine|acceptable|good|enough)\b/.test(q)))return false; /* v8.6.7 (H3): bare-figure offers ("how does 48000 sound?") route to the salary guard, not the GK deflection */
  return true;
 }
 var tm=q.match(/^(?:tell me about|about)\s+(.+)$/);
 if(tm&&!self&&!site){
  if(/\b(kochar|vidyut|youth capital|rudra|echo|atlas|soc|seo|phishing|social|crm|workflow|roi|copilot|demo|project|projects|skills|experience|education|work|working|worked|team|teams|teamwork|colleagues?|teammates?|team mates?|coworkers?|co workers?|others|other people|people|collaborat\w*|alongside|background|journey|him|he|you|your|his|suryansh|shiv|asn|finserv|neeraj|client)\b/.test(tm[1])||teamworkContext(tm[1])||workHistoryContext(tm[1]))return false; /* v8.6.7 (H2): gerund team framings ("working with a team") are profile questions, not GK */
  return true;
 }
 return false;
}
function scoreAllRaw(q){var qt=toks(q);return KB.map(function(e){return{e:e,s:guardScore(e,q,scoreEntry(e,q,qt))};}).sort(function(a,b){return b.s-a.s;});}
/* v8.6.3 (D1): negation as a pattern SYSTEM — verb families x aside-forms,
   bare "<topic> aside," openers, period separators. One extractor feeds
   effectiveQuery (answer the remainder) and negatedIds (suppress the
   refused topic when extraction alone does not settle it). */
var NEG_VERB='(?:leave|leaving|put|putting|set|setting|move|moving|park|parking|forget|forgetting|ignore|ignoring|skip|skipping|dismiss|drop|dropping)';
var NEG_ASIDE='(?:aside|to one side|to the side|on one side|for now|for the moment|for a moment|for a minute|for a second|for a sec|for a bit|a moment|a minute|a second|a sec|a bit)'; /* v8.6.4 (E2/E3): sec/bit + bare durations ("park X a moment") */
var NEG_SEP='[,;.\\u2014\\u2013:\\-]';
var QWORD='(?:what|where|when|who|whom|how|why|which|can|could|do|does|are|is|tell|show|give|list|describe)';
function cleanRest(r){return String(r||'').replace(/^(?:for (?:a )?(?:moment|now|second|sec|minute|bit)\b\s*[,;.\u2014\u2013:\-]?\s*)/,'').replace(/^(?:and|but|so)\s+/,'').trim();}
function negationSplit(raw){
 var s=String(raw||'').toLowerCase(),m;
 m=s.match(new RegExp('^\\s*'+NEG_VERB+'\\s+(.+?)\\s+'+NEG_ASIDE+'\\b\\s*(?:'+NEG_SEP+'\\s*)?(.+)$'));
 if(m)return{span:m[1].trim(),rest:cleanRest(m[2])};
 m=s.match(new RegExp('^\\s*'+NEG_VERB+'\\s+aside\\s+(.+?)\\s+(?:and\\s+)?('+QWORD+'\\b.*)$'));
 if(m)return{span:m[1].trim(),rest:cleanRest(m[2])};
 m=s.match(new RegExp('^\\s*(.+?)\\s+aside\\s*'+NEG_SEP+'\\s*(.+)$'));
 if(m&&m[1].trim().split(/\s+/).length<=6)return{span:m[1].trim(),rest:cleanRest(m[2])};
 m=s.match(new RegExp('^\\s*(.+?)\\s+aside\\s+('+QWORD+'\\b.*)$'));
 if(m&&m[1].trim().split(/\s+/).length<=6)return{span:m[1].trim(),rest:cleanRest(m[2])};
 /* v8.6.4 (E2): bare "<topic> aside for a sec/second/moment/bit" openers */
 m=s.match(new RegExp('^\\s*(.+?)\\s+aside\\s+(?:for\\s+)?(?:a\\s+)?(?:sec|second|moment|minute|bit)\\b\\s*(?:'+NEG_SEP+'\\s*)?(.+)$'));
 if(m&&m[1].trim().split(/\s+/).length<=6)return{span:m[1].trim(),rest:cleanRest(m[2])};
 m=s.match(new RegExp('^\\s*(.+?)\\s+aside\\s+for\\s+now\\b\\s*(?:'+NEG_SEP+'\\s*)?(.+)$'));
 if(m&&m[1].trim().split(/\s+/).length<=6)return{span:m[1].trim(),rest:cleanRest(m[2])};
 m=s.match(new RegExp('\\b'+NEG_VERB+'\\s+(.+?)\\s+'+NEG_ASIDE+'\\b\\s*(?:'+NEG_SEP+'\\s*)?(.+)$'));
 if(m)return{span:m[1].trim(),rest:cleanRest(m[2])};
 return null;
}
function negatedIds(q){
 var cands=[];
 var ns=negationSplit(q);
 if(ns&&ns.span)cands.push({span:ns.span.split(' ').slice(0,8).join(' '),rest:ns.rest});
 var m=q.match(/\b(?:not|never|dont|don t|forget|ignore|skip|dismiss)\b\s+([^,;]+?)(?:[,;]|\bbut\b|\binstead\b|$)/);
 if(m)cands.push({span:m[1].trim().split(' ').slice(0,8).join(' '),rest:q.replace(m[0],' ').replace(/\s+/g,' ').trim()});
 for(var ci=0;ci<cands.length;ci++){
  var span=cands[ci].span,rest=cands[ci].rest;
  if(!span||rest.length<3)continue;
  var rs=scoreAllRaw(rest); if(!rs.length||rs[0].s<0.66)continue;
  var ss=scoreAllRaw(span); var ids={};
  ss.forEach(function(x){if(x.s>=1.5)ids[x.e.id]=1;});
  if(ids[rs[0].e.id])delete ids[rs[0].e.id];
  if(Object.keys(ids).length)return ids;
 }
 return null;
}
/* v8.6.3 (D6): situational guard. Scenario questions ("how would you
   handle...", "a customer says...", incident/escalation/pressure
   framings) are AI territory: rule intents are zeroed so the question
   reaches the grounded AI layer instead of being hijacked by a demo
   noun or a stray token (crm/call/meet/respond). Explicit demo/show
   asks and direct skill-topic asks stay rule. Pressure/stress/team
   framings without a customer/ticket/incident context keep the
   grounded teamwork answer. */
function isSituational(q){
 if(isCJK(q))return false;
 if(workObjectComm(q))return true; /* v8.6.15 (P1-c): comms about a ticket/client/complaint are work scenarios for the AI layer */
 if(/\b(show|open|see|view|demo|demos)\b/.test(q))return false;
 if(/\b(skills|skill set|expertise)\b/.test(q)&&/\b(what|your|tell|list|which)\b/.test(q))return false;
 if(kocharRoleContext(q)&&!/\b(customer|client|ticket|incident|complaint|angry|furious|escalation|problem|issue|when|if|stakeholder|user)\b/.test(q))return false; /* v8.6.25 (Z4): what-do-you-do at Kochar/at work is the role question, never a scenario */
 if(workObjectTiming(q))return true; /* v8.6.18 (S1): timing anchor + work object + non-joining verb is situational regardless of verb */
 if(/\bhow (would|do|did) you (handle|deal|respond|approach|calm|manage|react|tackle|resolve|prioritise|prioritize|escalate|de-escalate)\b/.test(q))return true;
 if(/\bwhat (would|do) you do\b/.test(q))return true;
 if(/\bwhat (is|would be) your (approach|process|first step|first move)\b/.test(q))return true;
 if(/\b(handle|deal with|respond to|calm down|calm|manage|tackle|resolve|de-escalate)\b/.test(q)&&/\b(customer|client|user|stakeholder|ticket|incident|escalation|phishing|complaint|outage|breach|difficult|angry|furious|upset|pressure|problem|issue|situation|scenario|deadline|conflict)\b/.test(q))return true;
 /* v8.6.4 (E5): explain/tell/communicate-to-customer frames are situational too */
 if(/\bhow (would|do|did) you (explain|tell|communicate|break|deliver|present|apologise|apologize|inform|update)\b/.test(q)&&/\b(customer|client|user|stakeholder|visitor|caller|delay|delayed|bad news|problem|issue|complaint|ticket|incident|outage|mistake|error|wrong|unhappy|angry|furious|upset|dissatisfied|frustrated)\b/.test(q))return true;
 if(/\b(explain|tell|communicate|break the news|deliver|apologise|apologize|inform)\b/.test(q)&&/\b(customer|client|user|stakeholder|visitor|caller)\b/.test(q)&&/\b(delay|delayed|bad news|problem|issue|complaint|ticket|incident|outage|mistake|error|wrong|unhappy|angry|furious|upset|dissatisfied|frustrated|missing|broken|down)\b/.test(q))return true;
 if(/\b(unhappy|angry|furious|upset|dissatisfied|frustrated) (customer|client|user|caller|visitor)\b/.test(q)&&/\b(how|what|explain|tell|handle|deal|respond|calm|say|apologise|apologize)\b/.test(q))return true;
 if(/\b(customer|client|user|stakeholder|visitor) (says|reports|complains|is angry|is furious|is upset|called|wrote|emailed)\b/.test(q))return true;
 if(/\b(if|when) (a|an|the|your|our) (customer|client|user|stakeholder|visitor|manager)\b/.test(q))return true;
 if(/\b(incident|escalation|outage|breach|furious|angry)\b/.test(q)&&/\b(how|what|first)\b/.test(q))return true;
 if(/\bfirst (step|thing|move)\b/.test(q)&&/\b(customer|client|ticket|incident|phishing|complaint|problem|issue|missing|wrong)\b/.test(q))return true;
 return false;
}
function scoreAll(q){
 var scored=scoreAllRaw(q);
 var neg=negatedIds(q);
 if(neg){scored.forEach(function(x){if(neg[x.e.id])x.s=0;});}
 if(isSituational(q)){
  var pressure=/\b(pressure|stress|deadline|deadlines|conflict|workload|team|teamwork|colleagues?|teammates?|team mates?|coworkers?|co workers?|team members?|other people|others|alongside|collaborat\w*|get along)\b/ /* v8.6.6 (G2): internal-people framings keep the grounded teamwork answer */.test(q)&&!/\b(customer|client|ticket|incident|phishing|complaint|stakeholder|user)\b/.test(q)&&!workObjectTiming(q); /* v8.6.20 (U1-c): timing + work-action verb is situational, never the teamwork examples */
  scored.forEach(function(x){if(!(pressure&&x.e.id==='teamwork'))x.s=0;});
 }
 scored.sort(function(a,b){return b.s-a.s;});
 return scored;
}
function effectiveQuery(raw){
 var s=String(raw||'');
 var jm=s.match(/(?:ではなく|じゃなくて|ではなくて)(.+)$/); if(jm&&jm[1].trim().length>=2)return jm[1];
 var ns=negationSplit(s);
 if(ns&&ns.rest.length>=3){var nrs=scoreAll(norm(ns.rest));if(nrs.length&&nrs[0].s>=0.66)return ns.rest;}
 var q=norm(s);
 var dm=s.toLowerCase().match(/^(?:forget|ignore|skip|dismiss|never mind)\b[^,;.\u2014\u2013:\-]*[,;.\u2014\u2013:\-]\s*(.+)$/); if(dm&&dm[1].length>=3)return dm[1];
 var dq=q.match(/^(?:forget|ignore|skip|dismiss)\s+(?:the\s+|about\s+)?(?:\S+\s+){0,5}?(what|where|when|who|whom|how|why|which|can|could|do|does|are|is|tell|show|give)\b(.+)$/); if(dq)return dq[1]+dq[2];
 var m=q.match(/\b(?:not|no|dont|don t|never|forget|ignore|skip|dismiss)\b[^?]*?\b(?:but|instead|rather)\b\s+(.+)$/); if(m&&m[1].length>=3)return m[1];
 var mc=s.toLowerCase().match(/^(?:not|no|dont|don't|never)\b[^,;.\u2014\u2013:\-]*[,;.\u2014\u2013:\-]\s*(.+)$/); if(mc&&mc[1].length>=3)return mc[1];
 var mb=q.match(/^(?:not|no)\s+(?:\S+\s+){0,3}?(where|what|when|who|whom|how|why|which|can|could|do|does|are|is|tell|show|give)\b(.+)$/); if(mb)return mb[1]+mb[2];
 var m2=q.match(/^(.+?)[,;]?\s+(?:not|no)\s+.+$/);
 if(m2){var head=m2[1];var hs=scoreAll(head);if(hs.length&&hs[0].s>=0.66)return head;}
 var mn=s.toLowerCase().match(/\b(?:not|never|dont|don't|no longer)\b[^,;.\u2014\u2013:\-]*[,;.\u2014\u2013:\-]\s*(.+)$/);
 if(mn&&mn[1].length>=3){var rs=scoreAll(norm(mn[1]));if(rs.length&&rs[0].s>=0.66)return mn[1];}
 var mn2=q.match(/\b(?:not|never|dont|don t)\s+(?:asking\s+)?(?:about\s+)?(?:\S+\s+){0,4}?(tell|show|give|what|where|when|who|how|why|which|can|could|do|does|are|is)\b(.+)$/);
 if(mn2){var cand=mn2[1]+mn2[2];var rs2=scoreAll(cand);if(rs2.length&&rs2[0].s>=0.66)return cand;}
 return raw;
}
function multiPart(raw,mainId){
 var q=norm(raw);var segs=q.split(/\s+and\s+|\?+|と|、|・/).map(function(x){return x.trim();}).filter(function(x){return x.length>=3;});
 if(segs.length<2)return[];
 var out=[],seen={};seen[mainId]=1;
 segs.forEach(function(seg){var sc=scoreAll(seg);if(sc.length&&(sc[0].s>=1.5||sc[0].s>=0.99)&&!seen[sc[0].e.id]){seen[sc[0].e.id]=1;out.push({id:sc[0].e.id,entry:sc[0].e,q:seg});}});
 return out.slice(0,2);
}
/* v8.5.3 clean matcher API for the AI layer:
   matchShivIntent(raw) -> {intent, confidence 0..1, score, source:'rule'|'fallback',
   entry?, also?, suggestions?, zone?, demo?}. Trust the rule answer when
   score>=1.5 (phrase match); let AI decide when score<1.5 or source is fallback.
   matchIntent() below is the legacy shape used by the chat UI. */
/* v8.6.21 (V2): sensitive-document requests (PAN/ID/bank details...)
   get the private rule deflection — a guard fallback with no
   suggestions, so the rule layer answers honestly and nothing
   private is ever shared or sent to the AI layer as a rule answer. */
function sensitiveDocRequest(q){
 if(isCJK(q)){
  if(/(身元確認|本人確認|背景確認|経歴確認)/.test(q))return false; /* verification-framed JA documents keep workAuth */
  return /(大学院|専門学校|大学|卒業|高校|学校|学歴|教育|学位|成績)/.test(q)&&/(書類|証明書|証書)/.test(q); /* v8.6.27 (AB1): JA education-document requests are sensitive documents — rule-only deflection, never a topic answer or the AI layer; bare 書類 keeps workAuth */
 }
 var noun=/\b(pan card|pan number|aadhaar|aadhar|id proof|id card|identity proof|identity card|bank details|bank account|account number|account details|ifsc|passport|voter id|driving licence|driving license|personal details|salary slip|payslip|pay slip|address proof|bank statement|birth certificate)\b/.test(q)||/\b(your|his)\s+(pan|id)\b/.test(q)||/\b(send|share|give|show|provide|upload|attach)\b[^.]*\b(pan|id)\b/.test(q); /* v8.6.22 (W1 neighbour): address-proof/bank-statement/birth-certificate requests are sensitive documents too */
 if(!noun)return false;
 return /\b(send|share|give|show|provide|upload|attach|what|your|his|me|us|copy|number|details|have|need|require|required|please)\b/.test(q)||q.split(' ').length<=4;
}
function matchShivIntent(raw){
 var eff=effectiveQuery(raw);
 var q=norm(eff),qt=toks(eff);
 if(!q)return{intent:'fallback',confidence:0,score:0,source:'fallback',suggestions:[]};
 /* navigation: "take me to X" / "go to X" / 「Xへ行って」 */
 var navVerb=/(take me|go to|walk|move|jump|行って|移動|案内して)/.test(q)||/(行って|移動|案内して)/.test(eff);
 if(navVerb&&/\b(background|journey|career path|got here|professional journey|career so far|professionally|how you got|history|experience|employment|work history|job history|career|story|through your|walk me through)\b/.test(q))navVerb=false; /* v8.6.3 (D2): walk-through career questions are chat answers, not navigation */ /* v8.6.1 (F2): "walk me through your background" is a chat answer, not navigation; v8.6.2 (F2-R): professional-journey phrasings likewise */
 if(navVerb){for(var zi=0;zi<ZONE_NAV.length;zi++){var z=ZONE_NAV[zi];for(var k=0;k<z.keys.length;k++){if(q.indexOf(norm(z.keys[k]))>=0||eff.indexOf(z.keys[k])>=0)return{intent:z.zone.charAt(0)==='#'?'nav':'navhref',confidence:1,score:3,source:'rule',zone:z.zone};}}}
 /* follow-up link/show */
 if(/^(link|that one|open it|show me that( one)?|show that( one)?|show it|show me it|show me that one|リンク|それを見せて|それを開いて|開いて)$/.test(q)&&state.lastDemo)return{intent:'followup',confidence:1,score:3,source:'rule',demo:state.lastDemo};
 if(/^(link|that one|open it|show me that one|リンク)/.test(q)&&state.lastDemo)return{intent:'followup',confidence:1,score:3,source:'rule',demo:state.lastDemo};
 /* v8.5.3 guards: external/general subjects + creative requests fall back honestly */
 if(isExternalGeneral(q))return{intent:'fallback',confidence:0,score:0,source:'fallback',suggestions:[]};
 if(sensitiveDocRequest(q))return{intent:'fallback',confidence:0,score:0,source:'fallback',suggestions:[],sensitive:true}; /* v8.6.21 (V2) + v8.6.26: sensitive-document requests stay rule-only (never sent to the AI layer) */
 if(/\b(write|compose|create|sing|recite)\b[^.]*\b(poem|poetry|story|song|joke|essay|haiku|rap|rhyme|tale|shayari)\b/.test(q)||/\b(tell me a joke|a poem|a story|a song)\b/.test(q))return{intent:'fallback',confidence:0,score:0,source:'fallback',suggestions:[]};
 if(/\b(draw|paint|sketch)\b[^.]*\b(picture|image|cat|dog|portrait|drawing)\b/.test(q))return{intent:'fallback',confidence:0,score:0,source:'fallback',suggestions:[]};
 var scored=scoreAll(q);
 if(scored.length&&scored[0].s>=0.66){
  var mainE=scored[0].e,mainS=scored[0].s,alsoList=multiPart(eff,mainE.id);
  /* v8.6.2 (R1): in a genuine multi-part question the FIRST-asked topic is
     the main answer and the rest are offered as chips — a later topic with
     a longer phrase must not steal the main slot ("what are your skills
     and when could you join" answers skills, offers availability). */
  if(alsoList.length){
   var segs0=norm(eff).split(/\s+and\s+|\?+|と|、|・/).map(function(x){return x.trim();}).filter(function(x){return x.length>=3;});
   if(segs0.length>=2){
    var fs=scoreAll(segs0[0]);
    if(fs.length&&fs[0].s>=1.5&&fs[0].e.id!==mainE.id&&fs[0].e.id!=='greeting'&&fs[0].e.id!=='thanks'&&fs[0].e.id!=='bye'){
     mainE=fs[0].e;mainS=fs[0].s;alsoList=multiPart(eff,mainE.id);
    }
   }
  }
  return{intent:mainE.id,confidence:Math.min(1,mainS/3),score:mainS,source:'rule',entry:mainE,suggestions:scored.slice(1,4),also:alsoList};
 }
 return{intent:'fallback',confidence:scored.length?Math.min(1,scored[0].s/3):0,score:scored.length?scored[0].s:0,source:'fallback',suggestions:scored.slice(0,3)};
}
function matchIntent(raw){
 var m=matchShivIntent(raw);
 if(!m||m.intent==='fallback')return{id:'fallback',score:m?m.score:0,suggestions:m?(m.suggestions||[]):[],sensitive:!!(m&&m.sensitive)}; /* v8.6.26: sensitive fallbacks stay rule-only in the UI chain */
 var out={id:m.intent,score:m.score};
 if(m.entry)out.entry=m.entry;
 if(m.also)out.also=m.also;
 if(m.suggestions)out.suggestions=m.suggestions;
 if(m.zone)out.zone=m.zone;
 if(m.demo)out.demo=m.demo;
 return out;
}
if(typeof window!=='undefined'){window.ShivMatcher={match:matchShivIntent,matchIntent:matchIntent};}

/* ================= DOM ================= */
var SHIV_PAGE=!!document.getElementById('shiv-page')||/shiv\.html/.test(location.pathname);
/* HOLOGRAM BUILD: Shiv is a fixed holographic projection (no roam/drop/sit/drag on homepage). VOICE_ENABLED=false pauses all voice playback + lip-sync + mic UI; clips/code stay in place — flip to true to restore voice. */
var VOICE_ENABLED=false;
var HOLO_HOME=!SHIV_PAGE;
var pageKind=SHIV_PAGE?'shiv':(/certificates\.html/.test(location.pathname)?'certificates':(/hire\.html/.test(location.pathname)?'hire':'index'));
var mount=document.getElementById('shiv-mount');
if(!mount){mount=document.createElement('div');mount.id='shiv-mount';document.body.appendChild(mount);}
var _litePill=document.getElementById('shivLitePill');if(_litePill)_litePill.remove();
document.documentElement.classList.add('shiv-loaded');
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
var root=el('div');root.id='shiv-root';root.setAttribute('aria-live','off');
/* Homepage Shiv is silent: NO dialogue bubbles anywhere. The only
   homepage text near Shiv is this small hint pill. */
var hintPill=el('div','shiv-hint-pill');hintPill.hidden=true;hintPill.setAttribute('aria-hidden','true');
var hintText=el('span');hintPill.appendChild(hintText);
var stage=el('div','shiv-stage holo'+(HOLO_HOME?' holo-home':''));
var controls=el('div','shiv-controls');
var btnVoice=el('button','shiv-ctl shiv-voice-ctl');btnVoice.type='button';if(!SHIV_PAGE)btnVoice.style.display='none'; /* no voice UI on homepage */
var btnMin=el('button','shiv-ctl','–');btnMin.type='button';
var btnClose=el('button','shiv-ctl','✕');btnClose.type='button';
controls.appendChild(btnVoice);controls.appendChild(btnMin);controls.appendChild(btnClose);
var namePill=el('div','shiv-name','Shiv');
var canvasHost=el('div','shiv-canvas-host');
/* A11y: button semantics live on the character area only (never a
   role=button wrapping real buttons). On shiv.html the character is
   decorative imagery; the page h1 + chat carry the meaning. */
if(SHIV_PAGE){canvasHost.setAttribute('role','img');}
else{canvasHost.setAttribute('role','button');canvasHost.tabIndex=0;}
stage.appendChild(canvasHost);stage.appendChild(controls);stage.appendChild(namePill);
var chatPill=el('a','shiv-chatpill');chatPill.href='shiv.html';
var avatarBtn=el('button','shiv-avatar-btn','S');avatarBtn.type='button';avatarBtn.hidden=true;
var reopenBtn=el('button','shiv-reopen');reopenBtn.type='button';reopenBtn.hidden=true;

var panel=el('section','shiv-panel');panel.hidden=true;panel.setAttribute('role',SHIV_PAGE?'region':'dialog');panel.setAttribute('aria-label','Shiv assistant'); /* D8: shiv.html panel is in-flow page content, not a modal dialog */
var grab=el('div','shiv-grab');grab.setAttribute('aria-hidden','true');grab.appendChild(el('span','shiv-grab-bar'));
var head=el('div','shiv-head');
var hdot=el('span','shiv-dot');
var hAvatar=el('span','shiv-head-avatar','S');hAvatar.setAttribute('aria-hidden','true');
var hwrap=el('div');var htitle=el('div','shiv-title','Shiv');var hsub=el('div','shiv-sub');
hwrap.appendChild(htitle);hwrap.appendChild(hsub);
var hx=el('button','shiv-x','✕');hx.type='button';
var expandBtn=el('button','shiv-expand','⤢');expandBtn.type='button';
head.appendChild(hAvatar);head.appendChild(hdot);head.appendChild(hwrap);head.appendChild(expandBtn);head.appendChild(hx);
var voiceBar=el('div','shiv-modebar');voiceBar.setAttribute('role','group');voiceBar.setAttribute('aria-label','Chat or voice mode');
var SVGNS='http://www.w3.org/2000/svg';
function svgIcon(pathD){var sv=document.createElementNS(SVGNS,'svg');sv.setAttribute('width','14');sv.setAttribute('height','14');sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('aria-hidden','true');var p=document.createElementNS(SVGNS,'path');p.setAttribute('d',pathD);p.setAttribute('fill','currentColor');sv.appendChild(p);return sv;}
var modeTextBtn=el('button','shiv-mode-btn');modeTextBtn.type='button';
modeTextBtn.appendChild(svgIcon('M4 4h16v2H4zm0 5h16v2H4zm0 5h10v2H4z'));
var modeTextLbl=el('span');modeTextBtn.appendChild(modeTextLbl);
var modeVoiceBtn=el('button','shiv-mode-btn');modeVoiceBtn.type='button';
modeVoiceBtn.appendChild(svgIcon('M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z'));
var modeVoiceLbl=el('span');modeVoiceBtn.appendChild(modeVoiceLbl);
var wave=el('span','shiv-wave');for(var wi=0;wi<5;wi++)wave.appendChild(el('i'));
var voiceAutoBtn=el('button','shiv-voice-auto');voiceAutoBtn.type='button';
var voiceAutoLbl=el('span');voiceAutoBtn.appendChild(voiceAutoLbl);
voiceBar.appendChild(modeTextBtn);voiceBar.appendChild(modeVoiceBtn);voiceBar.appendChild(voiceAutoBtn);voiceBar.appendChild(wave);
var speakStatus=el('div','shiv-speak-status');speakStatus.setAttribute('aria-live','polite');
function updateModeHint(){
 if(!modeHint)return;
 if(state.chatMode==='voice'){
  var parts=[t('ui.voiceHint')];
  if(!Recog)parts.push(t('ui.voiceInputUnsupported'));
  if(lang!=='ja')parts.push(t('ui.silentTip')); /* JA replies are text-only: no "can't hear Shiv" tip */
  modeHint.textContent=parts.join(' ');
 }else{
  modeHint.textContent=t('ui.modeHint');
 }
}
var voiceAutoOn=ls('shiv-voice-auto')!=='off';
var explicitTextChoice=ss('shiv-mode-explicit')==='text';
function autoSpeakAllowed(){return VOICE_ENABLED&&voiceAutoOn&&!explicitTextChoice&&!reduced;}
function syncVoiceAutoUI(){
 voiceAutoBtn.setAttribute('aria-pressed',voiceAutoOn?'true':'false');
 voiceAutoLbl.textContent=t('ui.voiceAuto')+': '+(voiceAutoOn?t('ui.voiceOn').split(':').pop().trim():t('ui.voiceOff').split(':').pop().trim());
 voiceAutoBtn.classList.toggle('off',!voiceAutoOn);
 btnVoice.classList.toggle('off',!voiceAutoOn);
 btnVoice.setAttribute('aria-label',t('ui.voiceAuto'));
 btnVoice.textContent='';btnVoice.appendChild(document.createTextNode(voiceAutoOn?'\uD83D\uDD0A':'\uD83D\uDD07'));var _vLbl=el('span','shiv-voice-label',voiceAutoOn?t('ui.voiceOn'):t('ui.voiceOff'));btnVoice.appendChild(_vLbl); /* S5: DOM-built, no innerHTML */
}
function setVoiceAuto(on){voiceAutoOn=!!on;ls('shiv-voice-auto',on?'on':'off');if(!on)stopSpeaking();syncVoiceAutoUI();}
voiceAutoBtn.addEventListener('click',function(){setVoiceAuto(!voiceAutoOn);});
btnVoice.addEventListener('click',function(ev){ev.stopPropagation();setVoiceAuto(!voiceAutoOn);});
function setMode2(m,opts){
 opts=opts||{};
 if(opts.explicit){explicitTextChoice=(m!=='voice');ss('shiv-mode-explicit',explicitTextChoice?'text':'voice');}
 var wasVoice=state.chatMode==='voice';
 state.chatMode=(VOICE_ENABLED&&m==='voice')?'voice':'text';
 state.voiceOn=state.chatMode==='voice';
 ss('shiv-mode',state.chatMode);
 root.classList.toggle('voice-mode',state.chatMode==='voice');
 if(state.chatMode==='text'){stopSpeaking();stopListening();audioError.classList.remove('on');}
 micBtn.style.display=state.chatMode==='voice'?'':'none';
 micBtn.classList.toggle('unsupported',state.chatMode==='voice'&&!Recog);
 if(!Recog){micBtn.setAttribute('aria-disabled','true');micBtn.setAttribute('aria-describedby','shivModeHint');}else{micBtn.removeAttribute('aria-disabled');micBtn.removeAttribute('aria-describedby');}
 if(state.chatMode!=='voice')wave.classList.remove('on');
 modeTextBtn.setAttribute('aria-pressed',state.chatMode==='text'?'true':'false');
 modeVoiceBtn.setAttribute('aria-pressed',state.chatMode==='voice'?'true':'false');
 updateModeHint();
 if(state.chatMode==='voice'&&!wasVoice){
  unlockAudio();
  if(opts.greet&&!panel.hidden)playClip('greeting',{selfTest:true});
 }
}
modeTextBtn.addEventListener('click',function(){setMode2('text',{explicit:true});});
modeVoiceBtn.addEventListener('click',function(){setMode2('voice',{greet:true,explicit:true});});
var modeHint=el('div','shiv-mode-hint');modeHint.id='shivModeHint';
var audioError=el('div','shiv-audio-error');audioError.setAttribute('role','alert');
var audioErrorText=el('span');
var retryBtn=el('button','shiv-retry');retryBtn.type='button';
audioError.appendChild(audioErrorText);audioError.appendChild(retryBtn);
retryBtn.addEventListener('click',function(){unlockAudio();audioError.classList.remove('on');playClip('greeting',{selfTest:true});});
var listenNote=el('div','shiv-listening-note');
var log=el('div','shiv-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');
var chips=el('div','shiv-chips');
var form=el('form','shiv-form');
var micBtn=el('button','shiv-mic');micBtn.type='button';micBtn.appendChild(svgIcon('M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z'));
var input=el('input','shiv-input');input.type='text';input.autocomplete='off';input.id='shivInput';input.maxLength=300;
var inputLabel=el('label','shiv-sr-only');inputLabel.setAttribute('for','shivInput');inputLabel.textContent=t('ui.ask');
var sendBtn=el('button','shiv-send');sendBtn.type='submit';
form.appendChild(inputLabel);form.appendChild(micBtn);form.appendChild(input);form.appendChild(sendBtn);
if(!VOICE_ENABLED){modeVoiceBtn.style.display='none';voiceAutoBtn.style.display='none';micBtn.style.display='none';btnVoice.style.display='none';voiceBar.classList.add('voice-off');}
var note=el('div','shiv-note');
panel.appendChild(grab);panel.appendChild(head);panel.appendChild(voiceBar);panel.appendChild(speakStatus);panel.appendChild(modeHint);panel.appendChild(audioError);panel.appendChild(listenNote);panel.appendChild(log);panel.appendChild(chips);panel.appendChild(form);panel.appendChild(note);

if(SHIV_PAGE){
 root.classList.add('shiv-page-root');
 var stageMount=document.getElementById('shiv-stage-mount');
 var chatMount=document.getElementById('shiv-chat-mount');
 if(stageMount)stageMount.appendChild(stage);else root.appendChild(stage);
 if(chatMount)chatMount.appendChild(panel);else root.appendChild(panel);
 panel.hidden=false;panel.classList.add('shiv-panel-page');
}else{
 root.appendChild(hintPill);root.appendChild(stage);root.appendChild(chatPill);root.appendChild(avatarBtn);root.appendChild(reopenBtn);
}
mount.appendChild(root);

/* Player card: integrate into existing HUD */
(function(){var hud=document.getElementById('hud');if(hud&&!document.getElementById('shivPlayerCard')){var pc=el('span','shiv-player-card');pc.id='shivPlayerCard';var av=el('span','shiv-player-av','S');pc.appendChild(av);pc.appendChild(document.createTextNode('Shiv'));hud.insertBefore(pc,hud.firstChild);}})();

var CHIP_DEFS=[['chip.who','who is suryansh'],['chip.projects','show me projects'],['chip.soc','what is the soc demo'],['chip.runner','atlas runner game'],['chip.hire','is he available to hire'],['chip.why','why hire suryansh'],['chip.connect','connect socials'],['chip.cv','download cv'],['chip.tour','give me a tour'],['chip.contact','contact']];
function renderChips(){chips.textContent='';CHIP_DEFS.forEach(function(c){var b=el('button','shiv-chip',t(c[0]));b.type='button';b.addEventListener('click',function(){ask(c[1],true);});chips.appendChild(b);});}
function renderAllText(){
 if(!hsub)return;
 hsub.textContent=t('ui.tagline');input.placeholder=t('ui.ask');sendBtn.textContent=t('ui.send');
 note.textContent=t('ui.note')+' '+t('ui.privacy');
 btnMin.setAttribute('aria-label',t('ui.collapse'));btnClose.setAttribute('aria-label',t('ui.close'));
 hx.setAttribute('aria-label',SHIV_PAGE?t('ui.backHome'):t('ui.close'));micBtn.setAttribute('aria-label',t('ui.mic')); /* D8: on shiv.html hx navigates home */
 canvasHost.setAttribute('aria-label',SHIV_PAGE?t('ui.stageImg'):t('ui.openChat'));avatarBtn.setAttribute('aria-label',t('ui.openChat'));
 if(state.speaking)speakStatus.textContent=t('ui.speaking');else speakStatus.textContent='';
 chatPill.textContent=t('ui.chat');reopenBtn.textContent='✦ '+t('ui.reopen');
 if(typeof syncPersistText==='function')syncPersistText(); /* persistence UI strings follow language */
 listenNote.textContent=t('ui.listening');
 modeTextLbl.textContent=' '+t('ui.modeText');modeVoiceLbl.textContent=' '+t('ui.modeVoice');
 retryBtn.textContent=t('ui.retryVoice');audioErrorText.textContent=t('ui.audioRetry');
 hintText.textContent=t('ui.tapToTalk');expandBtn.setAttribute('aria-label',t('ui.expand'));syncVoiceAutoUI();
expandBtn.addEventListener('click',function(){panel.classList.toggle('wide');try{localStorage.setItem('atlas-shiv-wide',panel.classList.contains('wide')?'1':'0');}catch(e){}});
try{if(localStorage.getItem('atlas-shiv-wide')==='1')panel.classList.add('wide');}catch(e){}
(function(){var gy=0,gd=false;grab.addEventListener('pointerdown',function(e){gd=true;gy=e.clientY;try{grab.setPointerCapture(e.pointerId);}catch(err){}});grab.addEventListener('pointermove',function(e){if(!gd)return;var dy=e.clientY-gy;if(dy>60){gd=false;if(SHIV_PAGE){location.href='index.html';}else closeChat();}else if(dy<-60){gd=false;panel.classList.add('wide');}});grab.addEventListener('pointerup',function(){gd=false;});grab.addEventListener('pointercancel',function(){gd=false;});})();
 updateModeHint();rerenderHistory();
 panel.setAttribute('aria-label',t('ui.name')+' — '+t('ui.tagline'));
 var _acts=log.querySelectorAll('.shiv-act[data-i18n-label]');for(var _ai=0;_ai<_acts.length;_ai++)_acts[_ai].textContent=t(_acts[_ai].getAttribute('data-i18n-label'));
 if(typeof Music!=='undefined'&&Music&&Music.syncToggles)Music.syncToggles();
 if(typeof refreshHireText==='function')refreshHireText();
 if(!hintPill.hidden)hintText.textContent=t('ui.tapToTalk');
 _renderedOnce=true;
 renderChips();
}
var logPinned=true;
var _lastLogTop=0;log.addEventListener('scroll',function(){var d=log.scrollHeight-log.scrollTop-log.clientHeight;if(log.scrollTop<_lastLogTop-2&&d>=90)logPinned=false;else if(d<90)logPinned=true;_lastLogTop=log.scrollTop;}); /* unpin only on a real upward scroll: layout shrinks (keyboard/chips) grow the distance without moving scrollTop and must not unpin, or the answer lands below the fold */
function scrollLog(force){if(force||logPinned){log.scrollTop=log.scrollHeight;logPinned=true;requestAnimationFrame(function(){if(logPinned)log.scrollTop=log.scrollHeight;});setTimeout(function(){if(logPinned)log.scrollTop=log.scrollHeight;},320);}} /* settle re-scrolls: chips/speak-status layout can shrink the log after append, leaving the answer bottom clipped */
function cvActions(){var en={label:'act.cvEn',href:'resume.pdf',dl:1},ja={label:'act.cvJa',href:'resume-ja.pdf',dl:1};return lang==='ja'?[ja,en]:[en,ja];}
function expandActions(actions){var out=[],seen={};function push(a){if(!a)return;var k=(a.label||'')+'|'+(a.href||'')+'|'+(a.fn||'')+'|'+(a.zone||'')+'|'+(a.q||'');if(seen[k])return;seen[k]=1;out.push(a);}(actions||[]).forEach(function(a){if(a&&a.href==='resume.pdf'&&a.label!=='act.cvEn'&&a.label!=='act.cvJa'){cvActions().forEach(push);}else push(a);});return out;}
function addMsg(text,who,actions,meta){
 actions=expandActions(actions);
 var mid=(meta&&meta.mid)||newMid();
 if(log.querySelector('[data-mid="'+mid+'"]'))return log.querySelector('[data-mid="'+mid+'"]'); /* duplicate-render guard: one bubble per message id */
 var m=el('div','shiv-msg '+who);m.setAttribute('data-mid',mid);var tn=document.createTextNode(text);m.appendChild(tn);
 if(who==='bot'&&meta&&meta.key){m._shivMeta=meta;m._shivTextNode=tn;}
 if(actions&&actions.length){var row=el('div','shiv-actions');actions.forEach(function(a){
  var b;
  if(a.href){if(!/^(https:|tel:|mailto:|\/|\.|#|[a-z0-9-]+\.html)/i.test(a.href))return;b=el('a','shiv-act',t(a.label));b.href=a.href;b.target='_blank';b.rel='noopener noreferrer';if(a.dl)b.setAttribute('download','');}
  else{b=el('button','shiv-act',t(a.label));b.type='button';b.addEventListener('click',function(){doAction(a);});}
  if(a.label)b.setAttribute('data-i18n-label',a.label);
  row.appendChild(b);});m.appendChild(row);}
 log.appendChild(m);scrollLog(who==='user');
 if(!(meta&&meta.noPersist))recordMsg({id:mid,who:who,text:text,ts:(meta&&meta.ts)||Date.now(),key:(meta&&meta.key)||null,vars:(meta&&meta.vars)||null,suffix:(meta&&meta.suffix)||'',prefixKey:(meta&&meta.prefixKey)||'',actions:actions||null});
 return m;
}
function rerenderHistory(){
 var msgs=log.querySelectorAll('.shiv-msg.bot');
 msgs.forEach(function(m){
  if(!m._shivMeta||!m._shivTextNode)return;
  var meta=m._shivMeta,txt=t(meta.key);
  if(meta.vars)Object.keys(meta.vars).forEach(function(k){txt=txt.replace('{'+k+'}',meta.vars[k]);});
  if(meta.suffix)txt=txt+meta.suffix;
  if(meta.prefixKey)txt=t(meta.prefixKey)+txt;
  m._shivTextNode.textContent=txt;
 });
}
function doAction(a){
 if(a.zone){moveToZone(a.zone,true);return;}
 if(a.fn==='theme'){var tg=document.getElementById('themeToggle');if(tg)tg.click();return;}
 if(a.fn==='lang'){if(window.AtlasI18n)window.AtlasI18n.setLang(lang==='ja'?'en':'ja');return;}
}
function addTyping(){var m=el('div','shiv-msg bot');var tp=el('span','shiv-typing');tp.setAttribute('aria-hidden','true');tp.appendChild(el('i'));tp.appendChild(el('i'));tp.appendChild(el('i'));m.appendChild(tp);log.appendChild(m);scrollLog();return m;} /* D8: typing dots are decorative */

/* ================= Chat persistence (Real-Life fix, 19 Dec 2026) =================
   Draft autosave/restore, conversation persistence, kill-mid-send
   reconciliation. Storage failures (private mode/quota) degrade silently
   to the pre-fix behaviour. UI elements are class-based on existing theme
   tokens: .shiv-draft-note, .shiv-resend-chip, .shiv-restored-divider,
   .shiv-newchat-chip. */
var CHAT_SURFACE=SHIV_PAGE?'page':'home';
var CK='shiv-chat-v1:'+CHAT_SURFACE+':';
var _midSeq=0;
function newMid(){return 'm'+Date.now().toString(36)+'-'+(++_midSeq)+'-'+Math.floor(Math.random()*1e6).toString(36);}
function cstore(k,v){try{if(v===undefined){var s=localStorage.getItem(CK+k);return s?JSON.parse(s):null;}if(v===null){localStorage.removeItem(CK+k);return null;}localStorage.setItem(CK+k,JSON.stringify(v));return v;}catch(e){return null;}}
var chatHist=[];
function recordMsg(rec){
 for(var i=0;i<chatHist.length;i++){if(chatHist[i].id===rec.id)return;} /* idempotent */
 chatHist.push(rec);
 if(chatHist.length>50)chatHist=chatHist.slice(chatHist.length-50);
 cstore('history',{v:1,msgs:chatHist});
}
function clearPending(){cstore('pending',null);var r=log.querySelector('.shiv-resend-row');if(r)r.remove();}
function setPending(mid,q){cstore('pending',{v:1,id:mid,q:q,ts:Date.now()});}
function clearDraft(){cstore('draft',null);if(draftNote)draftNote.hidden=true;}
var draftNote=el('div','shiv-draft-note');draftNote.hidden=true;draftNote.setAttribute('role','status');
panel.insertBefore(draftNote,form);
var _draftTimer=null;
function saveDraft(){try{cstore('draft',{v:1,text:input.value,ts:Date.now()});}catch(e){}}
input.addEventListener('input',function(){if(draftNote&&!draftNote.hidden&&input.value)draftNote.hidden=true;if(_draftTimer)clearTimeout(_draftTimer);_draftTimer=setTimeout(saveDraft,250);});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')saveDraft();});
window.addEventListener('pagehide',saveDraft);
var chatTools=el('div','shiv-chat-tools');
var newChatBtn=el('button','shiv-chip shiv-newchat-chip');newChatBtn.type='button';
newChatBtn.addEventListener('click',function(){
 cstore('history',null);cstore('pending',null);clearDraft();chatHist=[];input.value='';
 log.textContent='';
 addMsg(t('ui.greet'),'bot',null,{key:'ui.greet',noPersist:true});addMsg(t('ui.greetSub'),'bot',null,{key:'ui.greetSub',noPersist:true});
 input.focus();
});
chatTools.appendChild(newChatBtn);
panel.insertBefore(chatTools,chips);
function syncPersistText(){draftNote.textContent=t('ui.draftRestored');newChatBtn.textContent=t('ui.newChat');var rb=log.querySelector('.shiv-resend-btn');if(rb)rb.textContent=t('ui.resendBtn');var rt=log.querySelector('.shiv-resend-text');if(rt)rt.textContent=t('ui.resendAsk');var dv=log.querySelector('.shiv-restored-divider');if(dv)dv.textContent=t('ui.restoredDivider');}
function restoreChat(){
 var saved=cstore('history');
 var msgs=(saved&&saved.v===1&&Array.isArray(saved.msgs))?saved.msgs:[];
 if(msgs.length){
  var dv=el('div','shiv-restored-divider',t('ui.restoredDivider'));dv.setAttribute('role','status');log.appendChild(dv);
  msgs.forEach(function(rec){
   if(!rec||!rec.id||!rec.text)return;
   var meta={mid:rec.id,ts:rec.ts,noPersist:false};
   if(rec.key){meta.key=rec.key;meta.vars=rec.vars;meta.suffix=rec.suffix;meta.prefixKey=rec.prefixKey;}
   addMsg(rec.text,rec.who==='user'?'user':'bot',rec.actions||null,meta);
  });
  rerenderHistory();
 }
 var draft=cstore('draft');
 if(draft&&draft.text){input.value=draft.text;draftNote.hidden=false;}
 var pend=cstore('pending');
 if(pend&&pend.id&&pend.q){
  var answered=false,seenQ=false;
  for(var i=0;i<chatHist.length;i++){if(chatHist[i].id===pend.id)seenQ=true;else if(seenQ&&chatHist[i].who==='bot'){answered=true;break;}}
  if(answered){cstore('pending',null);}
  else{
   if(!seenQ)addMsg(pend.q,'user',null,{mid:pend.id,ts:pend.ts});
   var row=el('div','shiv-resend-row');
   var rt=el('span','shiv-resend-text',t('ui.resendAsk'));
   var rb=el('button','shiv-chip shiv-resend-chip shiv-resend-btn',t('ui.resendBtn'));rb.type='button';
   rb.addEventListener('click',function(){row.remove();ask(pend.q,true,{skipUserEcho:true,mid:pend.id});});
   row.appendChild(rt);row.appendChild(rb);log.appendChild(row);scrollLog(true);
  }
 }
 syncPersistText();
}
restoreChat();


/* ================= Shared audio (iOS-safe) =================
   One AudioContext for clips-analyser + music, created/resumed only
   inside user gestures. Clips play via HTMLAudioElement first; the
   WebAudio analyser is an enhancement used only while ctx is running
   (routing through a suspended context is what silenced iOS audio). */
var sharedAudioCtx=null,audioUnlocked=false,greetingPreloaded=false,ttsVoices=[],_resumeGuard=false;
function getSharedAudioContext(create){
 if(sharedAudioCtx)return sharedAudioCtx;
 if(!create)return null;
 var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
 try{sharedAudioCtx=new AC();}catch(e){sharedAudioCtx=null;}
 return sharedAudioCtx;
}
function preloadGreeting(){
 if(!VOICE_ENABLED)return;
 if(lang==='ja')return; /* JA is text-only until JA recordings land: don't fetch EN clips */
 if(greetingPreloaded||typeof clipCache==='undefined')return;
 greetingPreloaded=true;
 try{var a=clipCache.greeting;if(!a){a=new Audio();a.preload='auto';a.src='assets/voice/greeting.mp3';clipCache.greeting=a;}if(a.load)a.load();}catch(e){}
}
function unlockAudio(skipMusic){
 /* D9/S5: music-resume branch first (it may legitimately start music and
    create the shared context); with voice off and music not started, never
    create an AudioContext for a text-only session. */
 if(!skipMusic&&typeof Music!=='undefined'&&Music&&Music.resumeIntent&&!_resumeGuard){_resumeGuard=true;try{Music.resumeIntent();}catch(e){}_resumeGuard=false;}
 var musicStarted=false;try{musicStarted=!!(typeof Music!=='undefined'&&Music&&Music.getState&&Music.getState().started);}catch(e){}
 if(!VOICE_ENABLED&&!musicStarted&&!skipMusic)return null;
 var ctx=getSharedAudioContext(true);
 if(ctx&&ctx.state!=='running'){try{var pr=ctx.resume();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
 /* unlockAudio is only called from gesture handlers (pointerdown/keydown/taps):
    the gesture itself authorises clip playback on iOS, so mark unlocked now
    instead of waiting for the async ctx.state flip. */
 audioUnlocked=true;
 preloadGreeting();
 return ctx;
}
/* CLIP-ONLY VOICE POLICY: Shiv speaks ONLY in Suryansh's recorded clips.
   No TTS anywhere. SpeechRecognition (mic input) is the only speech API used.
   Japanese mode is TEXT-ONLY until Suryansh records JA clips: EN clips never
   play under JA text — JA answers show text + intent gesture + gentle nod,
   mouth stays in a soft smile (no fake lip-sync). */
function showAudioError(){audioError.classList.add('on');}
function hideAudioError(){audioError.classList.remove('on');}
function getAudioState(){return{ctxState:sharedAudioCtx?sharedAudioCtx.state:'none',unlocked:audioUnlocked,voiceOn:state.voiceOn,chatMode:state.chatMode,speaking:state.speaking,clip:currentClip?currentClip.src:null,voices:0,recognition:!!Recog,tts:false,clipOnly:true,jaTextOnly:lang==='ja'};}
document.addEventListener('pointerdown',function(e){unlockAudio(!!(e.target&&e.target.closest&&e.target.closest('.shiv-music-toggle')));},true);
document.addEventListener('keydown',function(){unlockAudio();},true);

/* ================= Voice (clip-only; mic input via SpeechRecognition) ================= */
var Recog=window.SpeechRecognition||window.webkitSpeechRecognition||null;
var recog=null,recogWatch=null,speakTimer=null,mouthAmp=0;
/* Gesture modes -> GIF sprite states (animate() mode layer): wave->wave,
   present->present, point/counting->count, think->think, celebrate->celebrate,
   listen/listening->listen, thumbsup->thumbsup. Legacy modes shrug->present
   (1.25x), beckon->wave (1.45x), clap->present (1.7x) stay translated for
   non-KB callers. No crouch sprite exists: hop/drop landings use the hop
   state + landing squash -> idle (arriveMotion/dragEnd). */
var GESTURES={wave:1,celebrate:1,point:1,counting:1,present:1,think:1,listen:1,thumbsup:1,shrug:1,clap:1,beckon:1};
function setMode(m){
 if(m==='sit'||m==='cling'||m==='hang')m='idle'; /* sitting removed entirely (chibi stand design) */
 if(SHIV_PAGE&&(m==='drop'||m==='climb'||m==='hop'))m='idle'; /* standing poses only on shiv.html */
 var now=performance.now();
 if(GESTURES[m]&&GESTURES[state.mode]&&anim.modeUntil&&anim.modeUntil-now>350&&m!==state.mode){anim.pendingGesture=m;return;}
 state.mode=m;
}
function gesture(name,dur){
 dur=dur||1500;
 anim.gesture={name:name,until:performance.now()+dur};
 if(reduced)return;
 if(state.voiceOn&&state.speaking)return; /* speaking pose blends the gesture */
 setMode(name);
 if(state.mode===name){anim.modeUntil=performance.now()+dur;expireModeFallback(dur+60);}
}
/* GIF gesture map (Brain/KB patch, 17 Dec 2026): every KB intent id -> GIF
   state. This map is the single source of truth; stale entry-level gesture
   tags on KB entries (thumbs-up/shrug/beckon/thinking) are ignored.
   Values are GIF states; gestureForIntent adapts them to mode vocabulary:
   point->mode point (count sprite), COUNT_IDS->mode counting (count sprite,
   longer hold), listen->mode listen (listen sprite; mic uses mode
   listening). fallback (synthetic, no map entry) chains present->think. */
var GESTURE_MAP={
 "pitch60":"wave","whyChange":"think","weakness":"think","yearsExperience":"point",
 "roleFit.soc":"point","roleFit.frontend":"point","roleFit.wordpress":"point",
 "roleFit.support":"point","roleFit.sales":"point",
 "toolBoundary.react":"present","toolBoundary.elementor":"present",
 "toolBoundary.siem":"think","toolBoundary.cloud":"present",
 "japaneseAbility":"wave","currentSalary":"think","salaryRange":"present",
 "offersInHand":"point","commute":"point","relocationBeyondNCR":"think",
 "noticeDetail":"point","interviewTiming":"present","projectWalkthrough":"present",
 "teamwork":"point","learning":"think","references":"point","workAuth":"point",
 "demoHow":"point",
 "greeting":"wave","who":"wave","background":"present","education":"point",
 "experience":"point","kochar":"point","selfemployed":"point","youthcapital":"point",
 "vidyut":"point","projects":"present","client.asn":"present",
 "demo.echo":"point","demo.seo":"point","demo.phishing":"point","demo.social":"point",
 "demo.crm":"point","demo.workflow":"point","demo.roi":"point","demo.copilot":"point",
 "demo.soc":"point","demo.atlas":"celebrate","demoTech":"point","roles":"present",
 "skills":"point","skills.web":"point","skills.ai":"point","skills.seo":"point",
 "skills.security":"point","skills.support":"point","skills.marketing":"point",
 "certifications":"point","availability":"point","salary":"present","location":"point",
 "workstyle":"point","hiring":"present","interview":"present","socials":"wave",
 "contact":"present","cv":"present","why":"point","github":"point","linkedin":"point",
 "tour":"present","theme":"point","language":"point","languages":"wave",
 "game":"celebrate","inspection":"point","debate":"celebrate","hobbies":"wave",
 "voiceHelp":"listen","thanks":"celebrate","bye":"wave","why_shiv":"wave",
 "virtual":"wave","achievements":"celebrate","personality":"think","strengths":"point",
 "startup":"point","future":"point","japanese":"wave","workmode":"point",
 "response":"point","relocation":"think","securityProjects":"point","tools":"point",
 "private":"present","followup":"point"
};
/* Count-variant ids (point state, count frames): metric/list-shaped answers
   get the counting mode (same count sprite, longer hold). */
var COUNT_IDS={"yearsExperience":1,"roleFit.sales":1,"teamwork":1,"experience":1,
 "kochar":1,"skills":1,"skills.web":1,"skills.ai":1,"skills.seo":1,
 "skills.security":1,"skills.support":1,"skills.marketing":1,
 "certifications":1,"strengths":1,"inspection":1,"workstyle":1};
function gestureForIntent(id){
 if(!id||reduced)return;
 if(id==='fallback'){gesture('present',1300);gesture('think',1700);return;}
 var _gm=GESTURE_MAP[id];
 if(_gm){
  if(COUNT_IDS[id]){gesture('counting',2400);return;}
  gesture(_gm,1500);return;
 }
 gesture('point',1100);
}
function setSpeaking(on){
 state.speaking=!!on;
 stage.classList.toggle('speaking',!!on);
 stage.classList.toggle('talking',!!on);

 if(on){wave.classList.add('on');speakStatus.textContent=t('ui.speaking');speakStatus.classList.add('on');}
 else{wave.classList.remove('on');speakStatus.classList.remove('on');mouthAmp=0;}
}
function stopSpeaking(){setSpeaking(false);if(speakTimer){clearInterval(speakTimer);speakTimer=null;}if(state.mode==='speaking'){if(typeof expirePose==='function')expirePose();else setMode('idle');}}
/* JA text-only reply cue: a gentle nod (head bob in animate) while the JA text
   answer shows. No audio, no lip-sync mouth movement. */
function gentleNod(){if(reduced)return;if(typeof anim!=='undefined'&&anim)anim.nodAt=performance.now();}
/* Clip-only: unclipped answers are text-only with a gentle "texting" gesture.
   speak() NEVER produces audio — recorded clips are the only voice. */
function speak(text,opts){
 mouthAmp=0;
 if(lang==='ja'||!VOICE_ENABLED){gentleNod();return false;} /* JA / voice-off text-only: intent gesture + gentle nod, no lip-sync */
 /* Voice-on text-only (no clip for this answer): the intent gesture already
    played via gestureForIntent and expires back to idle. Never enter the
    speaking/speak state without a playing clip (no fake lip-sync). */
 return false;
}
var micStream=null,micMeterTimer=null,micLevel=0;
function gateLevel(rms){return rms<0.04?0:Math.min(1,(rms-0.04)*2.4);}
function startMicMeter(){
 try{
  var md=navigator.mediaDevices;if(!md||!md.getUserMedia)return;
  md.getUserMedia({audio:{noiseSuppression:true,echoCancellation:true,autoGainControl:true}}).then(function(stream){
   micStream=stream;
   var ctx=getSharedAudioContext(true);if(!ctx)return;
   var src=ctx.createMediaStreamSource(stream);var an=ctx.createAnalyser();an.fftSize=256;src.connect(an);
   var buf=new Uint8Array(an.frequencyBinCount);
   micMeterTimer=setInterval(function(){
    an.getByteTimeDomainData(buf);var sum=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;sum+=v*v;}
    micLevel=gateLevel(Math.sqrt(sum/Math.max(buf.length,1)));
    var bars=wave.children;for(var j=0;j<bars.length;j++){bars[j].style.transform='scaleY('+(0.3+micLevel*(0.7+0.3*Math.sin(j*1.7))).toFixed(2)+')';}
   },80);
  }).catch(function(){});
 }catch(e){}
}
function stopMicMeter(){if(micMeterTimer){clearInterval(micMeterTimer);micMeterTimer=null;}if(micStream){try{micStream.getTracks().forEach(function(tr){tr.stop();});}catch(e){}micStream=null;}micLevel=0;var bars=wave.children;for(var j=0;j<bars.length;j++)bars[j].style.transform='';}
function stopListening(){if(recog){try{recog.stop();}catch(e){}}if(recogWatch){clearTimeout(recogWatch);recogWatch=null;}stopMicMeter();state.listening=false;if(!state.speaking){speakStatus.classList.remove('on');speakStatus.textContent='';}micBtn.classList.remove('listening');micBtn.setAttribute('aria-pressed','false');wave.classList.remove('on');listenNote.classList.remove('on');stage.classList.remove('listening');if(state.mode==='listening'){if(typeof expirePose==='function')expirePose();else setMode('idle');}}
function startListening(){
 if(!VOICE_ENABLED||state.chatMode!=='voice')return;
 if(state.listening){stopListening();return;}
 unlockAudio();
 stopSpeaking();
 if(!Recog){addMsg(t('ui.voiceInputUnsupported'),'bot',null,{key:'ui.voiceInputUnsupported'});updateModeHint();return;}
 try{recog=new Recog();}catch(e){addMsg(t('ui.voiceInputUnsupported'),'bot',null,{key:'ui.voiceInputUnsupported'});updateModeHint();return;}
 recog.lang=lang==='ja'?'ja-JP':'en-IN';recog.interimResults=true;recog.continuous=false;
 state.listening=true;setMode('listening');speakStatus.textContent=t('ui.listening');speakStatus.classList.add('on');
 micBtn.classList.add('listening');micBtn.setAttribute('aria-pressed','true');wave.classList.add('on');listenNote.classList.add('on');stage.classList.add('listening');startMicMeter();
 var finalText='';
 recog.onresult=function(ev){var interim='';for(var i=ev.resultIndex;i<ev.results.length;i++){var r=ev.results[i];if(r.isFinal)finalText+=r[0].transcript;else interim+=r[0].transcript;}input.value=(finalText+interim).trim();};
 recog.onerror=function(ev){var err=ev&&ev.error;stopListening();if(err==='not-allowed'||err==='service-not-allowed')addMsg(t('ui.micDenied'),'bot');else if(err!=='aborted')addMsg(t('ui.micError'),'bot');};
 recog.onend=function(){var wasListening=state.listening;stopListening();if(wasListening&&input.value.trim())ask(input.value.trim(),true);};
 recogWatch=setTimeout(function(){stopListening();},12000);
 try{recog.start();}catch(e){stopListening();addMsg(t('ui.micError'),'bot');}
}
micBtn.addEventListener('click',startListening);

input.addEventListener('input',function(){if(state.speaking)stopSpeaking();});

/* ================= Chat logic ================= */
function answerFor(m){
 if(m.id==='nav')return{text:t('a.navDone'),key:'a.navDone',actions:[],zone:m.zone};
 if(m.id==='navhref')return{text:t('a.navDone'),key:'a.navDone',actions:[{label:'act.goZone',href:m.zone}],zone:m.zone};
 if(m.id==='followup'){var d=DEMOS[m.demo];return{text:t('a.linkFollow')+' '+d.name,key:'a.linkFollow',suffix:' '+d.name,actions:demoActions(m.demo)};}
 if(m.id==='fallback'){
  var acts=[];var seen={};
  (m.suggestions||[]).forEach(function(s){var e=s.e;if(!e||seen[e.id]||s.s<0.25)return;seen[e.id]=1;acts.push({label:'chip.who',fn:'ask',q:e.p[0],rawLabel:e.p[0]});});
  if(!acts.length)acts=[{label:'chip.who',fn:'ask',q:'who are you',rawLabel:t('chip.who')},{label:'chip.projects',fn:'ask',q:'show me projects',rawLabel:t('chip.projects')},{label:'chip.hire',fn:'ask',q:'are you available to hire',rawLabel:t('chip.hire')},{label:'chip.cv',fn:'ask',q:'download cv',rawLabel:t('chip.cv')}];
  return{text:t('ui.fallback'),key:'ui.fallback',actions:[{label:'act.email',href:MAIL},{label:'act.whatsapp',href:WA}],suggestions:acts};
 }
 var e=m.entry;var acts=[];
 if(e.demo)acts=demoActions(e.demo);
 if(e.act)acts=acts.concat(e.act);
 if(e.id==='theme')acts=[{label:'act.toggleTheme',fn:'theme'}];
 if(e.id==='language')acts=[{label:'act.switchLang',fn:'lang'}];
 if(e.zone&&!e.demo)acts.push({label:'act.goZone',zone:e.zone});
 /* v8.5.1 multi-part: offer the other asked topics as tappable chips */
 var alsoChips=(m.also||[]).map(function(a){return{label:'chip.who',fn:'ask',q:a.entry.p[0],rawLabel:a.entry.p[0]};});
 return{text:t(e.a),key:e.a,actions:expandActions(acts),entry:e,suggestions:alsoChips.length?alsoChips:undefined};
}
function ask(raw,fromChip,opts){
 var q=String(raw||'').trim().slice(0,300);if(!q)return Promise.resolve(null); /* cap: matcher cost bounded */
 if(isCJK(q)&&lang!=='ja'){if(window.AtlasI18n&&window.AtlasI18n.setLang)window.AtlasI18n.setLang('ja');else setLang('ja');} /* Japanese question -> Japanese answer + UI */
 if(state.voiceOn)unlockAudio();
 _suppressGreeting=true;openChat(true);_suppressGreeting=false;
 var _mid=(opts&&opts.mid)||newMid();
 clearPending();setPending(_mid,q); /* kill-mid-send: pending recorded BEFORE the request resolves */
 if(!opts||!opts.skipUserEcho)addMsg(q,'user',null,{mid:_mid});input.value='';clearDraft();
 stopSpeaking();setMode('think');
 var typing=addTyping();
 var delay=reduced?60:(state.voiceOn?160+Math.random()*120:550+Math.random()*350);
 return new Promise(function(resolve){
  setTimeout(function(){
   var m=matchIntent(q);
   /* v8.6.2 (R2, trust threshold): rule answers are trusted only at
      score>=1.5 (phrase match). A sub-1.5 non-fallback match is a
      low-confidence token guess — it routes to the AI layer as a miss,
      and if AI returns nothing the honest fallback shows instead of the
      low-confidence rule answer. Zero-suggestion guard fallbacks
      (general knowledge / creative requests) stay rule-only. */
   var lowTrust=m.id!=='fallback'&&m.id!=='nav'&&m.id!=='navhref'&&m.id!=='followup'&&(m.score||0)<1.5;
   if(lowTrust){
    var fb={id:'fallback',score:m.score,suggestions:m.suggestions||[]};
    if(window.ShivAI&&ShivAI.enabled()){
     ShivAI.ask(q,lang).then(function(aiText){
      typing.remove();
      if(aiText){var aiAns2=answerFor(fb);aiAns2.text=aiText;aiAns2.key=null;finish(fb,aiAns2,'ai');}
      else{finish(fb,answerFor(fb),'fallback');}
     });
     return;
    }
    typing.remove();
    finish(fb,answerFor(fb),'fallback');
    return;
   }
   /* Shiv AI chain (v8.6.26 user pivot): trusted rule answers first;
      every unexpected question goes to the Gemini proxy for a grounded
      AI answer; only a proxy failure/timeout/rate-limit shows the
      beyond-reach line + chips. Sensitive-document fallbacks are the
      one rule-only class (never sent to the AI layer). */
   var isGuardFallback=m.id==='fallback'&&!!m.sensitive;
   if(m.id==='fallback'&&!isGuardFallback&&window.ShivAI&&ShivAI.enabled()){
    ShivAI.ask(q,lang).then(function(aiText){
     typing.remove();
     if(aiText){
      var aiAns=answerFor(m);aiAns.text=aiText;aiAns.key=null;
      finish(m,aiAns,'ai');
     }else{
      finish(m,answerFor(m),m.id);
     }
    });
    return;
   }
   typing.remove();
   finish(m,answerFor(m),m.id);
   function finish(m,ans,intentId){
   clearPending(); /* answer landed: pending reconciled */
   if(m.entry&&m.entry.demo)state.lastDemo=m.entry.demo;
   if(m.id==='followup')state.lastDemo=m.demo;
   state.lastIntent=intentId;
   /* Rule answers are NOT noted into AI history: profile-bound rule
      exchanges make the model deflect situational questions (live-
      verified 18 Dec). ShivAI.ask() notes AI exchanges itself, so
      AI follow-ups keep context. */
   var msg=addMsg(ans.text,'bot',ans.actions,ans.key?{key:ans.key,suffix:ans.suffix||'',prefixKey:(hire.mock&&m.id!=='fallback')?'h.mockPrefix':''}:null);
   if(ans.suggestions&&ans.suggestions.length){
    var row=el('div','shiv-actions');var lab=el('span','shiv-suggest-lab',t('ui.suggest'));msg.appendChild(lab);
    ans.suggestions.forEach(function(s){var b=el('button','shiv-act',s.rawLabel);b.type='button';b.addEventListener('click',function(){ask(s.q,true);});row.appendChild(b);});
    msg.appendChild(row);
   }
   setMode('idle');
   gestureForIntent(m.id);
   if(m.entry&&m.entry.follow&&m.entry.follow.length){
    var frow=el('div','shiv-actions shiv-follow');
    m.entry.follow.forEach(function(f){var fb=el('button','shiv-act',t(f.label));fb.type='button';fb.setAttribute('data-i18n-label',f.label);fb.addEventListener('click',function(){ask(f.q,true);});frow.appendChild(fb);});
    msg.appendChild(frow);
   }
   if(ans.zone&&!SHIV_PAGE)moveToZone(ans.zone,true);
   /* AI answers are text-only even if voice is re-enabled later:
      recorded clips only, never TTS (standing voice rule). */
   if(state.voiceOn&&intentId!=='ai'){
    var clipKey=INTENT_CLIPS[m.id];
    if(m.id==='fallback')playClip('fallback');
    else if(clipKey)playClip(clipKey);
    else speak(ans.text);
   }else if(lang==='ja'){gentleNod();} /* JA text-only: keep intent gesture + nod */
   /* EN text-only (incl. VOICE_ENABLED=false): intent gesture already played
      via gestureForIntent and expires to idle — no point override, no speak */
   resolve({intent:intentId,answer:ans.text,actions:ans.actions});
   }
  },delay);
 });
}
form.addEventListener('submit',function(ev){ev.preventDefault();unlockAudio();ask(input.value,true);});
if(window.ShivAI)ShivAI.attachNote(panel,lang); /* AI honesty note (only renders when AI_ENABLED) */
var _suppressGreeting=false;
function goShivPage(q){
 var url='shiv.html'+(q?'?q='+encodeURIComponent(q):'');
 window.__shivNav=url;
 try{location.href=url;}catch(e){}
}
function openChat(focus){
 if(!SHIV_PAGE){goShivPage();return;}
 var wasHidden=panel.hidden;
 panel.hidden=false;stage.hidden=false;avatarBtn.hidden=true;chatPill.hidden=true;
 root.classList.add('panel-open');
 stage.classList.add('talking');
 syncViewportVars();
 if(!SHIV_PAGE&&typeof moveToPanelEdge==='function')moveToPanelEdge(); /* SHIV_PAGE: stage is in-flow in the mount; translating it would clip Shiv out of the card */
 if(!log.children.length){addMsg(t('ui.greet'),'bot',null,{key:'ui.greet',noPersist:true});addMsg(t('ui.greetSub'),'bot',null,{key:'ui.greetSub',noPersist:true});if(VOICE_ENABLED&&state.chatMode==='text')addMsg(t('ui.modeHint'),'bot',null,{key:'ui.modeHint',noPersist:true});}
 if(focus!==false&&!isMobile())input.focus();
 scrollLog(true);
 if(wasHidden&&state.chatMode==='voice'&&!_suppressGreeting){unlockAudio();playClip('greeting',{selfTest:true});}
}
function closeChat(){if(!SHIV_PAGE)return;panel.hidden=false;root.classList.remove('panel-open');stage.classList.remove('talking');stopSpeaking();stopListening();chatPill.hidden=stage.hidden;if(typeof syncTrail==='function')syncTrail();if(typeof returnToAnchor==='function')returnToAnchor();}
hx.addEventListener('click',function(){if(SHIV_PAGE){window.__shivNav='index.html';try{location.href='index.html';}catch(e){}}else closeChat();});
chatPill.addEventListener('click',function(){waveAnim();});
stage.addEventListener('click',function(ev){if(ev.target===btnMin||ev.target===btnClose||ev.target===btnVoice)return;if(dragMoved){dragMoved=false;return;}openChat();});
if(!SHIV_PAGE){canvasHost.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();openChat();}});}
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!panel.hidden)closeChat();});
avatarBtn.addEventListener('click',function(){avatarBtn.hidden=true;stage.hidden=false;chatPill.hidden=false;syncTrail();startFrameLoop();if(!SHIV_PAGE)canvasHost.focus();});
btnMin.addEventListener('click',function(ev){ev.stopPropagation();stage.hidden=true;chatPill.hidden=true;avatarBtn.hidden=false;closeChat();avatarBtn.hidden=false;chatPill.hidden=true;syncTrail();avatarBtn.focus();}); /* D8: explicit focus on show */
btnClose.addEventListener('click',function(ev){ev.stopPropagation();stage.hidden=true;chatPill.hidden=true;avatarBtn.hidden=true;closeChat();reopenBtn.hidden=false;ss('shiv-off','1');reopenBtn.focus();});
reopenBtn.addEventListener('click',function(){reopenBtn.hidden=true;stage.hidden=false;chatPill.hidden=false;ss('shiv-off','');syncTrail();startFrameLoop();waveAnim();if(!SHIV_PAGE)canvasHost.focus();});
if(ss('shiv-off')==='1'){stage.hidden=true;chatPill.hidden=true;reopenBtn.hidden=false;}
/* Hint pill: the ONLY homepage text near Shiv. No dialogue, no ask link,
   no close button — a small non-interactive pill above his head. */
var hintTimer=null,toastVisibleCount=0,lastHintAt=0;
function positionHint(){
 if(hintPill.hidden||SHIV_PAGE)return;
 var vw=window.innerWidth||1024,vh=window.innerHeight||768;
 var bw=hintPill.offsetWidth||150,bh=hintPill.offsetHeight||30;
 var sz=(typeof stageSize==='function')?stageSize():{w:84,h:112};
 var _sr=stage.getBoundingClientRect();
 var sx=_sr&&_sr.width?_sr.left:((typeof roam!=='undefined'&&roam)?roam.x:vw-sz.w-12);
 var sy=_sr&&_sr.height?_sr.top:((typeof roam!=='undefined'&&roam)?roam.y:vh-sz.h-12);
 var x=Math.max(8,Math.min(vw-bw-8,sx+sz.w/2-bw/2));
 var y=sy-bh-10;if(y<8)y=sy+sz.h+52; /* below the control pill when near the top */
 y=Math.max(8,Math.min(vh-bh-8,y));
 hintPill.style.left=x+'px';hintPill.style.top=y+'px';
}
function showHintPill(ms){
 if(SHIV_PAGE)return; /* speaking + text live on shiv.html only */
 var now=Date.now();if(now-lastHintAt<4000&&!hintPill.hidden)return;lastHintAt=now;
 hintText.textContent=t('ui.tapToTalk');hintPill.hidden=false;
 hintPill.classList.toggle('toast-hidden',toastVisibleCount>0);
 positionHint();
 if(hintTimer)clearTimeout(hintTimer);
 hintTimer=setTimeout(function(){hintPill.hidden=true;},ms||5000);
}
document.addEventListener('atlas:toaststate',function(e){toastVisibleCount=(e.detail&&e.detail.visible)||0;hintPill.classList.toggle('toast-hidden',toastVisibleCount>0);if(toastVisibleCount===0)positionHint();});

/* ================= Shiv image rig (master-image layers) =================
   Shiv is animated from the user's own master artwork: the chibi and hero
   masters were segmented into layers (head, fringe, eyes, lids, brows,
   mouths, two-segment arms, body, legs) with pure master pixels. At rest
   the layers composite back to the master exactly (verified: native-res
   mean diff 0.0000). The pose/expression state machine drives CSS
   transforms on the layers. Homepage uses the chibi rig; shiv.html uses
   the hero rig (same model). No WebGL dependency. */
var three=null,parts={},anim={t:0,modeUntil:0,idleVar:0,nextIdle:6,walkPhase:0,spawnT:0};
function expireModeFallback(ms){setTimeout(function(){if((GESTURES[state.mode]||state.mode==='spawn'||state.mode==='finale')&&(!anim.modeUntil||performance.now()>=anim.modeUntil-40))expirePose();},ms);}
function waveAnim(){if(reduced)return;setMode('wave');anim.modeUntil=performance.now()+1600;expireModeFallback(1650);}
function celebrate(){if(reduced)return;setMode('celebrate');anim.modeUntil=performance.now()+1500;expireModeFallback(1550);}
var webglStatus='img2d';
/* GIF sprite stage: the character is Suryansh's own GIF animation set,
   processed into 24fps optical-flow-interpolated sprite strips and played
   by the Shiv Engine module (assets/shiv-app/). No redrawn model. */
var spriteEngine=null;
function buildSpriteStage(){
 var wrap=document.createElement('div');wrap.className='sprite-wrap';wrap.setAttribute('aria-hidden','true'); /* D8: decorative sprite, host carries the label */
 wrap.style.aspectRatio='100 / 180';
 var cv=document.createElement('canvas');cv.className='shiv-sprite';cv.width=100;cv.height=180;cv.setAttribute('aria-hidden','true');
 wrap.appendChild(cv);
 parts.root=wrap;parts.canvas=cv;
 parts.modelStats={rig:'gif-sprite',master:'user-gifs',states:['idle','wave','present','speak','count','think','celebrate','hop','thumbsup','listen'],fps:24,source:'IMG_1350-1359'};
 return wrap;
}
function initThree(){
 try{
  if(typeof ShivEngine==='undefined')return false;
  canvasHost.textContent='';
  var stageEl=buildSpriteStage();
  canvasHost.appendChild(stageEl);
  spriteEngine=ShivEngine.create(parts.canvas,{sprites:'assets/shiv-app/sprites/',manual:true,reduced:reduced,hiRes:false,preload:HOLO_HOME?['wave']:['speak','wave','present'],maxDecodedBytes:4*1024*1024,evictOnIdle:HOLO_HOME,onError:function(){staticFallbackShiv();}}); /* D3: hologram homepage preloads wave only (no unused speak/present); S3: invalid manifest -> static fallback */
  setTimeout(function(){if(spriteEngine&&!spriteEngine.isReady())staticFallbackShiv();},4000); /* S3 watchdog: never an empty stage */
  three={root:stageEl,zoom:6.2,orbitYaw:0,orbitPitch:0,lastOrbit:0,_zoomTouched:false,turn:1,turnTarget:1,hairLag:0,lidO:0,expr:{browY:0,eyeY:1}};
  webglStatus='sprite2d';
  resizeThree();
  return true;
 }catch(e){webglStatus='fallback';return false;}
}
function resizeThree(){
 if(!three)return;
}
function fitDistance(){return 6.2;}
function charBBox(){
 var zs=SHIV_PAGE?(1.18-((three?three.zoom:6.2)-3.4)/4.6*.32):1;
 var drop=SHIV_PAGE?Math.max(0,(zs-1))*70:0;
 var top=300+drop-(300-7)*zs, bottom=300+drop+(297-300)*zs;
 return{top:top,bottom:bottom,viewTop:-34,viewBottom:310,inside:top>=-34&&bottom<=310};
}

/* shiv.html: drag = turn illusion (lean/skew/flip), wheel/pinch/buttons = zoom scale */
if(SHIV_PAGE){
 var orb={down:false,x:0,y:0,pinch:0};
 canvasHost.style.touchAction='none';canvasHost.style.cursor='grab';
 canvasHost.addEventListener('pointerdown',function(e){orb.down=true;orb.x=e.clientX;orb.y=e.clientY;if(three)three.lastOrbit=performance.now();canvasHost.style.cursor='grabbing';try{canvasHost.setPointerCapture(e.pointerId);}catch(err){}});
 canvasHost.addEventListener('pointermove',function(e){if(!orb.down||!three)return;var dx=e.clientX-orb.x,dy=e.clientY-orb.y;orb.x=e.clientX;orb.y=e.clientY;three.orbitYaw=Math.max(-1.2,Math.min(1.2,three.orbitYaw+dx*.008));three.orbitPitch=Math.max(-.3,Math.min(.3,three.orbitPitch+dy*.004));three.lastOrbit=performance.now();});
 function orbUp(){orb.down=false;canvasHost.style.cursor='grab';}
 canvasHost.addEventListener('pointerup',orbUp);canvasHost.addEventListener('pointercancel',orbUp);
 canvasHost.addEventListener('wheel',function(e){if(!three)return;e.preventDefault();three._zoomTouched=true;three.zoom=Math.max(3.4,Math.min(8,three.zoom+e.deltaY*.01));three.lastOrbit=performance.now();},{passive:false});
 canvasHost.addEventListener('touchmove',function(e){if(!three||!e.touches||e.touches.length!==2)return;var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(orb.pinch){three._zoomTouched=true;three.zoom=Math.max(3.4,Math.min(8,three.zoom-(d-orb.pinch)*.012));}orb.pinch=d;three.lastOrbit=performance.now();},{passive:true});
 canvasHost.addEventListener('touchend',function(){orb.pinch=0;});
 var zIn=document.getElementById('shivZoomIn'),zOut=document.getElementById('shivZoomOut');
 if(zIn)zIn.addEventListener('click',function(){if(!three)return;three._zoomTouched=true;three.zoom=Math.max(3.4,three.zoom-.6);three.lastOrbit=performance.now();});
 if(zOut)zOut.addEventListener('click',function(){if(!three)return;three._zoomTouched=true;three.zoom=Math.min(8,three.zoom+.6);three.lastOrbit=performance.now();});
}
window.addEventListener('resize',resizeThree);
document.addEventListener('visibilitychange',function(){var m=document.getElementById('shiv-stage-mount');if(m)m.classList.toggle('bd-paused',document.hidden);});
var pointerNX=0,pointerNY=0;
window.addEventListener('pointermove',function(e){pointerNX=(e.clientX/(window.innerWidth||1)-.5)*2;pointerNY=(e.clientY/(window.innerHeight||1)-.5)*2;},{passive:true});
function fallback2D(){
 webglStatus='img2d';
 if(!three)initThree();
}
function ease(t){return 1-Math.pow(1-t,3);}
function lerpAngle(a,b,t){var d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*t;}
var lastFrame=0;
var _lastSpriteSig='',_lastSpriteAt=0,_lastSpeakingFlag=null;
var stageVisible=true; /* D7: offscreen pause (IntersectionObserver below) */
var perfState={fps:60,pixelRatio:1,lowSince:0,frame:0,lastRenderMs:0};
var _dustAt=0;
function maybeDust(){
 var now=performance.now();if(now-_dustAt<220||reduced)return;_dustAt=now;
 var d=document.createElement('span');d.className='shiv-dust';stage.appendChild(d);
 setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},600);
}
function animate(ts,fromLoop){
 if(!three||!parts.root)return;
 if(!fromLoop){
  if(document.hidden||stage.hidden){setTimeout(function(){requestAnimationFrame(animate);},400);return;}
  requestAnimationFrame(animate);
 }
 if(document.hidden||stage.hidden||!stageVisible)return; /* D7 pause: hidden/minimised/offscreen */
 var rawDt=(ts-lastFrame)/1000;var dt=Math.min(rawDt,.05);if(!(dt>0))dt=.016;lastFrame=ts;anim.t+=dt;
 perfState.frame++;
 if(rawDt>0&&rawDt<.5)perfState.fps=perfState.fps*.92+(1/rawDt)*.08;
 var t=anim.t,now=performance.now();
 /* lip-sync envelope follower: fast attack, slower release, pauses close the mouth */
 anim.env=anim.env||0;
 var envT=(VOICE_ENABLED&&state.speaking&&lang!=='ja')?mouthAmp:0; /* JA text-only: envelope never drives the mouth */
 anim.env+=(envT-anim.env)*Math.min(1,dt*(envT>anim.env?24:12));
 if(anim.env>.5&&(anim.prevEnv||0)<=.5)anim.beatAt=now;
 anim.prevEnv=anim.env;
 var envMouth=(lang==='ja'||!VOICE_ENABLED)?0:(anim.env<.06?0:Math.min(1,anim.env*1.7));
 var beat=anim.beatAt?Math.exp(-(now-anim.beatAt)/170):0;
 var mode=state.mode;
 if(mode!=='idle'&&mode!=='walk'&&anim.modeUntil&&now>anim.modeUntil){anim.modeUntil=0;
  if(anim.pendingGesture){var pg=anim.pendingGesture;anim.pendingGesture=null;setMode(pg);anim.modeUntil=now+1500;expireModeFallback(1560);}
  else if(typeof expirePose==='function')expirePose();else setMode('idle');
  mode=state.mode;}
 var yaw=(typeof roam!=='undefined'&&roam&&typeof roam.yaw==='number')?roam.yaw:.18;
 if(SHIV_PAGE){var idleOrbit=(now-(three.lastOrbit||0)>5000&&!reduced)?Math.sin(t*.25)*.3:0;yaw=three.orbitYaw+idleOrbit;
  anim.bpx=(anim.bpx||0)+((reduced?0:pointerNX*6)-(anim.bpx||0))*Math.min(1,dt*4);
  anim.bpy=(anim.bpy||0)+((reduced?0:pointerNY*4)-(anim.bpy||0))*Math.min(1,dt*4);
  var mount=document.getElementById('shiv-stage-mount');if(mount){mount.style.setProperty('--bpx',anim.bpx.toFixed(1)+'px');mount.style.setProperty('--bpy',anim.bpy.toFixed(1)+'px');}}
 /* turn illusion: flip through scaleX */
 three.turnTarget=yaw<-.25?-1:1;
 three.turn+=(three.turnTarget-three.turn)*Math.min(1,dt*10);
 if(Math.abs(three.turn)<.18)three.turn=.18*(three.turnTarget<0?-1:1);
 var headCounter=(1-Math.abs(three.turn))*4*(three.turn<0?-1:1); /* head counter-rotates through the flip */
 var faceShift=Math.max(-1,Math.min(1,yaw))*3.2;
 /* sprite state selection: modes + KB gestures map onto the GIF states.
    Gesture map: point/counting->count, present->present, think->think,
    celebrate->celebrate, listen/listening->listen, wave->wave,
    thumbsup->thumbsup; legacy shrug->present(1.25x), beckon->wave(1.45x),
    clap->present(1.7x fast pingpong). The speak state is gated to real clip
    playback: voice off or JA never selects it (no fake lip-sync). */
 var gestureName=(anim.gesture&&now<anim.gesture.until)?anim.gesture.name:null;
 function gestureState(g){var m={point:['count',1],counting:['count',1],present:['present',1],think:['think',1],celebrate:['celebrate',1],listen:['listen',1],listening:['listen',1],shrug:['present',1.25],thumbsup:['thumbsup',1],wave:['wave',1],beckon:['wave',1.45],clap:['present',1.7]};return m[g]||null;}
 var st='idle',rate=1,bobY=reduced?0:Math.sin(t*1.8)*0.8,leanDeg=Math.max(-1,Math.min(1,yaw))*2.2;
 if(mode==='speaking'){var gs=gestureName?gestureState(gestureName):null;if(gs){st=gs[0];rate=gs[1];}else st=(VOICE_ENABLED&&lang!=='ja')?'speak':'idle';bobY+=reduced?0:Math.sin(t*2.1)*1.2;}
 else if(mode==='walk'){st='hop';anim.walkPhase+=dt*9;bobY-=Math.abs(Math.sin(anim.walkPhase))*3;maybeDust();}
 else if(mode==='climb'||mode==='drop'||mode==='held'){st='hop';bobY+=reduced?0:Math.sin(t*7)*2;}
 else if(mode==='hop'){st='hop';}
 else if(mode==='present'){st='present';}
 else if(mode==='wave'){st='wave';}
 else if(mode==='celebrate'||mode==='finale'){st='celebrate';bobY-=Math.abs(Math.sin(t*2.4))*3;}
 else if(mode==='think'){st='think';}
 else if(mode==='listening'||mode==='listen'){st='listen';}
 else if(mode==='point'||mode==='counting'){st='count';}
 else if(mode==='shrug'){st='present';rate=1.25;}
 else if(mode==='thumbsup'){st='thumbsup';}
 else if(mode==='clap'){st='present';rate=1.7;}
 else if(mode==='beckon'){st='wave';rate=1.45;}
 else if(mode==='spawn'){st='hop';var sp=Math.min(anim.spawnT+=dt*1.6,1);bobY=-(1-ease(sp))*36;if(sp>=1){setMode('wave');anim.modeUntil=now+1500;}}
 else if(!reduced){if(t>anim.nextIdle){anim.idleVar=(anim.idleVar+1)%4;anim.nextIdle=t+6+Math.random()*4;}var ph=(t%6)/6;if(anim.idleVar===1&&ph<.3)st='present';else if(anim.idleVar===2&&ph<.35)st='think';else if(anim.idleVar===3){leanDeg+=2;bobY-=1;}}
 if(HOLO_HOME){st=(mode==='wave')?'wave':'idle';rate=1;} /* hologram homepage: idle/blink/wave only */
 if(state.speaking&&mode!=='speaking'&&gestureName){var gs2=gestureState(gestureName);if(gs2){st=gs2[0];rate=gs2[1];}}
 if(anim.nodAt){var _np=(now-anim.nodAt)/900;if(_np<1)bobY+=Math.sin(_np*Math.PI*2)*2.4*(1-_np);else anim.nodAt=0;}
 bobY-=reduced?0:1.1*beat;
 var sq=1,sqy=1;
 if(typeof roam!=='undefined'&&roam&&roam.squashT>0){var s=Math.sin(Math.min(1,roam.squashT)*Math.PI);sqy=1-.16*s;sq=1+.1*s;}
 var zoomScale=SHIV_PAGE?(1.18-(three.zoom-3.4)/4.6*.32):1;
 var zoomDrop=SHIV_PAGE?Math.max(0,(zoomScale-1))*70:0;
 if(spriteEngine){
  /* D7 fps accumulator: render on frame ticks (idle 12fps, gestures 24fps),
     immediately when state/fx buckets change; under reduced motion render
     only when the visual signature changes (truly static otherwise). */
  var _sig=st+'|'+rate+'|'+(state.speaking?1:0)+'|'+Math.round(envMouth*20)+'|'+Math.round((bobY+zoomDrop)*2)+'|'+Math.round(leanDeg*5)+'|'+Math.round(zoomScale*100)+'|'+Math.round(sq*50)+'|'+Math.round(sqy*50);
  var _interval=(st==='idle'&&!state.speaking)?83:42;
  if(reduced?_sig!==_lastSpriteSig:(_sig!==_lastSpriteSig||now-_lastSpriteAt>=_interval)){
   _lastSpriteSig=_sig;_lastSpriteAt=now;
   spriteEngine.setState(st,{rate:rate});
   spriteEngine.setSpeaking(state.speaking?function(){return envMouth;}:null);
   spriteEngine.render(now,envMouth,{bobY:(bobY+zoomDrop)*1.3,squashX:sq,squashY:sqy,leanDeg:leanDeg,zoom:zoomScale});
  }
 }
 perfState.lastRenderMs=0;
}

function dockTopMargin(){return document.documentElement.classList.contains('dock-hidden')?8:70;}
var ZONE_ACCENTS=['#E9A13B','#3FB6A8','#635742','#C98BD9','#5B6A7C','#E9A13B','#D97B5A','#3FB6A8']; /* zone accents = Bible OLIVE_L / JEAN (palette purity) */
function applyZoneAccent(idx){try{stage.style.setProperty('--shiv-accent',ZONE_ACCENTS[idx]||'#E9A13B');stage.dataset.zone=String(idx);}catch(e){}}
function zoneIndexFor(sel){for(var i=0;i<ZONES.length;i++)if(ZONES[i].sel===sel)return i;return -1;}
function stageSize(){var r=stage.getBoundingClientRect();if(r&&r.width>0)return{w:r.width,h:r.height};return SHIV_PAGE?{w:315,h:420}:{w:84,h:112};}
function clampPos(x,y){var sz=stageSize(),vw=window.innerWidth||1024,vh=window.innerHeight||768;return{x:Math.max(4,Math.min(vw-sz.w-4,x)),y:Math.max(4,Math.min(vh-sz.h-18,y))};} /* top clamp is 4: dock auto-hides, and clamping to the dock margin pushed Shiv onto title text */
var ZONES=[{sel:'#story',key:'story'},{sel:'#projects',key:'projects'},{sel:'#experience',key:'experience'},{sel:'#trophies',key:'trophies'},{sel:'#skills',key:'skills'},{sel:'#library',key:'library'},{sel:'#inspection',key:'inspection'},{sel:'#faq',key:'faq'}];
var holoNextWave=0;
var roam={x:0,y:0,fromX:0,fromY:0,targetX:0,targetY:0,start:0,dur:0,state:'attached',kind:'idle',anchor:null,sectionIdx:-1,pendingSection:null,attachedSince:0,nextRoam:0,settleAt:0,lastScrollAt:0,paused:false,token:0,onArrive:null,yaw:.18,roll:0,facePanelLeft:false,squashT:0,lastDwellCheck:0,frameStarted:false};
/* F2 fix (v8.3 QA HD1): spawnStar read/wrote starsCollected but it was
   never declared, so every zone/marker/dock click threw ReferenceError.
   Declare it here, seeded from the persisted zone stamps (main.js
   'atlas-zones' + any already-stamped markers) so discovered zones do
   not re-sparkle on revisit. */
var starsCollected={};
(function(){try{
 var seen=[];try{seen=JSON.parse(ls('atlas-zones')||'[]')||[];}catch(e){seen=[];}
 if(!Array.isArray(seen))seen=[];
 ZONES.forEach(function(z,i){
  var sec=null;try{sec=document.querySelector(z.sel);}catch(e){}
  var name=sec?sec.getAttribute('data-zone-section'):null;
  if(name&&seen.indexOf(name)>=0)starsCollected[i]=1;
 });
 document.querySelectorAll('.marker.stamped,.zone-btn.stamped').forEach(function(b){var i=zoneIndexFor(b.getAttribute('data-target'));if(i>=0)starsCollected[i]=1;});
}catch(e){}})();
function clampRoam(){if(HOLO_HOME){renderStage();return;}var c=clampPos(roam.x,roam.y);roam.x=c.x;roam.y=c.y;renderStage();}
function renderStage(){
 if(HOLO_HOME){stage.style.transform='none';stage.dataset.roamState='hologram';stage.dataset.section=String(roam.sectionIdx);if(!hintPill.hidden)positionHint();return;}
 var sx=1,sy=1;
 if(roam.squashT>0){var q=Math.min(roam.squashT,1);sy=1-.16*Math.sin(q*Math.PI);sx=1+.10*Math.sin(q*Math.PI);}
 if(roam.state==='drag'){sx*=1.06;sy*=1.06;}
 if(SHIV_PAGE){stage.style.transform='scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';} /* page stage: squash scale only, never translate out of the mount */
 else stage.style.transform='translate3d('+roam.x.toFixed(1)+'px,'+roam.y.toFixed(1)+'px,0) scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';
 stage.classList.toggle('dragging',roam.state==='drag');
 stage.classList.toggle('controls-below',roam.y<120);
 stage.dataset.roamState=roam.state;
 stage.dataset.section=String(roam.sectionIdx);
 if(!hintPill.hidden)positionHint();
}
function poseFor(anchor){return 'idle';} /* chibi stands beside titles: idle standing pose */
function expirePose(){
 if(SHIV_PAGE){setMode(state.speaking?'speaking':state.listening?'listening':'idle');return;}
 if(panel&&!panel.hidden){setMode(state.speaking?'speaking':state.listening?'listening':'idle');return;}
 if(roam.state==='attached'&&roam.anchor)setMode(poseFor(roam.anchor));
 else if(roam.state==='panel')setMode('idle');
 else setMode('idle');
}
/* ---- cached geometry ---- */
var geoCache={sections:[],anchors:{},ready:false};
function docRect(el){if(!el)return null;var r=el.getBoundingClientRect();var sx=window.scrollX||0,sy=window.scrollY||0;return{left:r.left+sx,right:r.right+sx,top:r.top+sy,bottom:r.bottom+sy,width:r.width,height:r.height,vLeft:r.left,vTop:r.top,vRight:r.right,vBottom:r.bottom};}
function isVisibleDoc(d){if(!d||d.width<=0||d.height<=0)return false;var vh=window.innerHeight||768,vw=window.innerWidth||1024;return d.vBottom>30&&d.vTop<vh-10&&d.vRight>0&&d.vLeft<vw;}
function wordDocRect(el,fallback){
 try{
  var node=el.firstChild;while(node&&node.nodeType!==3)node=node.firstChild||node.nextSibling;
  if(node&&node.textContent){var txt=node.textContent;var end=txt.search(/\s/);if(end<0)end=txt.length;var range=document.createRange();range.setStart(node,0);range.setEnd(node,Math.max(end,1));var r=range.getBoundingClientRect();if(r.width>0)return docRect({getBoundingClientRect:function(){return r;}});}
 }catch(e){}
 return fallback;
}
/* Chibi stand anchors: Shiv STANDS beside titles (feet on the title's
   baseline level, offset to the side). No seat maths, no dangling legs. */
function titleLineRect(el,d){
 try{
  var node=el.firstChild;while(node&&node.nodeType!==3)node=node.firstChild||node.nextSibling;
  if(node&&node.textContent){
   var range=document.createRange();range.selectNodeContents(el);
   var rects=range.getClientRects();
   if(rects&&rects.length){var r=rects[0];if(r.width>0)return docRect({getBoundingClientRect:function(){return r;}});}
   var r2=range.getBoundingClientRect();if(r2.width>0)return docRect({getBoundingClientRect:function(){return r2;}});
  }
 }catch(e){}
 return d;
}
function isTitleEl(el){return !!el&&/^(H1|H2|H3|SUMMARY)$/.test(el.tagName);}
function anchorDocPoint(el,mode,label){
 var d=docRect(el);if(!d||d.width<=0||d.height<=0)return null;
 var sz=stageSize(),x,y,feetY,line=null,side='right';
 var sx=window.scrollX||0,vw=window.innerWidth||1024;
 if(label==='photo'){
  /* stand ON the photo frame's top edge (right side), waving: the frame's
     bottom edge is below the fold on mobile, the top edge always reads */
  feetY=d.top+6;x=d.right-sz.w*0.55+8;y=feetY-sz.h; /* +8px right: clears the hero notice line ("rotational") */
 }else if(label==='map'){
  feetY=d.bottom-4;x=d.right-sz.w-8;y=feetY-sz.h;
 }else{
  line=titleLineRect(el,d);
  feetY=line.bottom; /* feet level with the title baseline */
  /* stand BESIDE the title: right side preferred, left if no room.
     The body never overlaps the letters. */
  x=line.right+10;
  if(x+sz.w>sx+vw-4){x=line.left-sz.w-10;side='left';}
  if(x<sx+4){x=line.right+10;side='right';}
  y=feetY-sz.h;
 }
 return{x:x,y:y,doc:d,feetY:feetY,line:line,side:side};
}
var ANCHOR_DEFS={
 '-1':[{sel:'.photo-frame',mode:'stand',label:'photo'},{sel:'#mapboard',mode:'stand',label:'map'},{sel:'#home h1',mode:'stand',label:'hero-title'}],
 '0':[{sel:'#story .zone-head h2',mode:'stand',label:'heading'},{sel:'#story .card h3',mode:'stand',label:'cardtitle'}],
 '1':[{sel:'#projects .zone-head h2',mode:'stand',label:'heading'},{sel:'#projects h3.mt40',mode:'stand',label:'filterbar'},{sel:'#projects h3.mt28',mode:'stand',label:'featured-title'},{sel:'#projects .proj:not(.filter-hidden) h3',mode:'stand',label:'cardtitle'}],
 '2':[{sel:'#experience .zone-head h2',mode:'stand',label:'heading'},{sel:'#experience .t-item h3',mode:'stand',label:'cardtitle'}],
 '3':[{sel:'#trophies .zone-head h2',mode:'stand',label:'heading'},{sel:'#trophies .card h3',mode:'stand',label:'cardtitle'}],
 '4':[{sel:'#skills .zone-head h2',mode:'stand',label:'heading'},{sel:'#skills .card h3',mode:'stand',label:'cardtitle'}],
 '5':[{sel:'#library .zone-head h2',mode:'stand',label:'heading'},{sel:'#library .card h3',mode:'stand',label:'cardtitle'}],
 '6':[{sel:'#inspection .zone-head h2',mode:'stand',label:'heading'},{sel:'#inspection h3',mode:'stand',label:'cardtitle'}],
 '7':[{sel:'#faq .zone-head h2',mode:'stand',label:'heading'},{sel:'#faq summary',mode:'stand',label:'summary'}],
 '8':[{sel:'#contact h3',mode:'stand',label:'heading'},{sel:'#finale h3',mode:'stand',label:'finale'}]
};
function buildAnchors(idx){
 var defs=ANCHOR_DEFS[String(idx)]||[{sel:'h1',mode:'stand',label:'heading'},{sel:'h2',mode:'stand',label:'heading'},{sel:'h3',mode:'stand',label:'cardtitle'}];
 var out=[];
 defs.forEach(function(def){
  var els=[];try{els=Array.prototype.slice.call(document.querySelectorAll(def.sel));}catch(e){}
  for(var i=0;i<els.length;i++){
   var el=els[i];
   try{var cs=window.getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;}catch(e){}
   if(el.hidden)continue;
   var pt=anchorDocPoint(el,def.mode,def.label);
   if(pt){out.push({el:el,mode:'stand',label:def.label,section:idx,docX:pt.x,docY:pt.y,doc:pt.doc,feetDocY:pt.feetY,seatDocY:pt.feetY,line:pt.line,side:pt.side,tag:el.tagName});break;}
  }
 });
 return out;
}
/* Strict text exclusion: resting rects must not overlap body text, and
   must not stand over title letters. Title-end perches are legal. */
function exclusionRects(){
 var out=[];
 try{
  var els=document.querySelectorAll('section p, section li, .proj ul, .lead, .hand, td, .t-date, .eyebrow');
  for(var i=0;i<els.length&&out.length<160;i++){
   var r=els[i].getBoundingClientRect();
   if(r.width>0&&r.height>0)out.push({left:r.left,right:r.right,top:r.top,bottom:r.bottom});
  }
 }catch(e){}
 return out;
}
function rectOverlapArea(a,b){var ox=Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left));var oy=Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));return ox*oy;}
function bodyRectAt(x,y){var sz=stageSize();return{left:x+sz.w*0.06,right:x+sz.w*0.94,top:y+sz.h*0.02,bottom:y+sz.h*0.98};}
function restingOverlap(x,y){
 var br=bodyRectAt(x,y),sz=stageSize(),area=sz.w*sz.h,worst=0;
 exclusionRects().forEach(function(r){worst=Math.max(worst,rectOverlapArea(br,r)/Math.max(1,area));});
 return worst;
}
function anchorRestingOK(anchor){
 var pt=anchorPoint(anchor);if(!pt)return false;
 if(restingOverlap(pt.x,pt.y)>0.10)return false;
 /* standing beside the title: body must not overlap the letters at all */
 if(anchor.line){
  var sy=window.scrollY||0;
  var lineV={left:anchor.line.left-(window.scrollX||0),right:anchor.line.right-(window.scrollX||0),top:anchor.line.top-sy,bottom:anchor.line.bottom-sy};
  if(rectOverlapArea(bodyRectAt(pt.x,pt.y),lineV)>4)return false;
 }
 return true;
}
function solveAnchor(anchors){
 if(!anchors||!anchors.length)return null;
 for(var i=0;i<anchors.length;i++){if(anchorVisible(anchors[i])&&anchorRestingOK(anchors[i]))return anchors[i];}
 for(var j=0;j<anchors.length;j++){if(anchorRestingOK(anchors[j]))return anchors[j];}
 return anchors[0];
}
function collectLedges(){
 var out=[];
 for(var idx=-1;idx<=8;idx++){
  collectAnchors(idx).forEach(function(a){
   var pt=anchorPoint(a);if(!pt)return;
   out.push({anchor:a,x:pt.x,y:pt.y,feetY:pt.y+stageSize().h});
  });
 }
 return out;
}
function findLedgeBelow(x,y){
 var sz=stageSize(),feetY=y+sz.h;
 var cands=collectLedges().filter(function(L){return L.feetY>=feetY-24&&anchorVisible(L.anchor);});
 cands.sort(function(a,b){return (a.feetY-b.feetY)||(Math.abs(a.x-x)-Math.abs(b.x-x));});
 for(var i=0;i<cands.length;i++){if(anchorRestingOK(cands[i].anchor))return cands[i].anchor;}
 return cands.length?cands[0].anchor:null;
}
function refreshGeometry(){
 geoCache.sections=[];
 if(pageKind==='index'){
  var hero=document.getElementById('home');geoCache.sections.push({idx:-1,doc:docRect(hero)});
  ZONES.forEach(function(z,i){geoCache.sections.push({idx:i,doc:docRect(document.querySelector(z.sel))});});
  geoCache.sections.push({idx:8,doc:docRect(document.getElementById('contact'))});
 }
 geoCache.anchors={};geoCache.ready=true;
}
function collectAnchors(idx,force){
 if(force||!geoCache.anchors[idx])geoCache.anchors[idx]=buildAnchors(idx);
 return geoCache.anchors[idx]||[];
}
function anchorPoint(anchor){
 if(!anchor)return null;
 var sx=window.scrollX||0,sy=window.scrollY||0;
 return clampPos(anchor.docX-sx,anchor.docY-sy);
}
function anchorVisible(anchor){
 if(!anchor)return false;
 var sy=window.scrollY||0,vh=window.innerHeight||768,sz=stageSize();
 var feetV=(anchor.feetDocY||anchor.seatDocY)-sy;
 return feetV>sz.h*0.45&&feetV<vh-6; /* standing spot mostly on screen */
}
function currentSection(){
 if(pageKind!=='index')return 0;
 var sy=window.scrollY||0,vh=window.innerHeight||768;
 if(sy<120)return -1;
 if(!geoCache.ready)refreshGeometry();
 var centre=sy+vh*.48;
 var best=-1,bestDist=1e12;
 for(var i=0;i<geoCache.sections.length;i++){
  var sec=geoCache.sections[i];if(!sec.doc)continue;
  if(centre>=sec.doc.top&&centre<sec.doc.bottom)return sec.idx;
  var dist=Math.abs(sec.doc.top-centre);if(dist<bestDist){bestDist=dist;best=sec.idx;}
 }
 return best;
}
function chooseEntryAnchor(idx,dir){
 var anchors=collectAnchors(idx);
 if(!anchors.length)return null;
 if(idx===-1){
  var map=anchors.filter(function(a){return a.label==='map';})[0];
  var photo=anchors.filter(function(a){return a.label==='photo';})[0];
  /* hero resting spot = photo frame edge (waving); map is only a fallback */
  if(photo&&anchorVisible(photo)&&anchorRestingOK(photo))return photo;
  return map||photo||solveAnchor(anchors);
 }
 return solveAnchor(anchors);
}
function chooseSitAnchor(idx){
 return solveAnchor(collectAnchors(idx));
}
/* ---- motion ---- */
function moveToPoint(x,y,kind,opts){
 if(HOLO_HOME)return 0; /* fixed hologram projection: no roaming */
 opts=opts||{};
 var c=clampPos(x,y);x=c.x;y=c.y;
 var token=++roam.token;
 roam.fromX=roam.x;roam.fromY=roam.y;roam.targetX=x;roam.targetY=y;
 roam.kind=kind;roam.onArrive=opts;roam.motionAnchor=opts.anchor||null;if(opts.anchor)roam.anchor=opts.anchor;
 var dist=Math.hypot(x-roam.x,y-roam.y);
 if(reduced||kind==='teleport'){
  roam.x=x;roam.y=y;roam.state=opts.anchor?'attached':'idle';renderStage();arriveMotion(token);return token;
 }
 roam.dur=kind==='walk'?Math.max(360,Math.min(2200,dist/88*1000)):kind==='drop'?Math.max(650,Math.min(1050,650+dist*.35)):kind==='climb'?680:kind==='hop'?460:520;
 roam.start=performance.now();roam.state=kind;
 setMode(kind==='walk'?'walk':kind);
 stage.classList.toggle('walk',kind==='walk');
 return token;
}
function moveToAnchor(anchor,kind,opts){
 if(!anchor)return;
 opts=opts||{};opts.anchor=anchor;
 var pt=anchorPoint(anchor);if(!pt)return;
 moveToPoint(pt.x,pt.y,kind,opts);
}
function landDust(){if(reduced)return;maybeDust();setTimeout(maybeDust,90);}
function arriveMotion(token){
 if(token!==roam.token)return;
 var opts=roam.onArrive||{};
 roam.state=opts.panel?'panel':(opts.anchor?'attached':'idle');
 roam.anchor=opts.anchor||roam.anchor;
 roam.attachedSince=performance.now();
 roam.squashT=reduced?0:.001;
 stage.classList.remove('walk');
 if(roam.kind==='drop'||roam.kind==='hop'||roam.kind==='climb')landDust();
 if(opts.celebrate){celebrate();}
 else if(opts.panel){setMode(state.speaking?'speaking':'idle');}
 else if(opts.present&&!reduced){setMode('present');anim.modeUntil=performance.now()+1200;}
 else if(roam.anchor)setMode(poseFor(roam.anchor));
 else setMode('idle');
 if(opts.fixRest&&!opts.anchor&&restingOverlap(roam.x,roam.y)>0.10){
  var ledge=findLedgeBelow(roam.x,roam.y);
  if(ledge){moveToAnchor(ledge,reduced?'teleport':'hop',{});return;}
 }
 if(opts.tip){
  var tipKey=opts.tip;
  setTimeout(function(){showHintPill(5000);},reduced?0:400);
 }
 roam.nextRoam=performance.now()+9000+Math.random()*6000;
 roam.settleAt=0;
 roam.onArrive=null;
 renderStage();
}
function overlapInteractive(){
 var sz=stageSize();var sr={left:roam.x,right:roam.x+sz.w,top:roam.y,bottom:roam.y+sz.h};
 var els=document.querySelectorAll('a,button,input,summary,[role="button"]');var worst=0;
 for(var i=0;i<els.length;i++){
  var el=els[i];if(el.closest&&el.closest('#shiv-root'))continue;
  var r=el.getBoundingClientRect();if(r.width<=0||r.height<=0)continue;
  var ox=Math.max(0,Math.min(sr.right,r.right)-Math.max(sr.left,r.left));
  var oy=Math.max(0,Math.min(sr.bottom,r.bottom)-Math.max(sr.top,r.top));
  var ratio=(ox*oy)/Math.max(1,sz.w*sz.h);if(ratio>worst)worst=ratio;
 }
 return worst;
}
function roamWithinSection(){
 var anchors=collectAnchors(roam.sectionIdx).filter(function(a){return anchorVisible(a)&&anchorRestingOK(a);});
 if(!anchors.length){roam.nextRoam=performance.now()+6000;return;}
 var pick=anchors[Math.floor(Math.random()*anchors.length)];
 if(roam.anchor&&anchors.length>1&&pick===roam.anchor)pick=anchors[(anchors.indexOf(pick)+1)%anchors.length];
 moveToAnchor(pick,'hop',{});
}
function setSection(idx,reason){
 var old=roam.sectionIdx;
 if(old!==idx&&typeof zoneAutoState!=='undefined'){var _zs=zoneAutoState[String(old)];if(_zs)_zs.lastExit=Date.now();}
 roam.sectionIdx=idx;state.sectionIdx=idx;
 state.zoneIdx=idx>=0&&idx<8?idx:(idx===8?7:-1);
 if(idx>=0&&idx<8)applyZoneAccent(idx);
 refreshGeometry();
 var dir=idx>old?'down':'up';
 var anchor=chooseEntryAnchor(idx,dir);
 if(!anchor)return;
 var kind=reduced?'teleport':(dir==='up'?'climb':'drop');
 var celebrateIt=idx===8;
 moveToAnchor(anchor,kind,{celebrate:celebrateIt,present:idx>=0,tip:idx>=0&&idx<8?ZONES[idx].key:(idx===-1?'basecamp':'finale')});
 if(idx===-1&&anchor.label==='photo')setTimeout(function(){waveAnim();},reduced?0:800);
 if(idx===8)gesture('thumbsup',1600); /* thumbs-up near the hiring CTA */
 if(roam.pendingSection===idx)roam.pendingSection=null;
}
function handleScrollSection(){
 var idx=currentSection();
 if(roam.pendingSection!=null){
  var pa=chooseEntryAnchor(roam.pendingSection,'down');
  if(idx===roam.pendingSection||(pa&&anchorVisible(pa))){setSection(roam.pendingSection,'pending');return;}
 }
 if(idx!==roam.sectionIdx){setSection(idx,'scroll');return;}
 if(roam.state==='attached'&&roam.anchor&&!anchorVisible(roam.anchor)){
  var next=chooseEntryAnchor(idx,'down');
  if(next&&next!==roam.anchor)moveToAnchor(next,reduced?'teleport':'drop',{});
 }
}
function travelTo(i,manual){
 if(i<0||i>=ZONES.length)return;
 state.zoneIdx=i;roam.sectionIdx=i;state.sectionIdx=i;
 if(manual)state.manualUntil=Date.now()+4500;
 applyZoneAccent(i);spawnStar(i);
 if(HOLO_HOME){roam.pendingSection=null;renderStage();return;} /* F2: fixed hologram never roams — accent + star only; no anchor/motion work on the nav path, so a zone click can never throw here */
 refreshGeometry();
 var anchor=chooseSitAnchor(i)||chooseEntryAnchor(i,'down');
 if(anchor&&anchorVisible(anchor)){
  moveToAnchor(anchor,reduced?'teleport':'drop',{celebrate:true,tip:ZONES[i].key});
  roam.pendingSection=null;
 }else{
  roam.pendingSection=i;
  var sz=stageSize(),vh=window.innerHeight||768;
  moveToPoint(roam.x,vh-sz.h-24,reduced?'teleport':'walk',{});
 }
}
function arrive(i){gesture('present',1400);gesture('celebrate',1500);showHintPill(5000);}
function goBasecamp(manual){
 state.zoneIdx=-1;if(manual)state.manualUntil=Date.now()+4500;
 setSection(-1,'basecamp');celebrate();showHintPill(5000);
}
function spawnStar(i){
 if(starsCollected[i]||reduced)return;starsCollected[i]=1;
 var s=el('div','shiv-star','✦');stage.appendChild(s);
 requestAnimationFrame(function(){s.classList.add('go');});
 setTimeout(function(){s.remove();},950);
}
function moveToZone(sel,manual){
 if(sel&&sel.charAt(0)!=='#'){location.href=sel;return;}
 if(sel==='#home'){goBasecamp(manual);var top=document.getElementById('home')||document.body;setTimeout(function(){try{top.scrollIntoView({behavior:reduced?'auto':'smooth'});}catch(e){try{window.scrollTo(0,0);}catch(e2){}}},reduced?0:300);return;}
 if(sel==='#contact'){
  roam.pendingSection=8;var foot=document.getElementById('contact');
  if(foot)setTimeout(function(){try{foot.scrollIntoView({behavior:reduced?'auto':'smooth'});}catch(e){}},reduced?0:250);
  return;
 }
 var i=zoneIndexFor(sel);var target=null;try{target=document.querySelector(sel);}catch(e){target=null;}
 if(i>=0)travelTo(i,manual);
 if(target){
  var delay=reduced?0:250;
  setTimeout(function(){try{target.scrollIntoView({behavior:reduced?'auto':'smooth'});}catch(e){}},delay);
 }else if(pageKind!=='index'){location.href='index.html'+sel;}
}
function moveToPanelEdge(snap){
 if(panel.hidden)return;
 var vw=window.innerWidth||1024,vh=window.innerHeight||768,sz=stageSize();
 var r=panel.getBoundingClientRect();
 if(!r||r.width<=0)r={left:vw-412,right:vw-12,top:vh-570,bottom:vh-10,width:400,height:560};
 var x,y;
 if(vw>700){x=r.left-sz.w-10;y=r.bottom-sz.h;if(x<8){x=r.left+14;y=r.top-sz.h+18;}}
 else{x=r.left+16;y=r.top-sz.h+18;}
 var c=clampPos(x,y);
 roam.facePanelLeft=false;roam.yaw=.55;
 if(snap||reduced){roam.token++;roam.x=c.x;roam.y=c.y;roam.state='panel';setMode(state.speaking?'speaking':'idle');renderStage();}
 else moveToPoint(c.x,c.y,'hop',{panel:true});
}
function returnToAnchor(){
 if(stage.hidden)return;
 var anchor=(roam.anchor&&anchorVisible(roam.anchor))?roam.anchor:(chooseSitAnchor(roam.sectionIdx)||chooseEntryAnchor(roam.sectionIdx,'down'));
 if(anchor)moveToAnchor(anchor,reduced?'teleport':'hop',{});
}
function nudgeShiv(dx,dy){
 var c=clampPos(roam.x+dx*84,roam.y+dy*84);
 moveToPoint(c.x,c.y,reduced?'teleport':'walk',{idle:true,fixRest:true});
}
/* ---- drag & drop ---- */
var drag={active:false,moved:false,sx:0,sy:0,ox:0,oy:0,tx:0,ty:0,pid:null};
var dragMoved=false;
function dragStart(cx,cy){
 drag.active=true;drag.moved=false;drag.sx=cx;drag.sy=cy;drag.ox=cx-roam.x;drag.oy=cy-roam.y;drag.tx=roam.x;drag.ty=roam.y;
}
function dragMove(cx,cy){
 if(!drag.active)return;
 if(!drag.moved&&Math.hypot(cx-drag.sx,cy-drag.sy)>4){
  drag.moved=true;dragMoved=true;roam.token++;roam.state='drag';roam.dur=0;roam.onArrive=null;
  stage.classList.add('dragging');document.body.classList.add('shiv-dragging');setMode('held');
 }
 if(drag.moved){var c=clampPos(cx-drag.ox,cy-drag.oy);drag.tx=c.x;drag.ty=c.y;}
}
function dragEnd(){
 if(!drag.active)return;
 var wasDrag=drag.moved;drag.active=false;drag.moved=false;
 stage.classList.remove('dragging');document.body.classList.remove('shiv-dragging');
 if(!wasDrag)return;
 if(SHIV_PAGE)return;
 if(panel&&!panel.hidden&&!SHIV_PAGE){moveToPanelEdge();return;}
 /* free placement: land with squash and STAND there until the next
    section change hops him back to a title anchor */
 roam.anchor=null;roam.state='idle';roam.squashT=reduced?0:.001;roam.attachedSince=performance.now();
 roam.nextRoam=performance.now()+9000;
 setMode('idle');renderStage();landDust();
}
stage.addEventListener('pointerdown',function(ev){
 if(SHIV_PAGE||HOLO_HOME)return; /* hologram: tap opens the app, no dragging */
 if(ev.target===btnMin||ev.target===btnClose||ev.target===btnVoice)return;
 ev.preventDefault(); /* no text selection / image drag while dragging Shiv */
 drag.pid=ev.pointerId;
 try{stage.setPointerCapture(ev.pointerId);}catch(e){}
 dragStart(ev.clientX,ev.clientY);
});
stage.addEventListener('pointermove',function(ev){if(drag.active&&ev.pointerId===drag.pid)dragMove(ev.clientX,ev.clientY);});
stage.addEventListener('pointerup',function(ev){if(ev.pointerId===drag.pid){dragEnd();drag.pid=null;}});
stage.addEventListener('pointercancel',function(){dragEnd();drag.pid=null;});
/* ---- auto-speak zone dialogues ---- */
var zoneAutoState={};
var _tapHintShown=false;
function autoSpeakZone(key){showHintPill(5000);}
/* ---- shared frame loop ---- */
var lastRoamTs=0,scrollTick=false,scrollEndTimer=null;
function roamTick(ts,dt){
 if(document.hidden||stage.hidden||SHIV_PAGE)return;
 var now=performance.now();
 if(HOLO_HOME){if(!reduced&&now>=holoNextWave){waveAnim();holoNextWave=now+20000+Math.random()*8000;}renderStage();return;}
 if(roam.state==='drag'){
  var k=Math.min(1,dt*14);
  roam.x+=(drag.tx-roam.x)*k;roam.y+=(drag.ty-roam.y)*k;
  var c=clampPos(roam.x,roam.y);roam.x=c.x;roam.y=c.y;
  setMode('held');renderStage();return;
 }
 if(roam.paused){roam.start+=dt*1000;renderStage();return;}
 if(roam.squashT>0){roam.squashT+=dt*3.2;if(roam.squashT>=1)roam.squashT=0;}
 var moving=['walk','drop','climb','hop','panel'].indexOf(roam.state)>=0||(roam.onArrive&&roam.dur>0);
 if(roam.dur>0&&roam.onArrive!==null&&roam.state!=='attached'&&roam.state!=='idle'&&roam.state!=='panel'){
  if(roam.motionAnchor){var apt=anchorPoint(roam.motionAnchor);if(apt){roam.targetX=apt.x;roam.targetY=apt.y;}}
  var p=Math.min(1,(now-roam.start)/roam.dur);
  var prevX=roam.x,prevY=roam.y;
  if(roam.kind==='drop'){
   var ex=1-Math.pow(1-p,3),ey=p*p*(.6+.4*p);
   roam.x=roam.fromX+(roam.targetX-roam.fromX)*ex;
   roam.y=roam.fromY+(roam.targetY-roam.fromY)*ey+Math.sin(p*Math.PI*2)*4*(1-p);
  }else if(roam.kind==='hop'||roam.kind==='climb'){
   var e2=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
   roam.x=roam.fromX+(roam.targetX-roam.fromX)*e2;
   roam.y=roam.fromY+(roam.targetY-roam.fromY)*e2-Math.sin(p*Math.PI)*(roam.kind==='climb'?22:36);
  }else{
   var e3=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
   roam.x=roam.fromX+(roam.targetX-roam.fromX)*e3;
   roam.y=roam.fromY+(roam.targetY-roam.fromY)*e3;
  }
  var vx=dt>0?(roam.x-prevX)/dt:0;
  roam.yaw=Math.abs(vx)>8?(vx>0?.68:-.68):roam.yaw;
  roam.roll=Math.max(-.08,Math.min(.08,-vx*.0005));
  if(p>=1){roam.x=roam.targetX;roam.y=roam.targetY;roam.dur=0;arriveMotion(roam.token);}
 }else if(roam.state==='attached'&&roam.anchor){
  var pt=anchorPoint(roam.anchor);
  if(pt){roam.x=pt.x;roam.y=pt.y;}
  roam.yaw=.18;roam.roll=0;
  if(!reduced&&panel.hidden&&now-roam.lastScrollAt>2200&&now>=roam.nextRoam){
   roam.nextRoam=now+7000+Math.random()*5000;
   if(Math.random()<0.3)roamWithinSection(); /* occasional hop to another stand spot */
   else gesture(Math.random()<0.5?'wave':'thumbsup',1500); /* idle life: wave / thumbs-up */
  }
 }else if(roam.state==='panel'){
  roam.yaw=.55;roam.roll=0;
 }else if(roam.state==='idle'){
  roam.yaw=.18;roam.roll=0;
  if(!reduced&&panel.hidden&&now-roam.lastScrollAt>2200&&now>=roam.nextRoam)returnToAnchor();
 }
 if(now-roam.lastDwellCheck>500){
  roam.lastDwellCheck=now;
  if((roam.state==='attached'||roam.state==='idle')&&panel.hidden&&now-roam.attachedSince>1500&&overlapInteractive()>.22){
   var sz=stageSize();var free=clampPos(roam.x+sz.w+16,roam.y+10);
   if(overlapInteractive()>.22)moveToPoint(free.x,free.y,reduced?'teleport':'hop',{idle:true});
  }
 }
 renderStage();
}
function frameLoop(ts){
 if(typeof document==='undefined'||document.hidden||!stage||stage.hidden||!stageVisible){roam.frameStarted=false;return;} /* D7: paused while minimised/hidden/offscreen */
 requestAnimationFrame(frameLoop);
 var dt=Math.min((ts-lastRoamTs)/1000,.05);if(!(dt>0))dt=.016;lastRoamTs=ts;
 roamTick(ts,dt);
 if(three)animate(ts,true);
}
function startFrameLoop(){if(roam.frameStarted)return;roam.frameStarted=true;lastRoamTs=performance.now();_lastSpriteSig='';requestAnimationFrame(frameLoop);}
document.addEventListener('visibilitychange',function(){if(!document.hidden)startFrameLoop();});
/* D7/G-P3: pause the frame loop while the stage is scrolled offscreen
   (shiv.html mount) or minimised (display:none stops intersecting). */
if('IntersectionObserver' in window){try{new IntersectionObserver(function(es){var vis=es.some(function(en){return en.isIntersecting;});stageVisible=vis;if(vis)startFrameLoop();},{threshold:0}).observe(stage);}catch(e){}}
/* ---- events ---- */
document.addEventListener('click',function(ev){
 var m=ev.target.closest?ev.target.closest('.marker,.zone-btn'):null;
 if(m){var i=zoneIndexFor(m.getAttribute('data-target'));if(i>=0)travelTo(i,true);return;}
 var a=ev.target.closest?ev.target.closest('.dock-link,.dock-menu a,.nav-links a,.mobile-menu a'):null;
 if(a){var h=a.getAttribute('href')||'';var idx=h.indexOf('#');if(idx>=0){var j=zoneIndexFor(h.slice(idx));if(j>=0)travelTo(j,true);else if(h.slice(idx)==='#contact')roam.pendingSection=8;else if(h.slice(idx)==='#home')goBasecamp(true);}}
 var fc=ev.target.closest?ev.target.closest('.filter-chip'):null;
 if(fc)setTimeout(function(){refreshGeometry();if(roam.sectionIdx===1)returnToAnchor();},80);
});
var engaged=false;
canvasHost.addEventListener('focus',function(){engaged=true;});
stage.addEventListener('click',function(){engaged=true;});
document.addEventListener('keydown',function(ev){
 var tag=ev.target&&ev.target.tagName;
 if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(ev.target&&ev.target.isContentEditable)||ev.target===input)return;
 if(!panel.hidden)return;
 if(ls('atlas-shortcuts')==='off')return; /* WCAG 2.1.4 off-switch */
 if(document.activeElement!==canvasHost)return; /* movement keys scoped to Shiv focus only */
 var k=ev.key,dx=0,dy=0;
 if(k==='ArrowRight'||k==='d'||k==='D')dx=1;
 if(k==='ArrowLeft'||k==='a'||k==='A')dx=-1;
 if(k==='ArrowDown'||k==='s'||k==='S')dy=1;
 if(k==='ArrowUp'||k==='w'||k==='W')dy=-1;
 if(!dx&&!dy)return;
 ev.preventDefault();engaged=true;
 if(ev.shiftKey){
  var dir=(dx+dy)>0?1:-1;
  var next=Math.max(-1,Math.min(ZONES.length-1,state.zoneIdx+dir));
  if(next<0)moveToZone('#home',true);else moveToZone(ZONES[next].sel,true);
  return;
 }
 nudgeShiv(dx,dy);
});
if(!SHIV_PAGE&&'IntersectionObserver' in window){
 var secIO=new IntersectionObserver(function(es){
  es.forEach(function(en){
   if(!en.isIntersecting)return;
   var idx=en.target.id==='home'?-1:en.target.id==='contact'?8:zoneIndexFor('#'+en.target.id);
   if(idx!==roam.sectionIdx&&idx>=-1)setSection(idx,'io');
  });
 },{threshold:0.4});
 ['home','contact'].concat(ZONES.map(function(z){return z.sel.slice(1);})).forEach(function(id){var elx=document.getElementById(id);if(elx)secIO.observe(elx);});
}
document.addEventListener('atlas:dockstate',function(){clampRoam();});
window.addEventListener('scroll',function(){
 roam.lastScrollAt=performance.now();
 if(scrollTick)return;scrollTick=true;
 requestAnimationFrame(function(){scrollTick=false;handleScrollSection();});
 if(scrollEndTimer)clearTimeout(scrollEndTimer);
 scrollEndTimer=setTimeout(function(){refreshGeometry();handleScrollSection();},170);
},{passive:true});
window.addEventListener('resize',function(){refreshGeometry();clampRoam();syncViewportVars();});
document.addEventListener('atlas:langchange',function(){setTimeout(function(){refreshGeometry();returnToAnchor();},60);});
window.addEventListener('offline',function(){roam.paused=true;stopSpeaking();stopListening();});
window.addEventListener('online',function(){roam.paused=false;refreshGeometry();});
var foot=document.querySelector('footer');
if(foot&&'IntersectionObserver' in window){new IntersectionObserver(function(es){if(es[0].isIntersecting){setMode('finale');anim.modeUntil=performance.now()+4000;showHintPill(5000);if(typeof Music!=='undefined'&&Music&&Music.finaleChord)Music.finaleChord();}},{threshold:.25}).observe(foot);}
var lastBadgeCount=0;try{lastBadgeCount=(JSON.parse(ls('atlas-badges')||'[]')||[]).length;}catch(e){}
setInterval(function(){try{var n=(JSON.parse(ls('atlas-badges')||'[]')||[]).length;if(n>lastBadgeCount){lastBadgeCount=n;celebrate();if(SHIV_PAGE){playClip('badge');gesture('celebrate',1400);}}}catch(e){}},1600);
function syncViewportVars(){
 var vv=window.visualViewport;
 var h=vv?vv.height:(window.innerHeight||768);
 root.style.setProperty('--shiv-vvh',h+'px');
 var kb=0;if(vv)kb=Math.max(0,(window.innerHeight||h)-vv.height-(vv.offsetTop||0));
 root.style.setProperty('--shiv-kb',kb+'px');
 clampRoam();positionHint();resizeThree();
 if(panel&&!panel.hidden&&!SHIV_PAGE)moveToPanelEdge(true);
}
if(window.visualViewport){window.visualViewport.addEventListener('resize',syncViewportVars);window.visualViewport.addEventListener('scroll',syncViewportVars);}
window.addEventListener('orientationchange',function(){setTimeout(syncViewportVars,60);});
var trail=el('div');trail.setAttribute('aria-hidden','true');trail.className='shiv-trail';trail.style.display='none';
document.body.appendChild(trail);
function syncTrail(){trail.style.display='none';}
function roamInit(){
 if(HOLO_HOME){refreshGeometry();roam.sectionIdx=currentSection();state.sectionIdx=roam.sectionIdx;state.zoneIdx=roam.sectionIdx>=0&&roam.sectionIdx<8?roam.sectionIdx:-1;roam.state='hologram';setMode('idle');renderStage();return;}
 refreshGeometry();
 roam.sectionIdx=currentSection();state.sectionIdx=roam.sectionIdx;
 state.zoneIdx=roam.sectionIdx>=0&&roam.sectionIdx<8?roam.sectionIdx:-1;
 var anchor=chooseEntryAnchor(roam.sectionIdx,'down');
 if(anchor){var pt=anchorPoint(anchor);if(pt){roam.x=pt.x;roam.y=pt.y;}roam.anchor=anchor;roam.state='attached';setMode(poseFor(anchor));}
 else{var c=clampPos((window.innerWidth||1024)-120,(window.innerHeight||768)-180);roam.x=c.x;roam.y=c.y;}
 roam.attachedSince=performance.now();roam.nextRoam=performance.now()+9000;
 renderStage();
}
function getRoamState(){var sz=stageSize();return{x:Math.round(roam.x),y:Math.round(roam.y),w:sz.w,h:sz.h,feetY:Math.round(roam.y+sz.h),state:roam.state,kind:roam.kind,sectionIdx:roam.sectionIdx,zoneIdx:state.zoneIdx,anchor:roam.anchor?{mode:roam.anchor.mode,label:roam.anchor.label,section:roam.anchor.section,tag:roam.anchor.tag,feetDocY:roam.anchor.feetDocY,side:roam.anchor.side}:null,yaw:roam.yaw,paused:roam.paused,pendingSection:roam.pendingSection};}

/* ================= Init ================= */
function clearLoading(){var _ld=document.getElementById('shivLoading');if(_ld)_ld.remove();}
function staticFallbackShiv(){
 /* rig init failed / manifest invalid (S3): show a static Shiv (idle frame 0)
    so the page is never empty; chat keeps working without animation */
 if(webglStatus==='static-fallback')return;
 try{
  if(spriteEngine){try{spriteEngine.destroy();}catch(e){}spriteEngine=null;}
  /* keep the .sprite-wrap stage (aspect box + layout) and paint into its
     canvas when present; only rebuild the host when no stage exists */
  var _c=(parts.canvas&&parts.canvas.parentNode)?parts.canvas:null;
  if(!_c){canvasHost.textContent='';_c=document.createElement('canvas');_c.width=100;_c.height=180;_c.style.width='100%';_c.style.height='100%';_c.setAttribute('aria-hidden','true');canvasHost.appendChild(_c);}
  var _im=new Image();
  _im.onload=function(){try{var _x=_c.getContext('2d');if(_x)_x.drawImage(_im,0,0,100,180,0,0,100,180);}catch(e){}};
  _im.onerror=function(){var _p=new Image();_p.onload=function(){try{var _x=_c.getContext('2d');if(_x)_x.drawImage(_p,0,0,_p.width,_p.height,0,0,100,180);}catch(e){}};_p.src='assets/shiv-app/sprites/poster.webp?v=51';};
  _im.src='assets/shiv-app/sprites/idle.webp?v=51';
  webglStatus='static-fallback';
 }catch(e){}
}
function start(){
 try{
 setMode2(SHIV_PAGE?(explicitTextChoice?'text':'voice'):(ss('shiv-mode')==='voice'?'voice':'text'));
 renderAllText();
 var ok=initThree();
 if(!ok){fallback2D();if(!three)staticFallbackShiv();}
 }catch(e){staticFallbackShiv();}
 clearLoading(); /* loading indicator clears on first frame OR fallback — never stuck */
 syncViewportVars();
 if(SHIV_PAGE){
  roam.state='page';renderStage();startFrameLoop();
  if(!log.children.length){addMsg(t('ui.greet'),'bot',null,{key:'ui.greet',noPersist:true});addMsg(t('ui.greetSub'),'bot',null,{key:'ui.greetSub',noPersist:true});} /* greetings only on true first visit; restored history suppresses them */
  waveAnim();
  var q=null;try{q=new URLSearchParams(location.search).get('q');}catch(e){}
  if(q)setTimeout(function(){ask(q,true);},500);
  window.addEventListener('load',function(){syncViewportVars();});
  return;
 }
 roamInit();
 startFrameLoop();
 window.addEventListener('load',function(){refreshGeometry();returnToAnchor();});
 function greet(){
  if(reduced){showHintPill(6000);expirePose();if(window.__shivOpenOnLoad)openChat();return;}
  waveAnim();holoNextWave=performance.now()+20000; /* hologram materialises with a wave — no drop/hop */
  setTimeout(function(){showHintPill(6000);if(window.__shivOpenOnLoad)openChat();},900); /* silent homepage greeting: wave + hint only */
 }
 var ps=document.getElementById('pressStart');
 var psWasVisible=!!(ps&&!ps.hidden);
 if(ps&&!ps.hidden){
  ps.addEventListener('click',function(){unlockAudio();});
  var mo=new MutationObserver(function(){if(ps.hidden){mo.disconnect();greet();}});
  mo.observe(ps,{attributes:true,attributeFilter:['hidden']});
 }else greet();
 if(pageKind==='certificates')setTimeout(function(){showHintPill(5000);},2500);
 if(pageKind==='hire')setTimeout(function(){showHintPill(5000);},2500);
 document.addEventListener('visibilitychange',function(){if(document.hidden){stopSpeaking();stopListening();}else{refreshGeometry();}});
}
/* Lazy init after first paint/idle */
if(SHIV_PAGE)setTimeout(start,0); /* Shiv AI page: Shiv IS the page — start immediately */
else if(window.requestIdleCallback)requestIdleCallback(function(){setTimeout(start,60);},{timeout:1500});
else setTimeout(start,350);


/* ================= Recorded voice clips (optional, TTS fallback) ================= */
var CLIP_TEXT={
 why_shiv:'a.whyShiv',
 greeting:'ui.greet',press_start:'ui.greet',zone_basecamp:'tip.basecamp',zone_workshops:'tip.projects',
 zone_inspection:'tip.inspection',zone_faq:'tip.faq',hiring_ask:'h.ask',hiring_yes:'h.yesOffer',
 finale:'tip.finale',badge:'a.badge',fallback:'ui.fallback',
 zone_story:'tip.story',zone_route:'tip.experience',zone_trophy:'tip.trophies',zone_toolbelt:'tip.skills',
 zone_library:'tip.library',zone_notice:'tip.faq',zone_cafe:'tip.finale',
 ans_who:'a.who',ans_skills:'a.skills',ans_projects:'a.projects',ans_experience:'a.experience',
 ans_education:'a.education',ans_certs:'a.certifications',ans_availability:'a.availability',
 ans_contact:'a.contact',ans_japanese:'a.japanese',ans_game:'a.game',ans_security:'a.skills.security',
 ans_why_hire:'a.why',ans_salary_soft:'a.salary',ans_startup:'a.startup',goodbye:'a.bye'
};
var INTENT_CLIPS={"greeting":"greeting",who:'ans_who',skills:'ans_skills',projects:'ans_projects',experience:'ans_experience',education:'ans_education',certifications:'ans_certs',availability:'ans_availability',contact:'ans_contact',japanese:'ans_japanese',game:'ans_game','skills.security':'ans_security',securityProjects:'ans_security',why:'ans_why_hire',why_shiv:'why_shiv',salary:'ans_salary_soft',startup:'ans_startup',bye:'goodbye'};
var ZONE_CLIPS={basecamp:'zone_basecamp',story:'zone_story',projects:'zone_workshops',experience:'zone_route',trophies:'zone_trophy',skills:'zone_toolbelt',library:'zone_library',inspection:'zone_inspection',faq:'zone_notice',finale:'zone_cafe'};
var CLIP_EN={
 greeting:"Hi! I'm Suryansh — well, Shiv, my virtual self. Ask me anything about my work!",
 press_start:"Welcome to the Builder's Atlas. Press start, and let's explore!",
 zone_basecamp:"This is Basecamp — my story starts here.",
 zone_workshops:'Welcome to the Workshops — ten live demos. Tap one and play!',
 zone_inspection:'Inspection Post — Suryansh audited his own site. The scores are honest!',
 zone_faq:'Got questions? The Noticeboard has answers — or just ask me.',
 hiring_ask:'Quick question — are you hiring right now?',
 hiring_yes:"Great! I'm up for a telephonic conversation right now — chat with me, or call the real master of this game.",
 finale:'Level complete! Thanks for exploring — Suryansh would love to hear from you.',
 badge:'Badge unlocked! Nice exploring.',
 fallback:"Hmm, that one's beyond my map — but the real Suryansh can answer it. Want me to connect you on WhatsApp or email?",
 zone_story:"Story Ridge — support, security and the web. That's Suryansh's triangle.",
 zone_route:'The Route Log — Kochar Tech by day, WordPress builds by night. Sixty percent conversion, one hundred percent CSAT.',
 zone_trophy:'The Trophy Shelf — proof, not promises. The Google Cybersecurity Certificate lives here.',
 zone_toolbelt:'The Toolbelt — web, AI automation, SEO, security, support and marketing tools.',
 zone_library:'The Library — B.Tech in Cyber Security from LPU, CGPA 7.67, plus seven certificates.',
 zone_notice:'The Noticeboard answers the common questions — or just ask me.',
 zone_cafe:'Level complete! The next level is a conversation — CV, WhatsApp and email are right here.',
 ans_who:"I'm Suryansh Thakur, a Delhi NCR technologist working where front-end development, AI automation, SEO and cybersecurity meet.",
 ans_skills:'Six toolbelts — web, AI automation, SEO and GEO, security, support and CRM, and marketing — plus Python, Java and C++.',
 ans_projects:'Ten live demos, each a working product in your browser — from ECHO AI to a 3D runner game. Tap any Live Demo and play.',
 ans_experience:'Customer Support Executive at Kochar Tech, self-employed web and security developer, and three years leading sales and marketing at LPU.',
 ans_education:'B.Tech in Computer Science, Cyber Security, from Lovely Professional University — CGPA 7.67 out of 10.',
 ans_certs:'Google Cybersecurity Professional Certificate, plus six more — all verifiable in the Library.',
 ans_availability:'I can join within fifteen days — my notice period is fifteen days or less.',
 ans_contact:'Fastest is WhatsApp or email — suryanshthakurwk@gmail.com. He replies the same day.',
 ans_japanese:'This site speaks English and Japanese, with a full Japanese CV — built for Japanese recruiters.',
 ans_game:'The Atlas is a game — collect stamps, unlock badges, and yes, I walk with you.',
 ans_security:'Nmap, Wireshark, Metasploit, Kali Linux, incident response and log analysis — backed by a Cyber Security degree.',
 ans_why_hire:'Proof over promises — sixty percent conversion, one hundred percent CSAT, ten working demos, and three years of sales leadership.',
 ans_salary_soft:"Salary is best discussed on a quick call, so both sides can align on the role and growth. Shall I connect you?",
 ans_startup:'I am building an AI automation and growth agency for small businesses with my co-founder Rudra — wedge first, proof first.',
 goodbye:'Thanks for exploring my Atlas — I would love to hear from you. Bye for now!'
};
var clipCache={},audioCtx=null,analyser=null,clipSrc=null,clipAmpTimer=null,currentClip=null;
function clipURL(key){return 'assets/voice/'+key+'.mp3';}
function ensureAnalyser(audio){
 try{
  var ctx=getSharedAudioContext(false);
  if(!ctx||ctx.state!=='running')return false;
  if(!analyser){analyser=ctx.createAnalyser();analyser.fftSize=256;}
  if(audio.__shivSrc){clipSrc=audio.__shivSrc;}
  else{clipSrc=ctx.createMediaElementSource(audio);audio.__shivSrc=clipSrc;clipSrc.connect(analyser);analyser.connect(ctx.destination);}
  return true;
 }catch(e){return false;}
}
var clipEnvelopes=null,currentClipKey=null;
function loadEnvelopes(){
 if(clipEnvelopes||typeof fetch!=='function')return;
 try{fetch('assets/voice/envelopes.json?v=51').then(function(r){return r.json();}).then(function(j){
  /* S2: keep only arrays of finite numbers, clamped 0..1 */
  var clean=Object.create(null);
  if(j&&typeof j==='object'){Object.keys(j).forEach(function(k){if(Array.isArray(j[k]))clean[k]=j[k].map(function(v){v=+v;return isFinite(v)?Math.max(0,Math.min(1,v)):0;});});}
  clipEnvelopes=clean;
 }).catch(function(){});}catch(e){}
}
function driveMouthFromAnalyser(useAnalyser){
 if(clipAmpTimer)clearInterval(clipAmpTimer);
 loadEnvelopes();
 var buf=new Uint8Array(useAnalyser&&analyser?analyser.frequencyBinCount:0);
 clipAmpTimer=setInterval(function(){
  if(!state.speaking){clearInterval(clipAmpTimer);clipAmpTimer=null;mouthAmp=0;return;}
  if(useAnalyser&&analyser&&sharedAudioCtx&&sharedAudioCtx.state==='running'){analyser.getByteTimeDomainData(buf);var sum=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;sum+=v*v;}mouthAmp=Math.min(1,Math.sqrt(sum/Math.max(buf.length,1))*3.2);}
  else if(currentClip){
   /* S2: prototype-safe lookup; missing/invalid envelope -> mouth closed */
   var env=(clipEnvelopes&&currentClipKey&&Object.prototype.hasOwnProperty.call(clipEnvelopes,currentClipKey))?clipEnvelopes[currentClipKey]:null;
   if(!Array.isArray(env)||!env.length){mouthAmp=0;}
   else{var idx=Math.floor((currentClip.currentTime||0)*20);var _v=env[Math.min(idx,env.length-1)];mouthAmp=isFinite(+_v)?Math.max(0,Math.min(1,+_v)):0;}
  }else{
   var tt=performance.now()/1000,cyc=tt%1.5;
   mouthAmp=cyc<1.05?Math.max(0,Math.min(1,.3+.3*Math.sin(tt*13)+.18*Math.sin(tt*27+1))):0;
  }
 },50);
}
function stopClipOnly(){if(currentClip){try{currentClip.pause();currentClip.currentTime=0;}catch(e){}currentClip=null;}if(clipAmpTimer){clearInterval(clipAmpTimer);clipAmpTimer=null;}}
function playClip(key,opts){
 if(!VOICE_ENABLED)return false; /* voice paused: text + gesture only */
 if(!SHIV_PAGE)return false; /* homepage Shiv is silent: speech lives on shiv.html only */
 opts=opts||{};
 if(lang==='ja'){ /* JA text-only: skip clip playback entirely (no EN voice under JA text) */
  stopClipOnly();mouthAmp=0;
  if(key==='greeting')gesture('wave',1600);
  gentleNod();
  return false;
 }
 if(!state.voiceOn&&!opts.auto)return false;
 unlockAudio();
 var audio=clipCache[key];
 if(!audio){audio=new Audio();audio.preload='none';audio.src=clipURL(key);clipCache[key]=audio;}
 try{audio.playsInline=true;}catch(e){}
 stopClipOnly();
 var failed=false;
 function failClip(){
  if(failed)return;failed=true;
  stopClipOnly();setSpeaking(false);
  /* clip-only: a failed clip falls back to TEXT (gesture only, never TTS) */
  speak('',{fromClip:true});
  if(opts.selfTest)showAudioError();
 }
 audio.onerror=failClip;
 audio.onplaying=function(){setSpeaking(true);setMode('speaking');hideAudioError();}; /* speaking state follows real clip events */
 var clipWatch=setTimeout(function(){if(currentClip===audio){stopClipOnly();setSpeaking(false);if(state.mode==='speaking'){if(typeof expirePose==='function')expirePose();else setMode('idle');}}},14000);
 audio.onended=function(){clearTimeout(clipWatch);stopClipOnly();setSpeaking(false);hideAudioError();if(state.mode==='speaking'){if(typeof expirePose==='function')expirePose();else setMode('idle');}};
 currentClip=audio;currentClipKey=key;
 var useAnalyser=ensureAnalyser(audio);
 try{
  var pr=audio.play();
  if(pr&&pr.then)pr.then(function(){setSpeaking(true);setMode('speaking');hideAudioError();},function(){
   /* harden unlock: resume the context inside the gesture chain and retry once */
   unlockAudio();
   var ctx=getSharedAudioContext(false);
   var retry=function(){try{var p2=audio.play();if(p2&&p2.then)p2.then(function(){setSpeaking(true);setMode('speaking');hideAudioError();},function(){failClip();});else if(p2&&p2.catch)p2.catch(failClip);}catch(e2){failClip();}};
   if(ctx&&ctx.state!=='running'&&ctx.resume)ctx.resume().then(retry,retry);else setTimeout(retry,120);
  });
  else if(pr&&pr.catch)pr.catch(failClip);
  setTimeout(function(){if(currentClip===audio&&state.speaking&&audio.paused&&audio.currentTime===0)failClip();},2500);
  driveMouthFromAnalyser(useAnalyser);
  return true;
 }catch(e){failClip();return false;}
}
var _stopSpeaking=stopSpeaking;
stopSpeaking=function(){stopClipOnly();_stopSpeaking();};
/* Wire clips into signature moments */
var _ynChips=ynChips;
ynChips=function(){_ynChips();playClip('hiring_ask');};
var _hireYes=hireYes;
hireYes=function(){_hireYes();playClip('hiring_yes');gesture('point',1100);gesture('celebrate',1500);};
var _greeted=false;
var _openChat=openChat;
openChat=function(focus){var first=!_greeted;_openChat(focus);if(first){_greeted=true;playClip('greeting');}};



/* ================= Generative background music ================= */
var Music=(function(){
 var ctx=null,master=null,delay=null,playing=false,muted=ls('atlas-music')==='off';
 var schedTimer=null,nextBarTime=0,barIdx=0,started=false,scheduledBars=0;
 var TARGET_GAIN=0.14,DUCK_GAIN=0.045;
 var CHORDS=[[146.83,220.00,293.66],[123.47,185.00,246.94],[98.00,146.83,196.00],[110.00,164.81,220.00]]; /* D Bm G A */
 var PENTA=[293.66,329.63,369.99,440.00,493.88,587.33,659.25];
 var BAR=3.75; /* ~64 BPM, 4/4 */
 function zonesCount(){try{return (JSON.parse(ls('atlas-zones')||'[]')||[]).length;}catch(e){return 0;}}
 function layer(){var z=zonesCount();return z>=6?2:(z>=3?1:0);}
 function ensureCtx(){
  if(ctx&&master)return true;
  ctx=getSharedAudioContext(true);if(!ctx)return false;
  try{
   master=ctx.createGain();master.gain.value=muted?0:TARGET_GAIN;
   var comp=ctx.createDynamicsCompressor();
   master.connect(comp);comp.connect(ctx.destination);
   delay=ctx.createDelay(1);delay.delayTime.value=.38;
   var fb=ctx.createGain();fb.gain.value=.34;
   var df=ctx.createBiquadFilter();df.type='lowpass';df.frequency.value=1800;
   var wet=ctx.createGain();wet.gain.value=.35;
   delay.connect(df);df.connect(fb);fb.connect(delay);delay.connect(wet);wet.connect(master);
   return true;
  }catch(e){return false;}
 }
 function pad(freq,t,dur,vol,type){
  var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();
  o.type=type||'triangle';o2.type='sine';o.frequency.value=freq;o2.frequency.value=freq*2.001;
  f.type='lowpass';f.frequency.value=state.zoneIdx===1?1400:900;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.35);g.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(f);o2.connect(f);f.connect(g);g.connect(master);g.connect(delay);
  o.start(t);o2.start(t);o.stop(t+dur+.1);o2.stop(t+dur+.1);
 }
 function pluck(freq,t,vol){
  var o=ctx.createOscillator(),g=ctx.createGain();
  o.type='triangle';o.frequency.value=freq;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);
  o.connect(g);g.connect(master);g.connect(delay);o.start(t);o.stop(t+1.2);
 }
 function bell(freq,t){
  var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();
  o.type='sine';o2.type='sine';o.frequency.value=freq;o2.frequency.value=freq*2.76;
  g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+2.4);
  o.connect(g);o2.connect(g);g.connect(master);g.connect(delay);o.start(t);o2.start(t);o.stop(t+2.5);o2.stop(t+2.5);
 }
 function scheduleBar(t,idx){
  scheduledBars++;
  var chord=CHORDS[idx%CHORDS.length],L=layer();
  chord.forEach(function(f){pad(f,t,BAR+.4,.16);});
  if(L>=1){
   var density=state.zoneIdx===1?.85:.55;
   for(var i=0;i<4;i++){if(Math.random()<density)pluck(PENTA[Math.floor(Math.random()*PENTA.length)],t+i*(BAR/4)+Math.random()*.15,.07);}
  }
  if(L>=2){
   pad(chord[0]*2,t,BAR+.4,.05,'sawtooth');
   if(Math.random()<.45)bell(PENTA[Math.floor(Math.random()*PENTA.length)]*2,t+Math.random()*BAR*.7);
  }
 }
 function scheduler(){
  while(nextBarTime<ctx.currentTime+.7){scheduleBar(nextBarTime,barIdx++);nextBarTime+=BAR;}
 }
 function start(){
  if(playing)return true;
  unlockAudio();
  if(!ensureCtx())return false;
  if(ctx.state==='suspended'){try{var pr=ctx.resume();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
  if(master)master.gain.linearRampToValueAtTime(muted?0:TARGET_GAIN,ctx.currentTime+.25);
  playing=true;started=true;nextBarTime=ctx.currentTime+.08;barIdx=0;
  schedTimer=setInterval(scheduler,250);scheduler();
  syncToggles();return true;
 }
 function stop(){playing=false;if(schedTimer){clearInterval(schedTimer);schedTimer=null;}if(master&&ctx)master.gain.linearRampToValueAtTime(0,ctx.currentTime+.2);syncToggles();}
 function setMuted(m){muted=m;ls('atlas-music',m?'off':'on');if(master&&ctx)master.gain.linearRampToValueAtTime(m?0:TARGET_GAIN,ctx.currentTime+.3);syncToggles();}
 function toggle(){unlockAudio(true);if(!started||muted){setMuted(false);start();}else{setMuted(true);stop();}syncToggles();}
 function resumeIntent(){if(!muted&&!reduced&&!playing)start();}
 function finaleChord(){if(!playing||!ctx)return;var t=ctx.currentTime+.05;[146.83,220,293.66,369.99,440].forEach(function(f){pad(f,t,5,.12);});bell(587.33,t+.3);}
 /* ducking while Shiv speaks/listens */
 setInterval(function(){if(!ctx||!master||!playing)return;var duck=(state.speaking||state.listening);var target=muted?0:(duck?DUCK_GAIN:TARGET_GAIN);if(Math.abs(master.gain.value-target)>.002)master.gain.linearRampToValueAtTime(target,ctx.currentTime+.25);},300);
 document.addEventListener('visibilitychange',function(){if(!ctx||!master)return;if(document.hidden){master.gain.linearRampToValueAtTime(0,ctx.currentTime+.15);}else if(playing&&!muted){unlockAudio();master.gain.linearRampToValueAtTime(TARGET_GAIN,ctx.currentTime+.25);}});
 window.addEventListener('offline',function(){if(master&&ctx)master.gain.linearRampToValueAtTime(0,ctx.currentTime+.15);});
 window.addEventListener('online',function(){if(playing&&!muted&&master&&ctx)master.gain.linearRampToValueAtTime(TARGET_GAIN,ctx.currentTime+.25);});
 /* toggles: header + near Shiv */
 var toggles=[];
 function makeToggle(){
  var b=el('button','shiv-music-toggle');b.type='button';
  var sv=document.createElementNS(SVGNS,'svg');sv.setAttribute('width','20');sv.setAttribute('height','20');sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('aria-hidden','true');
  var note=document.createElementNS(SVGNS,'path');note.setAttribute('d','M9 18.5a2.5 2.5 0 1 1-1.6-2.3V5l11-2v11.6a2.5 2.5 0 1 1-1.6-2.3V6.2L10 7.8v10.7z');note.setAttribute('fill','currentColor');sv.appendChild(note);
  [5,9,13].forEach(function(x,i){var r=document.createElementNS(SVGNS,'rect');r.setAttribute('x',x);r.setAttribute('y',14);r.setAttribute('width',2.2);r.setAttribute('height',6);r.setAttribute('class','eq eq'+i);r.setAttribute('fill','currentColor');sv.appendChild(r);});
  var slash=document.createElementNS(SVGNS,'path');slash.setAttribute('d','M4 4l16 16');slash.setAttribute('stroke','currentColor');slash.setAttribute('stroke-width','2');slash.setAttribute('class','slash');sv.appendChild(slash);
  b.appendChild(sv);toggles.push(b);
  b.addEventListener('click',function(){toggle();});
  return b;
 }
 function syncToggles(){
  toggles.forEach(function(b){
   b.setAttribute('aria-pressed',(!muted)?'true':'false');
   b.setAttribute('aria-label',t((!muted)?'ui.musicOn':'ui.musicOff'));
   b.title=t('ui.musicTitle');
   b.classList.toggle('playing',!!playing&&!muted);
   b.classList.toggle('intent',!muted);
   b.classList.toggle('muted',!!muted);
  });
 }
 var dockSlot=document.getElementById('dockMusicSlot');
 if(dockSlot){dockSlot.appendChild(makeToggle());}
 else{var navInner=document.querySelector('.nav-inner');if(navInner){var ht=makeToggle();var th=document.getElementById('themeToggle');if(th)navInner.insertBefore(ht,th);else navInner.appendChild(ht);}}
 var menuSlot=document.getElementById('dockMusicMenuSlot');
 if(menuSlot)menuSlot.appendChild(makeToggle());
 var st=makeToggle();st.classList.add('shiv-music-near');voiceBar.appendChild(st);
 syncToggles();
 /* start on Press Start interaction (not when reduced-motion) */
 var psEl=document.getElementById('pressStart');
 if(psEl){psEl.addEventListener('click',function(){if(!reduced&&!muted)start();});
  var psKey=function(){if(psEl&&!psEl.hidden){document.removeEventListener('keydown',psKey);if(!reduced&&!muted)start();}};
  document.addEventListener('keydown',psKey);}
 return{start:start,stop:stop,toggle:toggle,setMuted:setMuted,finaleChord:finaleChord,syncToggles:syncToggles,resumeIntent:resumeIntent,
  getState:function(){return{playing:playing,muted:muted,intent:!muted,layer:layer(),started:started,gain:master?master.gain.value:null,targetGain:TARGET_GAIN,scheduledBars:scheduledBars,ctxState:ctx?ctx.state:'none'};}};
})();


/* Test hooks (no user data exposed) */
window.Shiv={
 ask:ask,matchIntent:matchIntent,moveToZone:moveToZone,travelTo:travelTo,
 openChat:openChat,closeChat:closeChat,startListening:startListening,stopListening:stopListening,
 speak:speak,stopSpeaking:stopSpeaking,
 getState:function(){return{mode:state.mode,chatMode:state.chatMode,zoneIdx:state.zoneIdx,sectionIdx:roam.sectionIdx,lastDemo:state.lastDemo,voiceOn:state.voiceOn,listening:state.listening,speaking:state.speaking,lang:lang,mouthAmp:mouthAmp,webgl:webglStatus,roam:getRoamState(),audio:getAudioState(),perf:{fps:Math.round(perfState.fps),pixelRatio:1,lastRenderMs:0,rig:parts.modelStats?parts.modelStats.rig:'',master:parts.modelStats?parts.modelStats.master:'',states:parts.modelStats?parts.modelStats.states:[],fps:parts.modelStats?parts.modelStats.fps:0,source:parts.modelStats?parts.modelStats.source:''}};},
 setVoice:function(v){setMode2(v?'voice':'text',{explicit:true});},setMode:function(v){setMode2(v,{explicit:true});},
 _setLang:setLang,_t:t,playClip:playClip,CLIP_EN:CLIP_EN,music:Music,
 unlockAudio:unlockAudio,getAudioState:getAudioState,
 roam:{getState:getRoamState,anchors:function(idx){return collectAnchors(idx).map(function(a){return{mode:a.mode,label:a.label,section:a.section,tag:a.tag,feetDocY:a.feetDocY,visible:anchorVisible(a)};});},setSection:setSection,nudge:nudgeShiv,moveToPanelEdge:moveToPanelEdge,returnToAnchor:returnToAnchor,refreshGeometry:refreshGeometry,currentSection:currentSection,ledges:collectLedges,restingOverlap:restingOverlap,findLedgeBelow:findLedgeBelow},_buildModel:buildSpriteStage,_animate2D:animate,_setMouthAmp:function(v){mouthAmp=v;},_setMode:function(m){anim.pendingGesture=null;anim.modeUntil=0;state.mode=m;},_gesture:gesture,_gestureState:function(){return anim.gesture||null;},_charBBox:charBBox,_pose:function(){return{spriteState:spriteEngine?spriteEngine.getState():null,speaking:state.speaking,mode:state.mode,env:anim.env||0};},_three:function(){return three;},_engine:function(){return spriteEngine;},_spriteState:function(){return spriteEngine?spriteEngine.getState():null;},_parts:function(){return parts;},
 drag:{start:dragStart,move:dragMove,end:dragEnd,getState:function(){return{active:drag.active,moved:drag.moved,tx:drag.tx,ty:drag.ty};}},
 autoSpeak:{zone:autoSpeakZone,state:zoneAutoState,allowed:autoSpeakAllowed,setVoiceAuto:setVoiceAuto,getVoiceAuto:function(){return voiceAutoOn;},gateLevel:gateLevel,getMicLevel:function(){return micLevel;}},
};
/* ================= Hiring front desk ================= */
var hire={stage:'idle',data:{},asked:0,prompted:false,mock:false};
var SCREEN_STEPS=['name','company','role','location','budget','timeline'];
function hireSay(text,actions,meta){
 var msg=addMsg(text,'bot',actions||[],meta||null);
 if(state.voiceOn)speak(text);
 return msg;
}
function ynChips(){
 var row=el('div','shiv-actions');
 var y=el('button','shiv-act',t('act.yes'));y.type='button';y.setAttribute('data-i18n-label','act.yes');
 var n=el('button','shiv-act',t('act.no'));n.type='button';n.setAttribute('data-i18n-label','act.no');
 y.addEventListener('click',function(){hireYes();});
 n.addEventListener('click',function(){hireNo();});
 row.appendChild(y);row.appendChild(n);
 var m=addMsg(t('h.ask'),'bot',null,{key:'h.ask'});m.appendChild(row);scrollLog();
 hire._ynText=m.firstChild;
}
function promptHiring(){if(hire.prompted||hire.stage!=='idle')return;hire.prompted=true;hire.stage='asked';ynChips();gesture('present',1800);}
function hireYes(){
 hire.stage='offered';
 hireSay(t('h.yesOffer'),[
  {label:'act.screening',fn:'screening'},
  {label:'act.call',href:'tel:+918595843182'},
  {label:'act.whatsapp',href:WA},
  {label:'act.email',href:MAIL}
 ],{key:'h.yesOffer'});
}
function hireNo(){
 hire.stage='idle';
 hireSay(t('h.noClose'),[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.goZone',zone:'#projects'}],{key:'h.noClose'});
 gesture('present',1400); /* presenting the CV + projects offer */
}
function screeningPrompt(){
 var step=SCREEN_STEPS[hire.stepIdx];
 var key='h.s'+(hire.stepIdx+1);
 var text=t(key).replace('{name}',hire.data.name?', '+hire.data.name:'');
 var msg=hireSay(text,null,{key:key,vars:{name:hire.data.name?', '+hire.data.name:''}});
 hire._scrText=msg.firstChild;hire._scrKey=key;
 var row=el('div','shiv-actions');
 var sk=el('button','shiv-act',t('act.skip'));sk.type='button';sk.setAttribute('data-i18n-label','act.skip');
 sk.addEventListener('click',function(){screeningAnswer('',true);});
 row.appendChild(sk);msg.appendChild(row);scrollLog();
 gesture('listen',2400); /* Shiv listens while awaiting the screening answer */
}
function startScreening(){
 hire.stage='screening';hire.stepIdx=0;hire.data={};
 hireSay(t('h.fit'),null,{key:'h.fit'});
 screeningPrompt();
}
function screeningAnswer(text,skipped){
 var step=SCREEN_STEPS[hire.stepIdx];
 hire.data[step]=skipped?'':String(text||'').trim();
 hire.stepIdx++;
 if(hire.stepIdx<SCREEN_STEPS.length){screeningPrompt();return;}
 hire.stage='summary';
 finishScreening();
}
function summaryText(){
 var lines=[t('h.summaryHead')];
 SCREEN_STEPS.forEach(function(k){lines.push(t('h.'+k)+': '+(hire.data[k]||t('h.skipped')));});
 lines.push(t('h.summaryFoot'));
 return lines.join('\n');
}
function finishScreening(){
 var sum=summaryText();
 var msg=hireSay(t('h.summaryReady'),null,{key:'h.summaryReady'});
 var card=el('div','shiv-msg bot');
 var title=el('strong',null,t('h.summaryTitle'));card.appendChild(title);
 var pre=el('div','shiv-summary-pre');pre.textContent=sum;card.appendChild(pre);
 var nt=el('div','shiv-summary-note');nt.textContent=t('h.summaryNote');card.appendChild(nt);
 var row=el('div','shiv-actions');
 var wa=el('a','shiv-act',t('act.sendWa'));wa.setAttribute('data-i18n-label','act.sendWa');wa.target='_blank';wa.rel='noopener noreferrer';
 var ml=el('a','shiv-act',t('act.sendMail'));ml.setAttribute('data-i18n-label','act.sendMail');ml.target='_blank';ml.rel='noopener noreferrer';
 hire._summary={card:card,title:title,pre:pre,note:nt,wa:wa,ml:ml};
 refreshSummaryCard();
 wa.addEventListener('click',function(){celebrate();}); /* celebrate on send tap */
 ml.addEventListener('click',function(){celebrate();});
 row.appendChild(wa);row.appendChild(ml);card.appendChild(row);
 log.appendChild(card);scrollLog();
 hireSay(t('h.fit'),null,{key:'h.fit'});
 anim.pendingGesture=null;anim.modeUntil=0;setMode('idle'); /* screening wait over: end the listen pose so present starts now */
 gesture('present',1600); /* presenting the summary card */
}
function refreshSummaryCard(){
 if(!hire._summary)return;
 var sum=summaryText();
 hire._summary.title.textContent=t('h.summaryTitle');
 hire._summary.pre.textContent=sum;
 hire._summary.note.textContent=t('h.summaryNote');
 hire._summary.wa.href='https://wa.me/918595843182?text='+encodeURIComponent(sum);
 hire._summary.ml.href='mailto:suryanshthakurwk@gmail.com?subject='+encodeURIComponent('Screening chat summary — via Shiv')+'&body='+encodeURIComponent(sum);
}
/* Patch doAction for screening */
var _doAction=doAction;
doAction=function(a){if(a.fn==='screening'){startScreening();return;}_doAction(a);};
/* Route chat through hiring states + mock interview */
var _ask=ask;
ask=function(raw,fromChip){
 var q=String(raw||'').trim().slice(0,300);if(!q)return Promise.resolve(null);
 var qn=norm(q);
 if(hire.stage==='asked'){
  openChat(true);addMsg(q,'user');input.value='';
  if(/^(yes|yeah|yep|sure|はい|うん)/.test(qn)){hireYes();return Promise.resolve({intent:'hire.yes'});}
  if(/^(no|nope|not|いいえ|いえ)/.test(qn)){hireNo();return Promise.resolve({intent:'hire.no'});}
  hire.stage='idle';
 }
 if(hire.stage==='screening'){
  openChat(true);addMsg(q,'user');input.value='';
  if(/^(skip|pass|スキップ)/.test(qn)){screeningAnswer('',true);return Promise.resolve({intent:'hire.screening.skip'});}
  /* allow fit questions mid-screening without losing place */
  var m=matchIntent(q);
  var looksQuestion=/\?|\b(what|how|when|where|why|is|does|can|do)\b|教えて|ですか|ますか/.test(q.toLowerCase())||q.trim().split(/\s+/).length>=4;
  if(looksQuestion&&m.entry&&/^(availability|salary|location|workstyle|skills|why|experience|education|certifications)/.test(m.id)){
   return _ask(q,fromChip,{skipUserEcho:true}).then(function(r){screeningPrompt();return r;}); /* user msg already echoed above — dedupe */
  }
  screeningAnswer(q,false);
  return Promise.resolve({intent:'hire.screening'});
 }
 if(/interview suryansh|mock interview|interview him|面接して|模擬面接/.test(qn)||/interview/.test(qn)&&/mock|practice|telephonic|phone/.test(qn)){
  hire.mock=true;openChat(true);addMsg(q,'user');input.value='';
  hireSay(t('h.mockIntro'),null,{key:'h.mockIntro'});
  return Promise.resolve({intent:'hire.mock'});
 }
 if(hire.mock&&/^(stop|exit|end)( mock)?( interview)?$|面接を終了|模擬面接を終了/.test(qn)){hire.mock=false;openChat(true);addMsg(q,'user');input.value='';hireSay(t('a.thanks'),null,{key:'a.thanks'});return Promise.resolve({intent:'hire.mock.exit'});}
 if(/hiring|recruiting|hire him|hire suryansh|to hire|want to hire|looking to hire|job opportunity|job opening|vacancy|採用中|採用しています|採用したい|採用を検討/.test(qn)&&!/why hire/.test(qn)&&hire.stage==='idle'){
  openChat(true);addMsg(q,'user');input.value='';hire.prompted=false;promptHiring();
  return Promise.resolve({intent:'hire.ask'});
 }
 return _ask(q,fromChip).then(function(r){
  hire.asked++;
  if(hire.mock&&r&&r.answer){/* prefix handled below via re-render not needed; voice already spoke */}
  if(hire.asked>=3&&hire.stage==='idle'&&!hire.prompted)setTimeout(promptHiring,700);
  return r;
 });
};
/* Mock mode: prefix answers in first person */
var _answerFor=answerFor;
answerFor=function(m){var a=_answerFor(m);if(hire.mock&&a.text&&m.id!=='fallback')a.text=t('h.mockPrefix')+a.text;return a;};
/* Hiring chip */
CHIP_DEFS.splice(5,0,['chip.hiring','hiring']);
renderChips();
function refreshHireText(){
 if(hire._ynText&&hire.stage==='asked')hire._ynText.textContent=t('h.ask');
 if(hire._scrText&&hire.stage==='screening'&&hire._scrKey)hire._scrText.textContent=t(hire._scrKey).replace('{name}',hire.data.name?', '+hire.data.name:'');
 if(typeof refreshSummaryCard==='function')refreshSummaryCard();
}
/* expose for tests */
window.Shiv.hire=hire;window.Shiv.promptHiring=promptHiring;window.Shiv.startScreening=startScreening;window.Shiv.summaryText=summaryText;
window.Shiv.ask=ask;
})();
