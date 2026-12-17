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
 'ui.name':'Shiv','ui.tagline':"Suryansh's guide",'ui.chat':'Chat with Shiv','ui.ask':'Ask me anything…','ui.send':'Send',
 'ui.greet':"Hi, I'm Shiv — Suryansh's guide. Ask me anything!",
 'ui.greetSub':"I can talk about his projects, skills and experience — or walk you around the Atlas. Switch to Voice mode to hear me speak.",
 'ui.note':"Shiv is a scripted guide built from Suryansh's verified CV facts. For anything else, email Suryansh.",
 'ui.privacy':'Voice uses your browser\u2019s speech service; Shiv stores no audio. Mic starts only when you tap it.',
 'ui.voiceOn':'Voice: On','ui.voiceOff':'Voice: Off','ui.modeText':'Chat mode','ui.musicOn':'Background music on','ui.musicOff':'Background music off','ui.music':'Music','ui.modeVoice':'Voice mode','ui.modeHint':'Prefer talking? Switch to Voice mode.','ui.modeTextNote':'Chat mode: silent, typing only.','ui.voiceHint':'Voice mode is on — tap the mic to speak. Shiv will answer out loud.','ui.silentTip':'Tip: if you can\u2019t hear Shiv, check your device isn\u2019t on silent.','ui.voiceInputUnsupported':'Voice input isn\u2019t supported in this browser — type your question and Shiv will still answer out loud.','ui.voiceOutputUnsupported':'Spoken answers aren\u2019t available in this browser, so Shiv will reply in text.','ui.audioRetry':'Sound couldn\u2019t start in this browser. Tap retry to enable Shiv\u2019s voice.','ui.retry':'Retry sound','ui.musicTitle':'Background music','ui.mic':'Voice input','ui.listening':'Listening… speak now',
 'ui.micDenied':"I couldn't access the microphone — no problem, typing works just as well.",
 'ui.micUnsupported':"Voice input isn't supported in this browser — typing works just as well.",
 'ui.micError':"I didn't catch that. Try again, or type your question.",
 'ui.thinking':'Shiv is thinking…','ui.collapse':'Minimise Shiv','ui.close':'Hide Shiv','ui.reopen':'Shiv','ui.openChat':'Chat with Shiv',
 'ui.hintMove':'Use \u2190 \u2192 or tap a zone to move Shiv. Click Shiv to chat.',
 'ui.hintSwipe':'Tap a zone to send Shiv there. Tap Shiv to chat.',
 'ui.fallback':"I don't have that in my guidebook yet. Try one of these, or email Suryansh directly:",
 'ui.suggest':'Closest matches:',
 'chip.who':'Who is Suryansh?','chip.projects':'Show me projects','chip.hire':'Is he available to hire?','chip.cv':'Download CV','chip.contact':'Contact','chip.soc':"What's the SOC demo?",'chip.why':'Why hire Suryansh?','chip.tour':'Give me a tour',
 'act.openDemo':'Open demo','act.toggleTheme':'Switch theme','act.switchLang':'Switch to Japanese','act.github':'GitHub','act.cv':'Download CV','act.whatsapp':'WhatsApp','act.email':'Email','act.linkedin':'LinkedIn','act.goZone':'Take me there','act.certs':'See certificates','act.hire':'Hiring page',
 'tip.basecamp':"Welcome to Basecamp! I'm Shiv. Tap a zone on the map and I'll walk you there — or ask me anything.",
 'tip.story':"Story Ridge: support, security and the web — Suryansh's triangle. The short version is in the cards.",
 'tip.projects':"The Workshops! Ten live demos — tap any Live Demo to play with a real working build.",
 'tip.experience':"Route Log: Kochar Tech by day, WordPress builds by night. 60%+ conversion, 100% CSAT.",
 'tip.trophies':"Trophy Shelf — proof, not promises. The Google Cybersecurity Certificate lives here too.",
 'tip.skills':"The Toolbelt: web, AI automation, SEO/GEO, security, support and marketing tools.",
 'tip.library':"The Library: B.Tech CSE (Cyber Security), LPU 2026, CGPA 7.67 — plus seven certificates.",
 'tip.inspection':"Inspection Post: Suryansh audited this very page with his own toolkit — SEO 95, GEO 91. Honest scores inside.",
 'tip.faq':"The Noticeboard answers the common questions. Anything else? Ask me!",
 'tip.finale':"Level complete! The next level is a conversation — CV, WhatsApp and email are right here.",
 'tip.certificates':"The Library annex: every certificate, verifiable. Ask me about any of them.",
 'tip.hire':"Hiring page: roles, availability and the fastest ways to reach Suryansh. Ask me anything.",
 'a.greeting':"Hi! I'm Shiv, Suryansh's guide around the Atlas. Ask me about his projects, skills, experience or availability — or tap a zone and I'll walk you there.",
 'a.who':"Suryansh Thakur is a Delhi NCR-based technologist working where front-end development, AI automation, SEO/GEO and cybersecurity meet. By day he's a Tech Support Executive at Kochar Tech in Gurugram (60%+ conversion in his first month, 100% CSAT); he also builds WordPress websites as a self-employed developer. B.Tech in Computer Science (Cyber Security) from Lovely Professional University, 2026, CGPA 7.67/10.",
 'a.background':"His path: B.Tech CSE (Cyber Security) at LPU (2022–2026) with a front-end web and game development focus; three years leading sales and marketing at LPU's Division of Youth Capital; a year running marketing and the website at Vidyut Technology; self-employed WordPress/web and security development since November 2025; and Tech Support Executive at Kochar Tech since August 2026. That mix is why his projects span AI tools, SEO, social media, CRM and security.",
 'a.education':"B.Tech in Computer Science and Engineering (Cyber Security) from Lovely Professional University, Jalandhar — 2022 to 2026, CGPA 7.67/10, with a Game Development minor — an interdisciplinary focus on front-end web and game development (coursework included Unity, Blender and Maya; his Atlas Runner demo rebuilds that training as browser 3D in Three.js). Before that: CBSE Class XII Science (2022, 70%) and Class X (2020, 70%) at Greenway Modern School, New Delhi.",
 'a.experience':"Four stops on the Route Log: Tech Support Executive at Kochar Tech, Gurugram (Aug 2026–present) — CRM data and cloud queries, 60%+ conversion, 100% CSAT. Self-employed WordPress/web and security developer (Nov 2025–present). Head of Sales & Marketing at LPU's Division of Youth Capital (Aug 2023–May 2026). Marketing & Website Manager at Vidyut Technology (Jun 2024–May 2025). Ask about any one of them.",
 'a.kochar':"At Kochar Tech (Udyog Vihar, Gurugram) Suryansh is a Tech Support Executive in the Tech Support (Phygital) team since August 2026, handling CRM-based data and cloud queries. Results: 60%+ conversion in his first month and a 100% CSAT score. His CRM dashboard and AI Support Copilot demos come straight from this work.",
 'a.selfemployed':"Since November 2025 Suryansh has run a self-employed practice building WordPress websites with security, speed, SEO and UX baked in — customised themes and plugins, events, forms and blogs. The ten Atlas workshops grew out of these experiments.",
 'a.youthcapital':"From August 2023 to May 2026 he was Head of Sales & Marketing at LPU's Division of Youth Capital — three years leading campaigns, outreach and a team. It's where his sales and marketing instincts (and the CRM/ROI demos) come from.",
 'a.vidyut':"At Vidyut Technology (June 2024–May 2025) he was Marketing & Website Manager — fresh content, SEO basics and a consistent online presence. His first taste of owning a web property end to end.",
 'a.projects':"Ten live, working demos — every one runs in your browser with sample data: ECHO AI (task assistant), SEO+GEO Audit Toolkit, Phishing Awareness Trainer, Social Media Content Planner, CRM Sales Pipeline, AI Workflow Builder, Campaign ROI Planner, AI Support Copilot, the SOC Log Triage Console and Atlas Runner, a playable endless-runner game. Ask about any by name, or tap Workshops and I'll walk you there.",
 'a.demo.echo':"ECHO AI — the Dawn Desk (Workshop No. 1) is Suryansh's B.Tech capstone: an intelligent work assistant that captures tasks, auto-categorises them by type and effort, suggests what to do next, and builds a time-blocked 'Plan my day' with breaks and overload nudges. Built in vanilla JavaScript with localStorage persistence.",
 'a.demo.seo':"The SEO + GEO Audit Toolkit — the Inspector's Ledger (Workshop No. 2) scores pages for both Google and AI answer engines: 11 SEO checks (title, meta, headings, alt text, links) and 10 GEO checks for AI-answer readiness, plus keyword density, readability and a prioritised fix list. It audited this very site — see the Inspection Post (SEO 95/100, GEO 91/100).",
 'a.demo.phishing':"The Phishing Awareness Trainer — the Case File (Workshop No. 3) shows 10 simulated emails and asks you to click the red flags, with scoring and a category breakdown. It grew out of a real phishing awareness campaign Suryansh runs for a local business (Jan 2026–present). All fictional, zero credential fields.",
 'a.demo.social':"The Social Media Content Planner — the Sticker Studio (Workshop No. 4) is a weekly content calendar for Instagram, LinkedIn, X and YouTube with a composer that enforces real per-platform character limits, hashtag suggestions, content pillars, best-time hints and export.",
 'a.demo.crm':"The CRM Sales Pipeline Dashboard — the Sales Floor (Workshop No. 5) is a 6-stage Kanban with drag-and-drop lead cards, a weighted revenue forecast, stage conversion stats and a due-today/overdue follow-up panel — modelled on his Kochar Tech CRM work.",
 'a.demo.workflow':"The AI Workflow Automation Builder — the Conveyor Works (Workshop No. 6) chains trigger \u2192 AI step \u2192 action from a step library, with three templates (lead follow-up, ticket triage, content repurposing), a run simulation with timestamped logs, and a time-saved estimator.",
 'a.demo.roi':"The Marketing Campaign ROI Planner — the Trading Desk (Workshop No. 7) plans four channels with leads, revenue and ROAS per channel, break-even insights, ROAS-based budget re-allocation and saved scenarios you can compare.",
 'a.demo.copilot':"The AI Support Copilot — the Night-Shift Console (Workshop No. 8) reads support tickets, detects intent and sentiment with confidence scores and highlighted cues, drafts editable replies, flags escalations and tracks CSAT. Honest note: it's rule-based and on-device — no live AI model — modelled on his Kochar support work.",
 'a.demo.soc':"The SOC Log Triage Console — the Watchtower (Workshop No. 9) simulates a Security Operations Center desk: fictional alerts stream in (brute force, malware, DNS tunnelling), each with transparent rule-based severity scoring and a visible breakdown; you acknowledge, escalate or close them in a triage queue with assignments, filters and MTTR-style stats. All data is fictional — it demonstrates SOC L1 triage workflow, not a specific SIEM product.",
 'a.demo.atlas':"Atlas Runner — the Trail Run (Workshop No. 10) is a 3D endless runner built with Three.js: you run behind a mini-Shiv through foggy mountain trails across three lanes — jump, slide, ride ramps and collect stamps as the trail speeds up, with generative music. Under the hood: a fixed-timestep game loop, gravity physics, collision checks and procedural spawning with fairness rules, plus level and zone progression. It comes from Suryansh's B.Tech Game Development minor (coursework included Unity, Blender and Maya) — this is honest browser 3D, not a Unity build, so it runs right in your browser.",
 'a.demoTech':"Every demo is hand-built in vanilla HTML, CSS and JavaScript — no build step, no backend, no live AI calls. They run entirely in your browser with sample data and localStorage persistence. The logic is unit-tested, and each demo states its honest limits on the page.",
 'a.skills':"Six toolbelts: Web (HTML5, CSS3, JavaScript, WordPress, Three.js/WebGL, GSAP, Git/GitHub), AI Automation (prompt engineering, workflow automation, AI-assisted support flows), SEO & GEO (technical and on-page SEO, AI-search readiness, content analysis), Security (Nmap, Wireshark, Metasploit, Kali Linux, incident response, log analysis), Support & CRM (CRM-based support, cloud queries, sales pipelines, CSAT-focused service) and Marketing (social planning, campaign ROI, sales leadership) — plus Python, Java and C++.",
 'a.skills.web':"Web: HTML5, CSS3, JavaScript, WordPress (themes/plugins customisation), Three.js/WebGL, GSAP motion, responsive UI and Git/GitHub workflows. This site itself is the proof — vanilla code, no build step.",
 'a.skills.ai':"AI automation: prompt engineering, workflow automation design, AI-assisted support flows and ECHO AI. His demos are honest about method — rule-based and simulated where labelled, never fake 'live AI' claims.",
 'a.skills.seo':"SEO & GEO: technical SEO, on-page SEO, AI-search (GEO) readiness, content and readability analysis — audited with his own toolkit, which scored this site SEO 95/100 and GEO 91/100.",
 'a.skills.security':"Security: Nmap, Wireshark, Metasploit, Kali Linux, Linux, incident response, log analysis and phishing awareness — backed by a Cyber Security degree specialisation and the Google Cybersecurity Professional Certificate (Jan 2026).",
 'a.skills.support':"Support & CRM: CRM-based technical support, cloud query handling, sales pipelines, follow-ups and CSAT-focused service — 60%+ conversion and 100% CSAT at Kochar Tech.",
 'a.skills.marketing':"Marketing: social media planning, campaign ROI planning, sales leadership and outreach — three years heading sales and marketing at LPU's Division of Youth Capital, plus a year at Vidyut Technology.",
 'a.certifications':"Seven certificates: Google Cybersecurity Professional Certificate (Jan 2026), HubSpot Introduction to Sales, Google Digital Garage (Digital Marketing), WordPress Certified Developer, NPTEL Social Networks, Coursera Data Structures & Algorithms, and CipherSchool C++ with DSA. The Library zone and certificates page list them all.",
 'a.availability':"He can join within 15 days — his notice period is 15 days or less, so he can start by early January 2027. He's actively looking now.",
 'a.salary':"His expectation is around \u20B940,000 per month, open to discussion depending on the role and growth. His current fixed pay is \u20B94.2 lakh per year plus variable incentives.",
 'a.location':"He's based in Delhi NCR (Ghaziabad) and is looking for roles in Noida, Gurgaon or Delhi — on-site or hybrid. He's happy to discuss relocation for the right role.",
 'a.workstyle':"A five-day week is preferred, six days is acceptable. Night and rotational shifts are fine — he confirmed that for support roles. He's currently serving a 15-day-or-less notice period.",
 'a.hiring':"Next steps are simple: download the CV, or message him on WhatsApp/email with the role. He replies fast — support work trains you that way — and can interview promptly, then join within 15 days of an offer.",
 'a.interview':"He's available for interviews now and can join within 15 days of an offer. The fastest way to set one up is WhatsApp or email — buttons below.",
 'a.contact':"Fastest: WhatsApp +91-8595843182 or email suryanshthakurwk@gmail.com. He's also on LinkedIn (linkedin.com/in/suryanshthakur1811) and GitHub (github.com/beingcrazyasalways).",
 'a.socials':"Connect with Suryansh everywhere: Instagram @_.suryanshthakur (professional / job-search) and @shivstaysilent (personal — Shiv, like @shivstaysilent, that's where my name comes from!). LinkedIn: linkedin.com/in/suryanshthakur1811. GitHub: github.com/beingcrazyasalways (the Atlas + 10 demo repos). WhatsApp: +91 8595843182. Email: suryanshthakurwk@gmail.com. Portfolio: beingcrazyasalways.github.io/Suryansh-Portfolio. Tap any button below.",
 'chip.connect':'Connect','act.instagramPro':'Instagram (pro)','act.instagramPersonal':'Instagram (personal)','act.portfolio':'Portfolio',
 'a.cv':"Here are both CVs — the English CV (resume.pdf) and the Japanese 履歴書 (resume-ja.pdf), each one page with all ten live demos linked. There are also tailored versions for SOC, front-end, marketing, support and WordPress roles; email him if you'd like a specific one.",
 'a.why':"Why Suryansh? Proof over promises: 60%+ conversion and 100% CSAT in customer-facing tech support, a Cyber Security degree (7.67 CGPA) plus Google's Cybersecurity Certificate, ten working demos you can click right now, and three years of sales/marketing leadership. He can build the page, explain the page, and stay calm when the page breaks at 2 a.m.",
 'a.github':"His GitHub is github.com/beingcrazyasalways — the Atlas and all ten workshop demos live there as public repos with live Pages demos.",
 'a.linkedin':"His LinkedIn is linkedin.com/in/suryanshthakur1811 — updated with the Kochar Tech role, all certifications, projects and Open-to-Work for Noida, Gurugram and Delhi.",
 'a.tour':"Let's walk the Atlas: Basecamp (proof numbers) \u2192 Story Ridge \u2192 Workshops (10 demos) \u2192 Route Log (experience) \u2192 Trophy Shelf \u2192 Toolbelt (skills) \u2192 Library (education) \u2192 Inspection Post (self-audit) \u2192 Noticeboard (FAQ). Tap any zone on the map, or say 'take me to Workshops' and I'll walk you there.",
 'a.theme':"The site has two palettes — Midnight Atlas (dark) and Daylight Atlas (light). Use the \u25D0 Theme button in the top bar, press T, or tap below and I'll switch it.",
 'a.language':"This site speaks English and Japanese — use the EN / \u65E5\u672C\u8A9E switcher in the top bar. I can switch for you below. (Suryansh himself speaks English and Hindi fluently; the Japanese site is for Japanese recruiters.)",
 'a.languages':"Suryansh speaks English and Hindi fluently. The website is also available in Japanese for Japanese recruiters — tap \u65E5\u672C\u8A9E in the top bar.",
 'a.game':"The Atlas is a game: click map zones to discover them, collect VISITED stamps on workshops, and unlock 8 badges (First Click, Zone Explorer, Atlas Complete, Workshop Visitor, All Domains, CV Downloaded, Theme Switcher, Easter Egg Found). Keys 1–8 jump between zones, T switches theme. And yes — I walk with you. Workshop No. 10, Atlas Runner, is a playable endless-runner game built from his Game Development minor. There's also a hidden easter egg on his photo… triple-click it.",
 'a.inspection':"At the Inspection Post he audited this page with his own SEO+GEO toolkit method: SEO 95/100 and GEO 91/100, with honest deductions (portrait is JPG not WebP; no speakable markup). Every row is verifiable in the page source.",
 'a.debate':"Fun fact: Suryansh is a zonal debate champion who advanced to district level (2020–2022), debating in Hindi and English. Years of listening first and pitching second — useful in support, sales and interviews alike.",
 'a.hobbies':"From his CV context: debating (zonal champion), building web and AI-automation experiments (ECHO AI is the project he tinkers with most), and game development was an interdisciplinary focus of his degree. For anything more personal, ask him directly — email below.",
 'a.private':"That's outside what I can share — I'm a scripted guide limited to Suryansh's professional facts. Email him directly and he'll happily answer.",
 'a.thanks':"Anytime! Anything else — projects, skills, availability — just ask.",
 'a.bye':"See you on the trail! If you'd like to talk to the real Suryansh, WhatsApp and email are one tap away.",
 'a.linkFollow':"Here's that one:",
 'a.navDone':"On our way — watch me walk!",
 'chip.hiring':'Hiring?','act.call':'Call Suryansh','act.screening':'Start screening chat','act.sendWa':'Send summary on WhatsApp','act.sendMail':'Email summary','act.skip':'Skip','act.done':'Finish','act.yes':'Yes','act.no':'No',
 'h.ask':'Quick question — are you hiring right now?',
 'h.yesOffer':"Great — Suryansh is actively looking. I'm up for a telephonic conversation right now. You can (a) do a quick screening chat with me here — I'll answer as Suryansh's guide and prepare a summary for him, or (b) reach the real master of this game directly.",
 'h.noClose':"No problem at all! Feel free to explore the Atlas — the demos are the fun part. And if a role opens up later, his CV is one tap away.",
 'h.s1':"Let's do a quick screening chat. First — what's your name? (You can skip any question.)",
 'h.s2':'Nice to meet you{name}. Which company are you hiring for?',
 'h.s3':'And what role are you hiring for?',
 'h.s4':'Where is the role based — Noida, Gurgaon, Delhi, or remote/hybrid?',
 'h.s5':'What budget range do you have in mind? (Optional — Suryansh expects around \u20B940,000/month, negotiable.)',
 'h.s6':'Last one: what\'s your timeline for filling the role?',
 'h.fit':'Quick fit check from my guidebook: Suryansh can join within 15 days, is Delhi NCR based (Noida/Gurgaon/Delhi), expects around \u20B940,000/month negotiable, and is fine with 5-day weeks (6 acceptable) and night/rotational shifts. Ask me anything about his fit for your role.',
 'h.summaryTitle':'Screening summary for Suryansh',
 'h.summaryNote':"Shiv is Suryansh's scripted guide. This summary goes to Suryansh only if you tap send — nothing is stored or sent automatically.",
 'h.summaryReady':'Here\'s the summary. Send it to Suryansh with one tap:',
 'h.mockIntro':'Mock telephonic interview mode! Ask me interview questions and I\'ll answer as Suryansh would. Try: Tell me about yourself · Your strengths? · Why should we hire you? · Notice period? · Salary expectations? · Walk me through a project.',
 'h.mockPrefix':'Suryansh would say: ',
 'h.name':'Name','h.company':'Company','h.role':'Role','h.location':'Location','h.budget':'Budget','h.timeline':'Timeline','h.skipped':'(skipped)',
 'h.summaryHead':'Hi Suryansh! Shiv (your portfolio guide) did a screening chat with me. Summary:',
 'h.summaryFoot':'Sent from the Builder\'s Atlas portfolio.',
 'a.roles':"He's looking for front-end and web development, AI automation, SEO/GEO, social and campaign marketing, cybersecurity and technical support roles — in Noida, Gurgaon or Delhi, on-site or hybrid. Five-day weeks preferred (six acceptable), night and rotational shifts fine, and he can join within 15 days.",
 'a.badge':"Badge unlocked! Nice exploring.",
 'act.cvEn':'CV (English)','act.cvJa':'履歴書（日本語）','chip.runner':'Play the game',
 'a.voiceHelp':"Use the Chat mode / Voice mode switch at the top of this panel. In Voice mode, tap the mic and speak — I'll answer out loud and point at the text while I talk. In Chat mode everything stays silent and typed."
},
ja:{
 'ui.name':'シヴ','ui.tagline':'スーリヤンシュのガイド','ui.chat':'シヴと話す','ui.ask':'何でも聞いてください…','ui.send':'送信',
 'ui.greet':'こんにちは、シヴです。スーリヤンシュのガイドをしています。何でも聞いてください！',
 'ui.greetSub':'プロジェクト、スキル、職務経験についてお答えできます。アトラスの案内もお任せください。音声モードに切り替えると、私の声でお話しします。',
 'ui.note':'シヴは、スーリヤンシュの確認済みCV情報に基づいて作られたスクリプト型ガイドです。その他のご質問はメールでどうぞ。',
 'ui.privacy':'音声はブラウザの音声サービスを使用します。シヴは音声を保存しません。マイクはタップしたときだけ起動します。',
 'ui.voiceOn':'音声：オン','ui.voiceOff':'音声：オフ','ui.modeText':'チャットモード','ui.musicOn':'BGM オン','ui.musicOff':'BGM オフ','ui.music':'音楽','ui.modeVoice':'音声モード','ui.modeHint':'話す方がお好みですか？音声モードに切り替えてください。','ui.modeTextNote':'チャットモード：無音、入力のみです。','ui.voiceHint':'音声モードがオンです。マイクをタップして話してください。シヴが声でお答えします。','ui.silentTip':'ヒント：シヴの声が聞こえない場合は、端末が消音になっていないか確認してください。','ui.voiceInputUnsupported':'このブラウザでは音声入力に対応していません。質問を入力してください。シヴは声でお答えします。','ui.voiceOutputUnsupported':'このブラウザでは音声での回答に対応していないため、シヴはテキストでお答えします。','ui.audioRetry':'このブラウザで音声を開始できませんでした。再試行をタップしてシヴの声を有効にしてください。','ui.retry':'音声を再試行','ui.musicTitle':'BGM','ui.mic':'音声入力','ui.listening':'聞き取り中…話してください',
 'ui.micDenied':'マイクにアクセスできませんでした。入力でのご質問でも問題ありません。',
 'ui.micUnsupported':'このブラウザでは音声入力に対応していません。入力でのご質問でも問題ありません。',
 'ui.micError':'うまく聞き取れませんでした。もう一度お試しいただくか、入力でご質問ください。',
 'ui.thinking':'シヴが考え中…','ui.collapse':'シヴを小さくする','ui.close':'シヴを隠す','ui.reopen':'シヴ','ui.openChat':'シヴと話す',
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
 'a.who':'スーリヤンシュ・タークルはデリーNCRを拠点に、フロントエンド開発、AI自動化、SEO/GEO、サイバーセキュリティの交わる領域で活動するテクノロジストです。日中はグルグラムのKochar Techでテクニカルサポート担当（初月コンバージョン率60%以上、CSAT 100%）を務め、WordPressウェブサイトの制作も自営で行っています。Lovely Professional Universityでコンピュータサイエンス（サイバーセキュリティ）の学士号を2026年に取得し、CGPAは7.67/10です。',
 'a.background':'経歴：LPUでコンピュータサイエンス（サイバーセキュリティ）の学士号（2022〜2026年、フロントエンドウェブとゲーム開発を重点分野として履修）。LPUのDivision of Youth Capitalで3年間営業・マーケティングを率い、Vidyut Technologyで1年間マーケティングとウェブサイトを担当。2025年11月からは自営でWordPress／ウェブ・セキュリティ開発を行い、2026年8月からはKochar Techでテクニカルサポート担当を務めています。この多様な経験が、AIツール、SEO、SNS、CRM、セキュリティにわたるプロジェクトにつながっています。',
 'a.education':'Lovely Professional University（ジャランダル）でコンピュータサイエンス（サイバーセキュリティ）の学士号を2022〜2026年に取得し、CGPAは7.67/10です。ゲーム開発の副専攻を修了しており、重点分野はフロントエンドウェブ開発とゲーム開発です（履修内容にはUnity、Blender、Mayaを含み、Atlas Runnerデモはその学びを活かしたThree.js製ブラウザ3Dです）。それ以前は、ニューデリーのGreenway Modern SchoolでCBSE第12学年・理系（2022年、70%）と第10学年（2020年、70%）を修了しています。',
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
 'a.demo.atlas':'Atlas Runner（トレイルラン、ワークショップ No. 10）はThree.js製の3Dエンドレスランナーです。霧の山道をミニ・シヴの後ろから3レーンで駆け抜け、ジャンプ、スライド、ランプをこなしてスタンプを集めます。生成音楽も流れます。内部では固定タイムステップのゲームループ、重力物理、衝突判定、公平性ルール付きの手続き的生成、レベルとゾーンの進行を実装しています。学士課程のゲーム開発副専攻（Unity、Blender、Mayaを含む履修内容）から生まれましたが、Unityビルドではなく正直なブラウザ3Dとしてそのまま遊べます。',
 'a.demoTech':'すべてのデモはバニラHTML、CSS、JavaScriptで手作りされています。ビルド工程もバックエンドも実際のAI呼び出しもありません。ブラウザ内でサンプルデータを使って動作し、localStorageに保存されます。ロジックは単体テスト済みで、各デモには正直な限界が明記されています。',
 'a.skills':'6つのツールベルトがあります。ウェブ（HTML5、CSS3、JavaScript、WordPress、Three.js/WebGL、GSAP、Git/GitHub）、AI自動化（プロンプトエンジニアリング、ワークフロー自動化、AI支援サポートフロー）、SEO & GEO（テクニカルSEO、オンページSEO、AI検索への適合、コンテンツ分析）、セキュリティ（Nmap、Wireshark、Metasploit、Kali Linux、インシデント対応、ログ分析）、サポート＆CRM（CRMベースのサポート、クラウド問い合わせ対応、営業パイプライン、CSAT重視のサービス）、マーケティング（SNS企画、キャンペーンROI、営業リーダーシップ）。加えてPython、Java、C++も扱えます。',
 'a.skills.web':'ウェブ：HTML5、CSS3、JavaScript、WordPress（テーマ／プラグインのカスタマイズ）、Three.js/WebGL、GSAPモーション、レスポンシブUI、Git/GitHubワークフロー。このサイト自体がその証拠です——ビルド工程なしのバニラコードです。',
 'a.skills.ai':'AI自動化：プロンプトエンジニアリング、ワークフロー自動化の設計、AI支援サポートフロー、ECHO AI。デモでは手法を正直に示しており、ラベル付きでルールベースやシミュレーションと明記しています。',
 'a.skills.seo':'SEO & GEO：テクニカルSEO、オンページSEO、AI検索（GEO）への適合、コンテンツと読みやすさの分析。自分のツールキットで監査したこのサイトはSEO 95/100、GEO 91/100です。',
 'a.skills.security':'セキュリティ：Nmap、Wireshark、Metasploit、Kali Linux、Linux、インシデント対応、ログ分析、フィッシング対策。サイバーセキュリティ専攻の学位とGoogleサイバーセキュリティ資格（2026年1月）に裏付けられています。',
 'a.skills.support':'サポート＆CRM：CRMベースのテクニカルサポート、クラウド問い合わせ対応、営業パイプライン、フォローアップ、CSAT重視のサービス。Kochar Techでコンバージョン率60%以上、CSAT 100%を達成しています。',
 'a.skills.marketing':'マーケティング：SNS企画、キャンペーンROI企画、営業リーダーシップ、アウトリーチ。LPUのDivision of Youth Capitalで3年間営業・マーケティングを率い、Vidyut Technologyでも1年担当しました。',
 'a.certifications':'資格は7つあります：Googleサイバーセキュリティ専門資格（2026年1月）、HubSpot Introduction to Sales、Google Digital Garage（デジタルマーケティング）、WordPress Certified Developer、NPTEL Social Networks、Coursera Data Structures & Algorithms、CipherSchool C++ with DSA。図書室ゾーンと資格ページにすべて掲載されています。',
 'a.availability':'15日以内に入社可能です。退職通知期間は15日以内で、2027年1月初旬から勤務を開始できます。現在積極的に職を探しています。',
 'a.salary':'希望は月額約40,000ルピーで、職種や成長機会に応じて相談可能です。現在の固定給は年額42万ルピーに加え、変動インセンティブがあります。',
 'a.location':'デリーNCR（ガーズィヤーバード）を拠点に、ノイダ、グルグラム、デリーの職を探しています。出社またはハイブリッド勤務に対応します。良い職であれば転居も相談可能です。',
 'a.workstyle':'週5日勤務が希望ですが、週6日も可能です。夜勤やローテーション勤務も問題ありません。現在、15日以内の退職通知期間中です。',
 'a.hiring':'次のステップは簡単です。CVをダウンロードいただくか、WhatsAppやメールで職種をお知らせください。サポート業務で鍛えられているため返信は早く、オファーから15日以内に入社できます。',
 'a.interview':'現在面接に対応可能で、オファーから15日以内に入社できます。面接設定の最速の方法はWhatsAppまたはメールです。下のボタンからどうぞ。',
 'a.contact':'最速の連絡方法はWhatsApp（+91-8595843182）またはメール（suryanshthakurwk@gmail.com）です。LinkedIn（linkedin.com/in/suryanshthakur1811）とGitHub（github.com/beingcrazyasalways）でもご覧いただけます。',
 'a.socials':'スーリヤンシュとつながりましょう。Instagramは仕事用が @_.suryanshthakur、個人用が @shivstaysilent です（シヴという私の名前は @shivstaysilent から来ています！）。LinkedIn：linkedin.com/in/suryanshthakur1811。GitHub：github.com/beingcrazyasalways（アトラスと10のデモリポジトリ）。WhatsApp：+91 8595843182。メール：suryanshthakurwk@gmail.com。ポートフォリオ：beingcrazyasalways.github.io/Suryansh-Portfolio。下のボタンをタップしてください。',
 'chip.connect':'つながる','act.instagramPro':'Instagram（仕事用）','act.instagramPersonal':'Instagram（個人用）','act.portfolio':'ポートフォリオ',
 'a.cv':'CVは2種類あります。英語版CV（resume.pdf）と日本語の履歴書（resume-ja.pdf）で、いずれも1ページに10のライブデモへのリンクが含まれています。SOC、フロントエンド、マーケティング、サポート、WordPress向けの調整版もありますので、必要な場合はメールでお知らせください。',
 'a.why':'スーリヤンシュを採用する理由は、約束ではなく実績です。顧客対応のテクニカルサポートでコンバージョン率60%以上とCSAT 100%、サイバーセキュリティの学位（CGPA 7.67）とGoogleのサイバーセキュリティ資格、今すぐクリックできる10の動作するデモ、そして3年間の営業・マーケティングのリーダーシップ経験があります。ページを作り、ページを説明し、午前2時にページが壊れても冷静に対応できます。',
 'a.github':'GitHubはgithub.com/beingcrazyasalwaysです。アトラスと10のワークショップデモはすべて公開リポジトリとして、ライブPagesデモ付きで掲載されています。',
 'a.linkedin':'LinkedInはlinkedin.com/in/suryanshthakur1811です。Kochar Techでの職務、すべての資格、プロジェクト、ノイダ・グルグラム・デリー向けのOpen-to-Workが更新されています。',
 'a.tour':'アトラスを歩きましょう：ベースキャンプ（実績の数字）→ストーリー・リッジ→ワークショップ（10のデモ）→ルート・ログ（職務経験）→トロフィー棚→ツールベルト（スキル）→図書室（学歴）→検査ポスト（自己監査）→掲示板（FAQ）。マップのゾーンをタップするか、「ワークショップへ行って」と言ってください。',
 'a.theme':'このサイトにはミッドナイト・アトラス（ダーク）とデイライト・アトラス（ライト）の2つのパレットがあります。上部の◐テーマボタン、Tキー、または下のボタンで切り替えられます。',
 'a.language':'このサイトは英語と日本語に対応しています。上部のEN / 日本語スイッチャーをご利用ください。下のボタンで私が切り替えることもできます。（スーリヤンシュ本人は英語とヒンディー語を流暢に話します。日本語版サイトは日本の採用担当者向けです。）',
 'a.languages':'スーリヤンシュは英語とヒンディー語を流暢に話します。ウェブサイトは日本の採用担当者向けに日本語でもご覧いただけます。上部の日本語ボタンをタップしてください。',
 'a.game':'アトラスはゲームです。マップのゾーンをクリックして発見し、ワークショップで訪問済みスタンプを集め、8つのバッジ（初めてのクリック、ゾーン探検家、アトラス制覇、ワークショップ訪問者、全ドメイン制覇、CVダウンロード完了、テーマ切替、イースターエッグ発見）を解除できます。1〜8キーでゾーン間を移動し、Tキーでテーマを切り替えます。ワークショップ No. 10のAtlas Runnerは、ゲーム開発副専攻から生まれたプレイ可能なエンドレスランナーゲームです。写真には隠れたイースターエッグもあります——3回クリックしてみてください。',
 'a.inspection':'検査ポストでは、自分のSEO+GEOツールキットの手法でこのページを監査しました。SEO 95/100、GEO 91/100で、正直な減点理由（肖像画像がWebPではなくJPG、speakableマークアップなし）も示しています。すべての行はページのソースで確認できます。',
 'a.debate':'面白い事実です。スーリヤンシュはゾーン（地区ブロック）レベルのディベート優勝者で、地区大会まで進みました（2020〜2022年）。ヒンディー語と英語で討論します。まず聞いてから提案する姿勢は、サポート、営業、面接のいずれにも役立ちます。',
 'a.hobbies':'CVの文脈からお伝えすると、ディベート（ゾーン優勝）、ウェブとAI自動化の実験制作（ECHO AIは最も手を入れ続けているプロジェクトです）、そして学位の重点分野だったゲーム開発です。より個人的なことは、メールで直接聞いてください。',
 'a.private':'それは私がお答えできる範囲外です。私はスーリヤンシュの職務上の事実に限定されたスクリプト型ガイドです。直接メールいただければ喜んでお答えします。',
 'a.thanks':'いつでもどうぞ！プロジェクト、スキル、入社可能時期など、他にも聞いてください。',
 'a.bye':'また道中でお会いしましょう！本物のスーリヤンシュと話したい場合は、WhatsAppとメールがワンタップで使えます。',
 'a.linkFollow':'こちらです：',
 'a.navDone':'出発します——歩くところを見てください！',
 'chip.hiring':'採用中ですか？','act.call':'スーリヤンシュに電話','act.screening':'スクリーニングチャット開始','act.sendWa':'WhatsAppで要約を送信','act.sendMail':'要約をメール','act.skip':'スキップ','act.done':'完了','act.yes':'はい','act.no':'いいえ',
 'h.ask':'簡単な質問です——現在採用中ですか？',
 'h.yesOffer':'ありがとうございます。スーリヤンシュは現在積極的に職を探しています。今すぐ電話での会話も可能です。(a) ここで私と簡単なスクリーニングチャットを行う（スーリヤンシュのガイドとしてお答えし、要約を作成します）、または (b) このゲームの本当の主人に直接連絡する、のどちらかをお選びください。',
 'h.noClose':'まったく問題ありません！アトラスをご自由に探索してください。デモが一番の見どころです。将来職が開いた際は、CVがワンタップで入手できます。',
 'h.s1':'簡単なスクリーニングチャットをしましょう。まず、お名前を教えてください。（どの質問もスキップできます）',
 'h.s2':'{name}さん、よろしくお願いします。どちらの会社で採用されていますか？',
 'h.s3':'どのような職種を採用されていますか？',
 'h.s4':'勤務地はどこですか——ノイダ、グルグラム、デリー、またはリモート／ハイブリッドですか？',
 'h.s5':'予算の範囲はお考えですか？（任意です——スーリヤンシュの希望は月額約40,000ルピーで、相談可能です）',
 'h.s6':'最後に、採用のスケジュールはどのようになっていますか？',
 'h.fit':'ガイドブックからの簡単な適合確認です：スーリヤンシュは15日以内に入社可能で、デリーNCR（ノイダ／グルグラム／デリー）在住、希望は月額約40,000ルピー（相談可能）、週5日勤務（6日も可）と夜勤・ローテーション勤務に対応できます。職種への適合について何でも聞いてください。',
 'h.summaryTitle':'スーリヤンシュ向けスクリーニング要約',
 'h.summaryNote':'シヴはスーリヤンシュのスクリプト型ガイドです。この要約は、送信をタップした場合にのみスーリヤンシュへ送られます。自動で保存・送信されることはありません。',
 'h.summaryReady':'要約ができました。ワンタップでスーリヤンシュへ送信できます：',
 'h.mockIntro':'模擬電話面接モードです！面接の質問をしてください。スーリヤンシュが答えるようにお答えします。例：自己紹介をしてください・強みは？・採用する理由は？・退職通知期間は？・希望給与は？・プロジェクトを説明してください。',
 'h.mockPrefix':'スーリヤンシュならこう答えます：',
 'h.name':'名前','h.company':'会社','h.role':'職種','h.location':'勤務地','h.budget':'予算','h.timeline':'スケジュール','h.skipped':'（スキップ）',
 'h.summaryHead':'スーリヤンシュさん、こんにちは！ポートフォリオガイドのシヴとスクリーニングチャットをしました。要約：',
 'h.summaryFoot':'ビルダーズ・アトラス・ポートフォリオから送信されました。',
 'a.roles':'希望職種は、フロントエンド／ウェブ開発、AI自動化、SEO/GEO、SNS・キャンペーンマーケティング、サイバーセキュリティ、テクニカルサポートです。勤務地はノイダ、グルグラム、デリーで、出社またはハイブリッド勤務に対応します。週5日勤務が希望ですが週6日も可能で、夜勤やローテーション勤務も問題ありません。15日以内に入社可能です。',
 'a.badge':'バッジ解除！探索ありがとうございます。',
 'act.cvEn':'CV（英語）','act.cvJa':'履歴書（日本語）','chip.runner':'ゲームで遊ぶ',
 'a.voiceHelp':'このパネル上部のチャットモード／音声モード切替をご利用ください。音声モードではマイクをタップして話すと、声でお答えしながらテキストを指します。チャットモードでは無音で入力のみです。'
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
{id:'greeting',p:['hi','hello','hey','namaste','good morning','good afternoon','yo','こんにちは','やあ'],a:'a.greeting'},
{id:'who',p:['who is suryansh','who are you','tell me about suryansh','about him','introduce','profile','スーリヤンシュとは','自己紹介','どんな人'],a:'a.who',act:[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'background',p:['background','journey','career path','history','story','経歴','これまで','歩み'],a:'a.background',zone:'#story'},
{id:'education',p:['education','degree','college','university','btech','b.tech','cgpa','study','studied','school','学歴','大学','学位','成績'],a:'a.education',zone:'#library'},
{id:'experience',p:['experience','work history','jobs','career','worked','職務経験','仕事の経験','職歴'],a:'a.experience',zone:'#experience'},
{id:'kochar',p:['kochar','current job','current role','tech support executive','csat','conversion','現在の仕事','今の仕事'],a:'a.kochar',act:demoActions('copilot')},
{id:'selfemployed',p:['freelance','self employed','self-employed','wordpress developer work','own practice','フリーランス','自営'],a:'a.selfemployed',act:demoActions('seo')},
{id:'youthcapital',p:['youth capital','division of youth','sales and marketing head','head of sales','営業責任者'],a:'a.youthcapital',act:demoActions('crm')},
{id:'vidyut',p:['vidyut','marketing manager','website manager'],a:'a.vidyut'},
{id:'projects',p:['projects','show me projects','portfolio work','what has he built','built','demos','workshops','プロジェクト','作品','デモを見せて'],a:'a.projects',zone:'#projects',act:[{label:'act.goZone',zone:'#projects'}]},
{id:'demo.echo',demo:'echo',p:['echo','echo ai','task assistant','dawn desk','plan my day','capstone','タスクアシスタント'],a:'a.demo.echo'},
{id:'demo.seo',demo:'seo',p:['seo toolkit','seo audit','geo audit','audit toolkit','inspector ledger','seo tool','seoツール','監査ツール'],a:'a.demo.seo'},
{id:'demo.phishing',demo:'phishing',p:['phishing','phishing trainer','case file','red flags','フィッシング'],a:'a.demo.phishing'},
{id:'demo.social',demo:'social',p:['social media planner','content planner','sticker studio','instagram planner','sns','コンテンツプランナー'],a:'a.demo.social'},
{id:'demo.crm',demo:'crm',p:['crm','sales pipeline','pipeline dashboard','sales floor','kanban','パイプライン'],a:'a.demo.crm'},
{id:'demo.workflow',demo:'workflow',p:['workflow','automation builder','conveyor','ai workflow','ワークフロー'],a:'a.demo.workflow'},
{id:'demo.roi',demo:'roi',p:['roi','campaign roi','trading desk','roas','marketing calculator','キャンペーン'],a:'a.demo.roi'},
{id:'demo.copilot',demo:'copilot',p:['copilot','support copilot','night-shift console','support ticket','サポートコパイロット'],a:'a.demo.copilot'},
{id:'demo.soc',demo:'soc',p:['soc','soc demo','watchtower','log triage','security console','siem','triage','見張り台','トリアージ'],a:'a.demo.soc'},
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
{id:'availability',p:['available','availability','notice period','when can he join','joining','start date','入社可能','いつから','通知期間'],a:'a.availability',act:[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'salary',p:['salary','pay','expected salary','ctc','compensation','how much','給与','年収','希望給与'],a:'a.salary'},
{id:'location',p:['location','where','based','relocate','relocation','noida','gurgaon','gurugram','delhi','remote','勤務地','転居','所在地'],a:'a.location'},
{id:'workstyle',p:['working days','five day','5 day','six day','night shift','rotational','shifts','勤務日','夜勤','シフト'],a:'a.workstyle'},
{id:'hiring',p:['hire','hiring process','next steps','how to hire','recruit','採用','採用プロセス','次のステップ'],a:'a.hiring',act:[{label:'act.hire',href:'hire-me.html'},{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.whatsapp',href:WA}]},
{id:'interview',p:['interview','interview availability','schedule a call','meet','面接'],a:'a.interview',act:[{label:'act.whatsapp',href:WA},{label:'act.email',href:MAIL}]},
{id:'socials',p:['instagram','socials','social media','connect','follow','insta','handles','profiles','インスタ','ソーシャル','つながる','フォロー'],a:'a.socials',act:SOCIAL_ACTS},
{id:'contact',p:['contact','reach','email','phone','whatsapp','call','連絡','メール','電話'],a:'a.contact',act:SOCIAL_ACTS},
{id:'cv',p:['cv','resume','download cv','download resume','履歴書','cvをダウンロード'],a:'a.cv',act:[{label:'act.cv',href:'resume.pdf',dl:1}]},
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
var mount=document.getElementById('shiv-mount');
if(!mount){mount=document.createElement('div');mount.id='shiv-mount';document.body.appendChild(mount);}
var _litePill=document.getElementById('shivLitePill');if(_litePill)_litePill.remove();
document.documentElement.classList.add('shiv-loaded');
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
var root=el('div');root.id='shiv-root';root.setAttribute('aria-live','off');
var bubble=el('div','shiv-bubble');bubble.hidden=true;
var bubbleText=el('span');var bubbleX=el('button','shiv-bubble-x','✕');bubbleX.type='button';
bubble.appendChild(bubbleText);bubble.appendChild(bubbleX);
var stage=el('div','shiv-stage');stage.tabIndex=0;stage.setAttribute('role','button');
var controls=el('div','shiv-controls');
var btnMin=el('button','shiv-ctl','–');btnMin.type='button';
var btnClose=el('button','shiv-ctl','✕');btnClose.type='button';
controls.appendChild(btnMin);controls.appendChild(btnClose);
var namePill=el('div','shiv-name','Shiv');
var canvasHost=el('div','shiv-canvas-host');
stage.appendChild(canvasHost);stage.appendChild(controls);stage.appendChild(namePill);
var chatPill=el('button','shiv-chatpill');chatPill.type='button';
var avatarBtn=el('button','shiv-avatar-btn','S');avatarBtn.type='button';avatarBtn.hidden=true;
var reopenBtn=el('button','shiv-reopen');reopenBtn.type='button';reopenBtn.hidden=true;

var panel=el('section','shiv-panel');panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Shiv assistant');
var head=el('div','shiv-head');
var hdot=el('span','shiv-dot');
var hAvatar=el('span','shiv-head-avatar','S');hAvatar.setAttribute('aria-hidden','true');
var hwrap=el('div');var htitle=el('div','shiv-title','Shiv');var hsub=el('div','shiv-sub');
hwrap.appendChild(htitle);hwrap.appendChild(hsub);
var hx=el('button','shiv-x','✕');hx.type='button';
head.appendChild(hAvatar);head.appendChild(hdot);head.appendChild(hwrap);head.appendChild(hx);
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
voiceBar.appendChild(modeTextBtn);voiceBar.appendChild(modeVoiceBtn);voiceBar.appendChild(wave);
function updateModeHint(){
 if(!modeHint)return;
 if(state.chatMode==='voice'){
  var parts=[t('ui.voiceHint')];
  if(!Recog)parts.push(t('ui.voiceInputUnsupported'));
  if(!synth&&lang==='ja')parts.push(t('ui.voiceOutputUnsupported'));
  parts.push(t('ui.silentTip'));
  modeHint.textContent=parts.join(' ');
 }else{
  modeHint.textContent=t('ui.modeHint');
 }
}
function setMode2(m,opts){
 opts=opts||{};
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
modeTextBtn.addEventListener('click',function(){setMode2('text');});
modeVoiceBtn.addEventListener('click',function(){setMode2('voice',{greet:true});});
var modeHint=el('div','shiv-mode-hint');
var audioError=el('div','shiv-audio-error');
var audioErrorText=el('span');
var retryBtn=el('button','shiv-retry');retryBtn.type='button';
audioError.appendChild(audioErrorText);audioError.appendChild(retryBtn);
retryBtn.addEventListener('click',function(){unlockAudio();audioError.classList.remove('on');playClip('greeting',{selfTest:true});});
var listenNote=el('div','shiv-listening-note');
var log=el('div','shiv-log');log.setAttribute('aria-live','polite');
var chips=el('div','shiv-chips');
var form=el('form','shiv-form');
var micBtn=el('button','shiv-mic');micBtn.type='button';micBtn.appendChild(svgIcon('M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z'));
var input=el('input','shiv-input');input.type='text';input.autocomplete='off';
var sendBtn=el('button','shiv-send');sendBtn.type='submit';
form.appendChild(micBtn);form.appendChild(input);form.appendChild(sendBtn);
var note=el('div','shiv-note');
panel.appendChild(head);panel.appendChild(voiceBar);panel.appendChild(modeHint);panel.appendChild(audioError);panel.appendChild(listenNote);panel.appendChild(log);panel.appendChild(chips);panel.appendChild(form);panel.appendChild(note);

root.appendChild(panel);root.appendChild(bubble);root.appendChild(stage);root.appendChild(chatPill);root.appendChild(avatarBtn);root.appendChild(reopenBtn);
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
 retryBtn.textContent=t('ui.retry');audioErrorText.textContent=t('ui.audioRetry');
 updateModeHint();rerenderHistory();
 panel.setAttribute('aria-label',t('ui.name')+' — '+t('ui.tagline'));
 var _acts=log.querySelectorAll('.shiv-act[data-i18n-label]');for(var _ai=0;_ai<_acts.length;_ai++)_acts[_ai].textContent=t(_acts[_ai].getAttribute('data-i18n-label'));
 if(typeof Music!=='undefined'&&Music&&Music.syncToggles)Music.syncToggles();
 if(typeof refreshHireText==='function')refreshHireText();
 if(!bubble.hidden&&_lastBubbleKey)bubbleText.textContent=t(_lastBubbleKey);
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
 if(greetingPreloaded||typeof clipCache==='undefined')return;
 greetingPreloaded=true;
 try{var a=clipCache.greeting;if(!a){a=new Audio();a.preload='auto';a.src='assets/voice/greeting.mp3';clipCache.greeting=a;}if(a.load)a.load();}catch(e){}
}
function unlockAudio(skipMusic){
 var ctx=getSharedAudioContext(true);
 if(ctx&&ctx.state!=='running'){try{var pr=ctx.resume();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
 if(ctx&&ctx.state==='running')audioUnlocked=true;
 if(window.speechSynthesis){try{window.speechSynthesis.resume();}catch(e){}}
 preloadGreeting();
 if(!skipMusic&&typeof Music!=='undefined'&&Music&&Music.resumeIntent&&!_resumeGuard){_resumeGuard=true;try{Music.resumeIntent();}catch(e){}_resumeGuard=false;}
 return ctx;
}
function refreshVoices(){try{ttsVoices=(window.speechSynthesis&&window.speechSynthesis.getVoices)?window.speechSynthesis.getVoices():[];}catch(e){ttsVoices=[];}}
function pickVoice(){
 refreshVoices();if(!ttsVoices.length)return null;
 var prefs=lang==='ja'?['ja-jp','ja']:['en-in','en-gb','en-us','en'];
 for(var i=0;i<prefs.length;i++){for(var j=0;j<ttsVoices.length;j++){if(String(ttsVoices[j].lang||'').toLowerCase().indexOf(prefs[i])===0)return ttsVoices[j];}}
 return ttsVoices[0];
}
function showAudioError(){audioError.classList.add('on');}
function hideAudioError(){audioError.classList.remove('on');}
function getAudioState(){return{ctxState:sharedAudioCtx?sharedAudioCtx.state:'none',unlocked:audioUnlocked,voiceOn:state.voiceOn,chatMode:state.chatMode,speaking:state.speaking,clip:currentClip?currentClip.src:null,voices:ttsVoices.length,recognition:!!Recog,tts:!!synth};}
document.addEventListener('pointerdown',function(e){unlockAudio(!!(e.target&&e.target.closest&&e.target.closest('.shiv-music-toggle')));},true);
document.addEventListener('keydown',function(){unlockAudio();},true);

/* ================= Voice ================= */
var synth=window.speechSynthesis||null;
if(synth){refreshVoices();if(synth.addEventListener)synth.addEventListener('voiceschanged',refreshVoices);else synth.onvoiceschanged=refreshVoices;}
var Recog=window.SpeechRecognition||window.webkitSpeechRecognition||null;
var recog=null,recogWatch=null,speakTimer=null,mouthAmp=0;
function setMode(m){state.mode=m;}
function stopSpeaking(){if(synth)try{synth.cancel();}catch(e){}state.speaking=false;mouthAmp=0;if(speakTimer){clearInterval(speakTimer);speakTimer=null;}if(state.mode==='speaking'){if(typeof expirePose==='function')expirePose();else setMode('idle');}}
function speak(text,opts){
 opts=opts||{};
 if(!state.voiceOn)return false;
 if(!synth){showAudioError();return false;}
 unlockAudio();
 stopSpeaking();
 var clean=String(text||'').replace(/https?:\/\/\S+/g,'').replace(/\s+/g,' ').trim();if(!clean)return false;
 state.speaking=true;setMode('speaking');stage.classList.add('talking');
 var pulses=0,spokeAny=false;
 speakTimer=setInterval(function(){mouthAmp=.35+Math.random()*.55;},140);
 var chunks=clean.match(/[^.!?。！？]+[.!?。！？]*/g)||[clean];
 var ci=0;
 function nextChunk(){
  if(ci>=chunks.length){stopSpeaking();stage.classList.remove('talking');return;}
  var u=new SpeechSynthesisUtterance(chunks[ci++].trim());
  var v=pickVoice();if(v){u.voice=v;u.lang=v.lang;}else u.lang=lang==='ja'?'ja-JP':'en-IN';
  u.rate=1.02;
  u.onstart=function(){spokeAny=true;hideAudioError();};
  u.onboundary=function(){pulses++;mouthAmp=.55+((pulses*37)%40)/100;};
  u.onend=function(){nextChunk();};
  u.onerror=function(){stopSpeaking();stage.classList.remove('talking');if(!spokeAny)showAudioError();};
  try{synth.speak(u);}catch(e){stopSpeaking();stage.classList.remove('talking');showAudioError();}
 }
 nextChunk();
 return true;
}
function stopListening(){if(recog){try{recog.stop();}catch(e){}}if(recogWatch){clearTimeout(recogWatch);recogWatch=null;}state.listening=false;micBtn.classList.remove('listening');wave.classList.remove('on');listenNote.classList.remove('on');stage.classList.remove('listening');if(state.mode==='listening'){if(typeof expirePose==='function')expirePose();else setMode('idle');}}
function startListening(){
 if(state.chatMode!=='voice')return;
 if(state.listening){stopListening();return;}
 unlockAudio();
 stopSpeaking();
 if(!Recog){addMsg(t('ui.voiceInputUnsupported'),'bot',null,{key:'ui.voiceInputUnsupported'});updateModeHint();return;}
 try{recog=new Recog();}catch(e){addMsg(t('ui.voiceInputUnsupported'),'bot',null,{key:'ui.voiceInputUnsupported'});updateModeHint();return;}
 recog.lang=lang==='ja'?'ja-JP':'en-IN';recog.interimResults=true;recog.continuous=false;
 state.listening=true;setMode('listening');
 micBtn.classList.add('listening');wave.classList.add('on');listenNote.classList.add('on');stage.classList.add('listening');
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
   if(ans.zone)moveToZone(ans.zone,true);
   if(state.voiceOn){if(m.id==='fallback'&&window.Shiv&&window.Shiv.playClip)window.Shiv.playClip('fallback');else speak(ans.text);}else if(!reduced){setMode('point');anim.modeUntil=performance.now()+1200;}
   resolve({intent:m.id,answer:ans.text,actions:ans.actions});
  },delay);
 });
}
form.addEventListener('submit',function(ev){ev.preventDefault();unlockAudio();ask(input.value,true);});
var _suppressGreeting=false;
function openChat(focus){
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
function closeChat(){panel.hidden=true;root.classList.remove('panel-open');stage.classList.remove('talking');stopSpeaking();stopListening();chatPill.hidden=stage.hidden;if(typeof syncTrail==='function')syncTrail();if(typeof returnToAnchor==='function')returnToAnchor();}
hx.addEventListener('click',closeChat);
chatPill.addEventListener('click',function(){openChat();waveAnim();});
stage.addEventListener('click',function(ev){if(ev.target===btnMin||ev.target===btnClose)return;openChat();});
stage.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();openChat();}});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!panel.hidden)closeChat();});
avatarBtn.addEventListener('click',function(){avatarBtn.hidden=true;stage.hidden=false;chatPill.hidden=false;syncTrail();openChat();});
btnMin.addEventListener('click',function(ev){ev.stopPropagation();stage.hidden=true;chatPill.hidden=true;avatarBtn.hidden=false;closeChat();avatarBtn.hidden=false;chatPill.hidden=true;syncTrail();});
btnClose.addEventListener('click',function(ev){ev.stopPropagation();stage.hidden=true;chatPill.hidden=true;avatarBtn.hidden=true;closeChat();reopenBtn.hidden=false;ss('shiv-off','1');});
reopenBtn.addEventListener('click',function(){reopenBtn.hidden=true;stage.hidden=false;chatPill.hidden=false;ss('shiv-off','');syncTrail();waveAnim();});
if(ss('shiv-off')==='1'){stage.hidden=true;chatPill.hidden=true;reopenBtn.hidden=false;}
var bubbleTimer=null,seenTips={},_lastBubbleKey=null,toastVisibleCount=0;
function positionBubble(){
 if(bubble.hidden)return;
 var vw=window.innerWidth||1024,vh=window.innerHeight||768;
 var bw=bubble.offsetWidth||240,bh=bubble.offsetHeight||76;
 var sz=(typeof stageSize==='function')?stageSize():{w:84,h:112};
 var sx=(typeof roam!=='undefined'&&roam)?roam.x:vw-sz.w-12;
 var sy=(typeof roam!=='undefined'&&roam)?roam.y:vh-sz.h-12;
 var x=Math.max(8,Math.min(vw-bw-8,sx+sz.w/2-bw/2));
 var y=sy-bh-12;
 if(y<84)y=sy+sz.h+14;
 if(y+bh>vh-8)y=Math.max(84,sy-bh-12);
 bubble.style.left=x+'px';bubble.style.top=y+'px';
}
function showBubble(text,ms){
 if(panel&&!panel.hidden)return;
 bubbleText.textContent=text;bubble.hidden=false;
 bubble.classList.toggle('toast-hidden',toastVisibleCount>0);
 positionBubble();
 if(bubbleTimer)clearTimeout(bubbleTimer);
 bubbleTimer=setTimeout(function(){bubble.hidden=true;},ms||6500);
}
document.addEventListener('atlas:toaststate',function(e){toastVisibleCount=(e.detail&&e.detail.visible)||0;bubble.classList.toggle('toast-hidden',toastVisibleCount>0);if(toastVisibleCount===0)positionBubble();});
bubbleX.addEventListener('click',function(){bubble.hidden=true;if(bubbleTimer)clearTimeout(bubbleTimer);});
function tipFor(key){if(seenTips[key])return;seenTips[key]=1;_lastBubbleKey='tip.'+key;showBubble(t('tip.'+key));}

