/* Shiv — 3D companion, playable character & bilingual assistant for
   The Builder's Atlas. Self-contained: Three.js model built from
   primitives, procedural animation, rule-based chat with voice in/out.
   CSP-safe: no inline handlers/styles; all text rendered via textContent. */
(function(){
"use strict";
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var isMobile=function(){return window.innerWidth<=700;};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){return null;}}

/* ================= i18n ================= */
var DICT={
en:{
 'ui.name':'Shiv','ui.tagline':"Suryansh's virtual self",'ui.chat':'Chat with Shiv','ui.ask':'Ask me anything…','ui.send':'Send',
 'ui.tapToTalk':'Tap Shiv to talk',
 'ui.greet':"Hi! I'm Suryansh — well, Shiv, my virtual self. Ask me anything about my work!",
 'ui.greetSub':"I can talk about my projects, skills and experience — or walk you around the Atlas. Switch to Voice mode to hear me speak.",
 'ui.note':"I'm Shiv — my virtual self, scripted from my verified CV facts. For anything else, talk to the real me on email.",
 'ui.privacy':"Voice answers use my own recorded clips; the mic uses your browser's speech recognition only while you tap it. Shiv stores no audio.",
 'ui.voiceOn':'Voice: On','ui.voiceOff':'Voice: Off','ui.modeText':'Chat mode','ui.musicOn':'Background music on','ui.musicOff':'Background music off','ui.music':'Music','ui.modeVoice':'Voice mode','ui.modeHint':'Prefer talking? Switch to Voice mode.','ui.modeTextNote':'Chat mode: silent, typing only.','ui.voiceHint':'Voice mode is on — tap the mic to speak. Shiv answers in my own recorded voice; questions without a recording get a text answer.','ui.silentTip':'Tip: if you can\u2019t hear Shiv, check your device isn\u2019t on silent.','ui.voiceInputUnsupported':'Voice input isn\u2019t supported in this browser — type your question and Shiv will still answer out loud.','ui.voiceOutputUnsupported':'Spoken answers aren\u2019t available in this browser, so Shiv will reply in text.','ui.audioRetry':'Sound couldn\u2019t start in this browser. Tap retry to enable Shiv\u2019s voice.','ui.retry':'Retry sound','ui.musicTitle':'Background music','ui.mic':'Voice input','ui.listening':'Listening… speak now',
 'ui.micDenied':"I couldn't access the microphone — no problem, typing works just as well.",
 'ui.micUnsupported':"Voice input isn't supported in this browser — typing works just as well.",
 'ui.micError':"I didn't catch that. Try again, or type your question.",
 'ui.thinking':'Shiv is thinking…','ui.collapse':'Minimise Shiv','ui.close':'Hide Shiv','ui.reopen':'Shiv','ui.openChat':'Chat with Shiv',
 'ui.speaking':'Shiv is speaking…','ui.voiceAuto':'Shiv voice','ui.tapToHear':'Tap to hear Shiv','ui.askShiv':'Ask Shiv →','ui.expand':'Expand chat','ui.pageTitle':'Shiv AI — the Virtual Suryansh','ui.pageSub':"I'm Shiv — Suryansh's virtual self. Ask me anything.",'ui.backAtlas':'← Back to the Atlas','ui.dragHint':'Drag Shiv anywhere — tap him to chat',
 'ui.hintMove':'Use \u2190 \u2192 or tap a zone to move Shiv. Click Shiv to chat.',
 'ui.hintSwipe':'Tap a zone to send Shiv there. Tap Shiv to chat.',
 'ui.fallback':"I don't have that in my guidebook yet. Try one of these, or email the real me directly:",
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
 'a.who':"I'm Suryansh Thakur, a Delhi NCR-based technologist working where front-end development, AI automation, SEO/GEO and cybersecurity meet. By day I work as a Tech Support Executive at Kochar Tech in Gurugram (60%+ conversion in my first month, 100% CSAT); I also build WordPress websites as a self-employed developer. I hold a B.Tech in Computer Science (Cyber Security) from Lovely Professional University, 2026, CGPA 7.67/10.",
 'a.background':"My path: B.Tech CSE (Cyber Security) at LPU (2022–2026) with a front-end web and game development focus; three years leading sales and marketing at LPU's Division of Youth Capital; a year running marketing and the website at Vidyut Technology; self-employed WordPress/web and security development since November 2025; and Tech Support Executive at Kochar Tech since August 2026. That mix is why my projects span AI tools, SEO, social media, CRM and security.",
 'a.education':"I completed my B.Tech in Computer Science and Engineering (Cyber Security) at Lovely Professional University, Jalandhar — 2022 to 2026, CGPA 7.67/10. My interdisciplinary focus was front-end web and game development (coursework included Unity, Blender and Maya; my Atlas Runner demo rebuilds that training as browser 3D in Three.js). Before that: CBSE Class XII Science (2022, 70%) and Class X (2020, 70%) at Greenway Modern School, New Delhi.",
 'a.experience':"Four stops on my Route Log: Tech Support Executive at Kochar Tech, Gurugram (Aug 2026–present) — CRM data and cloud queries, 60%+ conversion, 100% CSAT. Self-employed WordPress/web and security developer (Nov 2025–present). Head of Sales & Marketing at LPU's Division of Youth Capital (Aug 2023–May 2026). Marketing & Website Manager at Vidyut Technology (Jun 2024–May 2025). Ask me about any one of them.",
 'a.kochar':"At Kochar Tech (Udyog Vihar, Gurugram) I work as a Tech Support Executive in the Tech Support (Phygital) team since August 2026, handling CRM-based data and cloud queries. My results: 60%+ conversion in my first month and a 100% CSAT score. My CRM dashboard and AI Support Copilot demos come straight from this work.",
 'a.selfemployed':"Since November 2025 I've run a self-employed practice building WordPress websites with security, speed, SEO and UX baked in — customised themes and plugins, events, forms and blogs. My ten Atlas workshops grew out of these experiments.",
 'a.youthcapital':"From August 2023 to May 2026 I was Head of Sales & Marketing at LPU's Division of Youth Capital — three years leading campaigns, outreach and a team. That's where my sales and marketing instincts (and my CRM/ROI demos) come from.",
 'a.vidyut':"At Vidyut Technology (June 2024–May 2025) I was Marketing & Website Manager — fresh content, SEO basics and a consistent online presence. My first taste of owning a web property end to end.",
 'a.projects':"I built ten live, working demos — every one runs in your browser with sample data: ECHO AI (task assistant), SEO+GEO Audit Toolkit, Phishing Awareness Trainer, Social Media Content Planner, CRM Sales Pipeline, AI Workflow Builder, Campaign ROI Planner, AI Support Copilot, the SOC Log Triage Console and Atlas Runner, a playable endless-runner game. Ask about any by name, or tap Workshops and I'll walk you there.",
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
 'a.skills.support':"My support & CRM skills: CRM-based technical support, cloud query handling, sales pipelines, follow-ups and CSAT-focused service — I hit 60%+ conversion and 100% CSAT at Kochar Tech.",
 'a.skills.marketing':"My marketing skills: social media planning, campaign ROI planning, sales leadership and outreach — I spent three years heading sales and marketing at LPU's Division of Youth Capital, plus a year at Vidyut Technology.",
 'a.certifications':"I hold seven certificates: Google Cybersecurity Professional Certificate (Jan 2026), HubSpot Introduction to Sales, Google Digital Garage (Digital Marketing), WordPress Certified Developer, NPTEL Social Networks, Coursera Data Structures & Algorithms, and CipherSchool C++ with DSA. The Library zone and certificates page list them all.",
 'a.availability':"I can join within 15 days — my notice period is 15 days or less, so I can start by early January 2027. I'm actively looking now.",
 'a.salary':"I'd rather discuss salary on a quick call, so we can align on the role, growth and the full package together. I'm flexible for the right opportunity — shall I connect you with the real me?",
 'a.location':"I'm based in Delhi NCR (Ghaziabad) and I'm looking for roles in Noida, Gurgaon or Delhi — on-site or hybrid. I'm happy to discuss the specifics of any role on a call.",
 'a.workstyle':"I prefer a five-day week; six days is acceptable. Night and rotational shifts are fine for me — support roles taught me that rhythm. I'm currently on a 15-day-or-less notice period.",
 'a.hiring':"Next steps are simple: download my CV, or message me on WhatsApp/email with the role. I reply fast — support work trains you that way — and I can interview promptly, then join within 15 days of an offer.",
 'a.interview':"I'm available for interviews now and I can join within 15 days of an offer. The fastest way to set one up is WhatsApp or email — buttons below.",
 'a.contact':"Fastest way to reach me: WhatsApp +91-8595843182 or email suryanshthakurwk@gmail.com. I'm also on LinkedIn (linkedin.com/in/suryanshthakur1811) and GitHub (github.com/beingcrazyasalways). I reply the same day.",
 'a.socials':"Connect with me everywhere: Instagram @_.suryanshthakur (professional / job-search) and @shivstaysilent (personal). LinkedIn: linkedin.com/in/suryanshthakur1811. GitHub: github.com/beingcrazyasalways (the Atlas + 10 demo repos). WhatsApp: +91 8595843182. Email: suryanshthakurwk@gmail.com. Portfolio: beingcrazyasalways.github.io/Suryansh-Portfolio. Tap any button below.",
 'chip.connect':'Connect','act.instagramPro':'Instagram (pro)','act.instagramPersonal':'Instagram (personal)','act.portfolio':'Portfolio',
 'a.cv':"Here are both my CVs — the English CV (resume.pdf) and the Japanese 履歴書 (resume-ja.pdf), each one page with all ten live demos linked. I also have tailored versions for SOC, front-end, marketing, support and WordPress roles; email me if you'd like a specific one.",
 'a.why':"Why me? Proof over promises: 60%+ conversion and 100% CSAT in customer-facing tech support, a Cyber Security degree (7.67 CGPA) plus Google's Cybersecurity Certificate, ten working demos you can click right now, and three years of sales/marketing leadership. I can build the page, explain the page, and stay calm when the page breaks at 2 a.m.",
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
 'a.roles':"I'm looking for front-end and web development, AI automation, SEO/GEO, social and campaign marketing, cybersecurity and technical support roles — in Noida, Gurgaon or Delhi, on-site or hybrid. Five-day weeks preferred (six acceptable), night and rotational shifts fine, and I can join within 15 days.",
 'a.achievements':"My proof points: 60%+ conversion and 100% CSAT in my first month at Kochar Tech; ten live products you can click right now, including a 3D runner game; the Google Cybersecurity Professional Certificate plus six more certificates; three years as Head of Sales & Marketing at LPU; a zonal debate championship; and this bilingual portfolio with an animated voice assistant — me, Shiv. Want the story behind any of them?",
 'a.personality':"I work patiently, clearly and fast — my rule is fewer assumptions, clearer words, faster paths to done. Debating taught me to listen first and pitch second, which serves me in support, sales and interviews alike. And I build: if proof is missing, I make the demo.",
 'a.startup':"Alongside my job search I'm building an AI automation and growth agency for small businesses in Delhi NCR with my co-founder Rudra Singh — he leads sales and clients, I own the tech stack: chatbots, automation, workflows and websites. We start with a sharp wedge (AI automation + growth systems) and validate with real clients first. It makes me a stronger hire, not a distracted one — I think like an owner.",
 'a.future':"My direction: grow into product-minded AI and front-end roles where support insight meets building. I learn continuously — certificates, demos, and shipping real things. Long term, I want to build products and automation that small businesses actually rely on.",
 'a.japanese':"This site speaks English and Japanese, with a full Japanese 履歴書 — I built it for Japanese recruiters. I speak English and Hindi fluently; the Japanese here is my site's second language, and my demos all switch too.",
 'a.whyShiv':"Shiv is my pet name — Suryansh is my full name. Same person! I'm my virtual self here so you can ask me anything, anytime — and the real me is one tap away on WhatsApp or email.",
 'a.virtual':"I'm Shiv — my virtual self, scripted from my verified CV facts. I answer as myself, in my own words, from my real record. Anything beyond my guidebook, the real me answers on email or WhatsApp — same day.",
 'a.workmode':"I'm based in Ghaziabad, Delhi NCR, and I'm looking at on-site or hybrid roles in Noida, Gurgaon or Delhi. Remote is something I'm open to discussing for the right role — let's talk specifics on a call.",
 'a.response':"I reply the same day on WhatsApp and email — support work trained me that way. Interviews: I'm available now, and I can join within 15 days of an offer.",
 'a.relocation':"I live in Ghaziabad and work across Delhi NCR — Noida, Gurgaon and Delhi are all home turf for me. My search is focused on NCR roles; for anything beyond that, let's discuss the specifics on a call.",
 'a.securityProjects':"My security builds: a phishing awareness campaign for a local business plus the trainer demo built from it; a ransomware simulation analysed with Wireshark and Sysinternals during my degree; and the SOC Log Triage Console demo — fictional alerts with transparent severity scoring that shows my L1 triage workflow. Honest scope: degree specialisation + Google Cybersecurity Certificate, not a specific SIEM product claim.",
 'a.tools':"My everyday tools: my code editor and Git/GitHub for building; WordPress for client sites; Nmap, Wireshark, Metasploit and Kali Linux for security; CRM systems from my Kochar Tech floor; Three.js for browser 3D like the runner game; and prompt-engineering workflows for AI automation. Ask about any category for depth.",
 'a.strengths':"My strengths: I convert and keep customers happy (60%+ conversion, 100% CSAT), I build proof instead of promises (ten live demos), I communicate clearly under pressure (debate champion, support floor), and I learn fast across tech and business. My growth edge: I'm early-career — which means hungry, coachable and shipping weekly.",
 'a.badge':"Badge unlocked! Nice exploring.",
 'act.cvEn':'CV (English)','act.cvJa':'履歴書（日本語）','chip.runner':'Play the game',
 'a.voiceHelp':"Use the Chat mode / Voice mode switch at the top of this panel. In Voice mode, tap the mic and speak — I answer in my own recorded voice where a recording exists, and in text where it doesn't yet. In Chat mode everything stays silent and typed.",
 "a.pitch60":"I'm Suryansh Thakur — a Delhi NCR technologist who builds proof. B.Tech in Cyber Security from LPU (2026), Tech Support Executive at Kochar Tech with 60%+ conversion and 100% CSAT, and a self-employed web developer. I've shipped ten live products you can click right now — AI tools, a CRM dashboard, a SOC triage console, even a 3D game. I can build the page, explain the page, and stay calm when it breaks. I'm looking for my next role in Noida, Gurgaon or Delhi, and I can join within 15 days.",
 "a.whyChange":"I'm proud of my Kochar Tech results — 60%+ conversion and 100% CSAT — but I want to grow toward building: front-end, AI automation and security work where my demos already point. Support taught me customers; now I want a role that uses both halves of me — the builder and the people person. That's the honest reason I'm looking.",
 "a.weakness":"Honestly? I'm early-career, so my production-scale depth is still growing — I haven't yet run systems serving millions. I close that gap the way I built this portfolio: small real projects, shipped weekly, with honest limits stated. My ten demos are my homework made public. I'm coachable, and I learn in the open.",
 "a.yearsExperience":"Let me total it honestly: three years leading sales and marketing at LPU's Division of Youth Capital (2023–2026), one year as Marketing & Website Manager at Vidyut Technology, self-employed web and security development since November 2025, and Tech Support Executive at Kochar Tech since August 2026 — alongside my B.Tech, completed in 2026. So I'm early-career in formal tech titles, but not a fresher to work, teams or customers.",
 "a.roleFitSoc":"For SOC L1, my fit is: a Cyber Security degree specialisation, the Google Cybersecurity Professional Certificate, hands-on Nmap, Wireshark, Metasploit and Kali Linux, log analysis and incident-response grounding — plus my SOC Log Triage Console demo, which shows my actual triage workflow: acknowledge, escalate, close, with transparent severity scoring. Honest scope: I bring L1 workflow and analysis skills, not a specific SIEM product claim — I'll learn your stack fast.",
 "a.roleFitFrontend":"For front-end: HTML5, CSS3 and JavaScript are my daily tools — this entire portfolio and all ten demos are hand-built vanilla code with responsive UI, no build step. ECHO AI, my B.Tech capstone, shows state, categorisation and planning logic; Atlas Runner shows Three.js 3D. I care about the unglamorous parts too: accessibility, performance and honest error states. Open any demo and inspect the code — it's all public.",
 "a.roleFitWordpress":"For WordPress: I've run a self-employed WordPress practice since November 2025 — building sites with security, speed, SEO and UX baked in, customising themes and plugins, handling forms, events and blogs. My SEO+GEO Audit Toolkit shows how I think about site quality. Honest scope: theme and plugin customisation is my proven lane; I'll be straight with you about anything beyond it and learn it fast.",
 "a.roleFitSupport":"Support is where my numbers live: Tech Support Executive at Kochar Tech handling CRM-based data and cloud queries, 60%+ conversion in my first month and 100% CSAT. My AI Support Copilot and CRM Pipeline demos are modelled directly on that floor — intent detection, escalation flags, follow-up discipline. I stay calm, explain clearly, and close the loop. Night and rotational shifts are fine.",
 "a.roleFitSales":"For sales and business development: three years as Head of Sales & Marketing at LPU's Division of Youth Capital, a year running marketing and the website at Vidyut Technology, and 60%+ conversion on the Kochar support floor. I built a CRM pipeline dashboard and a campaign ROI planner from that experience. I listen first, pitch second — debating trained me — and I follow up until it closes.",
 "a.toolReact":"Straight answer: react, Next.js and Node.js aren't in my proven toolkit yet — I won't pretend otherwise. What I prove daily is vanilla JavaScript: state, DOM, storage and game loops across ten live products, all public on GitHub. Frameworks are syntax on top of those fundamentals, and I'm actively building toward them. Judge me on the working code first.",
 "a.toolElementor":"Honest answer: elementor and WooCommerce aren't tools I've shipped client work in, so I won't claim them. My proven WordPress lane is theme and plugin customisation with security, speed and SEO — real sites since November 2025. Page builders are quick to pick up with that base, and I'll tell you exactly where I stand in our first call.",
 "a.toolSiem":"Honest scope: not a specific SIEM product I've operated in production (like wazuh or splunk) — I won't claim I have. What I bring is the L1 workflow underneath the tools — log analysis, severity triage, escalation judgement — demonstrated in my SOC Log Triage Console, plus Nmap, Wireshark and incident-response grounding from my Cyber Security degree. Give me your stack and I'll be productive on the workflow from week one.",
 "a.toolCloud":"Straight with you: AWS, Docker and production databases aren't in my proven toolkit yet. My proven ground is front-end and WordPress builds, CRM-based support and cloud *queries* on the Kochar floor, security tooling, and shipping browser products end to end. I learn fast and in public — but I'd rather you hire me for what's proven today.",
 "a.japaneseAbility":"Honest answer: I speak English and Hindi fluently; Japanese is not yet a language I converse in, and I hold no JLPT level. What I did do is build this entire site and my 履歴書 in Japanese for Japanese recruiters — every demo switches too. I'm keen to work with Japanese teams in English while I keep learning the language. The Japanese CV is one tap below.",
 "a.currentSalary":"I'd rather align on my current package and expectations together on a quick call, alongside the role and growth on offer — numbers without context mislead both sides. What I can promise: I'm flexible for the right opportunity and I'll be straightforward once we talk. Shall I connect you with the real me?",
 "a.salaryRange":"Here's a fair way to handle it: share your budget range for the role, and I'll confirm honestly on a quick call whether we align — no games, no wasted rounds. I'm flexible for the right role and growth, and I can join within 15 days, which keeps your timeline short too.",
 "a.offersInHand":"I'm actively interviewing, and my focus is finding the right fit rather than collecting offers. The practical point for you: I can interview promptly and join within 15 days of an offer, so if we align, we can move fast. Let's talk about your role specifically.",
 "a.commute":"I live in Ghaziabad and already work across Delhi NCR — my current role is in Gurugram's Udyog Vihar, so the Noida–Gurgaon–Delhi triangle is my daily turf. Daily on-site commute to any of the three works for me.",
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
 'ui.tapToTalk':'シヴをタップして話そう',
 'ui.greet':'こんにちは！スーリヤンシュです——シヴ、私のバーチャルな分身です。私の仕事について何でも聞いてください！',
 'ui.greetSub':'プロジェクト、スキル、職務経験についてお答えできます。アトラスの案内もお任せください。音声モードに切り替えると、私の声でお話しします。',
 'ui.note':"私はシヴ、私のバーチャルな分身で、確認済みのCV情報に基づいて作られています。その他のご質問はメールでどうぞ。",
 'ui.privacy':"音声回答は私自身の録音クリップを使用します。マイクはタップ中のみブラウザの音声認識を使います。シヴは音声を保存しません。",
 'ui.voiceOn':'音声：オン','ui.voiceOff':'音声：オフ','ui.modeText':'チャットモード','ui.musicOn':'BGM オン','ui.musicOff':'BGM オフ','ui.music':'音楽','ui.modeVoice':'音声モード','ui.modeHint':'話す方がお好みですか？音声モードに切り替えてください。','ui.modeTextNote':'チャットモード：無音、入力のみです。','ui.voiceHint':'音声モードがオンです。マイクをタップして話してください。日本語では現在テキストでお答えします（日本語の音声は準備中です）。','ui.silentTip':'ヒント：シヴの声が聞こえない場合は、端末が消音になっていないか確認してください。','ui.voiceInputUnsupported':'このブラウザでは音声入力に対応していません。質問を入力してください。テキストでお答えします。','ui.voiceOutputUnsupported':'このブラウザでは音声での回答に対応していないため、シヴはテキストでお答えします。','ui.audioRetry':'このブラウザで音声を開始できませんでした。再試行をタップしてシヴの声を有効にしてください。','ui.retry':'音声を再試行','ui.musicTitle':'BGM','ui.mic':'音声入力','ui.listening':'聞き取り中…話してください',
 'ui.micDenied':'マイクにアクセスできませんでした。入力でのご質問でも問題ありません。',
 'ui.micUnsupported':'このブラウザでは音声入力に対応していません。入力でのご質問でも問題ありません。',
 'ui.micError':'うまく聞き取れませんでした。もう一度お試しいただくか、入力でご質問ください。',
 'ui.thinking':'シヴが考え中…','ui.collapse':'シヴを小さくする','ui.close':'シヴを隠す','ui.reopen':'シヴ','ui.openChat':'シヴと話す',
 'ui.speaking':'シヴが話しています…','ui.voiceAuto':'シヴの声','ui.tapToHear':'タップしてシヴの声を聞く','ui.askShiv':'シヴに聞く →','ui.expand':'チャットを広げる','ui.pageTitle':'Shiv AI — バーチャル・スーリヤンシュ','ui.pageSub':'スーリヤンシュについて何でも聞いてください','ui.backAtlas':'← アトラスへ戻る','ui.dragHint':'シヴはドラッグで移動できます。タップで会話',
 'ui.hintMove':'\u2190 \u2192 キー、またはゾーンをタップしてシヴを移動できます。シヴをクリックすると会話できます。',
 'ui.hintSwipe':'ゾーンをタップするとシヴが移動します。シヴをタップすると会話できます。',
 'ui.fallback':'その情報はガイドブックにありません。こちらをお試しいただくか、スーリヤンシュへ直接メールしてください：',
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
 'a.who':'私はスーリヤンシュ・タークル、デリーNCRを拠点にフロントエンド開発、AI自動化、SEO/GEO、サイバーセキュリティの交わる領域で活動するテクノロジストです。日中はグルグラムのKochar Techでテクニカルサポートを担当し（初月コンバージョン率60%以上、CSAT 100%）、WordPressウェブサイトの制作も自営で行っています。Lovely Professional Universityでコンピュータサイエンス（サイバーセキュリティ）の学士号を2026年に取得し、CGPAは7.67/10です。',
 'a.background':'経歴：LPUでコンピュータサイエンス（サイバーセキュリティ）の学士号（2022〜2026年、フロントエンドウェブとゲーム開発を重点分野として履修）。LPUのDivision of Youth Capitalで3年間営業・マーケティングを率い、Vidyut Technologyで1年間マーケティングとウェブサイトを担当。2025年11月からは自営でWordPress／ウェブ・セキュリティ開発を行い、2026年8月からはKochar Techでテクニカルサポート担当を務めています。この多様な経験が、AIツール、SEO、SNS、CRM、セキュリティにわたるプロジェクトにつながっています。',
 'a.education':"Lovely Professional University（ジャランダル）でコンピュータサイエンス（サイバーセキュリティ）の学士号を2022〜2026年に取得し、CGPAは7.67/10です。重点分野はフロントエンドウェブ開発とゲーム開発です（履修内容にはUnity、Blender、Mayaを含み、Atlas Runnerデモはその学びを活かしたThree.js製ブラウザ3Dです）。それ以前は、ニューデリーのGreenway Modern SchoolでCBSE第12学年・理系（2022年、70%）と第10学年（2020年、70%）を修了しています。",
 'a.experience':'ルート・ログの4つの停留所：Kochar Tech（グルグラム）のテクニカルサポート担当（2026年8月〜現在）——CRMデータとクラウドに関する問い合わせ対応、コンバージョン率60%以上、CSAT 100%。自営のWordPress／ウェブ・セキュリティ開発者（2025年11月〜現在）。LPUのDivision of Youth Capitalで営業・マーケティング責任者（2023年8月〜2026年5月）。Vidyut Technologyでマーケティング・ウェブサイト担当（2024年6月〜2025年5月）。どれについても聞いてください。',
 'a.kochar':'Kochar Tech（グルグラム、Udyog Vihar）では2026年8月からテクニカルサポート（Phygital）チームでテクニカルサポート担当を務め、CRMベースのデータとクラウドに関する問い合わせに対応しています。実績は初月コンバージョン率60%以上、CSAT 100%です。CRMダッシュボードとAIサポートコパイロットのデモはこの実務から生まれました。',
 'a.selfemployed':'2025年11月からは自営で、セキュリティ、速度、SEO、UXを組み込んだWordPressウェブサイトを制作しています。テーマやプラグインのカスタマイズ、イベント、フォーム、ブログに対応します。10のアトラス・ワークショップはこれらの実験から生まれました。',
 'a.youthcapital':'2023年8月から2026年5月まで、LPUの学生団体Division of Youth Capitalで営業・マーケティング責任者を務め、3年間キャンペーン、アウトリーチ、チーム運営を率いました。営業とマーケティングの感覚（そしてCRM／ROIデモの原点）はここで培われました。',
 'a.vidyut':'Vidyut Technology（2024年6月〜2025年5月）ではマーケティング・ウェブサイト担当として、コンテンツ更新、SEOの基礎、オンラインでの一貫した発信を担いました。ウェブ資産を最初から最後まで任された初めての経験です。',
 'a.projects':'10の実際に動作するデモがあります。すべてブラウザ内でサンプルデータを使って動きます：ECHO AI（タスクアシスタント）、SEO+GEO監査ツールキット、フィッシング対策トレーナー、SNSコンテンツプランナー、CRM営業パイプライン、AIワークフロービルダー、キャンペーンROIプランナー、AIサポートコパイロット、SOCログトリアージコンソール、そしてプレイ可能なエンドレスランナーゲーム「Atlas Runner」です。名前で聞いていただくか、ワークショップへご案内します。',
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
 'a.skills.support':'サポート＆CRM：CRMベースのテクニカルサポート、クラウド問い合わせ対応、営業パイプライン、フォローアップ、CSAT重視のサービス。Kochar Techでコンバージョン率60%以上、CSAT 100%を達成しています。',
 'a.skills.marketing':'マーケティング：SNS企画、キャンペーンROI企画、営業リーダーシップ、アウトリーチ。LPUのDivision of Youth Capitalで3年間営業・マーケティングを率い、Vidyut Technologyでも1年担当しました。',
 'a.certifications':'資格は7つあります：Googleサイバーセキュリティ専門資格（2026年1月）、HubSpot Introduction to Sales、Google Digital Garage（デジタルマーケティング）、WordPress Certified Developer、NPTEL Social Networks、Coursera Data Structures & Algorithms、CipherSchool C++ with DSA。図書室ゾーンと資格ページにすべて掲載されています。',
 'a.availability':'15日以内に入社可能です。退職通知期間は15日以内で、2027年1月初旬から勤務を開始できます。現在積極的に職を探しています。',
 'a.salary':'給与については、短い電話で職種や成長機会、全体のパッケージを一緒にすり合わせるのが一番だと思います。良い機会であれば柔軟に対応します。本物の私におつなぎしましょうか？',
 'a.location':'私はデリーNCR（ガーズィヤーバード）を拠点に、ノイダ、グルグラム、デリーの職を探しています。出社またはハイブリッド勤務に対応します。詳しくは電話でご相談ください。',
 'a.workstyle':'週5日勤務が希望ですが、週6日も可能です。夜勤やローテーション勤務も問題ありません。現在、15日以内の退職通知期間中です。',
 'a.hiring':'次のステップは簡単です。CVをダウンロードいただくか、WhatsAppやメールで職種をお知らせください。サポート業務で鍛えられているため返信は早く、オファーから15日以内に入社できます。',
 'a.interview':'現在面接に対応可能で、オファーから15日以内に入社できます。面接設定の最速の方法はWhatsAppまたはメールです。下のボタンからどうぞ。',
 'a.contact':'最速の連絡方法はWhatsApp（+91-8595843182）またはメール（suryanshthakurwk@gmail.com）です。LinkedIn（linkedin.com/in/suryanshthakur1811）とGitHub（github.com/beingcrazyasalways）でもご覧いただけます。',
 'a.socials':"私とつながりましょう。Instagramは仕事用が @_.suryanshthakur、個人用が @shivstaysilent です。LinkedIn：linkedin.com/in/suryanshthakur1811。GitHub：github.com/beingcrazyasalways（アトラスと10のデモリポジトリ）。WhatsApp：+91 8595843182。メール：suryanshthakurwk@gmail.com。ポートフォリオ：beingcrazyasalways.github.io/Suryansh-Portfolio。下のボタンをタップしてください。",
 'chip.connect':'つながる','act.instagramPro':'Instagram（仕事用）','act.instagramPersonal':'Instagram（個人用）','act.portfolio':'ポートフォリオ',
 'a.cv':'CVは2種類あります。英語版CV（resume.pdf）と日本語の履歴書（resume-ja.pdf）で、いずれも1ページに10のライブデモへのリンクが含まれています。SOC、フロントエンド、マーケティング、サポート、WordPress向けの調整版もありますので、必要な場合はメールでお知らせください。',
 'a.why':'私を採用する理由は、約束ではなく実績です。顧客対応のテクニカルサポートでコンバージョン率60%以上とCSAT 100%、サイバーセキュリティの学位（CGPA 7.67）とGoogleのサイバーセキュリティ資格、今すぐクリックできる10の動作するデモ、そして3年間の営業・マーケティングのリーダーシップ経験があります。ページを作り、ページを説明し、午前2時にページが壊れても冷静に対応できます。',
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
 'a.roles':'希望職種は、フロントエンド／ウェブ開発、AI自動化、SEO/GEO、SNS・キャンペーンマーケティング、サイバーセキュリティ、テクニカルサポートです。勤務地はノイダ、グルグラム、デリーで、出社またはハイブリッド勤務に対応します。週5日勤務が希望ですが週6日も可能で、夜勤やローテーション勤務も問題ありません。15日以内に入社可能です。',
 'a.achievements':"私の実績です：Kochar Techで初月にコンバージョン率60%以上とCSAT 100%。今すぐクリックできる10のライブ製品（3Dランナーゲーム含む）。Googleサイバーセキュリティ資格ほか6つの資格。LPUで3年間の営業・マーケティング責任者。ゾーン・ディベート優勝。そしてアニメーション音声アシスタント付きのこのバイリンガル・ポートフォリオです。どれか詳しく聞きますか？",
 'a.personality':'私は丁寧に、明確に、速く働きます。私の原則は「仮定を減らし、言葉を明確にし、完了への道を速く」です。ディベートで学んだ「まず聞き、次に提案する」姿勢が、サポートでも営業でも面接でも役立っています。そして、証拠が足りなければデモを作ります。',
 'a.startup':'就職活動と並行して、共同創業者のRudra SinghとデリーNCRの中小企業向けAI自動化・成長支援エージェンシーを構築しています。彼が営業とクライアントを担当し、私がチャットボット、自動化、ワークフロー、ウェブサイトなど技術全般を担当します。まずはAI自動化と成長システムという鋭い切り口から、実クライアントで検証します。オーナー視点で考える分、採用する価値も高まります。',
 'a.future':'私の方向性は、サポートの知見と開発が交わるプロダクト志向のAI・フロントエンド職へ成長することです。資格取得、デモ制作、実物のリリースを通じて学び続けています。長期的には、中小企業が本当に頼れるプロダクトと自動化を作りたいです。',
 'a.japanese':'このサイトは英語と日本語に対応し、日本語の履歴書も用意しています。日本の採用担当者向けに作りました。私は英語とヒンディー語が流暢で、日本語はこのサイトの第二言語です。デモもすべて切り替わります。',
 'a.whyShiv':"シヴは私の愛称で、スーリヤンシュが本名です。同じ人物です！私は私のバーチャルな分身としてここにいるので、いつでも何でも聞いてください。本物の私はWhatsAppやメールでワンタップです。",
 'a.virtual':"私はシヴ、私のバーチャルな分身で、確認済みのCV情報に基づいて作られています。私自身の言葉で、実績に基づいてお答えします。ガイドブックにないことは、本物の私がメールやWhatsAppで当日中に答えます。",
 'a.workmode':'私はガーズィヤーバード（デリーNCR）在住で、ノイダ、グルグラム、デリーの出社またはハイブリッド職を探しています。リモートについては、良い職であれば相談可能です。詳しくは電話で話しましょう。',
 'a.response':'WhatsAppとメールには当日中に返信します。サポートの仕事で身についた習慣です。面接は現在対応可能で、オファーから15日以内に入社できます。',
 'a.relocation':'私はガーズィヤーバードに住み、デリーNCR全域で働けます。ノイダ、グルグラム、デリーは私の地元です。職探しはNCRに集中しています。それ以外については電話で詳しく話しましょう。',
 'a.securityProjects':'私のセキュリティ制作物です：地元企業向けフィッシング対策キャンペーンと、そこから作ったトレーナーデモ。学位課程でWiresharkとSysinternalsを使って分析したランサムウェア・シミュレーション。そしてSOCログトリアージ・コンソールのデモ——透明な深刻度スコアリング付きの架空アラートで、私のL1トリアージ手順を示します。正直な範囲として、学位の専門分野とGoogleサイバーセキュリティ資格に基づくもので、特定のSIEM製品の経験を主張するものではありません。',
 'a.tools':"私の日常ツールです：開発にはコードエディタとGit/GitHub。クライアントサイトにはWordPress。セキュリティにはNmap、Wireshark、Metasploit、Kali Linux。Kochar Techの現場で使うCRMシステム。ランナーゲームのようなブラウザ3DにはThree.js。AI自動化にはプロンプトエンジニアリングのワークフローです。カテゴリごとに詳しく聞いてください。",
 'a.strengths':'私の強みです：顧客を獲得し満足させる力（コンバージョン率60%以上、CSAT 100%）。約束ではなく証拠を作る力（10のライブデモ）。プレッシャーの中でも明確に伝える力（ディベート優勝、サポート現場）。技術とビジネスの両面で速く学ぶ力。成長の余地は、キャリア初期であること——つまり意欲的で、学びやすく、毎週リリースしています。',
 'a.badge':'バッジ解除！探索ありがとうございます。',
 'act.cvEn':'CV（英語）','act.cvJa':'履歴書（日本語）','chip.runner':'ゲームで遊ぶ',
 'a.voiceHelp':"このパネル上部のチャットモード／音声モード切替をご利用ください。音声モードではマイクをタップして話すと、録音がある質問には私自身の声で、まだない質問にはテキストでお答えします。チャットモードでは無音で入力のみです。",
 "a.pitch60":"私はスーリヤンシュ・タークルです。証拠を作ることで示す、デリーNCRのテクノロジストです。LPUでサイバーセキュリティの学士号（2026年）を取得し、Kochar Techでテクニカルサポートを担当（コンバージョン率60%以上、CSAT 100%）、自営のウェブ開発者でもあります。今すぐクリックできる10のライブ製品——AIツール、CRMダッシュボード、SOCトリアージコンソール、3Dゲームまで——をリリースしています。ページを作り、説明し、壊れても冷静に対応できます。ノイダ、グルグラム、デリーで次の職を探しており、15日以内に入社可能です。",
 "a.whyChange":"Kochar Techでの実績（コンバージョン率60%以上、CSAT 100%）には誇りを持っていますが、次は「作る」方向——フロントエンド、AI自動化、セキュリティ——へ成長したいのです。サポートで顧客対応を学びました。今は、作り手としての私と人と関わる私の両方を活かせる職を求めています。それが転職を考える正直な理由です。",
 "a.weakness":"正直にお答えします。私はキャリア初期のため、大規模システムの運用経験はまだ成長中です。その差は、このポートフォリオを作ったのと同じ方法で埋めています。小さな実物を毎週リリースし、限界を正直に示すことです。10のデモは私の宿題を公開したものです。学びやすく、オープンに学びます。",
 "a.yearsExperience":"正直に合計します。LPUのDivision of Youth Capitalで営業・マーケティング責任者を3年間（2023〜2026年）、Vidyut Technologyでマーケティング・ウェブサイト担当を1年間、2025年11月から自営でウェブ・セキュリティ開発、2026年8月からKochar Techでテクニカルサポートを担当しています。学士号は2026年に取得しました。正式な技術職の肩書きは初期段階ですが、仕事・チーム・顧客対応の経験は十分にあります。",
 "a.roleFitSoc":"SOC L1への適合です。サイバーセキュリティ専攻の学位、Googleサイバーセキュリティ資格、Nmap・Wireshark・Metasploit・Kali Linuxの実務、ログ分析とインシデント対応の基礎があります。さらにSOCログトリアージコンソールのデモで、確認済み→エスカレーション→クローズという実際のトリアージ手順を、透明な深刻度スコアリング付きで示しています。正直な範囲として、特定のSIEM製品ではなくL1のワークフローと分析力を提供します。御社のスタックは速く習得します。",
 "a.roleFitFrontend":"フロントエンドへの適合です。HTML5、CSS3、JavaScriptが日常のツールで、このポートフォリオ全体と10のデモはすべて手作りのバニラコード、レスポンシブUI、ビルド工程なしです。卒業制作のECHO AIは状態管理と計画ロジックを、Atlas RunnerはThree.jsの3Dを示します。アクセシビリティやパフォーマンスなど地味な部分も大切にします。どのデモもコードは公開されています。",
 "a.roleFitWordpress":"WordPressへの適合です。2025年11月から自営でWordPress制作を行い、セキュリティ・速度・SEO・UXを組み込んだサイトを、テーマやプラグインのカスタマイズ、フォーム、イベント、ブログまで対応しています。SEO+GEO監査ツールキットはサイト品質への考え方を示します。正直な範囲として、テーマ／プラグインのカスタマイズが証明済みの領域です。それ以外は最初の電話で正直にお伝えします。",
 "a.roleFitSupport":"サポートは私の数字が生きる場所です。Kochar TechでCRMベースのデータ・クラウド問い合わせを担当し、初月コンバージョン率60%以上、CSAT 100%を達成しています。AIサポートコパイロットとCRMパイプラインのデモはその現場から生まれました。冷静に、明確に説明し、最後までフォローします。夜勤やローテーション勤務も可能です。",
 "a.roleFitSales":"営業・事業開発への適合です。LPUのDivision of Youth Capitalで営業・マーケティング責任者を3年間、Vidyut Technologyでマーケティングとウェブサイトを1年間担当し、Kocharのサポート現場でもコンバージョン率60%以上を達成しています。その経験からCRMパイプラインダッシュボードとキャンペーンROIプランナーを作りました。まず聞き、次に提案し、決まるまでフォローします。",
 "a.toolReact":"正直にお答えします。react、Next.js、Node.jsはまだ証明済みのツールではありません。ふりはしません。毎日証明しているのはバニラJavaScriptです。10のライブ製品にわたる状態管理、DOM、ストレージ、ゲームループで、すべてGitHubに公開されています。フレームワークはその基礎の上の構文であり、現在習得に向けて取り組んでいます。まず動作するコードで評価してください。",
 "a.toolElementor":"正直にお答えします。elementorとWooCommerceはクライアント案件で使ったことがないため、主張しません。証明済みのWordPress領域は、セキュリティ・速度・SEOを備えたテーマ／プラグインのカスタマイズで、2025年11月から実サイトを制作しています。ページビルダーはその基礎があれば速く習得できます。最初の電話で正確な状況をお伝えします。",
 "a.toolSiem":"正直な範囲です。特定のSIEM製品ではなく、wazuhやsplunkのような本番ツールを運用した経験はなく、あるとは主張しません。提供できるのは、その下にあるL1のワークフロー——ログ分析、深刻度トリアージ、エスカレーション判断——で、SOCログトリアージコンソールで示しています。サイバーセキュリティの学位によるNmap、Wireshark、インシデント対応の基礎もあります。御社のスタックをいただければ、ワークフローは初週から役立ちます。",
 "a.toolCloud":"正直にお答えします。AWS、Docker、本番データベースはまだ証明済みのツールではありません。証明済みの領域はフロントエンドとWordPress制作、CRMベースのサポートとKochar現場でのクラウド問い合わせ対応、セキュリティツール、そしてブラウザ製品を最初から最後までリリースすることです。速く学びますが、今日証明できることで採用していただくのが一番だと思います。",
 "a.japaneseAbility":"正直にお答えします。私は英語とヒンディー語を流暢に話します。日本語はまだ会話できる言語ではなく、JLPTの級も保持していません。私が行ったのは、日本の採用担当者向けにこのサイト全体と履歴書を日本語で作ることです。デモもすべて切り替わります。言語を学びながら、英語で日本のチームと働くことに意欲的です。日本語の履歴書は下のボタンからどうぞ。",
 "a.currentSalary":"現在のパッケージと希望については、職種や成長機会と合わせて短い電話ですり合わせるのが一番だと思います。文脈のない数字は双方を誤解させます。良い機会であれば柔軟に対応し、話し合いの場では率直にお伝えします。本物の私におつなぎしましょうか？",
 "a.salaryRange":"公平な進め方をご提案します。職種の予算範囲を教えていただければ、合致するかどうかを短い電話で正直に確認します。駆け引きも無駄な選考もありません。良い職と成長機会であれば柔軟に対応し、15日以内に入社できるため、御社のスケジュールも短くできます。",
 "a.offersInHand":"現在積極的に面接を受けており、オファーを集めることより、合う職を見つけることに集中しています。実務的な点として、面接にはすぐ対応でき、オファーから15日以内に入社できます。合致すれば速く進められます。御社の職種について具体的に話しましょう。",
 "a.commute":"私はガーズィヤーバードに住み、デリーNCR全域で働いています。現在の職場はグルグラムのUdyog Viharで、ノイダ・グルグラム・デリーは日常の行動範囲です。いずれへの毎日の出社も問題ありません。",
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
var KB=[
{id:"pitch60",p:["tell me about yourself","introduce yourself","your introduction","60 second","elevator pitch","自己紹介してください","自己紹介を","あなたのことを教えて"],a:"a.pitch60",act:[{label:"act.cv",href:"resume.pdf",dl:1},{label:"act.whatsapp",href:WA}],follow:[{label:"chip.projects",q:"show me projects"},{label:"chip.why",q:"why hire suryansh"}],gesture:"wave"},
{id:"whyChange",p:["why are you leaving","why leave","why change","why are you looking","reason for change","why switch","転職理由","なぜ転職","退職理由"],a:"a.whyChange",act:[{label:"act.whatsapp",href:WA}],follow:[{label:"chip.why",q:"why hire suryansh"}],gesture:"thinking"},
{id:"weakness",p:["weakness","weak point","area of improvement","improve yourself","shortcoming","弱み","改善点","短所"],a:"a.weakness",follow:[{label:"chip.why",q:"why hire suryansh"}],gesture:"thinking"},
{id:"yearsExperience",p:["years of experience","how many years","total experience","fresher","experienced","経験年数","何年の経験","新卒"],a:"a.yearsExperience",act:[{label:"act.cv",href:"resume.pdf",dl:1}],gesture:"counting"},
{id:"roleFit.soc",p:["fit for soc","soc analyst","soc l1","security analyst role","soc role","socアナリスト","セキュリティアナリスト"],a:"a.roleFitSoc",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/soc-log-triage/"},{label:"act.whatsapp",href:WA}],follow:[{label:"chip.soc",q:"what is the soc demo"}],gesture:"point"},
{id:"roleFit.frontend",p:["fit for frontend","front-end role","web developer role","ui developer","frontend developer","フロントエンド職","ウェブ開発職"],a:"a.roleFitFrontend",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/echo-ai-assistant/"},{label:"act.github",href:GH}],follow:[{label:"chip.projects",q:"show me projects"}],gesture:"point"},
{id:"roleFit.wordpress",p:["fit for wordpress","wordpress role","wordpress developer job","wordpress職","wordpress開発者"],a:"a.roleFitWordpress",act:[{label:"act.whatsapp",href:WA}],gesture:"point"},
{id:"roleFit.support",p:["fit for support","tech support role","technical support job","support executive role","サポート職","テクニカルサポート職"],a:"a.roleFitSupport",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/ai-support-copilot/"},{label:"act.whatsapp",href:WA}],gesture:"thumbs-up"},
{id:"roleFit.sales",p:["fit for sales","bda role","business development","sales role","marketing role","営業職","マーケティング職"],a:"a.roleFitSales",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/crm-pipeline-dashboard/"},{label:"act.whatsapp",href:WA}],gesture:"counting"},
{id:"toolBoundary.react",p:["react","next.js","nextjs","node.js","nodejs","angular","vue","reactは","react経験"],a:"a.toolReact",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/echo-ai-assistant/"}],gesture:"shrug"},
{id:"toolBoundary.elementor",p:["elementor","woocommerce","shopify","elementorは","woocommerceは"],a:"a.toolElementor",act:[{label:"act.whatsapp",href:WA}],gesture:"shrug"},
{id:"toolBoundary.siem",p:["siem","wazuh","splunk","qradar","sentinel","siem経験","siemは"],a:"a.toolSiem",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/soc-log-triage/"}],follow:[{label:"chip.soc",q:"what is the soc demo"}],gesture:"thinking"},
{id:"toolBoundary.cloud",p:["aws","azure","docker","kubernetes","database","mysql","mongodb","sql experience","awsは","dockerは","データベース"],a:"a.toolCloud",act:[{label:"act.whatsapp",href:WA}],gesture:"shrug"},
{id:"japaneseAbility",p:["speak japanese","japanese speaking","jlpt","japanese level","japanese fluency","日本語を話せ","日本語レベル","jlptは"],a:"a.japaneseAbility",act:[{label:"act.cvJa",href:"resume-ja.pdf",dl:1}],gesture:"wave"},
{id:"currentSalary",p:["current salary","current ctc","current pay","present salary","現在の給与","現在の年収"],a:"a.currentSalary",act:[{label:"act.whatsapp",href:WA}],gesture:"thinking"},
{id:"salaryRange",p:["salary range","budget fit","within budget","give a range","expected range","給与の範囲","予算内"],a:"a.salaryRange",act:[{label:"act.whatsapp",href:WA},{label:"act.email",href:MAIL}],gesture:"beckon"},
{id:"offersInHand",p:["other offers","offer in hand","interviewing elsewhere","other interviews","他のオファー","他社の選考"],a:"a.offersInHand",act:[{label:"act.whatsapp",href:WA}],gesture:"thumbs-up"},
{id:"commute",p:["commute","travel to office","daily travel","distance","how far","通勤","通勤時間"],a:"a.commute",act:[{label:"act.whatsapp",href:WA}],gesture:"point"},
{id:"relocationBeyondNCR",p:["relocate to mumbai","mumbai","bangalore","bengaluru","hyderabad","pune","chennai","outside ncr","ムンバイ","バンガロール","他の都市"],a:"a.relocationBeyond",act:[{label:"act.whatsapp",href:WA}],gesture:"thinking"},
{id:"noticeDetail",p:["resigned","last working day","notice buyout","buyout","serving notice","immediate joiner","join immediately","退職済み","最終出社日","即入社"],a:"a.noticeDetail",act:[{label:"act.cv",href:"resume.pdf",dl:1},{label:"act.whatsapp",href:WA}],gesture:"thumbs-up"},
{id:"interviewTiming",p:["interview this week","interview tomorrow","weekend interview","telephonic interview","first round","hr round","面接の日程","電話面接","今週面接"],a:"a.interviewTiming",act:[{label:"act.whatsapp",href:WA},{label:"act.email",href:MAIL}],gesture:"beckon"},
{id:"projectWalkthrough",p:["walk me through","best project","favourite project","favorite project","proudest project","explain a project","プロジェクトを説明","一番のプロジェクト"],a:"a.projectWalkthrough",act:[{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/echo-ai-assistant/"},{label:"act.openDemo",href:"https://beingcrazyasalways.github.io/soc-log-triage/"}],follow:[{label:"chip.projects",q:"show me projects"}],gesture:"point"},
{id:"teamwork",p:["teamwork","team player","conflict","work under pressure","difficult customer","チームワーク","プレッシャー","対立"],a:"a.teamwork",act:[{label:"act.whatsapp",href:WA}],gesture:"counting"},
{id:"learning",p:["learning now","currently learning","how do you learn","upskilling","学んでいる","勉強中","学習"],a:"a.learning",act:[{label:"act.github",href:GH}],gesture:"thinking"},
{id:"references",p:["references","reference check","推薦","リファレンス"],a:"a.references",act:[{label:"act.email",href:MAIL}],gesture:"thumbs-up"},
{id:"workAuth",p:["work authorization","work authorisation","eligible to work","visa","documents","就労資格","ビザ","書類"],a:"a.workAuth",act:[{label:"act.email",href:MAIL}],gesture:"thumbs-up"},
{id:"demoHow",p:["how did you build","hardest part","challenges building","build process","作り方","難しかった"],a:"a.demoHow",act:[{label:"act.github",href:GH}],follow:[{label:"chip.projects",q:"show me projects"}],gesture:"point"},
{id:'greeting',p:['hi','hello','hey','namaste','good morning','good afternoon','yo','こんにちは','やあ'],a:'a.greeting'},
{id:'who',p:['who is suryansh','who are you','tell me about suryansh','tell me about yourself','about him','introduce','profile','スーリヤンシュとは','自己紹介','どんな人','誰ですか','あなたは誰','名前は'],a:'a.who',act:[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}],follow:[{label:'chip.projects',q:'show me projects'},{label:'chip.why',q:'why hire you'}]},
{id:'background',p:['background','journey','career path','history','story','経歴','これまで','歩み'],a:'a.background',zone:'#story'},
{id:'education',p:['education','degree','college','university','btech','b.tech','cgpa','study','studied','school','学歴','大学','学位','成績'],a:'a.education',zone:'#library'},
{id:'experience',p:['experience','work history','jobs','career','worked','職務経験','仕事の経験','職歴','経験を教えて','経験は'],a:'a.experience',zone:'#experience'},
{id:'kochar',p:['kochar','current job','current role','tech support executive','csat','conversion','現在の仕事','今の仕事'],a:'a.kochar',act:demoActions('copilot')},
{id:'selfemployed',p:['freelance','self employed','self-employed','wordpress developer work','own practice','フリーランス','自営'],a:'a.selfemployed',act:demoActions('seo')},
{id:'youthcapital',p:['youth capital','division of youth','sales and marketing head','head of sales','営業責任者'],a:'a.youthcapital',act:demoActions('crm')},
{id:'vidyut',p:['vidyut','marketing manager','website manager'],a:'a.vidyut'},
{id:'projects',p:['projects','show me projects','portfolio work','what has he built','built','demos','workshops','プロジェクト','作品','デモを見せて',"best work","your work","作品を見せて","制作物"],a:'a.projects',zone:'#projects',act:[{label:'act.goZone',zone:'#projects'}]},
{id:'demo.echo',demo:'echo',p:['echo','echo ai','task assistant','dawn desk','plan my day','capstone','タスクアシスタント'],a:'a.demo.echo'},
{id:'demo.seo',demo:'seo',p:['seo toolkit','seo audit','geo audit','audit toolkit','inspector ledger','seo tool','seoツール','監査ツール'],a:'a.demo.seo'},
{id:'demo.phishing',demo:'phishing',p:['phishing','phishing trainer','case file','red flags','フィッシング'],a:'a.demo.phishing'},
{id:'demo.social',demo:'social',p:['social media planner','content planner','sticker studio','instagram planner','sns','コンテンツプランナー'],a:'a.demo.social'},
{id:'demo.crm',demo:'crm',p:['crm','sales pipeline','pipeline dashboard','sales floor','kanban','パイプライン'],a:'a.demo.crm'},
{id:'demo.workflow',demo:'workflow',p:['workflow','automation builder','conveyor','ai workflow','ワークフロー'],a:'a.demo.workflow'},
{id:'demo.roi',demo:'roi',p:['roi','campaign roi','trading desk','roas','marketing calculator','キャンペーン'],a:'a.demo.roi'},
{id:'demo.copilot',demo:'copilot',p:['copilot','support copilot','night-shift console','support ticket','サポートコパイロット'],a:'a.demo.copilot'},
{id:'demo.soc',demo:'soc',p:['soc','soc demo','watchtower','log triage','security console','triage','見張り台','トリアージ'],a:'a.demo.soc'},
{id:'demo.atlas',demo:'atlas',p:['atlas runner','endless runner','runner game','trail run','playable game','the game','play the game','game demo','ランナー','エンドレスランナー','ゲームで遊ぶ'],a:'a.demo.atlas'},
{id:'demoTech',p:['how are demos built','tech stack','technology used','built with','real ai','live ai','backend','are the demos real','demos real','real demos','sample data','技術','何で作','デモは本物'],a:'a.demoTech'},
{id:'roles',p:['what roles','roles looking for','roles is he looking','job roles','positions','looking for work','open to work','どんな仕事','希望職種','職種'],a:'a.roles',act:[{label:'act.hire',href:'hire-me.html'},{label:'act.cv',href:'resume.pdf',dl:1}]},
{id:'skills',p:['skills','skill set','technologies','tools','what can he do','スキル','技術'],a:'a.skills',zone:'#skills'},
{id:'skills.web',p:['web skills','frontend skills','front end','javascript','html','css','wordpress skills','ウェブ開発スキル'],a:'a.skills.web'},
{id:'skills.ai',p:['ai skills','automation skills','prompt engineering','ai自動化スキル'],a:'a.skills.ai'},
{id:'skills.seo',p:['seo skills','geo skills','seo experience','seoスキル'],a:'a.skills.seo'},
{id:'skills.security',p:['security skills','cyber skills','nmap','wireshark','metasploit','kali','セキュリティスキル'],a:'a.skills.security'},
{id:'skills.support',p:['support skills','crm skills','customer support','サポートスキル'],a:'a.skills.support'},
{id:'skills.marketing',p:['marketing skills','sales skills','social media skills','マーケティングスキル'],a:'a.skills.marketing'},
{id:'certifications',p:['certifications','certificates','google cybersecurity','certified','資格','修了証'],a:'a.certifications',act:[{label:'act.certs',href:'certificates.html'}]},
{id:'availability',p:['available','availability','notice period','when can he join','joining','start date','入社可能','いつから','通知期間','いつ入社','入社できます',"immediate joiner","join immediately","when can you start","start immediately","即入社できますか","すぐ入社"],a:'a.availability',act:[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'salary',p:['salary','pay','expected salary','ctc','compensation','how much','給与','年収','希望給与','給料','いくら',"package","hike","appraisal","salary expectation","希望年収","給与希望"],a:'a.salary'},
{id:'location',p:['location','where','based','relocate','relocation','noida','gurgaon','gurugram','delhi','勤務地','転居','所在地','どこに住んで','住んでいます'],a:'a.location'},
{id:'workstyle',p:['working days','five day','5 day','six day','night shift','rotational','shifts','勤務日','夜勤','シフト'],a:'a.workstyle'},
{id:'hiring',p:['hire','hiring process','next steps','how to hire','recruit','採用','採用プロセス','次のステップ'],a:'a.hiring',act:[{label:'act.hire',href:'hire-me.html'},{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'interview',p:['interview','interview availability','schedule a call','meet','面接',"schedule interview","interview slot","first round","hr round","面接の日程調整"],a:'a.interview',act:[{label:'act.whatsapp',href:WA},{label:'act.email',href:MAIL}]},
{id:'socials',p:['instagram','socials','social media','connect','follow','insta','handles','profiles','インスタ','ソーシャル','つながる','フォロー'],a:'a.socials',act:SOCIAL_ACTS},
{id:'contact',p:['contact','reach','email','phone','whatsapp','call','連絡','メール','電話',"get in touch","reach you","how to contact","連絡方法","連絡先"],a:'a.contact',act:SOCIAL_ACTS},
{id:'cv',p:['cv','resume','download cv','download resume','履歴書','cvをダウンロード',"share your cv","send cv","send resume","cvを送って","履歴書を送って"],a:'a.cv',act:[{label:'act.cv',href:'resume.pdf',dl:1}]},
{id:'why',p:['why hire','why suryansh','strengths','best candidate','why should we','採用する理由','強み'],a:'a.why',act:[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'github',p:['github','repos','repositories','code','ソースコード'],a:'a.github',act:[{label:'act.github',href:GH}]},
{id:'linkedin',p:['linkedin','linkedin profile'],a:'a.linkedin',act:[{label:'act.linkedin',href:LI}]},
{id:'tour',p:['tour','guide me','show me around','walk me','案内','ツアー'],a:'a.tour',act:[{label:'act.goZone',zone:'#story'}]},
{id:'theme',p:['theme','dark mode','light mode','dark','light','テーマ','ダークモード'],a:'a.theme',act:[{label:'act.toggleTheme',fn:'theme'}]},
{id:'language',p:['japanese','language','english','switch language','日本語','言語'],a:'a.language',act:[{label:'act.switchLang',fn:'lang'}]},
{id:'languages',p:['languages spoken','hindi','speak','話せる言語','ヒンディー語'],a:'a.languages'},
{id:'game',p:['game','badges','stamps','how does this site work','atlas game','easter egg','バッジ','ゲーム'],a:'a.game'},
{id:'inspection',p:['inspection','audit scores','seo score','geo score','self audit','検査','スコア'],a:'a.inspection',zone:'#inspection',act:[{label:'act.goZone',zone:'#inspection'}]},
{id:'debate',p:['debate','debating','champion','ディベート'],a:'a.debate'},
{id:'hobbies',p:['hobbies','hobby','fun','personal','free time','趣味'],a:'a.hobbies',act:[{label:'act.email',href:MAIL}]},
{id:'voiceHelp',p:['voice','mic','microphone','speak','talk to you','音声','マイク'],a:'a.voiceHelp'},
{id:'thanks',p:['thanks','thank you','great','awesome','ありがとう'],a:'a.thanks'},
{id:'bye',p:['bye','goodbye','see you','さようなら','またね'],a:'a.bye',act:[{label:'act.whatsapp',href:WA}]},
{id:'why_shiv',p:['why shiv','why not suryansh','shiv or suryansh','your name','pet name','なぜシヴ','名前の由来'],a:'a.whyShiv'},
{id:'virtual',p:['are you real','are you ai','are you a bot','virtual','real suryansh','本物','AIですか'],a:'a.virtual',act:[{label:'act.whatsapp',href:WA},{label:'act.email',href:MAIL}]},
{id:'achievements',p:['achievements','accomplishments','results','proof','metrics','実績','成果'],a:'a.achievements',zone:'#trophies',follow:[{label:'chip.projects',q:'show me projects'},{label:'chip.hire',q:'are you available to hire'}]},
{id:'personality',p:['personality','work style','how do you work','working style','性格','働き方'],a:'a.personality'},
{id:'strengths',p:['strengths','strength','why should we hire you','strong points','強み'],a:'a.strengths',follow:[{label:'chip.projects',q:'show me projects'}]},
{id:'startup',p:['startup','agency','business','rudra','co-founder','cofounder','future plans','起業','事業','将来','スタートアップ'],a:'a.startup'},
{id:'future',p:['future','career goals','goals','where do you see yourself','growth','将来','目標','キャリア'],a:'a.future'},
{id:'japanese',p:['japanese site','japanese cv','rirekisho','japan','日本語サイト','履歴書'],a:'a.japanese',act:[{label:'act.cvJa',href:'resume-ja.pdf',dl:1}]},
{id:'workmode',p:['remote','hybrid','work from home','wfh','onsite','on-site','リモート','ハイブリッド'],a:'a.workmode'},
{id:'response',p:['response time','how fast','reply','respond','返信','対応時間'],a:'a.response',act:[{label:'act.whatsapp',href:WA}]},
{id:'relocation',p:['relocate','relocation','move to','転居','引っ越し'],a:'a.relocation'},
{id:'securityProjects',p:['security projects','phishing campaign','ransomware','soc experience','セキュリティプロジェクト'],a:'a.securityProjects',zone:'#projects'},
{id:'tools',p:['tools','tech stack','stack','software','ツール','技術スタック'],a:'a.tools',zone:'#skills'},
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
function tokMatch(a,b){if(a===b)return 1;if(a.length>=4&&b.length>=4){var d=lev(a,b);if(d===1)return .85;if(d===2&&a.length>=6)return .6;}if(a.length>=3&&b.indexOf(a)===0)return .7;return 0;}
function isCJK(s){return /[\u3040-\u30ff\u4e00-\u9fff]/.test(s);}
function scoreEntry(entry,q,qt){
 var best=0,cjk=isCJK(q);
 entry.p.forEach(function(ph){
  var p=norm(ph);
  if(cjk||isCJK(ph)){ if(q.indexOf(ph)>=0||norm(q).indexOf(p)>=0) best=Math.max(best,2.2); return; }
  if(q.indexOf(p)>=0&&p.length>2){best=Math.max(best,2+Math.min(p.length/24,.8));return;}
  var pt=toks(ph);if(!pt.length)return;
  var sum=0;pt.forEach(function(w){var m=0;qt.forEach(function(x){m=Math.max(m,tokMatch(x,w));});sum+=m;});
  var sc=sum/pt.length; var strong=pt.some(function(w){return qt.some(function(x){return tokMatch(x,w)>=.85;});}); if(!strong)sc*=.55; if(sc>best)best=sc;
 });
 return best;
}
var state={lastDemo:null,lastIntent:null,manualUntil:0,zoneIdx:-1,mode:'idle',speaking:false,listening:false,voiceOn:false,chatMode:'text'};
function matchIntent(raw){
 var q=norm(raw),qt=toks(raw);
 if(!q)return null;
 /* navigation: "take me to X" / "go to X" / 「Xへ行って」 */
 var navVerb=/(take me|go to|walk|move|jump|行って|移動|案内して)/.test(q)||/(行って|移動|案内して)/.test(raw);
 if(navVerb){for(var zi=0;zi<ZONE_NAV.length;zi++){var z=ZONE_NAV[zi];for(var k=0;k<z.keys.length;k++){if(q.indexOf(norm(z.keys[k]))>=0||raw.indexOf(z.keys[k])>=0)return{id:z.zone.charAt(0)==='#'?'nav':'navhref',zone:z.zone,score:3};}}}
 /* follow-up link/show */
 if(/^(link|that one|open it|show me that( one)?|show that( one)?|show it|show me it|show me that one|リンク|それを見せて|それを開いて|開いて)$/.test(q)&&state.lastDemo)return{id:'followup',demo:state.lastDemo,score:3};
 if(/^(link|that one|open it|show me that one|リンク)/.test(q)&&state.lastDemo)return{id:'followup',demo:state.lastDemo,score:3};
 var scored=KB.map(function(e){return{e:e,s:scoreEntry(e,q,qt)};}).sort(function(a,b){return b.s-a.s;});
 if(scored.length&&scored[0].s>=0.66)return{id:scored[0].e.id,entry:scored[0].e,score:scored[0].s,suggestions:scored.slice(1,4)};
 return{id:'fallback',score:scored.length?scored[0].s:0,suggestions:scored.slice(0,3)};
}

/* ================= DOM ================= */
var SHIV_PAGE=!!document.getElementById('shiv-page')||/shiv\.html/.test(location.pathname);
var pageKind=SHIV_PAGE?'shiv':(/certificates\.html/.test(location.pathname)?'certificates':(/hire\.html/.test(location.pathname)?'hire':'index'));
var mount=document.getElementById('shiv-mount');
if(!mount){mount=document.createElement('div');mount.id='shiv-mount';document.body.appendChild(mount);}
var _litePill=document.getElementById('shivLitePill');if(_litePill)_litePill.remove();
document.documentElement.classList.add('shiv-loaded');
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
var root=el('div');root.id='shiv-root';root.setAttribute('aria-live','off');
var bubble=el('div','shiv-bubble');bubble.hidden=true;
var bubbleText=el('span');var bubbleX=el('button','shiv-bubble-x','✕');bubbleX.type='button';
var bubbleAsk=el('a','shiv-bubble-ask');bubbleAsk.href='shiv.html';
bubble.appendChild(bubbleText);bubble.appendChild(bubbleAsk);bubble.appendChild(bubbleX);
var stage=el('div','shiv-stage');stage.tabIndex=0;stage.setAttribute('role','button');
var controls=el('div','shiv-controls');
var btnVoice=el('button','shiv-ctl shiv-voice-ctl');btnVoice.type='button';if(!SHIV_PAGE)btnVoice.style.display='none'; /* no voice UI on homepage */
var btnMin=el('button','shiv-ctl','–');btnMin.type='button';
var btnClose=el('button','shiv-ctl','✕');btnClose.type='button';
controls.appendChild(btnVoice);controls.appendChild(btnMin);controls.appendChild(btnClose);
var namePill=el('div','shiv-name','Shiv');
var canvasHost=el('div','shiv-canvas-host');
stage.appendChild(canvasHost);stage.appendChild(controls);stage.appendChild(namePill);
var chatPill=el('a','shiv-chatpill');chatPill.href='shiv.html';
var avatarBtn=el('button','shiv-avatar-btn','S');avatarBtn.type='button';avatarBtn.hidden=true;
var reopenBtn=el('button','shiv-reopen');reopenBtn.type='button';reopenBtn.hidden=true;

var panel=el('section','shiv-panel');panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Shiv assistant');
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
function autoSpeakAllowed(){return voiceAutoOn&&!explicitTextChoice&&!reduced;}
function syncVoiceAutoUI(){
 voiceAutoBtn.setAttribute('aria-pressed',voiceAutoOn?'true':'false');
 voiceAutoLbl.textContent=t('ui.voiceAuto')+': '+(voiceAutoOn?t('ui.voiceOn').split(':').pop().trim():t('ui.voiceOff').split(':').pop().trim());
 voiceAutoBtn.classList.toggle('off',!voiceAutoOn);
 btnVoice.classList.toggle('off',!voiceAutoOn);
 btnVoice.setAttribute('aria-label',t('ui.voiceAuto'));
 btnVoice.innerHTML=(voiceAutoOn?'\uD83D\uDD0A':'\uD83D\uDD07')+'<span class="shiv-voice-label">'+(voiceAutoOn?t('ui.voiceOn'):t('ui.voiceOff'))+'</span>';
}
function setVoiceAuto(on){voiceAutoOn=!!on;ls('shiv-voice-auto',on?'on':'off');if(!on)stopSpeaking();syncVoiceAutoUI();}
voiceAutoBtn.addEventListener('click',function(){setVoiceAuto(!voiceAutoOn);});
btnVoice.addEventListener('click',function(ev){ev.stopPropagation();setVoiceAuto(!voiceAutoOn);});
function setMode2(m,opts){
 opts=opts||{};
 if(opts.explicit){explicitTextChoice=(m!=='voice');ss('shiv-mode-explicit',explicitTextChoice?'text':'voice');}
 var wasVoice=state.chatMode==='voice';
 state.chatMode=(m==='voice')?'voice':'text';
 state.voiceOn=state.chatMode==='voice';
 ss('shiv-mode',state.chatMode);
 root.classList.toggle('voice-mode',state.chatMode==='voice');
 if(state.chatMode==='text'){stopSpeaking();stopListening();audioError.classList.remove('on');}
 micBtn.style.display=state.chatMode==='voice'?'':'none';
 micBtn.classList.toggle('unsupported',state.chatMode==='voice'&&!Recog);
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
var modeHint=el('div','shiv-mode-hint');
var audioError=el('div','shiv-audio-error');
var audioErrorText=el('span');
var retryBtn=el('button','shiv-retry');retryBtn.type='button';
audioError.appendChild(audioErrorText);audioError.appendChild(retryBtn);
retryBtn.addEventListener('click',function(){unlockAudio();audioError.classList.remove('on');playClip('greeting',{selfTest:true});});
var listenNote=el('div','shiv-listening-note');
var log=el('div','shiv-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');
var chips=el('div','shiv-chips');
var form=el('form','shiv-form');
var micBtn=el('button','shiv-mic');micBtn.type='button';micBtn.appendChild(svgIcon('M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z'));
var input=el('input','shiv-input');input.type='text';input.autocomplete='off';input.id='shivInput';
var inputLabel=el('label','shiv-sr-only');inputLabel.setAttribute('for','shivInput');inputLabel.textContent=t('ui.ask');
var sendBtn=el('button','shiv-send');sendBtn.type='submit';
form.appendChild(inputLabel);form.appendChild(micBtn);form.appendChild(input);form.appendChild(sendBtn);
var note=el('div','shiv-note');
panel.appendChild(grab);panel.appendChild(head);panel.appendChild(voiceBar);panel.appendChild(speakStatus);panel.appendChild(modeHint);panel.appendChild(audioError);panel.appendChild(listenNote);panel.appendChild(log);panel.appendChild(chips);panel.appendChild(form);panel.appendChild(note);

if(SHIV_PAGE){
 root.classList.add('shiv-page-root');
 var stageMount=document.getElementById('shiv-stage-mount');
 var chatMount=document.getElementById('shiv-chat-mount');
 if(stageMount)stageMount.appendChild(stage);else root.appendChild(stage);
 if(chatMount)chatMount.appendChild(panel);else root.appendChild(panel);
 root.appendChild(bubble);
 panel.hidden=false;panel.classList.add('shiv-panel-page');
}else{
 root.appendChild(bubble);root.appendChild(stage);root.appendChild(chatPill);root.appendChild(avatarBtn);root.appendChild(reopenBtn);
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
 hx.setAttribute('aria-label',t('ui.close'));micBtn.setAttribute('aria-label',t('ui.mic'));
 stage.setAttribute('aria-label',t('ui.openChat'));avatarBtn.setAttribute('aria-label',t('ui.openChat'));
 chatPill.textContent=t('ui.chat');reopenBtn.textContent='✦ '+t('ui.reopen');
 listenNote.textContent=t('ui.listening');
 modeTextLbl.textContent=' '+t('ui.modeText');modeVoiceLbl.textContent=' '+t('ui.modeVoice');
 retryBtn.textContent=t('ui.tapToHear');audioErrorText.textContent=t('ui.audioRetry');
 bubbleAsk.textContent=t('ui.askShiv');expandBtn.setAttribute('aria-label',t('ui.expand'));syncVoiceAutoUI();
expandBtn.addEventListener('click',function(){panel.classList.toggle('wide');try{localStorage.setItem('atlas-shiv-wide',panel.classList.contains('wide')?'1':'0');}catch(e){}});
try{if(localStorage.getItem('atlas-shiv-wide')==='1')panel.classList.add('wide');}catch(e){}
(function(){var gy=0,gd=false;grab.addEventListener('pointerdown',function(e){gd=true;gy=e.clientY;try{grab.setPointerCapture(e.pointerId);}catch(err){}});grab.addEventListener('pointermove',function(e){if(!gd)return;var dy=e.clientY-gy;if(dy>60){gd=false;if(SHIV_PAGE){location.href='index.html';}else closeChat();}else if(dy<-60){gd=false;panel.classList.add('wide');}});grab.addEventListener('pointerup',function(){gd=false;});grab.addEventListener('pointercancel',function(){gd=false;});})();
 updateModeHint();rerenderHistory();
 panel.setAttribute('aria-label',t('ui.name')+' — '+t('ui.tagline'));
 var _acts=log.querySelectorAll('.shiv-act[data-i18n-label]');for(var _ai=0;_ai<_acts.length;_ai++)_acts[_ai].textContent=t(_acts[_ai].getAttribute('data-i18n-label'));
 if(typeof Music!=='undefined'&&Music&&Music.syncToggles)Music.syncToggles();
 if(typeof refreshHireText==='function')refreshHireText();
 if(!bubble.hidden&&_lastBubbleKey)bubbleText.textContent=SHIV_PAGE?t(_lastBubbleKey):t('ui.tapToTalk');
 _renderedOnce=true;
 renderChips();
}
var logPinned=true;
log.addEventListener('scroll',function(){logPinned=(log.scrollHeight-log.scrollTop-log.clientHeight)<90;});
function scrollLog(force){if(force||logPinned){log.scrollTop=log.scrollHeight;logPinned=true;}}
function cvActions(){var en={label:'act.cvEn',href:'resume.pdf',dl:1},ja={label:'act.cvJa',href:'resume-ja.pdf',dl:1};return lang==='ja'?[ja,en]:[en,ja];}
function expandActions(actions){var out=[],seen={};function push(a){if(!a)return;var k=(a.label||'')+'|'+(a.href||'')+'|'+(a.fn||'')+'|'+(a.zone||'')+'|'+(a.q||'');if(seen[k])return;seen[k]=1;out.push(a);}(actions||[]).forEach(function(a){if(a&&a.href==='resume.pdf'&&a.label!=='act.cvEn'&&a.label!=='act.cvJa'){cvActions().forEach(push);}else push(a);});return out;}
function addMsg(text,who,actions,meta){
 actions=expandActions(actions);
 var m=el('div','shiv-msg '+who);var tn=document.createTextNode(text);m.appendChild(tn);
 if(who==='bot'&&meta&&meta.key){m._shivMeta=meta;m._shivTextNode=tn;}
 if(actions&&actions.length){var row=el('div','shiv-actions');actions.forEach(function(a){
  var b;
  if(a.href){b=el('a','shiv-act',t(a.label));b.href=a.href;b.target='_blank';b.rel='noopener noreferrer';if(a.dl)b.setAttribute('download','');}
  else{b=el('button','shiv-act',t(a.label));b.type='button';b.addEventListener('click',function(){doAction(a);});}
  if(a.label)b.setAttribute('data-i18n-label',a.label);
  row.appendChild(b);});m.appendChild(row);}
 log.appendChild(m);scrollLog(who==='user');return m;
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
function addTyping(){var m=el('div','shiv-msg bot');var tp=el('span','shiv-typing');tp.appendChild(el('i'));tp.appendChild(el('i'));tp.appendChild(el('i'));m.appendChild(tp);log.appendChild(m);scrollLog();return m;}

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
 if(lang==='ja')return; /* JA is text-only until JA recordings land: don't fetch EN clips */
 if(greetingPreloaded||typeof clipCache==='undefined')return;
 greetingPreloaded=true;
 try{var a=clipCache.greeting;if(!a){a=new Audio();a.preload='auto';a.src='assets/voice/greeting.mp3';clipCache.greeting=a;}if(a.load)a.load();}catch(e){}
}
function unlockAudio(skipMusic){
 var ctx=getSharedAudioContext(true);
 if(ctx&&ctx.state!=='running'){try{var pr=ctx.resume();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
 /* unlockAudio is only called from gesture handlers (pointerdown/keydown/taps):
    the gesture itself authorises clip playback on iOS, so mark unlocked now
    instead of waiting for the async ctx.state flip. */
 audioUnlocked=true;
 preloadGreeting();
 if(!skipMusic&&typeof Music!=='undefined'&&Music&&Music.resumeIntent&&!_resumeGuard){_resumeGuard=true;try{Music.resumeIntent();}catch(e){}_resumeGuard=false;}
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
var GESTURES={wave:1,celebrate:1,point:1,counting:1,shrug:1,thumbsup:1,clap:1,beckon:1,present:1,think:1};
function setMode(m){
 if(SHIV_PAGE&&(m==='sit'||m==='cling'||m==='hang'||m==='drop'||m==='climb'||m==='hop'))m='idle'; /* standing poses only on shiv.html */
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
var GESTURE_MAP={"pitch60":"wave","whyChange":"think","weakness":"think","yearsExperience":"counting","roleFit.soc":"point","roleFit.frontend":"point","roleFit.wordpress":"point","roleFit.support":"thumbsup","roleFit.sales":"counting","toolBoundary.react":"shrug","toolBoundary.elementor":"shrug","toolBoundary.siem":"think","toolBoundary.cloud":"shrug","japaneseAbility":"wave","currentSalary":"think","salaryRange":"beckon","offersInHand":"thumbsup","commute":"point","relocationBeyondNCR":"think","noticeDetail":"thumbsup","interviewTiming":"beckon","projectWalkthrough":"point","teamwork":"counting","learning":"think","references":"thumbsup","workAuth":"thumbsup","demoHow":"point","who":"wave","why":"thumbsup","hiring":"beckon","salary":"beckon","contact":"beckon","bye":"wave","thanks":"celebrate","achievements":"celebrate","certifications":"counting","education":"point","experience":"counting","availability":"thumbsup","interview":"beckon","fallback":"shrug","private":"shrug","virtual":"wave","why_shiv":"wave","startup":"point","future":"point","response":"thumbsup"};
function gestureForIntent(id){
 if(!id||reduced)return;
 var _ge=null;for(var _gi=0;_gi<KB.length;_gi++)if(KB[_gi].id===id){_ge=KB[_gi];break;}
 if(id==='fallback'){gesture('shrug',1300);gesture('think',1700);return;}
 var _gm=(_ge&&_ge.gesture)||GESTURE_MAP[id];
 if(_gm){gesture(_gm==='thumbs-up'?'thumbsup':_gm==='thinking'?'think':_gm,1500);return;}
 if(id==='skills'||id.indexOf('skills.')===0||id==='strengths'){gesture('counting',2400);return;}
 if(id==='greeting'){gesture('wave',1600);return;}
 if(['projects','game','echo','seo','phishing','social','crm','workflow','roi','copilot','soc','securityProjects'].indexOf(id)>=0){gesture('point',1400);return;}
 gesture('point',1100);
}
function setSpeaking(on){
 state.speaking=!!on;
 stage.classList.toggle('speaking',!!on);
 stage.classList.toggle('talking',!!on);
 if(typeof bubble!=='undefined'&&bubble)bubble.classList.toggle('speaking',!!on);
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
 if(lang==='ja'){gentleNod();return false;} /* JA text-only: intent gesture (already playing) + gentle nod, soft smile, no fake lip-sync */
 if(!reduced){setMode('point');anim.modeUntil=performance.now()+1100;}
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
function stopListening(){if(recog){try{recog.stop();}catch(e){}}if(recogWatch){clearTimeout(recogWatch);recogWatch=null;}stopMicMeter();state.listening=false;micBtn.classList.remove('listening');micBtn.setAttribute('aria-pressed','false');wave.classList.remove('on');listenNote.classList.remove('on');stage.classList.remove('listening');if(state.mode==='listening'){if(typeof expirePose==='function')expirePose();else setMode('idle');}}
function startListening(){
 if(state.chatMode!=='voice')return;
 if(state.listening){stopListening();return;}
 unlockAudio();
 stopSpeaking();
 if(!Recog){addMsg(t('ui.voiceInputUnsupported'),'bot',null,{key:'ui.voiceInputUnsupported'});updateModeHint();return;}
 try{recog=new Recog();}catch(e){addMsg(t('ui.voiceInputUnsupported'),'bot',null,{key:'ui.voiceInputUnsupported'});updateModeHint();return;}
 recog.lang=lang==='ja'?'ja-JP':'en-IN';recog.interimResults=true;recog.continuous=false;
 state.listening=true;setMode('listening');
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
  (m.suggestions||[]).forEach(function(s){var e=s.e;if(!e||seen[e.id])return;seen[e.id]=1;acts.push({label:'chip.who',fn:'ask',q:e.p[0],rawLabel:e.p[0]});});
  return{text:t('ui.fallback'),key:'ui.fallback',actions:[{label:'act.email',href:MAIL},{label:'act.whatsapp',href:WA}],suggestions:acts};
 }
 var e=m.entry;var acts=[];
 if(e.demo)acts=demoActions(e.demo);
 if(e.act)acts=acts.concat(e.act);
 if(e.id==='theme')acts=[{label:'act.toggleTheme',fn:'theme'}];
 if(e.id==='language')acts=[{label:'act.switchLang',fn:'lang'}];
 if(e.zone&&!e.demo)acts.push({label:'act.goZone',zone:e.zone});
 return{text:t(e.a),key:e.a,actions:expandActions(acts),entry:e};
}
function ask(raw,fromChip){
 var q=String(raw||'').trim();if(!q)return Promise.resolve(null);
 if(state.voiceOn)unlockAudio();
 _suppressGreeting=true;openChat(true);_suppressGreeting=false;
 addMsg(q,'user');input.value='';
 stopSpeaking();setMode('think');
 var typing=addTyping();
 var delay=reduced?60:(state.voiceOn?160+Math.random()*120:550+Math.random()*350);
 return new Promise(function(resolve){
  setTimeout(function(){
   typing.remove();
   var m=matchIntent(q);
   var ans=answerFor(m);
   if(m.entry&&m.entry.demo)state.lastDemo=m.entry.demo;
   if(m.id==='followup')state.lastDemo=m.demo;
   state.lastIntent=m.id;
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
   if(state.voiceOn){
    var clipKey=INTENT_CLIPS[m.id];
    if(m.id==='fallback')playClip('fallback');
    else if(clipKey)playClip(clipKey);
    else speak(ans.text);
   }else if(lang==='ja'){gentleNod();} /* JA text-only: keep intent gesture + nod */
   else if(!reduced){setMode('point');anim.modeUntil=performance.now()+1200;}
   resolve({intent:m.id,answer:ans.text,actions:ans.actions});
  },delay);
 });
}
form.addEventListener('submit',function(ev){ev.preventDefault();unlockAudio();ask(input.value,true);});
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
 if(typeof moveToPanelEdge==='function')moveToPanelEdge();
 if(!log.children.length){addMsg(t('ui.greet'),'bot',null,{key:'ui.greet'});addMsg(t('ui.greetSub'),'bot',null,{key:'ui.greetSub'});if(state.chatMode==='text')addMsg(t('ui.modeHint'),'bot',null,{key:'ui.modeHint'});}
 if(focus!==false&&!isMobile())input.focus();
 scrollLog(true);
 if(wasHidden&&state.chatMode==='voice'&&!_suppressGreeting){unlockAudio();playClip('greeting',{selfTest:true});}
}
function closeChat(){if(!SHIV_PAGE)return;panel.hidden=false;root.classList.remove('panel-open');stage.classList.remove('talking');stopSpeaking();stopListening();chatPill.hidden=stage.hidden;if(typeof syncTrail==='function')syncTrail();if(typeof returnToAnchor==='function')returnToAnchor();}
hx.addEventListener('click',function(){if(SHIV_PAGE){window.__shivNav='index.html';try{location.href='index.html';}catch(e){}}else closeChat();});
chatPill.addEventListener('click',function(){waveAnim();});
stage.addEventListener('click',function(ev){if(ev.target===btnMin||ev.target===btnClose||ev.target===btnVoice)return;if(dragMoved){dragMoved=false;return;}openChat();});
if(!SHIV_PAGE){stage.setAttribute('role','button');stage.setAttribute('tabindex','0');stage.setAttribute('aria-label',t('ui.chatShiv'));
 stage.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();openChat();}});}
stage.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();openChat();}});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!panel.hidden)closeChat();});
avatarBtn.addEventListener('click',function(){avatarBtn.hidden=true;stage.hidden=false;chatPill.hidden=false;syncTrail();});
btnMin.addEventListener('click',function(ev){ev.stopPropagation();stage.hidden=true;chatPill.hidden=true;avatarBtn.hidden=false;closeChat();avatarBtn.hidden=false;chatPill.hidden=true;syncTrail();});
btnClose.addEventListener('click',function(ev){ev.stopPropagation();stage.hidden=true;chatPill.hidden=true;avatarBtn.hidden=true;closeChat();reopenBtn.hidden=false;ss('shiv-off','1');});
reopenBtn.addEventListener('click',function(){reopenBtn.hidden=true;stage.hidden=false;chatPill.hidden=false;ss('shiv-off','');syncTrail();waveAnim();});
if(ss('shiv-off')==='1'){stage.hidden=true;chatPill.hidden=true;reopenBtn.hidden=false;}
var bubbleTimer=null,seenTips={},_lastBubbleKey=null,toastVisibleCount=0;
function bubbleOverlap(x,y,bw,bh){
 var worst=0,els=document.querySelectorAll('a,button,input,summary,.dock-shell,.hud,.filter-chip');
 for(var i=0;i<els.length;i++){
  var elx=els[i];if(elx.closest&&elx.closest('#shiv-root'))continue;
  var r=elx.getBoundingClientRect();if(r.width<=0||r.height<=0)continue;
  var ox=Math.max(0,Math.min(x+bw,r.right+4)-Math.max(x,r.left-4));
  var oy=Math.max(0,Math.min(y+bh,r.bottom+4)-Math.max(y,r.top-4));
  worst+=ox*oy;
 }
 return worst;
}
function positionBubble(){
 if(bubble.hidden)return;
 var vw=window.innerWidth||1024,vh=window.innerHeight||768;
 var bw=bubble.offsetWidth||240,bh=bubble.offsetHeight||76;
 var sz=(typeof stageSize==='function')?stageSize():{w:84,h:112};
 var sx=(typeof roam!=='undefined'&&roam)?roam.x:vw-sz.w-12;
 var sy=(typeof roam!=='undefined'&&roam)?roam.y:vh-sz.h-12;
 function cx(v){return Math.max(8,Math.min(vw-bw-8,v));}
 function cy(v){return Math.max(8,Math.min(vh-bh-8,v));}
 var cands=[
  {x:cx(sx+sz.w/2-bw/2),y:cy(sy-bh-12)},
  {x:cx(sx+sz.w/2-bw/2),y:cy(sy+sz.h+14)},
  {x:cx(sx-bw-12),y:cy(sy+sz.h/2-bh/2)},
  {x:cx(sx+sz.w+12),y:cy(sy+sz.h/2-bh/2)},
  {x:cx(sx+sz.w/2-bw/2),y:cy(sy-bh-70)},
  {x:cx(sx+sz.w/2-bw/2),y:cy(sy+sz.h+70)}
 ];
 var best=cands[0],bestScore=Infinity;
 cands.forEach(function(c){var sc=bubbleOverlap(c.x,c.y,bw,bh);if(sc<bestScore){bestScore=sc;best=c;}});
 bubble.style.left=best.x+'px';bubble.style.top=best.y+'px';
 bubble.dataset.overlap=String(Math.round(bestScore));
}
function showHint(ms){
 bubbleText.textContent=t('ui.tapToTalk');bubble.hidden=false;
 bubble.classList.add('hint');
 bubble.classList.toggle('toast-hidden',toastVisibleCount>0);
 positionBubble();
 if(bubbleTimer)clearTimeout(bubbleTimer);
 bubbleTimer=setTimeout(function(){bubble.hidden=true;},ms||6000);
}
function showBubble(text,ms){
 /* homepage Shiv never speaks: dialogue bubbles are unreachable here.
    The only bubble on the homepage is the silent hint pill. */
 if(!SHIV_PAGE){showHint(ms);return;}
}
document.addEventListener('atlas:toaststate',function(e){toastVisibleCount=(e.detail&&e.detail.visible)||0;bubble.classList.toggle('toast-hidden',toastVisibleCount>0);if(toastVisibleCount===0)positionBubble();});
bubbleX.addEventListener('click',function(){bubble.hidden=true;if(bubbleTimer)clearTimeout(bubbleTimer);});
function tipFor(key){if(seenTips[key])return;seenTips[key]=1;_lastBubbleKey='tip.'+key;showBubble(t('tip.'+key));}

/* ================= 2D animated anime Shiv (SVG rig) =================
   Layered SVG character matching the approved anime art: voluminous wavy
   hair swept forward, large anime eyes, Italian beard, left-ear stud, olive
   trucker jacket + white shirt + jeans + white sneakers. Cel shading (2-3
   tones), clean outlines, full pose/expression rig. No WebGL dependency. */
var three=null,parts={},anim={t:0,modeUntil:0,idleVar:0,nextIdle:6,walkPhase:0,spawnT:0};
function expireModeFallback(ms){setTimeout(function(){if((GESTURES[state.mode]||state.mode==='spawn'||state.mode==='finale')&&(!anim.modeUntil||performance.now()>=anim.modeUntil-40))expirePose();},ms);}
function waveAnim(){if(reduced)return;setMode('wave');anim.modeUntil=performance.now()+1600;expireModeFallback(1650);}
function celebrate(){if(reduced)return;setMode('celebrate');anim.modeUntil=performance.now()+1500;expireModeFallback(1550);}
var webglStatus='svg2d';
var SVGNS='http://www.w3.org/2000/svg';
function svgEl(tag,attrs,parent){var n=document.createElementNS(SVGNS,tag);for(var k in attrs)n.setAttribute(k,attrs[k]);if(parent)parent.appendChild(n);return n;}
function buildRig(){
 var stats={rig:'svg2d',svgNodes:0,locks:0,pockets:0,buttons:0,beardParts:0,earringSide:'left',headRatio:0.24,eyeRatio:0.19,expressions:['happy','thinking','surprised','listening','proud','gentle']};
 var svg=svgEl('svg',{viewBox:'-12 -34 224 344',width:'100%',height:'100%',preserveAspectRatio:'xMidYMax meet','aria-hidden':'true',class:'shiv-svg'});
 function P(d,fill,parent,extra){var a={d:d,fill:fill,stroke:'#2A1A10','stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'};if(extra)for(var k in extra)a[k]=extra[k];stats.svgNodes++;return svgEl('path',a,parent);}
 function E(cx,cy,rx,ry,fill,parent,extra){var a={cx:cx,cy:cy,rx:rx,ry:ry,fill:fill};if(extra)for(var k in extra)a[k]=extra[k];stats.svgNodes++;return svgEl('ellipse',a,parent);}
 function C(cx,cy,r,fill,parent,extra){var a={cx:cx,cy:cy,r:r,fill:fill};if(extra)for(var k in extra)a[k]=extra[k];stats.svgNodes++;return svgEl('circle',a,parent);}
 function G(parent,cls){var g=svgEl('g',cls?{class:cls}:{},parent);stats.svgNodes++;return g;}
 var SKIN='#F2B183',SKIN_D='#DE9A67',HAIR='#3A2317',HAIR_M='#5A3822',HAIR_H='#7A4E2C',BEARD='#4A2E1B',OLIVE='#5F7042',OLIVE_D='#47542F',OLIVE_L='#7C8F58',SHIRT='#FFFFFF',SHIRT_D='#D9E2EE',JEAN='#5B7FA6',JEAN_D='#40648C',SILVER='#E8EDF3';
 var root=G(svg,'rig-root');parts.root=root;
 var shadow=E(100,292,46,7,'rgba(20,12,6,.22)',root,{stroke:'none'});parts.shadow=shadow;
 var body=G(root,'rig-body');
 /* ---- legs ---- */
 function leg(side){
  var hip=G(body,'leg');hip.setAttribute('transform','translate('+(side<0?84:116)+' 168)');
  P('M-13,-4 L13,-4 L11,44 Q0,50 -11,44 Z',JEAN,hip);
  P('M-13,-4 L-2,-4 L-3,44 Q-8,47 -11,44 Z',JEAN_D,hip,{stroke:'none',opacity:.55});
  var shin=G(hip,'shin');shin.setAttribute('transform','translate(0 46)');
  P('M-11,-2 L11,-2 L13,52 Q0,57 -13,52 Z',JEAN,shin);
  P('M2,-2 L11,-2 L13,52 Q7,55 2,54 Z',JEAN_D,shin,{stroke:'none',opacity:.5});
  P('M-13,44 L13,44 L13,52 Q0,57 -13,52 Z',JEAN_D,shin); /* cuff */
  var shoe=G(shin,'shoe');shoe.setAttribute('transform','translate(0 54)');
  P('M-14,16 L16,16 L18,22 Q18,27 12,27 L-12,27 Q-16,27 -16,21 Z','#F3EFE6',shoe);
  P('M-13,16 Q-13,2 0,0 Q13,2 15,10 L16,16 Z','#FFFFFF',shoe);
  P('M-6,6 Q0,3 7,6 M-7,10 Q0,7 8,10','#C9D2DE',shoe,{fill:'none','stroke-width':1.6});
  P('M'+(side<0?-13:13)+',12 l'+(side<0?5:-5)+',3',OLIVE_L,shoe,{fill:'none','stroke-width':2.4});
  return{hip:hip,shin:shin};
 }
 var legL=leg(-1),legR=leg(1);parts.legL=legL.hip;parts.legR=legR.hip;parts.shinL=legL.shin;parts.shinR=legR.shin;
 /* ---- torso ---- */
 var torso=G(body,'torso');torso.setAttribute('transform','translate(100 168)');parts.torso=torso;
 P('M-30,-6 L30,-6 L28,8 Q0,13 -28,8 Z',JEAN_D,torso); /* waistband */
 P('M-22,-78 L22,-78 L16,-2 L0,8 L-16,-2 Z',SHIRT,torso); /* shirt */
 P('M-6,-78 L6,-78 L4,-6 L0,6 L-4,-6 Z',SHIRT_D,torso,{stroke:'none',opacity:.7});
 P('M-34,-84 L-8,-84 L-12,-6 L-34,0 Z',OLIVE,torso); /* jacket L panel */
 P('M34,-84 L8,-84 L12,-6 L34,0 Z',OLIVE,torso); /* jacket R panel */
 P('M-34,-84 L-24,-84 L-28,-6 L-34,0 Z',OLIVE_D,torso,{stroke:'none',opacity:.6});
 P('M34,-84 L24,-84 L28,-6 L34,0 Z',OLIVE_D,torso,{stroke:'none',opacity:.6});
 P('M-16,-88 L-4,-84 L-10,-66 L-20,-72 Z',OLIVE_D,torso); /* collar L */
 P('M16,-88 L4,-84 L10,-66 L20,-72 Z',OLIVE_D,torso); /* collar R */
 P('M-30,-58 L-14,-58 L-14,-40 L-30,-40 Z',OLIVE,torso,{class:'pocket'});stats.pockets++;
 P('M30,-58 L14,-58 L14,-40 L30,-40 Z',OLIVE,torso,{class:'pocket'});stats.pockets++;
 P('M-30,-58 L-14,-58 L-14,-52 L-30,-52 Z',OLIVE_D,torso);P('M30,-58 L14,-58 L14,-52 L30,-52 Z',OLIVE_D,torso);
 [[-22,-55],[22,-55],[-11,-44],[-12,-28],[-13,-12]].forEach(function(b){C(b[0],b[1],2.2,SILVER,torso,{stroke:'#8A94A3','stroke-width':.8,class:'btn'});stats.buttons++;});
 [[0,-58],[0,-42],[0,-26]].forEach(function(b){C(b[0],b[1],1.7,'#DDE5EF',torso,{stroke:'#9AA7B8','stroke-width':.7});});
 var detail=G(torso,'rig-detail');parts.detail=detail;
 P('M-31,-56 L-15,-56 M31,-56 L15,-56 M-33,-4 L-18,-2 M33,-4 L18,-2','#E4D29A',detail,{fill:'none','stroke-width':1.2,'stroke-dasharray':'3 2',class:'stitch'});
 /* ---- arms ---- */
 function arm(side){
  var sh=G(body,'arm');sh.setAttribute('transform','translate('+(side<0?64:136)+' 100)');
  P('M-10,-6 Q0,-11 10,-6 L11,30 Q0,35 -11,30 Z',OLIVE,sh);
  P('M'+(side<0?-11:11)+',-6 L'+(side<0?-3:3)+',-8 L'+(side<0?-4:4)+',36 Q'+(side<0?-9:9)+',38 '+(side<0?-13:13)+',34 Z',OLIVE_D,sh,{stroke:'none',opacity:.55});
  var fore=G(sh,'fore');fore.setAttribute('transform','translate(0 32)');
  P('M-9,-2 L9,-2 L10,22 Q0,26 -10,22 Z',OLIVE_D,fore);
  var hand=G(fore,'hand');hand.setAttribute('transform','translate(0 22)');
  var hv={};
  function handVar(name,draw){var g=G(hand,'hand-'+name);draw(g);g.style.display='none';hv[name]=g;return g;}
  handVar('palm',function(g){P('M-7,-1 Q-8,9 -4,13 L4,13 Q8,9 7,-1 Q4,-3 0,-3 Q-4,-3 -7,-1 Z',SKIN,g);P('M-4,7 L-4,12 M0,8 L0,13 M4,7 L4,12','#C97F4E',g,{fill:'none','stroke-width':1.2});});
  handVar('fist',function(g){P('M-6,-1 Q-7,8 0,10 Q7,8 6,-1 Q0,-4 -6,-1 Z',SKIN,g);P('M-3,4 Q0,6 3,4','#C97F4E',g,{fill:'none','stroke-width':1.2});});
  handVar('point',function(g){P('M-6,-1 Q-7,7 0,9 Q7,7 6,-1 Q0,-4 -6,-1 Z',SKIN,g);var r=svgEl('rect',{x:-1.6,y:7,width:3.2,height:9,rx:1.6,fill:SKIN,stroke:'#2A1A10','stroke-width':1.6},g);});
  handVar('thumb',function(g){P('M-6,0 Q-7,9 0,11 Q7,9 6,0 Q0,-3 -6,0 Z',SKIN,g);P('M2,-1 Q6,-3 6,-9 Q6,-12 3.4,-11 Q1.6,-9.6 1.8,-4 Z',SKIN,g);});
  function countVar(name,n){handVar(name,function(g){P('M-6,1 Q-7,10 0,12 Q7,10 6,1 Q0,-2 -6,1 Z',SKIN,g);for(var i=0;i<n;i++){svgEl('rect',{x:-5+i*3.4,y:-9,width:2.7,height:10,rx:1.35,fill:SKIN,stroke:'#2A1A10','stroke-width':1.4},g);}});}
  countVar('count1',1);countVar('count2',2);countVar('count3',3);
  handVar('cup',function(g){P('M-7,1 Q0,-5 7,1 Q6,10 0,11 Q-6,10 -7,1 Z',SKIN,g);P('M-4,3 Q0,0 4,3','#C97F4E',g,{fill:'none','stroke-width':1.2});});
  hv.palm.style.display='';
  return{sh:sh,fore:fore,hand:hand,hv:hv};
 }
 var armL=arm(-1),armR=arm(1);parts.armL=armL.sh;parts.armR=armR.sh;parts.foreL=armL.fore;parts.foreR=armR.fore;parts.handL=armL.hand;parts.handR=armR.hand;parts.hvL=armL.hv;parts.hvR=armR.hv;
 /* ---- head ---- */
 var head=G(body,'head');head.setAttribute('transform','translate(100 92)');parts.head=head;
 P('M-9,-6 L9,-6 L8,8 Q0,12 -8,8 Z',SKIN_D,head); /* neck */
 var hairBack=G(head,'hair-back');
 P('M-34,-38 Q-38,-66 0,-70 Q38,-66 34,-38 Q35,-18 27,-10 L-27,-10 Q-35,-18 -34,-38 Z',HAIR,hairBack);
 P('M-34,-38 Q-30,-16 -24,-6 L-28,-4 Q-36,-14 -34,-38 Z',HAIR_M,hairBack,{stroke:'none',opacity:.7});
 P('M-30,-44 Q-31,-16 -22,-2 Q-12,8 0,8 Q12,8 22,-2 Q31,-16 30,-44 Q30,-62 0,-63 Q-30,-62 -30,-44 Z',SKIN,head); /* face oval-long */
 P('M22,-2 Q31,-16 30,-44 Q30,-58 18,-62 Q28,-40 24,-10 Z',SKIN_D,head,{stroke:'none',opacity:.55});
 E(-31,-26,5,8,SKIN,head);E(31,-26,5,8,SKIN,head);
 var stud=C(31,-21,2.4,SILVER,head,{stroke:'#8A94A3','stroke-width':.7,class:'stud'});parts.earStud=stud; /* HIS left ear = viewer right */
 C(31.8,-21.8,.8,'#FFFFFF',head,{stroke:'none'});
 var glow=C(31,-21,5,'rgba(255,201,102,.0)',head,{stroke:'none',class:'ear-glow'});parts.earGlow=glow;
 /* beard: Italian shape, fuller jaw (refs) */
 var beard=G(head,'beard');parts.beard=beard;
 P('M-26,-24 Q-25,-8 -15,-1 L-19,-3 Q-22,-12 -22,-22 Z',BEARD,beard);stats.beardParts++;
 P('M26,-24 Q25,-8 15,-1 L19,-3 Q22,-12 22,-22 Z',BEARD,beard);stats.beardParts++;
 P('M-15,-2 Q0,3 15,-2 L12,4 Q0,8 -12,4 Z',BEARD,beard);stats.beardParts++;
 P('M-10,-13 Q-4,-15.5 0,-14 Q4,-15.5 10,-13 Q5,-11 0,-12 Q-5,-11 -10,-13 Z',BEARD,beard);stats.beardParts++;
 P('M-3,-4 L3,-4 L2,1 L-2,1 Z',BEARD,beard);stats.beardParts++;
 /* nose + mouth */
 P('M1,-26 Q3,-20 1,-17','#C97F4E',head,{fill:'none','stroke-width':1.8});
 var mouth=G(head,'mouth');mouth.setAttribute('transform','translate(0 -8)');parts.mouth=mouth;
 var mouthOpen=E(0,1,6,4.5,'#7A3B2E',mouth,{stroke:'#2A1A10','stroke-width':1.4});parts.mouthOpen=mouthOpen;
 var smile=P('M-7,-1 Q0,4 7,-1','#2A1A10',mouth,{fill:'none','stroke-width':2.2});parts.smile=smile;
 /* eyes */
 function eye(side){
  var g=G(head,'eye');g.setAttribute('transform','translate('+(side<0?-13:13)+' -30)');
  E(0,0,6.4,8.2,'#FFFFFF',g,{stroke:'#2A1A10','stroke-width':1.4});
  C(0,.6,4.4,'#4A2A14',g,{stroke:'none'});C(0,.8,2.3,'#160B04',g,{stroke:'none'});
  C(1.6,-1.6,1.5,'#FFFFFF',g,{stroke:'none'});C(-1.6,2.4,.9,'#FFFFFF',g,{stroke:'none'});
  P('M-6.4,-3 Q0,-9 6.4,-3','#2A1A10',g,{fill:'none','stroke-width':2.6}); /* lash */
  return g;
 }
 parts.eyeL=eye(-1);parts.eyeR=eye(1);
 function brow(side){
  var g=G(head,'brow');g.setAttribute('transform','translate('+(side<0?-13:13)+' -42)');
  P('M-7,1 Q0,-2.4 7,1','#3A2317',g,{fill:'none','stroke-width':3});
  return g;
 }
 parts.browL=brow(-1);parts.browR=brow(1);
 E(-19,-16,5,3,'rgba(232,140,110,.4)',head,{stroke:'none'});E(19,-16,5,3,'rgba(232,140,110,.4)',head,{stroke:'none'});
 /* hair front: voluminous wavy locks swept forward-left (his left = viewer right) */
 var hairFront=G(head,'hair-front');parts.hair=hairFront;
 P('M-34,-36 Q-38,-58 -28,-66 Q-30,-75 -18,-77 Q-14,-83 -4,-79 Q4,-85 12,-79 Q24,-81 28,-70 Q38,-64 34,-50 Q36,-40 32,-34 Q26,-46 16,-48 Q22,-40 18,-35 Q10,-46 0,-45 Q6,-38 2,-34 Q-6,-44 -16,-42 Q-10,-36 -16,-33 Q-26,-40 -29,-33 Q-33,-36 -34,-36 Z',HAIR,hairFront);
 var lockPaths=[
  'M-28,-58 Q-24,-70 -12,-72 Q-18,-62 -20,-54 Q-25,-54 -28,-58 Z',
  'M-12,-70 Q-2,-78 8,-72 Q0,-64 -3,-56 Q-9,-62 -12,-70 Z',
  'M8,-72 Q18,-76 25,-66 Q16,-61 12,-54 Q7,-62 8,-72 Z',
  'M-24,-48 Q-15,-55 -6,-50 Q-12,-42 -18,-40 Q-23,-43 -24,-48 Z',
  'M0,-52 Q10,-57 18,-49 Q10,-43 4,-43 Q0,-47 0,-52 Z',
  'M17,-54 Q27,-54 30,-45 Q23,-41 19,-45 Q16,-49 17,-54 Z',
  'M-33,-38 Q-28,-32 -27,-24 Q-32,-26 -34,-32 Z',
  'M29,-38 Q34,-32 33,-24 Q28,-26 27,-32 Z'
 ];
 lockPaths.forEach(function(d,i){var p=P(d,i%3===0?HAIR_H:(i%3===1?HAIR_M:HAIR),hairFront,{class:'lock'});stats.locks++;});
 parts.locks=lockPaths.length;
 parts.modelStats=stats;
 parts.svg=svg;
 return svg;
}
function initThree(){
 try{
  canvasHost.textContent='';
  var svg=buildRig();
  canvasHost.appendChild(svg);
  three={svg:svg,zoom:6.2,orbitYaw:0,orbitPitch:0,lastOrbit:0,_zoomTouched:false,turn:1,turnTarget:1,hairLag:0,expr:{browY:0,eyeY:1}};
  webglStatus='svg2d';
  resizeThree();
  return true;
 }catch(e){webglStatus='fallback';return false;}
}
function resizeThree(){
 if(!three||!three.svg)return;
 var h=canvasHost.clientHeight||112;
 if(parts.detail)parts.detail.style.display=(h>=110)?'':'none';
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
 webglStatus='svg2d';
 if(!three)initThree();
}
function ease(t){return 1-Math.pow(1-t,3);}
function lerpAngle(a,b,t){var d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*t;}
var lastFrame=0;
var perfState={fps:60,pixelRatio:1,lowSince:0,frame:0,lastRenderMs:0};
function setTr(el,x,y,rot,sx,sy,cx,cy){
 if(!el)return;
 var s='translate('+x+' '+y+')';
 if(rot)s+=' rotate('+rot+' '+(cx||0)+' '+(cy||0)+')';
 if(sx!=null)s+=' scale('+sx+' '+(sy==null?sx:sy)+')';
 el.setAttribute('transform',s);
}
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
 if(document.hidden||stage.hidden)return;
 var rawDt=(ts-lastFrame)/1000;var dt=Math.min(rawDt,.05);if(!(dt>0))dt=.016;lastFrame=ts;anim.t+=dt;
 perfState.frame++;
 if(rawDt>0&&rawDt<.5)perfState.fps=perfState.fps*.92+(1/rawDt)*.08;
 var t=anim.t,now=performance.now();
 /* lip-sync envelope follower: fast attack, slower release, pauses close the mouth */
 anim.env=anim.env||0;
 var envT=(state.speaking&&lang!=='ja')?mouthAmp:0; /* JA text-only: envelope never drives the mouth */
 anim.env+=(envT-anim.env)*Math.min(1,dt*(envT>anim.env?24:12));
 if(anim.env>.5&&(anim.prevEnv||0)<=.5)anim.beatAt=now;
 anim.prevEnv=anim.env;
 var envMouth=lang==='ja'?0:(anim.env<.06?0:Math.min(1,anim.env*1.7));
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
 if(Math.abs(three.turn)<.08)three.turn=.08*(three.turnTarget<0?-1:1);
 var faceShift=Math.max(-1,Math.min(1,yaw))*3.2;
 /* pose defaults */
 var P={rootY:0,rootRot:0,torsoRot:0,torsoScale:1,headRot:0,headX:faceShift,headY:0,
  armL:8,armR:-8,foreL:-6,foreR:6,legL:0,legR:0,shinL:0,shinR:0,legSY:1,browY:0,browZL:0,browZR:0,eyeY:1,mouth:0,smile:1,glow:0,torsoY:0,handL:'palm',handR:'palm',handRotL:0,handRotR:0};
 var breath=reduced?0:Math.sin(t*1.8)*.012;P.torsoScale=1+breath;
 P.headRot=(reduced?0:Math.sin(t*.8)*2)+pointerNX*3;
 var blink=(t%3.4)>3.28?0.12:1;P.eyeY=blink;
 if(mode==='walk'&&!reduced){
  anim.walkPhase+=dt*9;var sw=Math.sin(anim.walkPhase);
  P.legL=sw*26;P.legR=-sw*26;P.shinL=Math.max(0,-sw)*30;P.shinR=Math.max(0,sw)*30;
  P.armL=8+sw*20;P.armR=-8-sw*20;P.foreL=-10;P.foreR=10;
  P.rootY=-Math.abs(Math.sin(anim.walkPhase))*3;P.rootRot=Math.sin(anim.walkPhase)*2;
  maybeDust();
 }else if(mode==='sit'||mode==='cling'){
  P.legSY=.42;var swing=reduced?0:Math.sin(t*2.2)*7;
  P.shinL=swing;P.shinR=-swing;P.armL=14;P.armR=-14;P.foreL=-8;P.foreR=8;
  P.torsoRot=3;P.headRot=reduced?0:Math.sin(t*.7)*5;
  if(mode==='cling'){P.armR=-120;P.foreR=18;P.headRot=4;}
 }else if(mode==='hang'){
  P.armL=158;P.armR=-158;P.foreL=-14;P.foreR=14;
  var dangle=reduced?0:Math.sin(t*1.9)*6;P.legL=dangle;P.legR=-dangle;P.shinL=10;P.shinR=10;
  P.rootRot=reduced?0:Math.sin(t*1.6)*3;P.headRot=-3;
 }else if(mode==='drop'){
  P.armL=130;P.armR=-130;P.legL=10;P.legR=-7;P.shinL=26;P.shinR=26;
  P.rootRot=reduced?0:Math.sin(t*7)*3;P.eyeY=blink*1.15;P.browY=-2;P.mouth=.8;P.smile=.2;
 }else if(mode==='climb'){
  var cp=reduced?0:Math.sin(t*8);
  P.armL=140+cp*22;P.armR=-140+cp*22;P.legL=cp*22;P.legR=-cp*22;P.shinL=24;P.shinR=24;
  P.rootY=reduced?0:-Math.abs(Math.sin(t*8))*2;
 }else if(mode==='hop'){
  P.legSY=.6;P.legL=-8;P.legR=8;P.shinL=20;P.shinR=20;P.armL=70;P.armR=-70;
 }else if(mode==='present'&&!reduced){
  var bp=Math.min(1,(1500-Math.max(0,(anim.modeUntil-now)))/450);
  P.torsoRot=11*(1-bp)+2;P.armL=58;P.armR=-58;P.foreL=-16;P.foreR=16;
  P.legSY=.42;P.shinL=4;P.shinR=-4;P.headRot=4;P.browY=-1.4;P.smile=1;
 }else if(mode==='held'){
  P.armL=145;P.armR=-145;var kick=reduced?0:Math.sin(t*9)*11;
  P.legL=8+kick;P.legR=8-kick;P.shinL=20;P.shinR=20;P.rootRot=reduced?0:Math.sin(t*5)*2;
 }else if(mode==='wave'&&!reduced){
  P.armR=-150;P.foreR=18+Math.sin(t*10)*22;P.headRot=4;P.browY=-1.2;
 }else if(mode==='celebrate'&&!reduced){
  var p=1-Math.max(0,(anim.modeUntil-now))/1500;P.rootY=-Math.abs(Math.sin(p*Math.PI*2))*11;
  P.armL=140;P.armR=-140;P.eyeY=Math.min(blink,.5);P.browY=-1.6;
 }else if(mode==='think'&&!reduced){
  P.headRot=8;P.armR=-24;P.foreR=104;P.browZL=5;P.browZR=-2;P.mouth=.12;P.smile=.5;
 }else if(mode==='listening'&&!reduced){
  P.headRot=7;P.torsoRot=3;P.glow=.5+Math.sin(t*4)*.25;P.browY=-1;
 }else if(mode==='point'){
  P.armL=66;P.foreL=-6;P.headRot=-4;
 }else if(mode==='speaking'){
  if(!reduced){P.headRot=Math.sin(t*3.2)*2;P.headY=Math.sin(t*2.1)*1.2;}
  if(typeof roam!=='undefined'&&roam&&roam.facePanelLeft){P.armL=64;P.foreL=-8;P.handL='point';}else{P.armR=-64;P.foreR=8;P.handR='point';}
  P.mouth=lang==='ja'?0:(reduced?.7:envMouth);P.smile=P.mouth>.15?.25:1;P.browY=-.8; /* JA: soft smile, no lip-sync; head bob above stays */
  if(anim.gesture&&now<anim.gesture.until){
   var gn=anim.gesture.name;
   if(gn==='counting'){P.armR=-40;P.foreR=70;P.handR='count'+(1+Math.floor(t*1.4)%3);}
   else if(gn==='shrug'){P.armL=38;P.armR=-38;P.foreL=-70;P.foreR=70;P.handRotL=180;P.handRotR=180;P.torsoY=-2.5;P.headRot=5;}
   else if(gn==='thumbsup'){P.armR=-30;P.foreR=95;P.handR='thumb';}
   else if(gn==='wave'){P.armR=-150;P.foreR=18+Math.sin(t*10)*22;P.handR='palm';}
   else if(gn==='beckon'){P.armR=-55;P.foreR=80+Math.sin(t*5)*22;P.handRotR=150;}
   else if(gn==='clap'){P.armL=45;P.armR=-45;P.foreL=-95+Math.sin(t*14)*12;P.foreR=95-Math.sin(t*14)*12;P.handRotL=-70;P.handRotR=70;}
  }
 }else if(mode==='spawn'&&!reduced){
  var sp=Math.min(anim.spawnT+=dt*1.6,1);P.rootY=-(1-ease(sp))*36;P.torsoScale=.7+.3*ease(sp);
  if(sp>=1){setMode('wave');anim.modeUntil=now+1500;}
 }else if(mode==='finale'&&!reduced){
  P.armL=142;P.armR=-142;P.rootY=-Math.abs(Math.sin(t*2.4))*3;P.browY=-1.6;P.eyeY=Math.min(blink,.6);
 }else if(mode==='counting'&&!reduced){
  P.armR=-40;P.foreR=70;P.handR='count'+(1+Math.floor(t*1.4)%3);P.headRot=Math.sin(t*2.8)*3;P.browY=-.8;
 }else if(mode==='shrug'&&!reduced){
  P.armL=38;P.armR=-38;P.foreL=-70;P.foreR=70;P.handRotL=180;P.handRotR=180;P.torsoY=-2.5;P.headRot=5;P.browY=-1.4;P.smile=.6;
 }else if(mode==='thumbsup'&&!reduced){
  P.armR=-30;P.foreR=95;P.handR='thumb';P.headRot=Math.sin(t*3)*2;P.browY=-1.2;
 }else if(mode==='clap'&&!reduced){
  P.armL=45;P.armR=-45;P.foreL=-95+Math.sin(t*14)*12;P.foreR=95-Math.sin(t*14)*12;P.handRotL=-70;P.handRotR=70;P.rootY=-Math.abs(Math.sin(t*7))*2;P.eyeY=Math.min(blink,.7);
 }else if(mode==='beckon'&&!reduced){
  P.armR=-55;P.foreR=80+Math.sin(t*5)*22;P.handRotR=150;P.headRot=3;P.browY=-1;
 }else if(!reduced){
  if(t>anim.nextIdle){anim.idleVar=(anim.idleVar+1)%4;anim.nextIdle=t+6+Math.random()*4;}
  var ph=(t%6)/6;
  if(anim.idleVar===1&&ph<.3){P.armL=120;P.armR=-120;P.rootY=-Math.sin(ph/.3*Math.PI)*2;}
  else if(anim.idleVar===2&&ph<.35){P.headRot=7;P.armR=-30;P.foreR=96;}
  else if(anim.idleVar===3){P.armL=16;P.armR=-16;P.foreL=-52;P.foreR=52;} /* hands in pockets */
 }
 if(mode==='hang'||mode==='climb'||mode==='held'){P.handL='fist';P.handR='fist';}
 else if(mode==='cling'){P.handR='fist';}
 else if(mode==='present'){P.handRotL=180;P.handRotR=180;}
 else if(mode==='point'){P.handL='point';}
 else if(mode==='think'){P.handR='fist';}
 else if(mode==='listening'){P.armR=-95;P.foreR=135;P.handR='cup';}
 else if(mode==='idle'&&anim.idleVar===3){P.handL='none';P.handR='none';}
 if(state.speaking&&mode!=='speaking'){P.mouth=envMouth;P.smile=P.mouth>.15?.25:1;}
 /* gentle nod (JA text-only replies): soft head bob, mouth stays closed/smile */
 if(anim.nodAt){var _np=(now-anim.nodAt)/900;if(_np<1){P.headY+=Math.sin(_np*Math.PI*2)*2.4*(1-_np);if(lang==='ja'){P.mouth=0;P.smile=1;}}else anim.nodAt=0;}
 if(state.listening)P.glow=.5+Math.sin(t*4)*.25;
 /* pose tweening: every pose change eases (>=180ms), no instant swaps */
 if(!anim.cur){anim.cur={};for(var k0 in P)anim.cur[k0]=P[k0];}
 var cur=anim.cur;
 var NUM=['rootY','rootRot','torsoRot','torsoScale','torsoY','headRot','headX','headY','armL','armR','foreL','foreR','legL','legR','shinL','shinR','legSY','browY','browZL','browZR','smile','glow','handRotL','handRotR'];
 var al=1-Math.exp(-dt*9);
 for(var ni=0;ni<NUM.length;ni++){var nk=NUM[ni];cur[nk]+=(P[nk]-cur[nk])*al;}
 cur.eyeY+=(P.eyeY-cur.eyeY)*(1-Math.exp(-dt*30));
 cur.mouth+=(P.mouth-cur.mouth)*(1-Math.exp(-dt*24));
 ['L','R'].forEach(function(sd){
  var key='hand'+sd,pend='handPend'+sd;
  if(P[key]!==cur[key]){
   if(!anim[pend]||anim[pend].v!==P[key])anim[pend]={v:P[key],at:anim.t+0.09};
   if(anim.t>=anim[pend].at){cur[key]=P[key];anim[pend]=null;}
  }else anim[pend]=null;
 });
 P=cur;
 /* squash on land */
 var sq=1,sqy=1;
 if(typeof roam!=='undefined'&&roam&&roam.squashT>0){var s=Math.sin(Math.min(1,roam.squashT)*Math.PI);sqy=1-.16*s;sq=1+.1*s;}
 /* hair secondary motion (lag behind body motion) */
 var vx=(typeof roam!=='undefined'&&roam)?(roam.x-(anim._px==null?roam.x:anim._px)):0;anim._px=(typeof roam!=='undefined'&&roam)?roam.x:0;
 three.hairLag+=((-vx*.9+(reduced?0:Math.sin(t*2.3)*1.6))-three.hairLag)*Math.min(1,dt*6);
 var zoomScale=SHIV_PAGE?(1.18-(three.zoom-3.4)/4.6*.32):1;
 var zoomDrop=SHIV_PAGE?Math.max(0,(zoomScale-1))*70:0;
 parts.root.setAttribute('transform','translate(100 '+(300+P.rootY+zoomDrop)+') rotate('+P.rootRot+') scale('+(sq*three.turn*zoomScale)+' '+(sqy*zoomScale)+') translate(-100 -300)');
 setTr(parts.shadow,0,0,0,1,1);
 setTr(parts.torso,100,168+P.torsoY,P.torsoRot,P.torsoScale,P.torsoScale,0,0);
 setTr(parts.head,100+P.headX,92+P.headY-1.1*beat,P.headRot,1,1,0,0);
 setTr(parts.hair,0,0,three.hairLag,1,1,0,-50);
 setTr(parts.armL,64,100,P.armL,1,1,0,0);setTr(parts.armR,136,100,P.armR,1,1,0,0);
 setTr(parts.foreL,0,32,P.foreL,1,1,0,0);setTr(parts.foreR,0,32,P.foreR,1,1,0,0);
 setTr(parts.legL,84,168,P.legL,1,P.legSY,0,0);setTr(parts.legR,116,168,P.legR,1,P.legSY,0,0);
 setTr(parts.shinL,0,46,P.shinL,1,1,0,0);setTr(parts.shinR,0,46,P.shinR,1,1,0,0);
 setTr(parts.eyeL,-13,-30,0,1,Math.max(.08,P.eyeY),0,0);setTr(parts.eyeR,13,-30,0,1,Math.max(.08,P.eyeY),0,0);
 setTr(parts.browL,-13,-42+P.browY-1.2*beat,P.browZL,1,1,0,0);setTr(parts.browR,13,-42+P.browY-1.2*beat,P.browZR,1,1,0,0);
 setTr(parts.handL,0,22,P.handRotL,1,1,0,0);setTr(parts.handR,0,22,P.handRotR,1,1,0,0);
 if(parts.hvL){for(var h1 in parts.hvL)parts.hvL[h1].style.display=(h1===P.handL)?'':'none';}
 if(parts.hvR){for(var h2 in parts.hvR)parts.hvR[h2].style.display=(h2===P.handR)?'':'none';}
 if(parts.mouthOpen){parts.mouthOpen.setAttribute('transform','scale(1 '+Math.max(.06,P.mouth)+')');parts.mouthOpen.style.opacity=P.mouth>.06?1:0;}
 if(parts.smile)parts.smile.style.opacity=P.smile;
 if(parts.earGlow)parts.earGlow.setAttribute('fill','rgba(255,201,102,'+(P.glow*.55)+')');
 perfState.lastRenderMs=0;
}

function dockTopMargin(){return document.documentElement.classList.contains('dock-hidden')?8:70;}
var ZONE_ACCENTS=['#E9A13B','#3FB6A8','#7C8F58','#C98BD9','#5B7FA6','#E9A13B','#D97B5A','#3FB6A8'];
function applyZoneAccent(idx){try{stage.style.setProperty('--shiv-accent',ZONE_ACCENTS[idx]||'#E9A13B');stage.dataset.zone=String(idx);}catch(e){}}
function zoneIndexFor(sel){for(var i=0;i<ZONES.length;i++)if(ZONES[i].sel===sel)return i;return -1;}
function stageSize(){var r=stage.getBoundingClientRect();if(r&&r.width>0)return{w:r.width,h:r.height};return SHIV_PAGE?{w:315,h:420}:{w:84,h:112};}
function clampPos(x,y){var sz=stageSize(),vw=window.innerWidth||1024,vh=window.innerHeight||768;var top=SHIV_PAGE?4:dockTopMargin();return{x:Math.max(4,Math.min(vw-sz.w-4,x)),y:Math.max(top,Math.min(vh-sz.h-18,y))};}
var ZONES=[{sel:'#story',key:'story'},{sel:'#projects',key:'projects'},{sel:'#experience',key:'experience'},{sel:'#trophies',key:'trophies'},{sel:'#skills',key:'skills'},{sel:'#library',key:'library'},{sel:'#inspection',key:'inspection'},{sel:'#faq',key:'faq'}];
var roam={x:0,y:0,fromX:0,fromY:0,targetX:0,targetY:0,start:0,dur:0,state:'attached',kind:'idle',anchor:null,sectionIdx:-1,pendingSection:null,attachedSince:0,nextRoam:0,settleAt:0,lastScrollAt:0,paused:false,token:0,onArrive:null,yaw:.18,roll:0,facePanelLeft:false,squashT:0,lastDwellCheck:0,frameStarted:false};
function clampRoam(){var c=clampPos(roam.x,roam.y);roam.x=c.x;roam.y=c.y;renderStage();}
function renderStage(){
 var sx=1,sy=1;
 if(roam.squashT>0){var q=Math.min(roam.squashT,1);sy=1-.16*Math.sin(q*Math.PI);sx=1+.10*Math.sin(q*Math.PI);}
 if(roam.state==='drag'){sx*=1.06;sy*=1.06;}
 stage.style.transform='translate3d('+roam.x.toFixed(1)+'px,'+roam.y.toFixed(1)+'px,0) scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';
 stage.classList.toggle('sitting',roam.state==='attached'&&!!roam.anchor&&roam.anchor.mode==='sit');
 stage.classList.toggle('dragging',roam.state==='drag');
 stage.classList.toggle('controls-below',roam.y<120);
 stage.dataset.roamState=roam.state;
 stage.dataset.section=String(roam.sectionIdx);
 if(!bubble.hidden)positionBubble();
}
function poseFor(anchor){return anchor?(anchor.mode==='sit'?'sit':anchor.mode==='hang'?'hang':'cling'):'idle';}
function expirePose(){
 if(SHIV_PAGE){setMode(state.speaking?'speaking':state.listening?'listening':'idle');return;}
 if(panel&&!panel.hidden){setMode(state.speaking?'speaking':state.listening?'listening':'sit');return;}
 if(roam.state==='attached'&&roam.anchor)setMode(poseFor(roam.anchor));
 else if(roam.state==='panel')setMode('sit');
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
var SEAT_FRAC=0.34; /* hip height as fraction of stage height from stage bottom */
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
 var sz=stageSize(),x,y,seatY,line=null;
 if(label==='photo'||label==='map'){
  seatY=d.top;
  x=(label==='photo')?(d.right-sz.w-6):(d.left+d.width*.62-sz.w/2);
  y=seatY-sz.h+sz.h*SEAT_FRAC;
 }else{
  line=titleLineRect(el,d);
  seatY=line.top;
  /* sit ON the title near its right end: seat on the letters' top edge,
     body above the text line, legs dangling at the end of the title. */
  x=line.right-sz.w*0.62;
  y=seatY-sz.h+sz.h*SEAT_FRAC;
 }
 return{x:x,y:y,doc:d,seatY:seatY,line:line};
}
var ANCHOR_DEFS={
 '-1':[{sel:'.photo-frame',mode:'sit',label:'photo'},{sel:'#mapboard',mode:'sit',label:'map'},{sel:'#home h1',mode:'sit',label:'hero-title'}],
 '0':[{sel:'#story .zone-head h2',mode:'sit',label:'heading'},{sel:'#story .card h3',mode:'sit',label:'cardtitle'}],
 '1':[{sel:'#projects .zone-head h2',mode:'sit',label:'heading'},{sel:'#projects h3.mt40',mode:'sit',label:'filterbar'},{sel:'#projects h3.mt28',mode:'sit',label:'featured-title'},{sel:'#projects .proj:not(.filter-hidden) h3',mode:'sit',label:'cardtitle'}],
 '2':[{sel:'#experience .zone-head h2',mode:'sit',label:'heading'},{sel:'#experience .t-item h3',mode:'sit',label:'cardtitle'}],
 '3':[{sel:'#trophies .zone-head h2',mode:'sit',label:'heading'},{sel:'#trophies .card h3',mode:'sit',label:'cardtitle'}],
 '4':[{sel:'#skills .zone-head h2',mode:'sit',label:'heading'},{sel:'#skills .card h3',mode:'sit',label:'cardtitle'}],
 '5':[{sel:'#library .zone-head h2',mode:'sit',label:'heading'},{sel:'#library .card h3',mode:'sit',label:'cardtitle'}],
 '6':[{sel:'#inspection .zone-head h2',mode:'sit',label:'heading'},{sel:'#inspection h3',mode:'sit',label:'cardtitle'}],
 '7':[{sel:'#faq .zone-head h2',mode:'sit',label:'heading'},{sel:'#faq summary',mode:'sit',label:'summary'}],
 '8':[{sel:'#contact h3',mode:'sit',label:'heading'},{sel:'#finale h3',mode:'sit',label:'finale'}]
};
function buildAnchors(idx){
 var defs=ANCHOR_DEFS[String(idx)]||[{sel:'h1',mode:'sit',label:'heading'},{sel:'h2',mode:'sit',label:'heading'},{sel:'h3',mode:'sit',label:'cardtitle'}];
 var out=[];
 defs.forEach(function(def){
  var els=[];try{els=Array.prototype.slice.call(document.querySelectorAll(def.sel));}catch(e){}
  for(var i=0;i<els.length;i++){
   var el=els[i];
   try{var cs=window.getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;}catch(e){}
   if(el.hidden)continue;
   var pt=anchorDocPoint(el,def.mode,def.label);
   if(pt){out.push({el:el,mode:def.mode,label:def.label,section:idx,docX:pt.x,docY:pt.y,doc:pt.doc,seatDocY:pt.seatY,line:pt.line,tag:el.tagName});break;}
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
 /* title-letter coverage: legs (centre strip below seat) must not cover letters */
 if(anchor.line){
  var sz=stageSize(),sy=window.scrollY||0;
  var lineV={left:anchor.line.left-(window.scrollX||0),right:anchor.line.right-(window.scrollX||0),top:anchor.line.top-sy,bottom:anchor.line.bottom-sy};
  var legs={left:pt.x+sz.w*0.36,right:pt.x+sz.w*0.64,top:pt.y+sz.h*(1-SEAT_FRAC),bottom:pt.y+sz.h};
  /* legs may dangle over the title's right-end letters (sitting ON the title);
     fail only when they cover letters away from the right end */
  if(rectOverlapArea(legs,lineV)>4&&legs.right<lineV.right-6)return false;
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
   out.push({anchor:a,x:pt.x,y:pt.y,seatY:pt.y+stageSize().h*(1-SEAT_FRAC)});
  });
 }
 return out;
}
function findLedgeBelow(x,y){
 var sz=stageSize(),feetY=y+sz.h;
 var cands=collectLedges().filter(function(L){return L.seatY>=feetY-24&&anchorVisible(L.anchor);});
 cands.sort(function(a,b){return (a.seatY-b.seatY)||(Math.abs(a.x-x)-Math.abs(b.x-x));});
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
 var seatY=anchor.seatDocY-sy;
 return seatY>=dockTopMargin()+sz.h*(1-SEAT_FRAC)-46&&seatY<vh-24; /* allow sitting on titles near the top; dock auto-hides on scroll */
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
  var mapEl=document.getElementById('mapboard');var md=mapEl?docRect(mapEl):null;
  if(map&&md&&md.vTop<(window.innerHeight||768)*.55&&anchorVisible(map))return map;
  return photo||solveAnchor(anchors);
 }
 return solveAnchor(anchors);
}
function chooseSitAnchor(idx){
 return solveAnchor(collectAnchors(idx));
}
/* ---- motion ---- */
function moveToPoint(x,y,kind,opts){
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
 else if(opts.panel){setMode(state.speaking?'speaking':'sit');}
 else if(opts.present&&!reduced){setMode('present');anim.modeUntil=performance.now()+1500;}
 else if(roam.anchor)setMode(poseFor(roam.anchor));
 else setMode('idle');
 if(opts.fixRest&&!opts.anchor&&restingOverlap(roam.x,roam.y)>0.10){
  var ledge=findLedgeBelow(roam.x,roam.y);
  if(ledge){moveToAnchor(ledge,reduced?'teleport':'hop',{});return;}
 }
 if(opts.tip){
  var tipKey=opts.tip;
  setTimeout(function(){autoSpeakZone(tipKey);},reduced?0:400);
 }
 roam.nextRoam=performance.now()+9000+Math.random()*6000;
 roam.settleAt=(roam.anchor&&(roam.anchor.mode==='hang'||roam.anchor.mode==='cling'))?performance.now()+900:0;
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
 if(idx===-1&&roam.state==='attached'&&roam.anchor&&roam.anchor.label==='photo'){
  var mapA=chooseEntryAnchor(-1,'down');
  if(mapA&&mapA.label==='map')moveToAnchor(mapA,reduced?'teleport':'drop',{});
 }
}
function travelTo(i,manual){
 if(i<0||i>=ZONES.length)return;
 state.zoneIdx=i;roam.sectionIdx=i;state.sectionIdx=i;
 if(manual)state.manualUntil=Date.now()+4500;
 applyZoneAccent(i);spawnStar(i);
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
function arrive(i){gesture('present',1400);gesture('celebrate',1500);tipFor(ZONES[i].key);}
function goBasecamp(manual){
 state.zoneIdx=-1;if(manual)state.manualUntil=Date.now()+4500;
 setSection(-1,'basecamp');celebrate();tipFor('basecamp');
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
 if(snap||reduced){roam.token++;roam.x=c.x;roam.y=c.y;roam.state='panel';setMode(state.speaking?'speaking':'sit');renderStage();}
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
 if(!drag.moved&&Math.hypot(cx-drag.sx,cy-drag.sy)>8){
  drag.moved=true;dragMoved=true;roam.token++;roam.state='drag';roam.dur=0;roam.onArrive=null;
  stage.classList.add('dragging');setMode('held');
 }
 if(drag.moved){var c=clampPos(cx-drag.ox,cy-drag.oy);drag.tx=c.x;drag.ty=c.y;}
}
function dragEnd(){
 if(!drag.active)return;
 var wasDrag=drag.moved;drag.active=false;drag.moved=false;
 stage.classList.remove('dragging');
 if(!wasDrag)return;
 if(SHIV_PAGE)return;
 if(panel&&!panel.hidden&&!SHIV_PAGE){moveToPanelEdge();return;}
 refreshGeometry();
 var ledge=findLedgeBelow(roam.x,roam.y);
 if(ledge){moveToAnchor(ledge,reduced?'teleport':'drop',{});}
 else{
  var sz=stageSize(),vh=window.innerHeight||768;
  var bx=clampPos(roam.x,vh-sz.h-18);
  moveToPoint(bx.x,bx.y,reduced?'teleport':'drop',{idle:true,fixRest:true});
 }
}
stage.addEventListener('pointerdown',function(ev){
 if(SHIV_PAGE)return;
 if(ev.target===btnMin||ev.target===btnClose||ev.target===btnVoice)return;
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
function autoSpeakZone(key){
 if(SHIV_PAGE)return;
 var idx=key==='basecamp'?-1:key==='finale'?8:zoneIndexFor('#'+({story:'story',projects:'projects',experience:'experience',trophies:'trophies',skills:'skills',library:'library',inspection:'inspection',faq:'faq'}[key]||key));
 var zs=zoneAutoState[String(idx)]||(zoneAutoState[String(idx)]={plays:0,lastExit:0});
 _lastBubbleKey='tip.'+key;
 /* homepage is silent: zone arrival shows only the hint pill, never audio */
 zs.plays++;
 showHint(6000);
}
/* ---- shared frame loop ---- */
var lastRoamTs=0,scrollTick=false,scrollEndTimer=null;
function roamTick(ts,dt){
 if(document.hidden||stage.hidden||SHIV_PAGE)return;
 var now=performance.now();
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
  if(!reduced&&panel.hidden&&now-roam.lastScrollAt>2200){
   if(roam.settleAt&&now>=roam.settleAt){roam.settleAt=0;var sit=chooseSitAnchor(roam.sectionIdx);if(sit&&sit!==roam.anchor)moveToAnchor(sit,'hop',{});}
   else if(now>=roam.nextRoam)roamWithinSection();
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
 requestAnimationFrame(frameLoop);
 var dt=Math.min((ts-lastRoamTs)/1000,.05);if(!(dt>0))dt=.016;lastRoamTs=ts;
 roamTick(ts,dt);
 if(three)animate(ts,true);
}
function startFrameLoop(){if(roam.frameStarted)return;roam.frameStarted=true;requestAnimationFrame(frameLoop);}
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
stage.addEventListener('focus',function(){engaged=true;});
stage.addEventListener('click',function(){engaged=true;});
document.addEventListener('keydown',function(ev){
 var tag=ev.target&&ev.target.tagName;
 if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(ev.target&&ev.target.isContentEditable)||ev.target===input)return;
 if(!panel.hidden)return;
 var k=ev.key,dx=0,dy=0;
 if(k==='ArrowRight'||k==='d'||k==='D')dx=1;
 if(k==='ArrowLeft'||k==='a'||k==='A')dx=-1;
 if(k==='ArrowDown'||k==='s'||k==='S')dy=1;
 if(k==='ArrowUp'||k==='w'||k==='W')dy=-1;
 if(!dx&&!dy)return;
 if(k.indexOf('Arrow')===0&&!(engaged||document.activeElement===stage||document.activeElement===document.body||!document.activeElement))return;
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
if(foot&&'IntersectionObserver' in window){new IntersectionObserver(function(es){if(es[0].isIntersecting){setMode('finale');anim.modeUntil=performance.now()+4000;tipFor('finale');}},{threshold:.25}).observe(foot);}
var lastBadgeCount=0;try{lastBadgeCount=(JSON.parse(ls('atlas-badges')||'[]')||[]).length;}catch(e){}
setInterval(function(){try{var n=(JSON.parse(ls('atlas-badges')||'[]')||[]).length;if(n>lastBadgeCount){lastBadgeCount=n;celebrate();}}catch(e){}},1600);
function syncViewportVars(){
 var vv=window.visualViewport;
 var h=vv?vv.height:(window.innerHeight||768);
 root.style.setProperty('--shiv-vvh',h+'px');
 var kb=0;if(vv)kb=Math.max(0,(window.innerHeight||h)-vv.height-(vv.offsetTop||0));
 root.style.setProperty('--shiv-kb',kb+'px');
 clampRoam();positionBubble();resizeThree();
 if(panel&&!panel.hidden)moveToPanelEdge(true);
}
if(window.visualViewport){window.visualViewport.addEventListener('resize',syncViewportVars);window.visualViewport.addEventListener('scroll',syncViewportVars);}
window.addEventListener('orientationchange',function(){setTimeout(syncViewportVars,60);});
var trail=el('div');trail.setAttribute('aria-hidden','true');trail.className='shiv-trail';trail.style.display='none';
document.body.appendChild(trail);
function syncTrail(){trail.style.display='none';}
function roamInit(){
 refreshGeometry();
 roam.sectionIdx=currentSection();state.sectionIdx=roam.sectionIdx;
 state.zoneIdx=roam.sectionIdx>=0&&roam.sectionIdx<8?roam.sectionIdx:-1;
 var anchor=chooseEntryAnchor(roam.sectionIdx,'down');
 if(anchor){var pt=anchorPoint(anchor);if(pt){roam.x=pt.x;roam.y=pt.y;}roam.anchor=anchor;roam.state='attached';setMode(poseFor(anchor));}
 else{var c=clampPos((window.innerWidth||1024)-120,(window.innerHeight||768)-180);roam.x=c.x;roam.y=c.y;}
 roam.attachedSince=performance.now();roam.nextRoam=performance.now()+9000;
 renderStage();
}
function getRoamState(){var sz=stageSize();return{x:Math.round(roam.x),y:Math.round(roam.y),w:sz.w,h:sz.h,seatY:Math.round(roam.y+sz.h*(1-SEAT_FRAC)),state:roam.state,kind:roam.kind,sectionIdx:roam.sectionIdx,zoneIdx:state.zoneIdx,anchor:roam.anchor?{mode:roam.anchor.mode,label:roam.anchor.label,section:roam.anchor.section,tag:roam.anchor.tag,seatDocY:roam.anchor.seatDocY}:null,yaw:roam.yaw,paused:roam.paused,pendingSection:roam.pendingSection};}

/* ================= Init ================= */
function start(){
 setMode2(SHIV_PAGE?(explicitTextChoice?'text':'voice'):(ss('shiv-mode')==='voice'?'voice':'text'));
 renderAllText();
 var ok=initThree();
 if(!ok)fallback2D();
 var _ld=document.getElementById('shivLoading');if(_ld)_ld.remove(); /* first frame rendered (or 2D fallback shown) */
 syncViewportVars();
 if(SHIV_PAGE){
  roam.state='page';renderStage();startFrameLoop();
  addMsg(t('ui.greet'),'bot',null,{key:'ui.greet'});
  addMsg(t('ui.greetSub'),'bot',null,{key:'ui.greetSub'});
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
  if(reduced){showBubble(t('ui.greet'),7000);expirePose();if(window.__shivOpenOnLoad)openChat();return;}
  setMode('spawn');anim.spawnT=0;expireModeFallback(900);
  setTimeout(function(){_lastBubbleKey='ui.greet';showBubble(t('ui.greet'),7500);if(window.__shivOpenOnLoad)openChat();},900); /* silent homepage greeting: wave + hint only */
 }
 var ps=document.getElementById('pressStart');
 var psWasVisible=!!(ps&&!ps.hidden);
 if(ps&&!ps.hidden){
  ps.addEventListener('click',function(){unlockAudio();});
  var mo=new MutationObserver(function(){if(ps.hidden){mo.disconnect();greet();}});
  mo.observe(ps,{attributes:true,attributeFilter:['hidden']});
 }else greet();
 if(pageKind==='certificates')setTimeout(function(){tipFor('certificates');},2500);
 if(pageKind==='hire')setTimeout(function(){tipFor('hire');},2500);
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
 ans_experience:'Tech Support Executive at Kochar Tech, self-employed web and security developer, and three years leading sales and marketing at LPU.',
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
 try{fetch('assets/voice/envelopes.json').then(function(r){return r.json();}).then(function(j){clipEnvelopes=j;}).catch(function(){});}catch(e){}
}
function driveMouthFromAnalyser(useAnalyser){
 if(clipAmpTimer)clearInterval(clipAmpTimer);
 loadEnvelopes();
 var buf=new Uint8Array(useAnalyser&&analyser?analyser.frequencyBinCount:0);
 clipAmpTimer=setInterval(function(){
  if(!state.speaking){clearInterval(clipAmpTimer);clipAmpTimer=null;mouthAmp=0;return;}
  if(useAnalyser&&analyser&&sharedAudioCtx&&sharedAudioCtx.state==='running'){analyser.getByteTimeDomainData(buf);var sum=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;sum+=v*v;}mouthAmp=Math.min(1,Math.sqrt(sum/Math.max(buf.length,1))*3.2);}
  else if(clipEnvelopes&&currentClipKey&&clipEnvelopes[currentClipKey]&&currentClip){
   var env=clipEnvelopes[currentClipKey],idx=Math.floor((currentClip.currentTime||0)*20);
   mouthAmp=env[Math.min(idx,env.length-1)]||0;
  }else{
   var tt=performance.now()/1000,cyc=tt%1.5;
   mouthAmp=cyc<1.05?Math.max(0,Math.min(1,.3+.3*Math.sin(tt*13)+.18*Math.sin(tt*27+1))):0;
  }
 },50);
}
function stopClipOnly(){if(currentClip){try{currentClip.pause();currentClip.currentTime=0;}catch(e){}currentClip=null;}if(clipAmpTimer){clearInterval(clipAmpTimer);clipAmpTimer=null;}}
function playClip(key,opts){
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
  if(pr&&pr.then)pr.then(function(){setSpeaking(true);setMode('speaking');hideAudioError();},function(){failClip();});
  else if(pr&&pr.catch)pr.catch(failClip);
  setTimeout(function(){if(currentClip===audio&&state.speaking&&audio.paused&&audio.currentTime===0)failClip();},2500);
  driveMouthFromAnalyser(useAnalyser);
  return true;
 }catch(e){failClip();return false;}
}
var _stopSpeaking=stopSpeaking;
stopSpeaking=function(){stopClipOnly();_stopSpeaking();};
/* Wire clips into signature moments */
var _showBubble=showBubble;
showBubble=function(text,ms){_showBubble(text,ms);};
var _tipFor=tipFor;
tipFor=function(key){autoSpeakZone(key);};
var _ynChips=ynChips;
ynChips=function(){_ynChips();playClip('hiring_ask');};
var _hireYes=hireYes;
hireYes=function(){_hireYes();playClip('hiring_yes');gesture('thumbsup',1100);gesture('celebrate',1500);};
var _greeted=false;
var _openChat=openChat;
openChat=function(focus){var first=!_greeted;_openChat(focus);if(first){_greeted=true;playClip('greeting');}};
setInterval(function(){try{var n=(JSON.parse(ls('atlas-badges')||'[]')||[]).length;if(window.__shivBadgeClipN==null)window.__shivBadgeClipN=n;if(n>window.__shivBadgeClipN){window.__shivBadgeClipN=n;playClip('badge');gesture('clap',1400);}}catch(e){}},1700);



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
var _tipForMusic=tipFor;
tipFor=function(key){_tipForMusic(key);if(key==='finale')Music.finaleChord();};


/* Test hooks (no user data exposed) */
window.Shiv={
 ask:ask,matchIntent:matchIntent,moveToZone:moveToZone,travelTo:travelTo,
 openChat:openChat,closeChat:closeChat,startListening:startListening,stopListening:stopListening,
 speak:speak,stopSpeaking:stopSpeaking,
 getState:function(){return{mode:state.mode,chatMode:state.chatMode,zoneIdx:state.zoneIdx,sectionIdx:roam.sectionIdx,lastDemo:state.lastDemo,voiceOn:state.voiceOn,listening:state.listening,speaking:state.speaking,lang:lang,mouthAmp:mouthAmp,webgl:webglStatus,roam:getRoamState(),audio:getAudioState(),perf:{fps:Math.round(perfState.fps),pixelRatio:1,lastRenderMs:0,rig:parts.modelStats?parts.modelStats.rig:'',svgNodes:parts.modelStats?parts.modelStats.svgNodes:0,locks:parts.modelStats?parts.modelStats.locks:0,pockets:parts.modelStats?parts.modelStats.pockets:0,buttons:parts.modelStats?parts.modelStats.buttons:0,beardParts:parts.modelStats?parts.modelStats.beardParts:0,earringSide:parts.modelStats?parts.modelStats.earringSide:'',headRatio:parts.modelStats?parts.modelStats.headRatio:0,eyeRatio:parts.modelStats?parts.modelStats.eyeRatio:0}};},
 setVoice:function(v){setMode2(v?'voice':'text',{explicit:true});},setMode:function(v){setMode2(v,{explicit:true});},
 _setLang:setLang,_t:t,playClip:playClip,CLIP_EN:CLIP_EN,music:Music,
 unlockAudio:unlockAudio,getAudioState:getAudioState,
 roam:{getState:getRoamState,anchors:function(idx){return collectAnchors(idx).map(function(a){return{mode:a.mode,label:a.label,section:a.section,tag:a.tag,seatDocY:a.seatDocY,visible:anchorVisible(a)};});},setSection:setSection,nudge:nudgeShiv,moveToPanelEdge:moveToPanelEdge,returnToAnchor:returnToAnchor,refreshGeometry:refreshGeometry,currentSection:currentSection,ledges:collectLedges,restingOverlap:restingOverlap,findLedgeBelow:findLedgeBelow},_buildModel:buildRig,_animate2D:animate,_setMouthAmp:function(v){mouthAmp=v;},_setMode:function(m){anim.pendingGesture=null;anim.modeUntil=0;state.mode=m;},_gesture:gesture,_gestureState:function(){return anim.gesture||null;},_charBBox:charBBox,_pose:function(){return anim.cur||null;},_three:function(){return three;},_parts:function(){return parts;},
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
function promptHiring(){if(hire.prompted||hire.stage!=='idle')return;hire.prompted=true;hire.stage='asked';ynChips();gesture('beckon',1800);}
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
 row.appendChild(wa);row.appendChild(ml);card.appendChild(row);
 log.appendChild(card);scrollLog();
 hireSay(t('h.fit'),null,{key:'h.fit'});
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
 var q=String(raw||'').trim();if(!q)return Promise.resolve(null);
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
   return _ask(q,fromChip).then(function(r){screeningPrompt();return r;});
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
