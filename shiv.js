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
 'ui.greetSub':"I can talk about his projects, skills and experience — or walk you around the Atlas.",
 'ui.note':"Shiv is a scripted guide built from Suryansh's verified CV facts. For anything else, email Suryansh.",
 'ui.privacy':'Voice uses your browser\u2019s speech service; Shiv stores no audio. Mic starts only when you tap it.',
 'ui.voiceOn':'Voice: On','ui.voiceOff':'Voice: Off','ui.modeText':'Text','ui.musicOn':'Background music on','ui.musicOff':'Background music off','ui.music':'Music','ui.modeVoice':'Voice','ui.modeHint':'Prefer talking? Switch to Voice mode — Shiv will listen and speak.','ui.modeTextNote':'Text mode: silent, typing only.','ui.mic':'Voice input','ui.listening':'Listening… speak now',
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
 'a.education':"B.Tech in Computer Science and Engineering (Cyber Security) from Lovely Professional University, Jalandhar — 2022 to 2026, CGPA 7.67/10, with a Game Development minor — an interdisciplinary focus on front-end web and game development (coursework included Unity, Blender and Maya; his Atlas Runner demo rebuilds that training in vanilla Canvas). Before that: CBSE Class XII Science (2022, 70%) and Class X (2020, 70%) at Greenway Modern School, New Delhi.",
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
 'a.demo.atlas':"Atlas Runner — the Trail Run (Workshop No. 10) is a playable endless-runner game: jump rocks, duck branches, leap gaps and collect stamps as the trail speeds up. Under the hood: a fixed-timestep game loop, gravity physics, AABB collision and procedural spawning with fairness rules, plus level and zone progression. It comes from Suryansh's B.Tech Game Development minor (coursework included Unity, Blender and Maya) — this web version is rebuilt by hand in vanilla Canvas, so it runs right in your browser.",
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
 'a.voiceHelp':"Tap the mic and speak, or type. Toggle Voice to hear my answers read aloud — I'll point at the text while I talk."
},
ja:{
 'ui.name':'シヴ','ui.tagline':'スーリヤンシュのガイド','ui.chat':'シヴと話す','ui.ask':'何でも聞いてください…','ui.send':'送信',
 'ui.greet':'こんにちは、シヴです。スーリヤンシュのガイドをしています。何でも聞いてください！',
 'ui.greetSub':'プロジェクト、スキル、職務経験についてお答えできます。アトラスの案内もお任せください。',
 'ui.note':'シヴは、スーリヤンシュの確認済みCV情報に基づいて作られたスクリプト型ガイドです。その他のご質問はメールでどうぞ。',
 'ui.privacy':'音声はブラウザの音声サービスを使用します。シヴは音声を保存しません。マイクはタップしたときだけ起動します。',
 'ui.voiceOn':'音声：オン','ui.voiceOff':'音声：オフ','ui.modeText':'テキスト','ui.musicOn':'BGM オン','ui.musicOff':'BGM オフ','ui.music':'音楽','ui.modeVoice':'音声','ui.modeHint':'話す方がお好みですか？音声モードに切り替えると、シヴが聞き取りと発話をします。','ui.modeTextNote':'テキストモード：無音、入力のみです。','ui.mic':'音声入力','ui.listening':'聞き取り中…話してください',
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
 'a.education':'Lovely Professional University（ジャランダル）でコンピュータサイエンス（サイバーセキュリティ）の学士号を2022〜2026年に取得し、CGPAは7.67/10です。ゲーム開発の副専攻を修了しており、重点分野はフロントエンドウェブ開発とゲーム開発です（履修内容にはUnity、Blender、Mayaを含み、Atlas Runnerデモはその学びをバニラCanvasで再構築したものです）。それ以前は、ニューデリーのGreenway Modern SchoolでCBSE第12学年・理系（2022年、70%）と第10学年（2020年、70%）を修了しています。',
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
 'a.demo.atlas':'Atlas Runner（トレイルラン、ワークショップ No. 10）はプレイ可能なエンドレスランナーゲームです。岩を飛び越え、枝をくぐり、溝を跳び越えてスタンプを集めながら、コースは徐々に速くなります。内部では固定タイムステップのゲームループ、重力物理、AABB衝突判定、公平性ルール付きの手続き的生成、レベルとゾーンの進行を実装しています。学士課程のゲーム開発副専攻（Unity、Blender、Mayaを含む履修内容）から生まれ、このウェブ版はバニラCanvasで手作り再構築されているため、ブラウザでそのまま遊べます。',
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
 'a.voiceHelp':'マイクをタップして話すか、入力してください。音声をオンにすると回答を読み上げます。話しながらテキストを指します。'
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
var hwrap=el('div');var htitle=el('div','shiv-title','Shiv');var hsub=el('div','shiv-sub');
hwrap.appendChild(htitle);hwrap.appendChild(hsub);
var hx=el('button','shiv-x','✕');hx.type='button';
head.appendChild(hdot);head.appendChild(hwrap);head.appendChild(hx);
var voiceBar=el('div','shiv-voicebar');
var SVGNS='http://www.w3.org/2000/svg';
function svgIcon(pathD){var sv=document.createElementNS(SVGNS,'svg');sv.setAttribute('width','14');sv.setAttribute('height','14');sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('aria-hidden','true');var p=document.createElementNS(SVGNS,'path');p.setAttribute('d',pathD);p.setAttribute('fill','currentColor');sv.appendChild(p);return sv;}
var modeTextBtn=el('button','shiv-voice-toggle');modeTextBtn.type='button';
modeTextBtn.appendChild(svgIcon('M4 4h16v2H4zm0 5h16v2H4zm0 5h10v2H4z'));
var modeTextLbl=el('span');modeTextBtn.appendChild(modeTextLbl);
var modeVoiceBtn=el('button','shiv-voice-toggle');modeVoiceBtn.type='button';
modeVoiceBtn.appendChild(svgIcon('M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z'));
var modeVoiceLbl=el('span');modeVoiceBtn.appendChild(modeVoiceLbl);
var wave=el('span','shiv-wave');for(var wi=0;wi<5;wi++)wave.appendChild(el('i'));
voiceBar.appendChild(modeTextBtn);voiceBar.appendChild(modeVoiceBtn);voiceBar.appendChild(wave);
function setMode2(m){
 state.chatMode=(m==='voice')?'voice':'text';
 state.voiceOn=state.chatMode==='voice';
 ss('shiv-mode',state.chatMode);
 if(state.chatMode==='text'){stopSpeaking();stopListening();}
 micBtn.style.display=state.chatMode==='voice'?'':'none';
 if(state.chatMode!=='voice')wave.classList.remove('on');
 modeTextBtn.setAttribute('aria-pressed',state.chatMode==='text'?'true':'false');
 modeVoiceBtn.setAttribute('aria-pressed',state.chatMode==='voice'?'true':'false');
}
modeTextBtn.addEventListener('click',function(){setMode2('text');});
modeVoiceBtn.addEventListener('click',function(){setMode2('voice');});
var listenNote=el('div','shiv-listening-note');
var log=el('div','shiv-log');log.setAttribute('aria-live','polite');
var chips=el('div','shiv-chips');
var form=el('form','shiv-form');
var micBtn=el('button','shiv-mic');micBtn.type='button';micBtn.appendChild(svgIcon('M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z'));
var input=el('input','shiv-input');input.type='text';input.autocomplete='off';
var sendBtn=el('button','shiv-send');sendBtn.type='submit';
form.appendChild(micBtn);form.appendChild(input);form.appendChild(sendBtn);
var note=el('div','shiv-note');
panel.appendChild(head);panel.appendChild(voiceBar);panel.appendChild(listenNote);panel.appendChild(log);panel.appendChild(chips);panel.appendChild(form);panel.appendChild(note);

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
 panel.setAttribute('aria-label',t('ui.name')+' — '+t('ui.tagline'));
 var _acts=log.querySelectorAll('.shiv-act[data-i18n-label]');for(var _ai=0;_ai<_acts.length;_ai++)_acts[_ai].textContent=t(_acts[_ai].getAttribute('data-i18n-label'));
 if(typeof Music!=='undefined'&&Music&&Music.syncToggles)Music.syncToggles();
 if(typeof refreshHireText==='function')refreshHireText();
 if(!bubble.hidden&&_lastBubbleKey)bubbleText.textContent=t(_lastBubbleKey);
 _renderedOnce=true;
 renderChips();
}
function scrollLog(){log.scrollTop=log.scrollHeight;}
function cvActions(){var en={label:'act.cvEn',href:'resume.pdf',dl:1},ja={label:'act.cvJa',href:'resume-ja.pdf',dl:1};return lang==='ja'?[ja,en]:[en,ja];}
function expandActions(actions){var out=[];(actions||[]).forEach(function(a){if(a&&a.href==='resume.pdf'&&a.label!=='act.cvEn'&&a.label!=='act.cvJa'){cvActions().forEach(function(c){out.push(c);});}else out.push(a);});return out;}
function addMsg(text,who,actions){
 actions=expandActions(actions);
 var m=el('div','shiv-msg '+who);m.appendChild(document.createTextNode(text));
 if(actions&&actions.length){var row=el('div','shiv-actions');actions.forEach(function(a){
  var b;
  if(a.href){b=el('a','shiv-act',t(a.label));b.href=a.href;b.target='_blank';b.rel='noopener noreferrer';if(a.dl)b.setAttribute('download','');}
  else{b=el('button','shiv-act',t(a.label));b.type='button';b.addEventListener('click',function(){doAction(a);});}
  if(a.label)b.setAttribute('data-i18n-label',a.label);
  row.appendChild(b);});m.appendChild(row);}
 log.appendChild(m);scrollLog();return m;
}
function doAction(a){
 if(a.zone){moveToZone(a.zone,true);return;}
 if(a.fn==='theme'){var tg=document.getElementById('themeToggle');if(tg)tg.click();return;}
 if(a.fn==='lang'){if(window.AtlasI18n)window.AtlasI18n.setLang(lang==='ja'?'en':'ja');return;}
}
function addTyping(){var m=el('div','shiv-msg bot');var tp=el('span','shiv-typing');tp.appendChild(el('i'));tp.appendChild(el('i'));tp.appendChild(el('i'));m.appendChild(tp);log.appendChild(m);scrollLog();return m;}