/* ================= 3D model ================= */
var three=null,parts={},anim={t:0,modeUntil:0,idleVar:0,nextIdle:6,walkPhase:0,spawnT:0};
function expireModeFallback(ms){setTimeout(function(){if(!three&&(state.mode==='wave'||state.mode==='celebrate'||state.mode==='spawn'||state.mode==='point'||state.mode==='finale'))setMode('idle');},ms);}
function waveAnim(){if(reduced)return;setMode('wave');anim.modeUntil=performance.now()+1600;expireModeFallback(1650);}
function celebrate(){if(reduced)return;setMode('celebrate');anim.modeUntil=performance.now()+1500;expireModeFallback(1550);}
var JACKET_COLOR=0x4A5138; /* olive trucker jacket (single constant: flip to 0x2B2B2B for charcoal) */
var JACKET_DARK=0x3C4230;
var webglStatus='pending';
function buildModel(THREE){
 var g=new THREE.Group();
 var stats={meshCount:0,drawCalls:0,primitiveTypes:{},hairClumps:0,triangles:0,sourcePrimitives:0};
 function mat(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r==null?.82:r,metalness:m==null?.04:m});}
 var skin=mat(0xD9A066,.58),hairM=mat(0x2A1B12,.68),jacket=mat(JACKET_COLOR,.88),jacketD=mat(JACKET_DARK,.9),shirt=mat(0xF7F3EA,.66),jeans=mat(0x3E5C82,.9),jeansD=mat(0x33506F,.92),white=mat(0xFAFAF7,.42),sole=mat(0xE8E4DA,.55),silver=mat(0xD8DCE2,.28,.55),dark=mat(0x241A12,.55),eyeWhite=mat(0xFFFFFF,.3);
 function segFor(r){return r>=.4?[12,9]:(r>=.15?[9,7]:[7,5]);}
 function sphGeo(r){var sg=segFor(r);return new THREE.SphereGeometry(r,sg[0],sg[1]);}
 function cylGeo(rt,rb,h,seg){return new THREE.CylinderGeometry(rt,rb,h,seg||10);}
 function noteGeo(geo){stats.sourcePrimitives++;var tn=geo&&geo.type?geo.type:(geo&&geo.constructor?geo.constructor.name:'Geometry');stats.primitiveTypes[tn]=(stats.primitiveTypes[tn]||0)+1;}
 function xform(geo,x,y,z,sx,sy,sz,rx,ry,rz){
  noteGeo(geo);
  var gg=geo.index?geo.toNonIndexed():geo;
  var m=new THREE.Matrix4().compose(new THREE.Vector3(x||0,y||0,z||0),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),new THREE.Vector3(sx||1,sy||1,sz||1));
  gg.applyMatrix4(m);return gg;
 }
 function mergedMesh(geos,m,parent){
  if(!geos.length)return null;
  var pos=[],nor=[],uv=[];
  geos.forEach(function(gg){
   var pa=gg.attributes.position.array,na=gg.attributes.normal?gg.attributes.normal.array:null,ua=gg.attributes.uv?gg.attributes.uv.array:null;
   for(var i=0;i<pa.length;i++)pos.push(pa[i]);
   if(na)for(var j=0;j<na.length;j++)nor.push(na[j]);else for(var j2=0;j2<pa.length;j2++)nor.push(0);
   if(ua)for(var k=0;k<ua.length;k++)uv.push(ua[k]);else for(var k2=0;k2<pa.length/3*2;k2++)uv.push(0);
  });
  var geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  var ms=new THREE.Mesh(geo,m);ms.castShadow=true;(parent||g).add(ms);
  stats.meshCount++;stats.drawCalls++;stats.triangles+=Math.round(pos.length/9);
  return ms;
 }
 function singleMesh(geo,m,parent,x,y,z,sx,sy,sz,rx,ry,rz){var ms=new THREE.Mesh(xform(geo,x,y,z,sx,sy,sz,rx,ry,rz),m);ms.castShadow=true;(parent||g).add(ms);stats.meshCount++;stats.drawCalls++;try{stats.triangles+=Math.round(ms.geometry.attributes.position.count/3);}catch(e){}return ms;}
 function S(r,x,y,z,sx,sy,sz,rx,ry,rz){return xform(sphGeo(r),x,y,z,sx,sy,sz,rx,ry,rz);}
 function C(rt,rb,h,x,y,z,sx,sy,sz,rx,ry,rz,seg){return xform(cylGeo(rt,rb,h,seg),x,y,z,sx,sy,sz,rx,ry,rz);}
 function capsuleGeos(r,len,x,y,z){return[C(r,r,len,x,y,z),S(r,x,y+len/2,z),S(r,x,y-len/2,z)];}
 var root=new THREE.Group();g.add(root);parts.root=root;
 /* Baggy jeans legs (merged per rigid segment) + chunky sneakers */
 function leg(side){
  var hip=new THREE.Group();hip.position.set(.21*side,1.02,0);root.add(hip);
  mergedMesh(capsuleGeos(.185,.34,0,-.24,0).concat([S(.19,0,-.46,.01,1,.9,1)]),jeans,hip);
  var shin=new THREE.Group();shin.position.set(0,-.48,0);hip.add(shin);
  mergedMesh(capsuleGeos(.20,.30,0,-.22,.01),jeansD,shin);
  mergedMesh([C(.225,.24,.12,0,-.42,.01)],jeans,shin);
  mergedMesh([S(.5,0,-.54,.08,.36,.14,.62),C(.16,.16,.025,0,-.595,.09,1,1,1.9,0,0,0,16)],sole,shin);
  mergedMesh([S(.5,0,-.475,.09,.33,.20,.58),S(.16,0,-.47,.33,1,.75,1)],white,shin);
  return{hip:hip,shin:shin};
 }
 var legL=leg(-1),legR=leg(1);parts.legL=legL.hip;parts.legR=legR.hip;parts.shinL=legL.shin;parts.shinR=legR.shin;
 /* Torso: lathe-rounded olive trucker jacket over open white shirt */
 var torso=new THREE.Group();torso.position.set(0,.98,0);root.add(torso);parts.torso=torso;
 var pts=[[.30,0],[.44,.04],[.50,.22],[.52,.48],[.48,.70],[.38,.82]].map(function(q){return new THREE.Vector2(q[0],q[1]);});
 mergedMesh([xform(new THREE.LatheGeometry(pts,14),0,0,0,1,1,.74),S(.5,-.28,.42,.30,.30,.80,.16,0,.18,0),S(.5,.28,.42,.30,.80,.16,0,-.18,0)],jacket,torso);
 mergedMesh([S(.5,-.20,.72,.36,.20,.34,.07,-.25,0,.5),S(.5,.20,.72,.36,.20,.34,.07,-.25,0,-.5),C(.34,.38,.16,0,.84,-.05,1,1,.78,.2,0,0,14),C(.50,.54,.12,0,.05,0,1,1,.74),S(.5,-.30,.58,.40,.20,.16,.06),S(.5,.30,.58,.40,.20,.16,.06)],jacketD,torso);
 mergedMesh([S(.5,-.30,.68,.42,.22,.08,.07),S(.5,.30,.68,.42,.22,.08,.07)],jacket,torso);
 mergedMesh([S(.5,0,.42,.29,.34,.82,.18)],shirt,torso);
 mergedMesh([S(.035,-.30,.62,.47),S(.035,.30,.62,.47),S(.034,-.22,.66,.43),S(.034,-.22,.48,.43),S(.034,-.22,.30,.43)],silver,torso);
 /* Arms: merged sleeve segments, articulated at shoulder + elbow */
 function arm(side){
  var sh=new THREE.Group();sh.position.set(.54*side,.70,0);torso.add(sh);
  mergedMesh(capsuleGeos(.15,.32,0,-.20,0),jacket,sh);
  var fore=new THREE.Group();fore.position.set(0,-.42,.01);sh.add(fore);
  mergedMesh(capsuleGeos(.13,.28,0,-.17,.01).concat([S(.145,0,0,0)]),jacketD,fore);
  mergedMesh([C(.145,.155,.10,0,-.31,.01)],jacket,fore);
  mergedMesh([S(.11,0,-.43,.04,1,1.15,1)],skin,fore);
  sh.rotation.set(.20,0,side*.30);fore.rotation.x=-.18;
  return{sh:sh,fore:fore};
 }
 var armL=arm(-1),armR=arm(1);parts.armL=armL.sh;parts.armR=armR.sh;parts.foreL=armL.fore;parts.foreR=armR.fore;
 /* Cute Roblox head: merged skin volume, big highlighted eyes, small smile */
 var head=new THREE.Group();head.position.set(0,.80,0);torso.add(head);parts.head=head;
 mergedMesh([C(.14,.16,.22,0,-.08,0),S(.47,0,.38,0,1.02,.96,.94),S(.15,-.25,.26,.34,1,.8,.7),S(.15,.25,.26,.34,1,.8,.7),S(.30,0,.08,.12,1.05,.62,.82),S(.09,-.47,.34,0,.55,1,.8),S(.09,.47,.34,0,.55,1,.8),S(.05,0,.32,.47,.8,1.1,.7)],skin,head);
 mergedMesh([S(.035,.50,.28,.06)],silver,head); /* left-ear stud */
 function eye(side){
  var grp=new THREE.Group();grp.position.set(.16*side,.42,.42);head.add(grp);
  singleMesh(sphGeo(.075),dark,grp,0,0,0,.85,1.25,.45);
  singleMesh(sphGeo(.022),eyeWhite,grp,.025,.035,.035);
  return grp;
 }
 parts.eyeL=eye(-1);parts.eyeR=eye(1);
 mergedMesh([S(.09,-.17,.58,.43,1.7,.32,.35,0,0,.12),S(.09,.17,.58,.43,1.7,.32,.35,0,0,-.12)],dark,head);
 var mouth=new THREE.Group();mouth.position.set(0,.16,.44);head.add(mouth);parts.mouth=mouth;
 singleMesh(new THREE.TorusGeometry(.085,.016,5,10,Math.PI),dark,mouth,0,.02,0,1,1,1,0,0,Math.PI);
 singleMesh(sphGeo(.055),dark,mouth,0,-.01,-.005,1.4,.55,.3);
 /* Hair + Italian beard merged: voluminous wavy clumps, side-swept fringe, jaw-hugging beard */
 var hairGeos=[S(.50,0,.62,-.04,1.08,.78,1.02),S(.42,0,.42,-.22,1.05,1,.9),S(.24,-.42,.48,-.05),S(.24,.42,.48,-.05),
  S(.16,0,.02,.34,1.25,.75,.7),S(.12,-.40,.20,.16,.6,1.2,.9),S(.12,.40,.20,.16,.6,1.2,.9),
  S(.07,-.07,.205,.45,1.5,.45,.5,0,0,.25),S(.07,.07,.205,.45,1.5,.45,.5,0,0,-.25),S(.035,0,.09,.46)];
 [-.9,-.55,-.2,.2,.55,.9].forEach(function(a){hairGeos.push(S(.10,Math.sin(a)*.34,.10-Math.cos(a)*.04,.30+Math.cos(a)*.08,1,.8,.7));});
 var clumps=[[-.34,.78,.30,.16],[-.18,.82,.34,.18],[0,.80,.36,.17],[.18,.74,.34,.16],[.32,.68,.28,.15],[-.26,.88,.12,.19],[-.05,.92,.10,.21],[.16,.88,.12,.19],[.30,.82,-.02,.17],[-.34,.84,-.08,.18],[-.14,.86,-.20,.20],[.08,.88,-.22,.20],[.28,.82,-.20,.18],[-.38,.66,.14,.15],[.38,.66,.12,.15],[-.40,.58,-.16,.16],[.40,.58,-.16,.16],[-.24,.62,-.32,.17],[0,.64,-.36,.18],[.24,.62,-.32,.17],[-.12,.74,.26,.15],[.10,.72,.27,.14],[-.30,.72,-.28,.16],[.30,.72,-.28,.16],[0,.96,-.04,.17],[-.20,.94,-.10,.16],[.20,.94,-.10,.16],[-.06,.70,.38,.13]];
 clumps.forEach(function(c,i){hairGeos.push(S(c[3],c[0],c[1],c[2],1.15,.85,1.05,0,(i%5)*.22,(i%3)*.18));stats.hairClumps++;});
 var hair=new THREE.Group();head.add(hair);parts.hair=hair;
 mergedMesh(hairGeos,hairM,hair);
 stats.headRatio=0.90/3.05;
 parts.modelStats=stats;
 return g;
}
function initThree(){
 if(!window.THREE){webglStatus='fallback';return false;}
 function attempt(antialias){
  var canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');
  var renderer=new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:antialias,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  canvasHost.textContent='';canvasHost.appendChild(canvas);
  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(32,0.75,0.1,50);camera.position.set(1.25,2.0,5.15);camera.lookAt(0,1.42,0);
  scene.add(new THREE.HemisphereLight(0xfff6e8,0x2a2e33,0.95));
  var key=new THREE.DirectionalLight(0xffffff,1.25);key.position.set(2.6,4.2,3.2);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
  if(key.shadow.camera){key.shadow.camera.left=-2.2;key.shadow.camera.right=2.2;key.shadow.camera.top=3.4;key.shadow.camera.bottom=-.4;key.shadow.camera.near=.5;key.shadow.camera.far=12;}
  scene.add(key);
  var rim=new THREE.PointLight(0xE9A13B,0.85,12);rim.position.set(-2.6,2.4,-2.2);scene.add(rim);
  var fill=new THREE.DirectionalLight(0xdfe8ff,0.35);fill.position.set(-2,1.5,3);scene.add(fill);
  var model=buildModel(THREE);scene.add(model);
  var ground=new THREE.Mesh(new THREE.CircleGeometry(1.05,32),new THREE.ShadowMaterial({opacity:.30}));ground.rotation.x=-Math.PI/2;ground.position.y=0.02;ground.receiveShadow=true;scene.add(ground);
  var ring=new THREE.Mesh(new THREE.RingGeometry(.95,1.05,48),new THREE.MeshBasicMaterial({color:0xE9A13B,transparent:true,opacity:.75,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=0.03;scene.add(ring);
  three={renderer:renderer,scene:scene,camera:camera,model:model,ring:ring,canvas:canvas,baseCam:{x:1.25,y:2.0,z:5.15},camTX:0,camTY:0};
  resizeThree();
  renderer.render(scene,camera);
  /* self-check: canvas must be non-blank where readback is available */
  try{
   var gl=renderer.getContext&&renderer.getContext();
   if(gl&&gl.readPixels&&canvas.width>32&&canvas.height>32){
    var px=new Uint8Array(16*16*4);
    gl.readPixels(Math.floor(canvas.width/2)-8,Math.floor(canvas.height/2)-8,16,16,gl.RGBA,gl.UNSIGNED_BYTE,px);
    var nz=0;for(var i=0;i<px.length;i+=4){if(px[i+3]>0&&(px[i]+px[i+1]+px[i+2])>0)nz++;}
    if(nz===0)return false;
   }
  }catch(e){}
  return true;
 }
 try{
  if(attempt(true)){webglStatus='webgl';return true;}
  if(three&&three.renderer&&three.renderer.dispose)three.renderer.dispose();
  three=null;
  if(attempt(false)){webglStatus='webgl-retry';return true;}
  three=null;webglStatus='fallback';return false;
 }catch(e){
  try{if(attempt(false)){webglStatus='webgl-retry';return true;}}catch(e2){}
  three=null;webglStatus='fallback';return false;
 }
}
function resizeThree(){if(!three)return;var sz=(typeof stageSize==='function')?stageSize():{w:84,h:112};var w=canvasHost.clientWidth||sz.w,h=canvasHost.clientHeight||sz.h;three.renderer.setSize(w,h,false);three.camera.aspect=w/h;three.camera.updateProjectionMatrix();}
window.addEventListener('resize',resizeThree);
var pointerNX=0,pointerNY=0;
window.addEventListener('pointermove',function(e){pointerNX=(e.clientX/(window.innerWidth||1)-.5)*2;pointerNY=(e.clientY/(window.innerHeight||1)-.5)*2;if(three){three.camTX=pointerNX*.5;three.camTY=pointerNY*.5;}},{passive:true});
function fallback2D(){
 webglStatus='fallback';
 canvasHost.textContent='';
 var f=el('div','shiv-fallback');f.setAttribute('aria-hidden','true');
 ['fb-hair','fb-face','fb-beard','fb-body','fb-legs','fb-shoes'].forEach(function(c){f.appendChild(el('div',c));});
 canvasHost.appendChild(f);
}
function ease(t){return 1-Math.pow(1-t,3);}
function lerpAngle(a,b,t){var d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*t;}
var lastFrame=0;
var perfState={fps:60,pixelRatio:Math.min(window.devicePixelRatio||1,1.75),lowSince:0,frame:0,lastRenderMs:0};
function animate(ts,fromLoop){
 if(!three)return;
 if(!fromLoop){
  if(document.hidden||stage.hidden){setTimeout(function(){requestAnimationFrame(animate);},400);return;}
  requestAnimationFrame(animate);
 }
 if(document.hidden||stage.hidden)return;
 var rawDt=(ts-lastFrame)/1000;var dt=Math.min(rawDt,.05);if(!(dt>0))dt=.016;lastFrame=ts;anim.t+=dt;
 perfState.frame++;
 if(rawDt>0&&rawDt<.5){perfState.fps=perfState.fps*.92+(1/rawDt)*.08;
  if(perfState.fps<50&&perfState.pixelRatio>1.25){if(!perfState.lowSince)perfState.lowSince=ts;else if(ts-perfState.lowSince>2000){perfState.pixelRatio=1.25;three.renderer.setPixelRatio(1.25);resizeThree();}}
  else if(perfState.fps>=50)perfState.lowSince=0;
 }
 var idleAttached=(typeof roam!=='undefined'&&roam&&roam.state==='attached'&&!state.speaking&&!state.listening&&(state.mode==='idle'||state.mode==='sit'||state.mode==='hang'||state.mode==='cling'));
 if(idleAttached&&perfState.frame%2===1)return; /* idle: render at ~30fps, movement loop still runs */
 var t=anim.t,now=performance.now();
 var mode=state.mode;
 if(mode!=='idle'&&mode!=='walk'&&anim.modeUntil&&now>anim.modeUntil){anim.modeUntil=0;if(typeof expirePose==='function')expirePose();else setMode('idle');mode=state.mode;}
 var root=parts.root,head=parts.head,armL=parts.armL,armR=parts.armR,foreL=parts.foreL,foreR=parts.foreR,legL=parts.legL,legR=parts.legR,shinL=parts.shinL,shinR=parts.shinR,torso=parts.torso;
 if(!root)return;
 var bob=reduced?0:Math.sin(t*2)*.03;
 root.position.y=bob;root.scale.setScalar(1);
 var targetYaw=(typeof roam!=='undefined'&&roam&&typeof roam.yaw==='number')?roam.yaw:.18;
 root.rotation.y=lerpAngle(root.rotation.y,targetYaw,Math.min(1,dt*7));
 root.rotation.z=(typeof roam!=='undefined'&&roam&&typeof roam.roll==='number')?roam.roll:0;
 torso.rotation.set(0,0,0);
 var breath=reduced?0:Math.sin(t*1.8)*.012;torso.scale.set(1+breath,1+breath*.7,1+breath);
 head.rotation.set(pointerNY*.16,pointerNX*.34,0);
 armL.rotation.set(.20,0,-.30);armR.rotation.set(.20,0,.30);
 if(foreL)foreL.rotation.set(-.18,0,0);if(foreR)foreR.rotation.set(-.18,0,0);
 legL.rotation.x=0;legR.rotation.x=0;if(shinL)shinL.rotation.x=0;if(shinR)shinR.rotation.x=0;
 parts.mouth.scale.y=1;
 var blink=(t%3.4)>3.28?0.15:1;
 if(parts.eyeL)parts.eyeL.scale.y=blink;if(parts.eyeR)parts.eyeR.scale.y=blink;
 if(mode==='walk'&&!reduced){
  anim.walkPhase+=dt*9;var sw=Math.sin(anim.walkPhase);
  legL.rotation.x=sw*.62;legR.rotation.x=-sw*.62;
  if(shinL)shinL.rotation.x=Math.max(0,-sw)*.55;if(shinR)shinR.rotation.x=Math.max(0,sw)*.55;
  armL.rotation.x=.20-sw*.42;armR.rotation.x=.20+sw*.42;
  root.position.y=Math.abs(Math.sin(anim.walkPhase))*.07;
  root.rotation.z+=Math.sin(anim.walkPhase)*.04;
  head.rotation.y=targetYaw*.35;
  maybeDust();
 }else if(mode==='sit'||mode==='cling'){
  legL.rotation.x=-1.22;legR.rotation.x=-1.22;
  var swing=reduced?0:Math.sin(t*2.2)*.16;
  if(shinL)shinL.rotation.x=1.05+swing;if(shinR)shinR.rotation.x=1.05-swing;
  armL.rotation.set(.05,0,-.18);armR.rotation.set(.05,0,.18);
  if(foreL)foreL.rotation.x=-.08;if(foreR)foreR.rotation.x=-.08;
  torso.rotation.x=.05;root.position.y=reduced?0:Math.sin(t*1.8)*.015;
  head.rotation.y=reduced?0:Math.sin(t*.7)*.30;
  if(mode==='cling'){armR.rotation.z=1.9;armR.rotation.x=-.4;head.rotation.z=.06;}
 }else if(mode==='hang'){
  armL.rotation.set(-.15,0,-2.65);armR.rotation.set(-.15,0,2.65);
  if(foreL)foreL.rotation.x=-.25;if(foreR)foreR.rotation.x=-.25;
  var dangle=reduced?0:Math.sin(t*1.9)*.12;
  legL.rotation.x=dangle;legR.rotation.x=-dangle;
  if(shinL)shinL.rotation.x=.18;if(shinR)shinR.rotation.x=.18;
  root.rotation.z+=reduced?0:Math.sin(t*1.6)*.05;
  head.rotation.x=-.08;
 }else if(mode==='drop'){
  armL.rotation.set(-.3,0,-2.2);armR.rotation.set(-.3,0,2.2);
  legL.rotation.x=.18;legR.rotation.x=-.12;
  if(shinL)shinL.rotation.x=.5;if(shinR)shinR.rotation.x=.5;
  root.rotation.z+=reduced?0:Math.sin(t*7)*.05;
  parts.mouth.scale.y=1.35;
 }else if(mode==='climb'){
  var cp=reduced?0:Math.sin(t*8);
  armL.rotation.z=-2.4+cp*.35;armR.rotation.z=2.4-cp*.35;armL.rotation.x=armR.rotation.x=-.25;
  legL.rotation.x=cp*.4;legR.rotation.x=-cp*.4;
  if(shinL)shinL.rotation.x=.45;if(shinR)shinR.rotation.x=.45;
  root.position.y=reduced?0:Math.abs(Math.sin(t*8))*.04;
 }else if(mode==='hop'){
  legL.rotation.x=-.5;legR.rotation.x=-.5;
  if(shinL)shinL.rotation.x=.8;if(shinR)shinR.rotation.x=.8;
  armL.rotation.z=-1.4;armR.rotation.z=1.4;
 }else if(mode==='wave'&&!reduced){
  var w=Math.sin(t*10)*.5;armR.rotation.z=2.5+w*.4;armR.rotation.x=-.2;head.rotation.z=.08;
 }else if(mode==='celebrate'&&!reduced){
  var p=1-Math.max(0,(anim.modeUntil-now))/1500;root.position.y=Math.abs(Math.sin(p*Math.PI*2))*.22;
  armL.rotation.z=-2.4;armR.rotation.z=2.4;armL.rotation.x=armR.rotation.x=-.3;
 }else if(mode==='think'&&!reduced){
  head.rotation.z=.16;head.rotation.x=.12;armR.rotation.x=-1.1;armR.rotation.z=.5;if(foreR)foreR.rotation.x=-.7;
 }else if(mode==='listening'&&!reduced){
  head.rotation.z=.14;head.rotation.y=-.18;torso.rotation.x=.06;armR.rotation.z=1.1;armR.rotation.x=-.6;
 }else if(mode==='point'){armL.rotation.z=-1.5;armL.rotation.x=-.9;head.rotation.y=-.12;
 }else if(mode==='speaking'){
  if(!reduced){head.rotation.x=Math.sin(t*3.2)*.05;head.rotation.y=Math.sin(t*1.4)*.07+targetYaw*.25;}
  if(typeof roam!=='undefined'&&roam&&roam.facePanelLeft){armL.rotation.z=-1.45;armL.rotation.x=-.9;}
  else{armR.rotation.z=1.45;armR.rotation.x=-.9;}
  parts.mouth.scale.y=reduced?1.4:1+mouthAmp*2.4;
 }else if(mode==='spawn'&&!reduced){
  var sp=Math.min(anim.spawnT+=dt*1.6,1);root.position.y=(1-ease(sp))*1.4+Math.abs(Math.sin(sp*Math.PI))*.12;root.scale.setScalar(.6+.4*ease(sp));
  if(sp>=1){setMode('wave');anim.modeUntil=now+1500;root.scale.setScalar(1);}
 }else if(mode==='finale'&&!reduced){
  armL.rotation.z=-2.5;armR.rotation.z=2.5;root.position.y=Math.abs(Math.sin(t*2.4))*.05;head.rotation.x=-.08;
 }else if(!reduced){
  if(t>anim.nextIdle){anim.idleVar=(anim.idleVar+1)%3;anim.nextIdle=t+6+Math.random()*4;}
  var ph=(t%6)/6;
  if(anim.idleVar===0)head.rotation.y=Math.sin(t*.8)*.35+pointerNX*.15;
  else if(anim.idleVar===1&&ph<.3){armL.rotation.z=-2.2;armR.rotation.z=2.2;root.position.y+=Math.sin(ph/.3*Math.PI)*.04;}
  else if(anim.idleVar===2&&ph<.35){head.rotation.x=.28;armR.rotation.x=-.8;armR.rotation.z=.4;}
 }
 if(three.baseCam){
  var cam=three.camera,bc=three.baseCam;
  cam.position.x+=(bc.x+(three.camTX||0)*.45-cam.position.x)*Math.min(1,dt*3);
  cam.position.y+=(bc.y-(three.camTY||0)*.25-cam.position.y)*Math.min(1,dt*3);
  cam.position.z=bc.z;cam.lookAt(0,1.42,0);
 }
 if(three.ring)three.ring.material.opacity=(state.listening||state.speaking)?.95:.7;
 var _rt0=performance.now();three.renderer.render(three.scene,three.camera);perfState.lastRenderMs=performance.now()-_rt0;
}
var lastDust=0;
function maybeDust(){
 var now=performance.now();if(now-lastDust<260||reduced)return;lastDust=now;
 var d=el('div','shiv-dust');d.style.left=(40+Math.random()*30)+'%';
 stage.appendChild(d);
 requestAnimationFrame(function(){d.classList.add('go');});
 setTimeout(function(){d.remove();},650);
}

/* ================= Free-roam movement + scroll choreography =================
   Shiv lives in a full-viewport fixed overlay (pointer-events:none except
   his body). Geometry (section + anchor doc-coords) is cached and refreshed
   on resize / scroll-end / language / filter changes — never per frame.
   Motion is delta-time based in one shared rAF loop. */
var ZONES=[
 {sel:'#story',key:'story',accent:0xE9A13B},
 {sel:'#projects',key:'projects',accent:0xE9A13B},
 {sel:'#experience',key:'experience',accent:0x7FB069},
 {sel:'#trophies',key:'trophies',accent:0xE9A13B},
 {sel:'#skills',key:'skills',accent:0x5B8DEF},
 {sel:'#library',key:'library',accent:0xB08968},
 {sel:'#inspection',key:'inspection',accent:0x2EC4B6},
 {sel:'#faq',key:'faq',accent:0xE9A13B}
];
var pageKind=/certificates\.html/.test(location.pathname)?'certificates':(/hire-me\.html/.test(location.pathname)?'hire':'index');
var starsCollected={};
function zoneIndexFor(sel){for(var i=0;i<ZONES.length;i++)if(ZONES[i].sel===sel)return i;return -1;}
function applyZoneAccent(i){if(three&&three.ring&&ZONES[i])three.ring.material.color.setHex(ZONES[i].accent);}
function stageSize(){
 var w=stage.offsetWidth||0,h=stage.offsetHeight||0;
 if(w>0&&h>0)return{w:w,h:h};
 var vw=window.innerWidth||1024,panelOpen=root.classList.contains('panel-open'),talking=stage.classList.contains('talking')||stage.classList.contains('hero-mode');
 if(panelOpen)return vw<=700?{w:64,h:84}:{w:68,h:90};
 if(vw<=420)return talking?{w:88,h:118}:{w:72,h:96};
 if(vw<=700)return talking?{w:92,h:124}:{w:76,h:102};
 if(vw>=1601)return talking?{w:112,h:150}:{w:92,h:124};
 return talking?{w:104,h:140}:{w:84,h:112};
}
function clampPos(x,y){var sz=stageSize(),vw=window.innerWidth||1024,vh=window.innerHeight||768;return{x:Math.max(4,Math.min(vw-sz.w-4,x)),y:Math.max(4,Math.min(vh-sz.h-18,y))};}
var roam={x:0,y:0,fromX:0,fromY:0,targetX:0,targetY:0,start:0,dur:0,state:'attached',kind:'idle',anchor:null,sectionIdx:-1,pendingSection:null,attachedSince:0,nextRoam:0,settleAt:0,lastScrollAt:0,paused:false,token:0,onArrive:null,yaw:.18,roll:0,facePanelLeft:false,squashT:0,lastDwellCheck:0,frameStarted:false};
function clampRoam(){var c=clampPos(roam.x,roam.y);roam.x=c.x;roam.y=c.y;renderStage();}
function renderStage(){
 var sx=1,sy=1;
 if(roam.squashT>0){var q=Math.min(roam.squashT,1);sy=1-.16*Math.sin(q*Math.PI);sx=1+.10*Math.sin(q*Math.PI);}
 stage.style.transform='translate3d('+roam.x.toFixed(1)+'px,'+roam.y.toFixed(1)+'px,0) scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';
 stage.classList.toggle('controls-below',roam.y<52);
 stage.dataset.roamState=roam.state;
 stage.dataset.section=String(roam.sectionIdx);
 if(!bubble.hidden)positionBubble();
}
function poseFor(anchor){return anchor?(anchor.mode==='sit'?'sit':anchor.mode==='hang'?'hang':'cling'):'idle';}
function expirePose(){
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
function anchorDocPoint(el,mode,label){
 var d=docRect(el);if(!d||d.width<=0||d.height<=0)return null;
 var sz=stageSize(),x,y;
 if(label==='photo'){x=d.right-sz.w-8;y=d.top-4;}
 else if(mode==='hang'){var w=wordDocRect(el,d);x=w.left+w.width/2-sz.w/2;y=w.top-6;}
 else if(mode==='cling'){var w2=wordDocRect(el,d);x=w2.left+w2.width*.3-sz.w/2;y=w2.top-10;}
 else{
  x=d.left+d.width*.62-sz.w/2;
  if(d.width>sz.w+16)x=Math.max(d.left+6,Math.min(d.right-sz.w-6,x));else x=d.left+d.width/2-sz.w/2;
  y=d.top-sz.h+20;
 }
 return{x:x,y:y,doc:d};
}
var ANCHOR_DEFS={
 '-1':[{sel:'.photo-frame',mode:'hang',label:'photo'},{sel:'#mapboard',mode:'sit',label:'map'},{sel:'#home h1',mode:'sit',label:'hero-title'}],
 '0':[{sel:'#story .zone-head h2',mode:'hang',label:'heading'},{sel:'#story .card',mode:'sit',label:'card'},{sel:'#story .zone-head',mode:'sit',label:'headbar'}],
 '1':[{sel:'#projects .filter-row',mode:'sit',label:'filterbar'},{sel:'#projects .proj:not(.filter-hidden)',mode:'sit',label:'card'},{sel:'#projects .zone-head h2',mode:'hang',label:'heading'}],
 '2':[{sel:'#experience .zone-head h2',mode:'hang',label:'heading'},{sel:'#experience .t-item .card',mode:'sit',label:'card'},{sel:'#experience .chip',mode:'cling',label:'chip'}],
 '3':[{sel:'#trophies .zone-head h2',mode:'hang',label:'heading'},{sel:'#trophies .card',mode:'sit',label:'card'}],
 '4':[{sel:'#skills .zone-head h2',mode:'hang',label:'heading'},{sel:'#skills .card',mode:'sit',label:'card'},{sel:'#skills .chip',mode:'cling',label:'chip'}],
 '5':[{sel:'#library .zone-head h2',mode:'hang',label:'heading'},{sel:'#library .card',mode:'sit',label:'card'}],
 '6':[{sel:'#inspection .zone-head h2',mode:'hang',label:'heading'},{sel:'#inspection .card',mode:'sit',label:'card'},{sel:'#inspection .table-wrap',mode:'sit',label:'table'}],
 '7':[{sel:'#faq .zone-head h2',mode:'hang',label:'heading'},{sel:'#faq details',mode:'sit',label:'panel'},{sel:'#faq summary',mode:'cling',label:'summary'}],
 '8':[{sel:'#contact .footer-cta',mode:'hang',label:'heading'},{sel:'#finale',mode:'sit',label:'finale'},{sel:'#contact .contact-item',mode:'sit',label:'card'}]
};
function buildAnchors(idx){
 var defs=ANCHOR_DEFS[String(idx)]||[{sel:'h1',mode:'sit',label:'heading'},{sel:'.card',mode:'sit',label:'card'},{sel:'footer .footer-cta',mode:'hang',label:'footer'}];
 var out=[];
 defs.forEach(function(def){
  var els=[];try{els=Array.prototype.slice.call(document.querySelectorAll(def.sel));}catch(e){}
  for(var i=0;i<els.length;i++){
   var el=els[i];
   try{var cs=window.getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;}catch(e){}
   if(el.hidden)continue;
   var pt=anchorDocPoint(el,def.mode,def.label);
   if(pt){out.push({el:el,mode:def.mode,label:def.label,section:idx,docX:pt.x,docY:pt.y,doc:pt.doc});break;}
  }
 });
 return out;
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
 var y=anchor.docY-sy;return y>-sz.h-20&&y<vh-10;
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
  if(map&&md&&md.vTop<(window.innerHeight||768)*.55)return map;
  return photo||anchors[0];
 }
 if(dir==='up'){
  var sit=anchors.filter(function(a){return a.mode==='sit';})[0];if(sit)return sit;
 }
 return anchors[0];
}
function chooseSitAnchor(idx){
 var anchors=collectAnchors(idx);
 return anchors.filter(function(a){return a.mode==='sit';})[0]||anchors[0]||null;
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
 roam.dur=kind==='walk'?Math.max(320,Math.min(2200,dist/88*1000)):kind==='drop'?Math.max(420,Math.min(850,420+dist*.32)):kind==='climb'?620:kind==='hop'?420:480;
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
 else if(roam.anchor)setMode(poseFor(roam.anchor));
 else setMode('idle');
 if(opts.tip)tipFor(opts.tip);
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
 var anchors=collectAnchors(roam.sectionIdx).filter(anchorVisible);
 if(!anchors.length){roam.nextRoam=performance.now()+6000;return;}
 var pick=anchors[Math.floor(Math.random()*anchors.length)];
 if(roam.anchor&&anchors.length>1&&pick===roam.anchor)pick=anchors[(anchors.indexOf(pick)+1)%anchors.length];
 if(Math.random()<.55)moveToAnchor(pick,'hop',{});
 else{
  var pt=anchorPoint(pick);if(!pt)return;
  var sz=stageSize();var beside=clampPos(pt.x+(Math.random()<.5?-sz.w-14:sz.w+14),pt.y+sz.h*.35);
  moveToPoint(beside.x,beside.y,'walk',{idle:true,nearAnchor:pick});
 }
}
function setSection(idx,reason){
 var old=roam.sectionIdx;
 roam.sectionIdx=idx;state.sectionIdx=idx;
 state.zoneIdx=idx>=0&&idx<8?idx:(idx===8?7:-1);
 if(idx>=0&&idx<8)applyZoneAccent(idx);
 refreshGeometry();
 var dir=idx>old?'down':'up';
 var anchor=chooseEntryAnchor(idx,dir);
 if(!anchor)return;
 var kind=reduced?'teleport':(dir==='up'?'climb':'drop');
 var celebrateIt=idx===8;
 moveToAnchor(anchor,kind,{celebrate:celebrateIt,tip:idx>=0&&idx<8?ZONES[idx].key:(idx===-1?'basecamp':null)});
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
function arrive(i){celebrate();tipFor(ZONES[i].key);}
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
 moveToPoint(c.x,c.y,reduced?'teleport':'walk',{idle:true});
}
/* ---- shared frame loop ---- */
var lastRoamTs=0,scrollTick=false,scrollEndTimer=null;
function roamTick(ts,dt){
 if(document.hidden||stage.hidden)return;
 var now=performance.now();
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
function getRoamState(){return{x:Math.round(roam.x),y:Math.round(roam.y),state:roam.state,kind:roam.kind,sectionIdx:roam.sectionIdx,zoneIdx:state.zoneIdx,anchor:roam.anchor?{mode:roam.anchor.mode,label:roam.anchor.label,section:roam.anchor.section}:null,yaw:roam.yaw,paused:roam.paused,pendingSection:roam.pendingSection};}

/* ================= Init ================= */
function start(){
 setMode2(ss('shiv-mode')==='voice'?'voice':'text');
 renderAllText();
 var ok=initThree();
 if(!ok)fallback2D();
 syncViewportVars();
 roamInit();
 startFrameLoop();
 window.addEventListener('load',function(){refreshGeometry();returnToAnchor();});
 function greet(){
  if(reduced){showBubble(t('ui.greet'),7000);expirePose();if(window.__shivOpenOnLoad)openChat();return;}
  setMode('spawn');anim.spawnT=0;expireModeFallback(900);
  setTimeout(function(){_lastBubbleKey='ui.greet';showBubble(t('ui.greet'),7500);if(window.Shiv&&window.Shiv.playClip&&panel.hidden)window.Shiv.playClip(psWasVisible?'press_start':'greeting');if(window.__shivOpenOnLoad)openChat();},900);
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
if(window.requestIdleCallback)requestIdleCallback(function(){setTimeout(start,60);},{timeout:1500});
else setTimeout(start,350);


/* ================= Recorded voice clips (optional, TTS fallback) ================= */
var CLIP_TEXT={
 greeting:'ui.greet',press_start:'ui.greet',zone_basecamp:'tip.basecamp',zone_workshops:'tip.projects',
 zone_inspection:'tip.inspection',zone_faq:'tip.faq',hiring_ask:'h.ask',hiring_yes:'h.yesOffer',
 finale:'tip.finale',badge:'a.badge',fallback:'ui.fallback'
};
var CLIP_EN={
 greeting:"Hi! I'm Shiv — Suryansh's guide. Ask me anything!",
 press_start:"Welcome to the Builder's Atlas. Press start, and let's explore!",
 zone_basecamp:"This is Basecamp — Suryansh's story starts here.",
 zone_workshops:'Welcome to the Workshops — ten live demos. Tap one and play!',
 zone_inspection:'Inspection Post — Suryansh audited his own site. The scores are honest!',
 zone_faq:'Got questions? The Noticeboard has answers — or just ask me.',
 hiring_ask:'Quick question — are you hiring right now?',
 hiring_yes:"Great! I'm up for a telephonic conversation right now — chat with me, or call the real master of this game.",
 finale:'Level complete! Thanks for exploring — Suryansh would love to hear from you.',
 badge:'Badge unlocked! Nice exploring.',
 fallback:"Hmm, that one's beyond my map — but Suryansh can answer it on email."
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
function driveMouthFromAnalyser(useAnalyser){
 if(clipAmpTimer)clearInterval(clipAmpTimer);
 var buf=new Uint8Array(useAnalyser&&analyser?analyser.frequencyBinCount:0);
 clipAmpTimer=setInterval(function(){
  if(!state.speaking){clearInterval(clipAmpTimer);clipAmpTimer=null;mouthAmp=0;return;}
  if(useAnalyser&&analyser&&sharedAudioCtx&&sharedAudioCtx.state==='running'){analyser.getByteTimeDomainData(buf);var sum=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;sum+=v*v;}mouthAmp=Math.min(1,Math.sqrt(sum/Math.max(buf.length,1))*3.2);}
  else mouthAmp=.35+Math.random()*.5;
 },60);
}
function stopClipOnly(){if(currentClip){try{currentClip.pause();currentClip.currentTime=0;}catch(e){}currentClip=null;}if(clipAmpTimer){clearInterval(clipAmpTimer);clipAmpTimer=null;}}
function playClip(key,opts){
 opts=opts||{};
 if(!state.voiceOn)return false;
 unlockAudio();
 var fallbackText=(lang==='ja')?t(CLIP_TEXT[key]||'ui.greet'):(CLIP_EN[key]||t(CLIP_TEXT[key]||'ui.greet'));
 if(lang==='ja'){return speak(fallbackText);}
 var audio=clipCache[key];
 if(!audio){audio=new Audio();audio.preload='auto';audio.src=clipURL(key);clipCache[key]=audio;}
 try{audio.playsInline=true;}catch(e){}
 stopClipOnly();
 if(synth){try{synth.cancel();}catch(e){}}
 var failed=false;
 function failClip(){
  if(failed)return;failed=true;
  stopClipOnly();state.speaking=false;mouthAmp=0;stage.classList.remove('talking');
  var spoke=speak(fallbackText,{fromClip:true});
  if(!spoke)showAudioError();
 }
 audio.onerror=failClip;
 var clipWatch=setTimeout(function(){if(currentClip===audio){stopClipOnly();state.speaking=false;mouthAmp=0;stage.classList.remove('talking');if(state.mode==='speaking'){if(typeof expirePose==='function')expirePose();else setMode('idle');}}},14000);
 audio.onended=function(){clearTimeout(clipWatch);stopClipOnly();state.speaking=false;mouthAmp=0;stage.classList.remove('talking');hideAudioError();if(state.mode==='speaking'){if(typeof expirePose==='function')expirePose();else setMode('idle');}};
 state.speaking=true;setMode('speaking');stage.classList.add('talking');currentClip=audio;
 var useAnalyser=ensureAnalyser(audio);
 try{
  var pr=audio.play();
  if(pr&&pr.then)pr.then(function(){hideAudioError();},function(){failClip();});
  else if(pr&&pr.catch)pr.catch(failClip);
  setTimeout(function(){if(currentClip===audio&&state.speaking&&audio.paused&&audio.currentTime===0)failClip();},2500);
  driveMouthFromAnalyser(useAnalyser);
  return true;
 }catch(e){failClip();return false;}
}
var _stopSpeaking=stopSpeaking;
stopSpeaking=function(){stopClipOnly();stage.classList.remove('talking');_stopSpeaking();};
/* Wire clips into signature moments */
var _showBubble=showBubble;
showBubble=function(text,ms){_showBubble(text,ms);};
var _tipFor=tipFor;
tipFor=function(key){var before=seenTips[key];_tipFor(key);if(!before){var map={projects:'zone_workshops',inspection:'zone_inspection',faq:'zone_faq',finale:'finale',basecamp:'zone_basecamp'};if(map[key])playClip(map[key]);}};
var _ynChips=ynChips;
ynChips=function(){_ynChips();playClip('hiring_ask');};
var _hireYes=hireYes;
hireYes=function(){_hireYes();playClip('hiring_yes');};
var _greeted=false;
var _openChat=openChat;
openChat=function(focus){var first=!_greeted;_openChat(focus);if(first){_greeted=true;playClip('greeting');}};
setInterval(function(){try{var n=(JSON.parse(ls('atlas-badges')||'[]')||[]).length;if(window.__shivBadgeClipN==null)window.__shivBadgeClipN=n;if(n>window.__shivBadgeClipN){window.__shivBadgeClipN=n;playClip('badge');}}catch(e){}},1700);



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
 getState:function(){return{mode:state.mode,chatMode:state.chatMode,zoneIdx:state.zoneIdx,sectionIdx:roam.sectionIdx,lastDemo:state.lastDemo,voiceOn:state.voiceOn,listening:state.listening,speaking:state.speaking,lang:lang,mouthAmp:mouthAmp,webgl:webglStatus,roam:getRoamState(),audio:getAudioState(),perf:{fps:Math.round(perfState.fps),pixelRatio:perfState.pixelRatio,lastRenderMs:Math.round(perfState.lastRenderMs*100)/100,drawCalls:parts.modelStats?parts.modelStats.drawCalls:0,triangles:parts.modelStats?parts.modelStats.triangles:0,meshCount:parts.modelStats?parts.modelStats.meshCount:0,primitiveTypes:parts.modelStats?parts.modelStats.primitiveTypes:{},hairClumps:parts.modelStats?parts.modelStats.hairClumps:0,headRatio:parts.modelStats?parts.modelStats.headRatio:0}};},
 setVoice:function(v){setMode2(v?'voice':'text');},setMode:setMode2,
 _setLang:setLang,_t:t,playClip:playClip,CLIP_EN:CLIP_EN,music:Music,
 unlockAudio:unlockAudio,getAudioState:getAudioState,
 roam:{getState:getRoamState,anchors:function(idx){return collectAnchors(idx).map(function(a){return{mode:a.mode,label:a.label,section:a.section,visible:anchorVisible(a)};});},setSection:setSection,nudge:nudgeShiv,moveToPanelEdge:moveToPanelEdge,returnToAnchor:returnToAnchor,refreshGeometry:refreshGeometry,currentSection:currentSection}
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
function promptHiring(){if(hire.prompted||hire.stage!=='idle')return;hire.prompted=true;hire.stage='asked';ynChips();}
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