/* ================= Voice ================= */
var synth=window.speechSynthesis||null;
var Recog=window.SpeechRecognition||window.webkitSpeechRecognition||null;
var recog=null,recogWatch=null,speakTimer=null,mouthAmp=0;
function setMode(m){state.mode=m;}
function stopSpeaking(){if(synth)try{synth.cancel();}catch(e){}state.speaking=false;mouthAmp=0;if(speakTimer){clearInterval(speakTimer);speakTimer=null;}if(state.mode==='speaking')setMode('idle');}
function speak(text){
 if(!state.voiceOn||!synth)return;
 stopSpeaking();
 var clean=text.replace(/https?:\/\/\S+/g,'').replace(/\s+/g,' ').trim();if(!clean)return;
 state.speaking=true;setMode('speaking');
 var pulses=0;
 speakTimer=setInterval(function(){mouthAmp=.35+Math.random()*.55;},140);
 var chunks=clean.match(/[^.!?。！？]+[.!?。！？]*/g)||[clean];
 var ci=0;
 function nextChunk(){
  if(ci>=chunks.length){stopSpeaking();return;}
  var u=new SpeechSynthesisUtterance(chunks[ci++].trim());u.lang=lang==='ja'?'ja-JP':'en-IN';u.rate=1.02;
  u.onboundary=function(){pulses++;mouthAmp=.55+((pulses*37)%40)/100;};
  u.onend=function(){nextChunk();};u.onerror=function(){stopSpeaking();};
  try{synth.speak(u);}catch(e){stopSpeaking();}
 }
 nextChunk();
}
function stopListening(){if(recog){try{recog.stop();}catch(e){}}if(recogWatch){clearTimeout(recogWatch);recogWatch=null;}state.listening=false;micBtn.classList.remove('listening');wave.classList.remove('on');listenNote.classList.remove('on');stage.classList.remove('listening');if(state.mode==='listening')setMode('idle');}
function startListening(){
 if(state.listening){stopListening();return;}
 stopSpeaking();
 if(!Recog){addMsg(t('ui.micUnsupported'),'bot');return;}
 try{recog=new Recog();}catch(e){addMsg(t('ui.micUnsupported'),'bot');return;}
 recog.lang=lang==='ja'?'ja-JP':'en-IN';recog.interimResults=true;recog.continuous=false;
 state.listening=true;setMode('listening');
 micBtn.classList.add('listening');wave.classList.add('on');listenNote.classList.add('on');stage.classList.add('listening');
 if(state.chatMode!=='voice')setMode2('voice');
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
 if(m.id==='nav')return{text:t('a.navDone'),actions:[],zone:m.zone};
 if(m.id==='navhref')return{text:t('a.navDone'),actions:[{label:'act.goZone',href:m.zone}],zone:m.zone};
 if(m.id==='followup'){var d=DEMOS[m.demo];return{text:t('a.linkFollow')+' '+d.name,actions:demoActions(m.demo)};}
 if(m.id==='fallback'){
  var acts=[];var seen={};
  (m.suggestions||[]).forEach(function(s){var e=s.e;if(!e||seen[e.id])return;seen[e.id]=1;acts.push({label:'chip.who',fn:'ask',q:e.p[0],rawLabel:e.p[0]});});
  return{text:t('ui.fallback'),actions:[{label:'act.email',href:MAIL},{label:'act.whatsapp',href:WA}],suggestions:acts};
 }
 var e=m.entry;var acts=[];
 if(e.demo)acts=demoActions(e.demo);
 if(e.act)acts=acts.concat(e.act);
 if(e.id==='theme')acts=[{label:'act.toggleTheme',fn:'theme'}];
 if(e.id==='language')acts=[{label:'act.switchLang',fn:'lang'}];
 if(e.zone&&!e.demo)acts.push({label:'act.goZone',zone:e.zone});
 return{text:t(e.a),actions:expandActions(acts),entry:e};
}
function ask(raw,fromChip){
 var q=String(raw||'').trim();if(!q)return Promise.resolve(null);
 openChat(true);
 addMsg(q,'user');input.value='';
 stopSpeaking();setMode('think');
 var typing=addTyping();
 var delay=reduced?60:550+Math.random()*350;
 return new Promise(function(resolve){
  setTimeout(function(){
   typing.remove();
   var m=matchIntent(q);
   var ans=answerFor(m);
   if(m.entry&&m.entry.demo)state.lastDemo=m.entry.demo;
   if(m.id==='followup')state.lastDemo=m.demo;
   state.lastIntent=m.id;
   var msg=addMsg(ans.text,'bot',ans.actions);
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
form.addEventListener('submit',function(ev){ev.preventDefault();ask(input.value,true);});
function openChat(focus){
 panel.hidden=false;stage.hidden=false;avatarBtn.hidden=true;chatPill.hidden=true;
 if(!log.children.length){addMsg(t('ui.greet'),'bot');addMsg(t('ui.greetSub'),'bot');if(state.chatMode==='text')addMsg(t('ui.modeHint'),'bot');}
 if(focus!==false&&!isMobile())input.focus();
 scrollLog();
}
function closeChat(){panel.hidden=true;stopSpeaking();stopListening();chatPill.hidden=stage.hidden;if(typeof syncTrail==='function')syncTrail();}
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
var bubbleTimer=null,seenTips={},_lastBubbleKey=null;
function showBubble(text,ms){
 if(panel&&!panel.hidden)return;
 bubbleText.textContent=text;bubble.hidden=false;
 if(bubbleTimer)clearTimeout(bubbleTimer);
 bubbleTimer=setTimeout(function(){bubble.hidden=true;},ms||6500);
}
bubbleX.addEventListener('click',function(){bubble.hidden=true;if(bubbleTimer)clearTimeout(bubbleTimer);});
function tipFor(key){if(seenTips[key])return;seenTips[key]=1;_lastBubbleKey='tip.'+key;showBubble(t('tip.'+key));}

/* ================= 3D model ================= */
var three=null,parts={},anim={t:0,modeUntil:0,idleVar:0,nextIdle:6,walkPhase:0,spawnT:0};
function expireModeFallback(ms){setTimeout(function(){if(!three&&(state.mode==='wave'||state.mode==='celebrate'||state.mode==='spawn'||state.mode==='point'||state.mode==='finale'))setMode('idle');},ms);}
function waveAnim(){if(reduced)return;setMode('wave');anim.modeUntil=performance.now()+1600;expireModeFallback(1650);}
function celebrate(){if(reduced)return;setMode('celebrate');anim.modeUntil=performance.now()+1500;expireModeFallback(1550);}
function buildModel(THREE){
 var g=new THREE.Group();
 function mat(c,r){return new THREE.MeshStandardMaterial({color:c,roughness:r==null?.82:r,metalness:.04});}
 var skin=mat(0xD9A066,.65),hairM=mat(0x2A1B12,.92),olive=mat(0x4A5138,.88),oliveD=mat(0x3C4230,.9),shirt=mat(0xF4F1EA,.7),jeans=mat(0x3E5C82,.9),jeansD=mat(0x33506F,.92),white=mat(0xFAFAF7,.55),silver=mat(0xD8DCE2,.3),dark=mat(0x241A12,.8);
 function box(w,h,d,m,x,y,z,parent){var ms=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);ms.position.set(x,y,z);(parent||g).add(ms);return ms;}
 function sph(r,m,x,y,z,parent,sx,sy,sz){var ms=new THREE.Mesh(new THREE.SphereGeometry(r,14,12),m);ms.position.set(x,y,z);ms.scale.set(sx||1,sy||1,sz||1);(parent||g).add(ms);return ms;}
 var root=new THREE.Group();g.add(root);parts.root=root;
 /* legs + shoes (baggy jeans) */
 function leg(side){var hip=new THREE.Group();hip.position.set(.21*side,1.28,0);root.add(hip);
  box(.34,.62,.38,jeans,0,-.3,0,hip);box(.36,.5,.4,jeansD,0,-.82,.01,hip);
  var shoe=box(.3,.16,.52,white,0,-1.16,.07,hip);box(.3,.07,.52,white,0,-1.26,.07,hip);return hip;}
 parts.legL=leg(-1);parts.legR=leg(1);
 /* torso: olive trucker jacket + white shirt */
 var torso=new THREE.Group();torso.position.set(0,1.3,0);root.add(torso);parts.torso=torso;
 box(.92,.86,.5,olive,0,.42,0,torso);
 box(.4,.8,.06,shirt,0,.4,.26,torso);
 box(.94,.1,.52,oliveD,0,.03,0,torso);
 var colL=box(.2,.3,.05,oliveD,-.24,.88,.24,torso);colL.rotation.z=.5;colL.rotation.x=-.3;
 var colR=box(.2,.3,.05,oliveD,.24,.88,.24,torso);colR.rotation.z=-.5;colR.rotation.x=-.3;
 box(.7,.12,.06,oliveD,0,.9,-.24,torso);
 [-.3,.3].forEach(function(x){box(.22,.2,.05,oliveD,x,.62,.26,torso);var b=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.03,10),silver);b.rotation.x=Math.PI/2;b.position.set(x,.62,.3);torso.add(b);});
 [.68,.48,.28].forEach(function(y){var b=new THREE.Mesh(new THREE.CylinderGeometry(.032,.032,.03,10),silver);b.rotation.x=Math.PI/2;b.position.set(-.23,y,.29);torso.add(b);});
 /* arms (shoulder pivots), hands toward pockets */
 function arm(side){var sh=new THREE.Group();sh.position.set(.52*side,.78,0);torso.add(sh);
  box(.24,.62,.28,olive,0,-.28,0,sh);box(.2,.3,.24,oliveD,0,-.66,.02,sh);
  var hand=box(.15,.16,.16,skin,0,-.86,.05,sh);
  sh.rotation.z=side*.32;sh.rotation.x=.22;return sh;}
 parts.armL=arm(-1);parts.armR=arm(1);
 /* head */
 var head=new THREE.Group();head.position.set(0,.95,0);torso.add(head);parts.head=head;
 box(.62,.58,.56,skin,0,.32,0,head);
 box(.1,.16,.06,skin,-.34,.3,0,head);box(.1,.16,.06,skin,.34,.3,0,head);
 var ear=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),silver);ear.position.set(.37,.22,.02);head.add(ear); /* left-ear stud */
 parts.eyeL=box(.09,.13,.03,dark,-.14,.38,.29,head);parts.eyeR=box(.09,.13,.03,dark,.14,.38,.29,head);
 box(.16,.04,.03,dark,-.14,.5,.29,head);box(.16,.04,.03,dark,.14,.5,.29,head);
 box(.07,.1,.04,skin,0,.3,.3,head);
 parts.mouth=box(.16,.035,.02,dark,0,.17,.29,head);
 /* beard: jaw band + chin + moustache */
 box(.6,.2,.06,hairM,0,.1,.26,head);box(.06,.3,.5,hairM,-.3,.16,0,head);box(.06,.3,.5,hairM,.3,.16,0,head);
 box(.3,.07,.03,hairM,0,.215,.29,head);box(.2,.14,.04,hairM,0,.03,.28,head);
 /* hair: wavy clustered mass */
 var hair=new THREE.Group();head.add(hair);parts.hair=hair;
 box(.68,.22,.62,hairM,0,.66,0,hair);
 var blobs=[[-.22,.78,.14,.2],[.05,.86,.1,.22],[.26,.78,.12,.19],[-.3,.68,-.12,.18],[.3,.7,-.14,.18],[0,.8,-.2,.21],[-.12,.72,.26,.17],[.18,.74,.24,.16],[-.34,.56,.05,.15],[.34,.58,.02,.15],[0,.68,-.3,.18],[-.2,.6,-.28,.16],[.22,.62,-.27,.16],[.02,.94,-.02,.18]];
 blobs.forEach(function(b){sph(b[3],hairM,b[0],b[1],b[2],hair,1.15,.85,1.05);});
 return g;
}
function initThree(){
 if(!window.THREE)return false;
 try{
  var canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');
  var renderer=new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  canvasHost.textContent='';canvasHost.appendChild(canvas);
  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(34,0.78,0.1,50);camera.position.set(0,1.75,5.4);camera.lookAt(0,1.45,0);
  scene.add(new THREE.HemisphereLight(0xfff6e8,0x2a2e33,0.95));
  var key=new THREE.DirectionalLight(0xffffff,1.15);key.position.set(2.4,4,3);key.castShadow=true;key.shadow.mapSize.set(512,512);scene.add(key);
  var rim=new THREE.PointLight(0xE9A13B,0.9,12);rim.position.set(-2.4,2.2,-2);scene.add(rim);
  var model=buildModel(THREE);model.traverse(function(o){if(o.isMesh){o.castShadow=true;}});scene.add(model);
  var ground=new THREE.Mesh(new THREE.CircleGeometry(1.05,28),new THREE.ShadowMaterial({opacity:.28}));ground.rotation.x=-Math.PI/2;ground.position.y=0.02;ground.receiveShadow=true;scene.add(ground);
  var ring=new THREE.Mesh(new THREE.RingGeometry(.95,1.05,40),new THREE.MeshBasicMaterial({color:0xE9A13B,transparent:true,opacity:.75,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=0.03;scene.add(ring);
  three={renderer:renderer,scene:scene,camera:camera,model:model,ring:ring,canvas:canvas};
  resizeThree();
  return true;
 }catch(e){return false;}
}
function resizeThree(){if(!three)return;var w=canvasHost.clientWidth||148,h=canvasHost.clientHeight||196;three.renderer.setSize(w,h,false);three.camera.aspect=w/h;three.camera.updateProjectionMatrix();}
window.addEventListener('resize',resizeThree);
function fallback2D(){
 canvasHost.textContent='';
 var f=el('div','shiv-fallback');f.setAttribute('aria-hidden','true');
 ['fb-hair','fb-face','fb-beard','fb-body','fb-legs','fb-shoes'].forEach(function(c){f.appendChild(el('div',c));});
 canvasHost.appendChild(f);
}
function ease(t){return 1-Math.pow(1-t,3);}
var lastFrame=0;
function animate(ts){
 if(!three)return;
 if(document.hidden||stage.hidden){setTimeout(function(){requestAnimationFrame(animate);},400);return;}
 requestAnimationFrame(animate);
 var dt=Math.min((ts-lastFrame)/1000,.05);lastFrame=ts;anim.t+=dt;
 var t=anim.t,now=performance.now();
 var mode=state.mode;
 if(mode!=='idle'&&mode!=='walk'&&anim.modeUntil&&now>anim.modeUntil){setMode('idle');anim.modeUntil=0;}
 var root=parts.root,head=parts.head,armL=parts.armL,armR=parts.armR,legL=parts.legL,legR=parts.legR,torso=parts.torso;
 if(!root)return;
 /* base idle */
 var bob=reduced?0:Math.sin(t*2)*.03;
 root.position.y=bob;root.rotation.y=reduced?0:Math.sin(t*.5)*.08;
 head.rotation.set(0,0,0);torso.rotation.set(0,0,0);
 armL.rotation.set(.22,0,-.32);armR.rotation.set(.22,0,.32);
 legL.rotation.x=0;legR.rotation.x=0;
 parts.mouth.scale.y=1;
 /* blink */
 var blink=(t%3.4)>3.28?0.15:1;
 if(parts.eyeL)parts.eyeL.scale.y=blink;if(parts.eyeR)parts.eyeR.scale.y=blink;
 if(mode==='walk'&&!reduced){
  anim.walkPhase+=dt*9;var s=Math.sin(anim.walkPhase);
  legL.rotation.x=s*.65;legR.rotation.x=-s*.65;
  armL.rotation.x=.22-s*.4;armR.rotation.x=.22+s*.4;
  root.position.y=Math.abs(Math.sin(anim.walkPhase))*.07;
  root.rotation.z=Math.sin(anim.walkPhase)*.04;
  maybeDust();
 }else if(mode==='wave'&&!reduced){
  var w=Math.sin(t*10)*.5;armR.rotation.z=2.5+w*.4;armR.rotation.x=-.2;head.rotation.z=.08;
 }else if(mode==='celebrate'&&!reduced){
  var p=1-Math.max(0,(anim.modeUntil-now))/1500;root.position.y=Math.abs(Math.sin(p*Math.PI*2))*.22;
  armL.rotation.z=-2.4;armR.rotation.z=2.4;armL.rotation.x=armR.rotation.x=-.3;
 }else if(mode==='think'&&!reduced){
  head.rotation.z=.16;head.rotation.x=.12;armR.rotation.x=-1.1;armR.rotation.z=.5;
 }else if(mode==='listening'&&!reduced){
  head.rotation.z=.14;head.rotation.y=-.18;torso.rotation.x=.06;armR.rotation.z=1.1;armR.rotation.x=-.6;
 }else if(mode==='point'){armL.rotation.z=-1.5;armL.rotation.x=-.9;head.rotation.y=-.12;
 }else if(mode==='speaking'){
  if(!reduced){head.rotation.x=Math.sin(t*3.2)*.05;head.rotation.y=Math.sin(t*1.4)*.07;}
  armL.rotation.z=-1.5;armL.rotation.x=-.9; /* point toward panel (up-left) */
  parts.mouth.scale.y=reduced?1.4:1+mouthAmp*2.4;
 }else if(mode==='spawn'&&!reduced){
  var sp=Math.min(anim.spawnT+=dt*1.6,1);root.position.y=(1-ease(sp))*1.4+Math.abs(Math.sin(sp*Math.PI))*.12;root.scale.setScalar(.6+.4*ease(sp));
  if(sp>=1){setMode('wave');anim.modeUntil=now+1500;root.scale.setScalar(1);}
 }else if(mode==='finale'&&!reduced){
  armL.rotation.z=-2.5;armR.rotation.z=2.5;root.position.y=Math.abs(Math.sin(t*2.4))*.05;head.rotation.x=-.08;
 }else if(!reduced){
  /* idle variations: look around / stretch / check map */
  if(t>anim.nextIdle){anim.idleVar=(anim.idleVar+1)%3;anim.nextIdle=t+6+Math.random()*4;}
  var ph=(t%6)/6;
  if(anim.idleVar===0)head.rotation.y=Math.sin(t*.8)*.35;
  else if(anim.idleVar===1&&ph<.3){armL.rotation.z=-2.2;armR.rotation.z=2.2;root.position.y+=Math.sin(ph/.3*Math.PI)*.04;}
  else if(anim.idleVar===2&&ph<.35){head.rotation.x=.28;armR.rotation.x=-.8;armR.rotation.z=.4;}
 }
 if(three.ring)three.ring.material.opacity=state.listening?.95:.7;
 three.renderer.render(three.scene,three.camera);
}
var lastDust=0;
function maybeDust(){
 var now=performance.now();if(now-lastDust<260||reduced)return;lastDust=now;
 var d=el('div','shiv-dust');d.style.left=(40+Math.random()*30)+'%';
 stage.appendChild(d);
 requestAnimationFrame(function(){d.classList.add('go');});
 setTimeout(function(){d.remove();},650);
}

/* ================= Playable movement ================= */
var ZONES=[
 {sel:'#story',key:'story',x:0,accent:0xE9A13B},
 {sel:'#projects',key:'projects',x:-46,accent:0xE9A13B},
 {sel:'#experience',key:'experience',x:-92,accent:0x7FB069},
 {sel:'#trophies',key:'trophies',x:-138,accent:0xE9A13B},
 {sel:'#skills',key:'skills',x:-184,accent:0x5B8DEF},
 {sel:'#library',key:'library',x:-230,accent:0xB08968},
 {sel:'#inspection',key:'inspection',x:-276,accent:0x2EC4B6},
 {sel:'#faq',key:'faq',x:-322,accent:0xE9A13B}
];
var pageKind=/certificates\.html/.test(location.pathname)?'certificates':(/hire-me\.html/.test(location.pathname)?'hire':'index');
var starsCollected={};
function zoneIndexFor(sel){for(var i=0;i<ZONES.length;i++)if(ZONES[i].sel===sel)return i;return -1;}
function applyZoneAccent(i){if(three&&three.ring&&ZONES[i])three.ring.material.color.setHex(ZONES[i].accent);}
var travelToken=0;
function goBasecamp(manual){
 travelToken++;state.zoneIdx=-1;if(manual)state.manualUntil=Date.now()+4500;
 stage.style.transform='translateX(0px)';setMode('idle');stage.classList.remove('walk');
 celebrate();tipFor('basecamp');
}
function travelTo(i,manual){
 if(i<0||i>=ZONES.length)return;
 var myToken=++travelToken;
 var from=state.zoneIdx;state.zoneIdx=i;
 if(manual)state.manualUntil=Date.now()+4500;
 applyZoneAccent(i);
 var tx=isMobile()?0:Math.max(ZONES[i].x,-Math.max(0,window.innerWidth-620));
 if(reduced){stage.style.transform='translateX('+tx+'px)';arrive(i);return;}
 setMode('walk');
 stage.classList.add('walk');
 stage.style.transform='translateX('+tx+'px) scaleX('+(i>=from?1:-1)+')';
 spawnStar(i);
 setTimeout(function(){if(myToken!==travelToken)return;stage.style.transform='translateX('+tx+'px)';arrive(i);},isMobile()?900:1500);
}
function arrive(i){
 setMode('idle');stage.classList.remove('walk');
 celebrate();tipFor(ZONES[i].key);
}
function spawnStar(i){
 if(starsCollected[i]||reduced)return;starsCollected[i]=1;
 var s=el('div','shiv-star','✦');
 stage.appendChild(s);
 requestAnimationFrame(function(){s.classList.add('go');});
 setTimeout(function(){s.remove();},950);
}
function moveToZone(sel,manual){
 if(sel&&sel.charAt(0)!=='#'){location.href=sel;return;}
 if(sel==='#home'){goBasecamp(manual);var top=document.getElementById('home')||document.body;setTimeout(function(){try{top.scrollIntoView({behavior:reduced?'auto':'smooth'});}catch(e){try{window.scrollTo(0,0);}catch(e2){}}},reduced?0:300);return;}
 var i=zoneIndexFor(sel);
 var target=null;try{target=document.querySelector(sel);}catch(e){target=null;}
 if(i>=0)travelTo(i,manual);
 if(target){
  var delay=reduced?0:(isMobile()?350:700);
  setTimeout(function(){try{target.scrollIntoView({behavior:reduced?'auto':'smooth'});}catch(e){}},delay);
 }else if(pageKind!=='index'){
  location.href='index.html'+sel;
 }
}
/* Click zone (markers / zone buttons / nav) = move; main.js handles stamps */
document.addEventListener('click',function(ev){
 var m=ev.target.closest?ev.target.closest('.marker,.zone-btn'):null;
 if(m){var i=zoneIndexFor(m.getAttribute('data-target'));if(i>=0)travelTo(i,true);stage.focus&&stage.focus({preventScroll:true});return;}
 var a=ev.target.closest?ev.target.closest('.nav-links a,.mobile-menu a'):null;
 if(a){var h=a.getAttribute('href')||'';var idx=h.indexOf('#');if(idx>=0){var j=zoneIndexFor(h.slice(idx));if(j>=0)travelTo(j,true);}}
});
/* Keyboard: arrows/WASD move between adjacent zones (when Shiv engaged) */
var engaged=false;
stage.addEventListener('focus',function(){engaged=true;});
stage.addEventListener('click',function(){engaged=true;});
document.addEventListener('keydown',function(ev){
 var tag=ev.target&&ev.target.tagName;
 if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(ev.target&&ev.target.isContentEditable)||ev.target===input)return;
 var k=ev.key;
 var dir=0;
 if(k==='ArrowRight'||k==='ArrowDown'||k==='d'||k==='D'||k==='s'||k==='S')dir=1;
 if(k==='ArrowLeft'||k==='ArrowUp'||k==='a'||k==='A'||k==='w'||k==='W')dir=-1;
 if(!dir)return;
 if((k.indexOf('Arrow')===0)&&!(engaged||document.activeElement===stage||document.activeElement===document.body||!document.activeElement))return;
 ev.preventDefault();engaged=true;
 var next=Math.max(-1,Math.min(ZONES.length-1,state.zoneIdx+dir));
 if(next<0){moveToZone('#home',true);return;}
 moveToZone(ZONES[next].sel,true);
});
/* Scroll-sync: Shiv auto-walks to the zone scrolled into (manual wins briefly) */
var zoneEls=ZONES.map(function(z){return document.querySelector(z.sel);});
if('IntersectionObserver' in window){
 var zio=new IntersectionObserver(function(es){es.forEach(function(en){
  if(!en.isIntersecting)return;
  var i=zoneEls.indexOf(en.target);if(i<0)return;
  if(Date.now()<state.manualUntil){state.zoneIdx=i;applyZoneAccent(i);return;}
  if(i!==state.zoneIdx)travelTo(i,false);
 });},{threshold:0,rootMargin:'-40% 0px -55% 0px'});
 zoneEls.forEach(function(z){if(z)zio.observe(z);});
 var foot=document.querySelector('footer');
 if(foot){new IntersectionObserver(function(es){if(es[0].isIntersecting){setMode('finale');anim.modeUntil=performance.now()+4000;tipFor('finale');}},{threshold:.25}).observe(foot);}
}
/* Badge celebrate: watch atlas-badges */
var lastBadgeCount=0;try{lastBadgeCount=(JSON.parse(ls('atlas-badges')||'[]')||[]).length;}catch(e){}
setInterval(function(){try{var n=(JSON.parse(ls('atlas-badges')||'[]')||[]).length;if(n>lastBadgeCount){lastBadgeCount=n;celebrate();}}catch(e){}},1600);
/* Trail line following Shiv (transform-only) */
var trail=el('div');trail.setAttribute('aria-hidden','true');
trail.className='shiv-trail';
document.body.appendChild(trail);
function syncTrail(){trail.style.display=stage.hidden?'none':'';}
syncTrail();

/* ================= Init ================= */
function start(){
 setMode2(ss('shiv-mode')==='voice'?'voice':'text');
 renderAllText();
 var ok=initThree();
 if(!ok)fallback2D();else requestAnimationFrame(animate);
 /* Hero presence on index; docked elsewhere */
 var heroMode=pageKind==='index'&&window.scrollY<240;
 if(heroMode)stage.classList.add('hero-mode');
 function greet(){
  if(reduced){showBubble(t('ui.greet'),7000);return;}
  setMode('spawn');anim.spawnT=0;expireModeFallback(900);
  setTimeout(function(){_lastBubbleKey='ui.greet';showBubble(t('ui.greet'),7500);if(window.Shiv&&window.Shiv.playClip&&panel.hidden)window.Shiv.playClip(psWasVisible?'press_start':'greeting');},900);
 }
 var ps=document.getElementById('pressStart');
 var psWasVisible=!!(ps&&!ps.hidden);
 if(ps&&!ps.hidden){
  var mo=new MutationObserver(function(){if(ps.hidden){mo.disconnect();greet();}});
  mo.observe(ps,{attributes:true,attributeFilter:['hidden']});
 }else greet();
 if(pageKind==='certificates')setTimeout(function(){tipFor('certificates');},2500);
 if(pageKind==='hire')setTimeout(function(){tipFor('hire');},2500);
 /* shrink from hero size after scrolling past hero */
 var ticking=false;
 window.addEventListener('scroll',function(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(function(){ticking=false;
   if(window.scrollY>320)stage.classList.remove('hero-mode');
   else if(pageKind==='index')stage.classList.add('hero-mode');
   resizeThree();
  });
 },{passive:true});
 document.addEventListener('visibilitychange',function(){if(document.hidden){stopSpeaking();stopListening();}});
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
  if(!audioCtx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;audioCtx=new AC();}
  if(audioCtx.state==='suspended')audioCtx.resume();
  if(!analyser){analyser=audioCtx.createAnalyser();analyser.fftSize=256;}
  if(audio.__shivSrc){clipSrc=audio.__shivSrc;}
  else{clipSrc=audioCtx.createMediaElementSource(audio);audio.__shivSrc=clipSrc;clipSrc.connect(analyser);analyser.connect(audioCtx.destination);}
  return true;
 }catch(e){return false;}
}
function driveMouthFromAnalyser(){
 if(clipAmpTimer)clearInterval(clipAmpTimer);
 var buf=new Uint8Array(analyser?analyser.frequencyBinCount:0);
 clipAmpTimer=setInterval(function(){
  if(!state.speaking){clearInterval(clipAmpTimer);clipAmpTimer=null;mouthAmp=0;return;}
  if(analyser){analyser.getByteTimeDomainData(buf);var sum=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;sum+=v*v;}mouthAmp=Math.min(1,Math.sqrt(sum/Math.max(buf.length,1))*3.2);}
  else mouthAmp=.35+Math.random()*.5;
 },60);
}
function playClip(key){
 if(!state.voiceOn)return false;
 var fallbackText=(lang==='ja')?t(CLIP_TEXT[key]||'ui.greet'):(CLIP_EN[key]||t(CLIP_TEXT[key]||'ui.greet'));
 if(lang==='ja'){speak(fallbackText);return true;}
 var audio=clipCache[key];
 if(!audio){audio=new Audio();audio.preload='auto';audio.src=clipURL(key);clipCache[key]=audio;}
 stopSpeaking();
 var failed=false;
 function onErr(){if(failed)return;failed=true;state.speaking=false;if(clipAmpTimer){clearInterval(clipAmpTimer);clipAmpTimer=null;}speak(fallbackText);}
 audio.onerror=onErr;
 var clipWatch=setTimeout(function(){if(currentClip===audio){state.speaking=false;mouthAmp=0;if(clipAmpTimer){clearInterval(clipAmpTimer);clipAmpTimer=null;}if(state.mode==='speaking')setMode('idle');currentClip=null;}},14000);
 audio.onended=function(){clearTimeout(clipWatch);state.speaking=false;mouthAmp=0;if(clipAmpTimer){clearInterval(clipAmpTimer);clipAmpTimer=null;}if(state.mode==='speaking')setMode('idle');currentClip=null;};
 state.speaking=true;setMode('speaking');currentClip=audio;
 var hasAnalyser=ensureAnalyser(audio);
 try{
  var p=audio.play();
  if(p&&p.catch)p.catch(onErr);
  setTimeout(function(){if(currentClip===audio&&state.speaking&&audio.paused&&audio.currentTime===0)onErr();},2500);
  driveMouthFromAnalyser();
  return true;
 }catch(e){onErr();return false;}
}
var _stopSpeaking=stopSpeaking;
stopSpeaking=function(){if(currentClip){try{currentClip.pause();currentClip.currentTime=0;}catch(e){}currentClip=null;}if(clipAmpTimer){clearInterval(clipAmpTimer);clipAmpTimer=null;}_stopSpeaking();};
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
 var schedTimer=null,nextBarTime=0,barIdx=0,started=false;
 var CHORDS=[[146.83,220.00,293.66],[123.47,185.00,246.94],[98.00,146.83,196.00],[110.00,164.81,220.00]]; /* D Bm G A */
 var PENTA=[293.66,329.63,369.99,440.00,493.88,587.33,659.25];
 var BAR=3.75; /* ~64 BPM, 4/4 */
 function zonesCount(){try{return (JSON.parse(ls('atlas-zones')||'[]')||[]).length;}catch(e){return 0;}}
 function layer(){var z=zonesCount();return z>=6?2:(z>=3?1:0);}
 function ensureCtx(){
  if(ctx)return true;
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  try{
   ctx=new AC();
   master=ctx.createGain();master.gain.value=muted?0:0.063; /* ~ -24 dB */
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
  if(!ensureCtx())return false;
  if(ctx.state==='suspended')ctx.resume();
  playing=true;started=true;nextBarTime=ctx.currentTime+.1;barIdx=0;
  schedTimer=setInterval(scheduler,250);scheduler();
  syncToggles();return true;
 }
 function stop(){playing=false;if(schedTimer){clearInterval(schedTimer);schedTimer=null;}if(ctx)ctx.suspend();syncToggles();}
 function setMuted(m){muted=m;ls('atlas-music',m?'off':'on');if(master&&ctx)master.gain.linearRampToValueAtTime(m?0:0.063,ctx.currentTime+.3);syncToggles();}
 function toggle(){if(started&&ctx&&ctx.state==='suspended'){ctx.resume();if(muted)setMuted(false);if(!playing)start();syncToggles();return;}if(!started){setMuted(false);start();}else setMuted(!muted);if(!muted&&!playing)start();}
 function finaleChord(){if(!playing||!ctx)return;var t=ctx.currentTime+.05;[146.83,220,293.66,369.99,440].forEach(function(f){pad(f,t,5,.12);});bell(587.33,t+.3);}
 /* ducking while Shiv speaks/listens */
 setInterval(function(){if(!ctx||!master||!playing)return;var duck=(state.speaking||state.listening);var target=muted?0:(duck?0.019:0.063);if(Math.abs(master.gain.value-target)>.002)master.gain.linearRampToValueAtTime(target,ctx.currentTime+.25);},300);
 document.addEventListener('visibilitychange',function(){if(!ctx)return;if(document.hidden){if(playing)ctx.suspend();}else if(playing)ctx.resume();});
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
   b.setAttribute('aria-pressed',(!muted&&playing)?'true':'false');
   b.setAttribute('aria-label',t((!muted&&playing)?'ui.musicOn':'ui.musicOff'));
   b.classList.toggle('playing',!!playing&&!muted);
   b.classList.toggle('muted',!!muted||!playing);
  });
 }
 var navInner=document.querySelector('.nav-inner');
 if(navInner){var ht=makeToggle();var th=document.getElementById('themeToggle');if(th)navInner.insertBefore(ht,th);else navInner.appendChild(ht);}
 var st=makeToggle();st.classList.add('shiv-music-near');voiceBar.appendChild(st);
 syncToggles();
 /* start on Press Start interaction (not when reduced-motion) */
 var psEl=document.getElementById('pressStart');
 if(psEl){psEl.addEventListener('click',function(){if(!reduced&&!muted)start();});
  var psKey=function(){if(psEl&&!psEl.hidden){document.removeEventListener('keydown',psKey);if(!reduced&&!muted)start();}};
  document.addEventListener('keydown',psKey);}
 return{start:start,stop:stop,toggle:toggle,setMuted:setMuted,finaleChord:finaleChord,syncToggles:syncToggles,
  getState:function(){return{playing:playing,muted:muted,layer:layer(),started:started,gain:master?master.gain.value:null};}};
})();
var _tipForMusic=tipFor;
tipFor=function(key){_tipForMusic(key);if(key==='finale')Music.finaleChord();};


/* Test hooks (no user data exposed) */
window.Shiv={
 ask:ask,matchIntent:matchIntent,moveToZone:moveToZone,travelTo:travelTo,
 openChat:openChat,closeChat:closeChat,startListening:startListening,stopListening:stopListening,
 speak:speak,stopSpeaking:stopSpeaking,
 getState:function(){return{mode:state.mode,chatMode:state.chatMode,zoneIdx:state.zoneIdx,lastDemo:state.lastDemo,voiceOn:state.voiceOn,listening:state.listening,speaking:state.speaking,lang:lang,mouthAmp:mouthAmp};},
 setVoice:function(v){setMode2(v?'voice':'text');},setMode:setMode2,
 _setLang:setLang,_t:t,playClip:playClip,CLIP_EN:CLIP_EN,music:Music
};
/* ================= Hiring front desk ================= */
var hire={stage:'idle',data:{},asked:0,prompted:false,mock:false};
var SCREEN_STEPS=['name','company','role','location','budget','timeline'];
function hireSay(text,actions){
 var msg=addMsg(text,'bot',actions||[]);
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
 var m=addMsg(t('h.ask'),'bot');m.appendChild(row);scrollLog();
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
 ]);
}
function hireNo(){
 hire.stage='idle';
 hireSay(t('h.noClose'),[{label:'act.cv',href:'resume.pdf',dl:1},{label:'act.goZone',zone:'#projects'}]);
}
function screeningPrompt(){
 var step=SCREEN_STEPS[hire.stepIdx];
 var key='h.s'+(hire.stepIdx+1);
 var text=t(key).replace('{name}',hire.data.name?', '+hire.data.name:'');
 var msg=hireSay(text);
 hire._scrText=msg.firstChild;hire._scrKey=key;
 var row=el('div','shiv-actions');
 var sk=el('button','shiv-act',t('act.skip'));sk.type='button';sk.setAttribute('data-i18n-label','act.skip');
 sk.addEventListener('click',function(){screeningAnswer('',true);});
 row.appendChild(sk);msg.appendChild(row);scrollLog();
}
function startScreening(){
 hire.stage='screening';hire.stepIdx=0;hire.data={};
 hireSay(t('h.fit'));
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
 var msg=hireSay(t('h.summaryReady'));
 var card=el('div','shiv-msg bot');
 var title=el('strong',null,t('h.summaryTitle'));card.appendChild(title);
 var pre=el('div','shiv-summary-pre');pre.textContent=sum;card.appendChild(pre);
 var nt=el('div','shiv-summary-note');nt.textContent=t('h.summaryNote');card.appendChild(nt);
 var row=el('div','shiv-actions');
 var wa=el('a','shiv-act',t('act.sendWa'));wa.href='https://wa.me/918595843182?text='+encodeURIComponent(sum);wa.target='_blank';wa.rel='noopener noreferrer';
 var ml=el('a','shiv-act',t('act.sendMail'));ml.href='mailto:suryanshthakurwk@gmail.com?subject='+encodeURIComponent('Screening chat summary — via Shiv')+'&body='+encodeURIComponent(sum);ml.target='_blank';ml.rel='noopener noreferrer';
 row.appendChild(wa);row.appendChild(ml);card.appendChild(row);
 log.appendChild(card);scrollLog();
 hireSay(t('h.fit'));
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
  hireSay(t('h.mockIntro'));
  return Promise.resolve({intent:'hire.mock'});
 }
 if(hire.mock&&/^(stop|exit|end)( mock)?( interview)?$|面接を終了|模擬面接を終了/.test(qn)){hire.mock=false;openChat(true);addMsg(q,'user');input.value='';hireSay(t('a.thanks'));return Promise.resolve({intent:'hire.mock.exit'});}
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
}
/* expose for tests */
window.Shiv.hire=hire;window.Shiv.promptHiring=promptHiring;window.Shiv.startScreening=startScreening;window.Shiv.summaryText=summaryText;
window.Shiv.ask=ask;
})();
