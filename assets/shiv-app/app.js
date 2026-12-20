/* Shiv app page wiring + brain. Voice paused (VOICE_ENABLED=false):
   text answers with gestures, no lip-sync, no mic.
   Brain mirrors the main-site KB (shiv.js): same intent ids, same
   matcher algorithm, EN/JA answers from Suryansh's verified profile.
   Reduced motion: static sprite frame, text-only answers. */
var VOICE_ENABLED = false; /* voice paused: gesture-only answers, no lip-sync */
var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
var engine = ShivEngine.create(document.getElementById('shivCanvas'), {
  sprites: 'assets/shiv-app/sprites/',
  reduced: mq.matches,
  onReady: function (api) {
    if (mq.matches) { api.setState('idle'); return; }
    api.setState('wave');
    setTimeout(function () { api.setState('idle'); }, 1800);
  }
});
if (mq.addEventListener) mq.addEventListener('change', function (e) { engine.setReduced(e.matches); });
var msgs = document.getElementById('msgs');
function add(text, who, meta) { var mid = (meta && meta.mid) || newMid(); var existing = msgs.querySelector('[data-mid="' + mid + '"]'); if (existing) return existing; var d = document.createElement('div'); d.className = 'm ' + who; d.setAttribute('data-mid', mid); d.textContent = text; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; requestAnimationFrame(function () { msgs.scrollTop = msgs.scrollHeight; }); if (!(meta && meta.noPersist)) recordMsg({ id: mid, who: who, text: text, ts: (meta && meta.ts) || Date.now() }); return d; }
function addLinks(parent, links) {
  if (!links || !links.length) return;
  var row = document.createElement('div');
  links.forEach(function (l, i) {
    if (i) row.appendChild(document.createTextNode(' · '));
    var a = document.createElement('a'); a.href = l.href; a.textContent = l.label;
    if (l.dl) a.setAttribute('download', ''); else { a.target = '_blank'; a.rel = 'noopener'; }
    row.appendChild(a);
  });
  parent.appendChild(row);
}
function addChips(parent, chips) {
  if (!chips || !chips.length) return;
  var row = document.createElement('div');
  chips.forEach(function (c) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = c.label;
    b.addEventListener('click', function () { askShiv(c.q); });
    row.appendChild(b); row.appendChild(document.createTextNode(' '));
  });
  parent.appendChild(row);
}

/* ================= Brain ================= */
var WA = 'https://wa.me/918595843182?text=' + encodeURIComponent("Hi Suryansh! I found you through your portfolio (Shiv sent me). I'd like to talk about a job opportunity.");
var MAIL = 'mailto:suryanshthakurwk@gmail.com?subject=' + encodeURIComponent('Job opportunity — Suryansh Thakur');
var LI = 'https://www.linkedin.com/in/suryanshthakur1811', GH = 'https://github.com/beingcrazyasalways';
var lang = 'en';
try {
  var _ql = new URLSearchParams(location.search).get('lang');
  if (_ql === 'ja' || _ql === 'en') lang = _ql;
  else { var _sl = localStorage.getItem('atlas-lang'); if (_sl === 'ja' || _sl === 'en') lang = _sl; }
} catch (e) {}
var T = {
  en: {
    greet: "Hi! I'm Suryansh — well, Shiv, my virtual self. Ask me anything about my work!",
    fallback: "That's beyond my reach right now.", /* v8.6.24 (user pivot): unexpected questions get the beyond-reach line + suggestion chips */
    thinking: 'Shiv is thinking…',
    draftRestored: 'Draft restored', restoredDivider: 'Conversation restored', resendAsk: "That one didn't finish — ask again?", resendBtn: 'Ask again', newChat: 'New chat',
    chips: [{ label: 'Who are you?', q: 'who are you' }, { label: 'Show me projects', q: 'show me projects' }, { label: 'Are you available to hire?', q: 'are you available to hire' }, { label: 'Download CV', q: 'download cv' }],
    act: { cv: 'Download CV', cvJa: 'Japanese CV （履歴書）', whatsapp: 'WhatsApp', email: 'Email', github: 'GitHub', linkedin: 'LinkedIn', demo: 'Open demo', hire: 'Hiring page', asn: 'Open live site' }
  },
  ja: {
    greet: 'こんにちは！スーリヤンシュです——シヴ、私のバーチャルな分身です。仕事について何でも聞いてください！',
    fallback: 'それは今の私の範囲を超えています。', /* v8.6.24 (user pivot): JA beyond-reach line */
    thinking: 'シヴが考えています…',
    draftRestored: '下書きを復元しました', restoredDivider: '会話を復元しました', resendAsk: '前回の質問が完了しませんでした。もう一度聞きますか？', resendBtn: 'もう一度聞く', newChat: '新しいチャット',
    chips: [{ label: 'あなたは誰ですか', q: 'あなたは誰ですか' }, { label: 'プロジェクトを見せて', q: 'プロジェクトを見せて' }, { label: '採用できますか', q: 'いつ入社できますか' }, { label: '履歴書をダウンロード', q: '履歴書を送って' }],
    act: { cv: 'CVをダウンロード', cvJa: '履歴書（日本語）', whatsapp: 'WhatsApp', email: 'メール', github: 'GitHub', linkedin: 'LinkedIn', demo: 'デモを開く', hire: '採用ページ', asn: 'ライブサイトを開く' }
  }
};
function tr() { return T[lang] || T.en; }
/* KB: p = phrases, a = {en, ja}, g = engine gesture, act = action keys.
   v8.5.3 CONTEXT-GUARD TABLE — mirrors shiv.js: bare topics are implicit-self
   only when no explicit external subject is named; external subjects, general
   definitions and third-party places/people fall back honestly. salary needs
   job-comp context (freelance money -> freelanceRate); location needs person/job
   context; language is site-switch only and loses to CJK topics; spoken-language
   intents yield to programming context (skills/tools); tool boundaries need
   experience context. Matcher API: matchShivIntent(raw) -> {intent, confidence,
   score, source, entry?, also?, suggestions?}; trust rule answers at score>=1.5. */
var KB = [
  { id: 'greeting', g: 'wave', p: ['hi', 'hello', 'hey', 'hey there', 'hello there', 'hii', 'namaste', 'good morning', 'good afternoon', 'good evening', 'yo', 'sup', 'whats up', 'greetings', 'help', 'what can i ask', 'こんにちは', 'やあ', 'おはよう', 'こんばんは', 'やっほー', 'もしもし'], a: { en: "Hi! I'm Suryansh — Shiv, my virtual self. Ask me about my projects, skills, experience or availability.", ja: 'こんにちは！スーリヤンシュ——シヴ、私のバーチャルな分身です。プロジェクト、スキル、職務経験、入社可能時期について聞いてください。' } },
  { id: 'who', g: 'wave', act: ['cv', 'whatsapp'], p: ['who is suryansh', 'who are you', 'who is he', 'about you', 'tell me about suryansh', 'introduce', 'profile', 'スーリヤンシュとは', 'どんな人', '誰ですか', 'あなたは誰', '名前は','what is your name','your name is','名前は何ですか','お名前は'], a: { en: "I'm Suryansh Thakur, a Delhi NCR-based technologist working where front-end development, AI automation, SEO/GEO and cybersecurity meet. By day I work as a Customer Support Executive at Kochar Tech in Gurugram (60%+ conversion in my first month, 100% CSAT); I also build WordPress websites as a self-employed developer. I hold a B.Tech in Computer Science (Cyber Security) from Lovely Professional University, 2026, CGPA 7.67/10.", ja: '私はスーリヤンシュ・タークル、デリーNCRを拠点にフロントエンド開発、AI自動化、SEO/GEO、サイバーセキュリティの交わる領域で活動するテクノロジストです。日中はグルグラムのKochar Techでカスタマーサポート担当（クラウドダッシュボード／CRM対応）として働き（初月コンバージョン率60%以上、CSAT 100%）、自営でWordPressサイトも制作しています。Lovely Professional Universityでコンピュータサイエンス（サイバーセキュリティ）の学士号を2026年に取得し、CGPAは7.67/10です。' } },
  { id: 'pitch60', g: 'wave', act: ['cv', 'whatsapp'], p: ['tell me about yourself', 'introduce yourself', 'your introduction', '60 second', 'elevator pitch', '自己紹介してください', 'あなたのことを教えて','自己紹介','自己紹介をお願いします','日本語で自己紹介','自己紹介をお願い'], a: { en: "I'm Suryansh Thakur — a Delhi NCR technologist who builds proof. B.Tech in Cyber Security from LPU (2026, CGPA 7.67), Customer Support Executive at Kochar Tech with 60%+ conversion and 100% CSAT, and a self-employed WordPress/web developer. I've shipped ten live demos spanning AI automation, SEO/GEO, CRM, support tooling and a SOC triage console — every one runs in your browser.", ja: '私はスーリヤンシュ・タークル、デリーNCRのテクノロジストです。LPUでサイバーセキュリティの学士号（2026年、CGPA 7.67）を取得し、Kochar Techでカスタマーサポート担当（クラウドダッシュボード／CRM対応）としてコンバージョン率60%以上・CSAT 100%を達成。自営でWordPress／ウェブ開発も行い、AI自動化、SEO/GEO、CRM、サポートツール、SOCトリアージコンソールなど10のライブデモを公開しています。すべてブラウザで動作します。' } },
  { id: 'builds', g: 'present', act: ['github', 'whatsapp'], p: ['what does suryansh build', 'what do you build', 'what does he build', 'what does shiv build', 'what does sahavia build', 'what are you building', 'what is suryansh building', 'what is he building', 'what kind of things do you build', 'what kind of things does suryansh build', 'what sort of things do you build', 'what projects do you build', 'what kind of projects do you build', 'what type of projects do you build', 'what do you make', 'what does suryansh make', 'what can you build', 'what you build', 'what suryansh builds', 'what he builds', 'things you build', 'things suryansh builds', 'tell me what you build', 'do you build', 'does suryansh build', 'does he build', 'are you building', 'is suryansh building', 'what did you build', 'what did suryansh build', 'what did he build', 'what do you build for clients', 'what do you build for businesses', 'what do you build for small businesses', '何を作っていますか', '何を作ってますか', 'どんなものを作っていますか', 'どんなものを作りますか', '何を作りますか', '何を作っているのですか', '何を作っているんですか', 'どんなプロジェクトを作っていますか', 'どんな作品を作っていますか', '何を制作していますか', '何を開発していますか', 'どんなものを開発していますか', '作っているものは何ですか', '作っているものを教えて', '何を作れますか', '何を作ることができますか', '何を作りましたか', 'どんなものを作りましたか'] /* v9.0.1: present-tense build family (mirrors shiv.js) */, a: { en: "I build AI automation, websites and security tooling for small businesses — chatbots and WhatsApp automation, full websites with booking and lead systems, SEO/GEO audits, and SOC-style security tooling. My flagship is Shiv AI itself, plus 13 projects with live demos on this portfolio — the ASN Finserv client website, an SEO·GEO audit toolkit, a SOC log triage console, a CRM pipeline and more. I'm co-founder at Sahavia, where we package all of this for small and medium businesses. My cloud-support proof is public too: AWS and Azure lab blueprints (Terraform and Bicep lab designs, not production cloud), incident-response runbooks, an offline-ready support PWA, an SMB ops console and an AI support kit. Ask me about any of them by name.", ja: '私は中小企業向けに、AI自動化、ウェブサイト、セキュリティツールを構築しています。チャットボットやWhatsApp自動化、予約・リード管理機能を備えた本格的なウェブサイト、SEO/GEO監査、そしてSOC形式のセキュリティツールです。代表作はShiv AIそのもので、このポートフォリオにはライブデモのある13のプロジェクトがあります——クライアント案件のASN Finservウェブサイト、SEO・GEO監査ツールキット、SOCログトリアージコンソール、CRMパイプラインなどです。私はSahaviaの共同創業者で、中小企業向けにこれらすべてをパッケージとして提供しています。クラウドサポートの証明も公開しています。AWSとAzureのラボ設計図（TerraformとBicepによるラボ設計で、本番クラウドではありません）、インシデント対応ランブック、オフライン対応サポートPWA、SMB運用コンソール、AIサポートキットです。名前で聞いてください。' } },
  { id: 'projects', g: 'present', act: ['github'], p: ['projects', 'your projects', 'what have you built', 'show me projects', 'portfolio work', 'what has he built', 'built', 'demos', 'best work', 'your work', 'プロジェクト', 'プロジェクトを見せて', 'プロジェクトを教えて', '作品', 'デモを見せて', '制作物', 'tell me about your projects', 'tell me about your work', 'about your projects', 'about your work', 'tell me about his projects', 'tell me about his work', 'his projects', 'his work', 'show me your work', 'show me your projects', 'your portfolio', 'portfolio', 'プロジェクトについて教えて', '作品について教えて', 'shipped', 'what have you shipped', 'have you shipped', 'work you have shipped', 'what work have you shipped', 'show me the work you have shipped', 'shipped any websites', 'shipped any products', 'products have you shipped', 'websites have you shipped', 'what have you delivered', 'work you have delivered', 'delivered work', 'what have you launched', 'launched any websites', 'work you have launched'] /* v8.6.8 (I1): shipped/delivered/launched forms */, a: { en: "I built ten live, working demos — every one runs in your browser with sample data: ECHO AI (task assistant), SEO+GEO Audit Toolkit, Phishing Awareness Trainer, Social Media Content Planner, CRM Sales Pipeline, AI Workflow Builder, Campaign ROI Planner, AI Support Copilot, the SOC Log Triage Console and Atlas Runner, a playable endless-runner game. Separate from the demos, my client work includes ASN Finserv — a live 15-page finance and loans website with an EMI calculator, booking flow and admin panel. Ask me about it by name. Ask about any by name.", ja: '10の実際に動作するデモがあります。すべてブラウザ内でサンプルデータを使って動きます：ECHO AI（タスクアシスタント）、SEO+GEO監査ツールキット、フィッシング対策トレーナー、SNSコンテンツプランナー、CRM営業パイプライン、AIワークフロービルダー、キャンペーンROIプランナー、AIサポートコパイロット、SOCログトリアージコンソール、そしてプレイ可能なエンドレスランナーゲームAtlas Runnerです。デモとは別に、クライアント案件としてASN Finserv（EMI計算機、予約、管理画面を備えた15ページの金融・融資Webサイト）も公開しています。名前で聞いてください。名前で聞いてください。' } },
  { id: 'client.asn', g: 'present', act: ['asn'], p: ['asn finserv','asn','client project','client website','client work','finance website','loan website','fintech website','finance project','loan consultancy','neeraj','have you done client work','any client work','real client','real client project','emi calculator website','asn emi','クライアント案件','金融サイト','融資サイト','ローンサイト','クライアントの仕事','実際のクライアント','who was the client','who is the client','client behind','who was neeraj','neeraj in the asn','who is neeraj','who owns asn','owner of asn','founder of asn','asn founder','asn owner','who is the founder','who founded asn','client for asn','クライアントは誰','クライアントは誰ですか','あなたのクライアント','クライアントについて','創業者は誰','asnの創業者','依頼者は誰','誰がクライアント','クライアントの名前'], a: { en: "ASN Finserv is my client project — a 15-page website I built for a Delhi NCR finance and loans consultancy (founder Neeraj Srivastava). It covers six services (housing, property, personal, business and car loans, plus insurance), with an EMI calculator whose maths I verified, an eligibility checker, apply and consultation-booking flows over WhatsApp, email and Google Meet, and a password-protected admin panel with a lead pipeline and CSV export. I also built its SEO/GEO foundations — structured data, sitemap and honest DSA disclaimers. It is a fast static site with zero third-party requests. The live preview is asn-finserv-website.vercel.app. Honest scope: I describe the build, not client results — the client is reviewing the preview before final launch.", ja: 'ASN Finservは私のクライアント案件です。デリーNCRの金融・融資コンサルタント（創業者Neeraj Srivastava氏）向けに構築した15ページのWebサイトです。住宅・不動産担保・個人・事業・自動車ローンと保険の6サービスを扱い、計算を検証したEMI計算機、適格性チェック、WhatsApp・メール・Google Meetによる申込・相談予約、リードパイプラインとCSV出力付きのパスワード保護管理画面を備えています。構造化データやサイトマップ、正直なDSA免責表示を含むSEO/GEO基盤も構築しました。サードパーティ通信のない高速な静的サイトです。ライブプレビューは asn-finserv-website.vercel.app です。正直にお伝えすると、これは制作物の説明でクライアントの成果を主張するものではありません。現在クライアントがプレビューを確認中です。' } },
  { id: 'cloudProof', g: 'present', act: ['github', 'whatsapp'], p: ['cloud projects','cloud lab','cloud labs','aws lab','azure lab','terraform','bicep','incident response','incident runbooks','runbooks','runbook','cloud support','cloud proof','support pwa','companion app','ops console','cloud ops','ai support kit','support automation kit','cloud skills','cloud work','cloud portfolio','cloud builds','cloud support projects','cloud support lab','what cloud projects','your cloud projects','show me your cloud','クラウド','クラウドプロジェクト','クラウドラボ','インシデント対応','ランブック','awsラボ','azureラボ','terraform','bicep','pwa','クラウドサポート','運用コンソール','クラウドの証明'] /* v9.1: cloud-hiring proof family (mirrors shiv.js) */, a: { en: "My cloud-support proof is public on GitHub — six builds. AWS Cloud Support Lab: a Terraform three-tier blueprint (VPC, ALB/ASG, private RDS, S3, CloudWatch). Azure Cloud Support Lab: a Bicep managed-service design (App Service, PostgreSQL, Key Vault, managed identity, Log Analytics). Both are honest lab designs, not production cloud accounts. Then Cloud Incident Response Runbooks — a Python classifier plus triage runbooks for DNS, TLS, database, auth, rate-limit, deployment and dependency failures; the Cloud Support Companion App, a mobile-first PWA with draft autosave and an offline queue; the SMB Cloud Ops Console, a full-stack Python/SQLite console with leads API, health checks and CSV export; and the AI Support Automation Kit — intent, sentiment and severity classification with safe reply drafts and human escalation. They sit in the Workshops section under Cloud & Support Proof, and every repo is open to inspect.", ja: '私のクラウドサポートの証明はGitHubに公開されています。6つの制作物です。AWSクラウドサポート・ラボ：Terraform三層設計図（VPC、ALB/ASG、プライベートRDS、S3、CloudWatch）。Azureクラウドサポート・ラボ：Bicepマネージドサービス設計（App Service、PostgreSQL、Key Vault、マネージドID、Log Analytics）。どちらも本番クラウドアカウントではなく、正直なラボ設計です。次にクラウド・インシデント対応ランブック：DNS、TLS、データベース、認証、レート制限、デプロイ、依存関係の障害向けPython分類器とトリアージ手順書。クラウドサポート・コンパニオンアプリ：下書き自動保存とオフラインキューを備えたモバイルファーストPWA。SMBクラウド運用コンソール：リードAPI、ヘルスチェック、CSVエクスポート付きのフルスタックPython/SQLiteコンソール。そしてAIサポート自動化キット：意図・感情・深刻度の分類と、安全な返信案、人的エスカレーションです。ワークショップの「クラウド＆サポートの証明」にあり、すべてのリポジトリを検査できます。' } },
  { id: 'demo.echo', g: 'present', act: ['demo:echo-ai-assistant'], p: ['echo', 'echo ai', 'task assistant', 'capstone', 'タスクアシスタント'], a: { en: "ECHO AI is my B.Tech capstone: an intelligent work assistant that captures tasks, auto-categorises them by type and effort, suggests what to do next, and builds a time-blocked 'Plan my day' with breaks and overload nudges. Built in vanilla JavaScript with localStorage persistence.", ja: 'ECHO AIは私の卒業制作です。タスクを取り込み、種類と工数で自動分類し、次にやることを提案し、休憩と過負荷の注意を含む時間ブロック型の「Plan my day」を作るインテリジェントな作業アシスタントです。バニラJavaScriptとlocalStorageで構築しました。' } },
  { id: 'demo.soc', g: 'present', act: ['demo:soc-log-triage'], p: ['soc', 'soc demo', 'watchtower', 'log triage', 'security console', 'triage', 'トリアージ'], a: { en: "The SOC Log Triage Console simulates a Security Operations Center desk: fictional alerts stream in (brute force, malware, DNS tunnelling), each with transparent rule-based severity scoring and a visible breakdown; you acknowledge, escalate or close them in a triage queue with assignments, filters and MTTR-style stats. All data is fictional — it demonstrates SOC L1 triage workflow, not a specific SIEM product.", ja: 'SOCログトリアージコンソールはセキュリティオペレーションセンターのデスクをシミュレーションします。架空のアラート（ブルートフォース、マルウェア、DNSトンネリング）が流れ込み、それぞれに透明なルールベースの深刻度スコアと内訳が表示されます。トリアージキューで確認・エスカレーション・クローズでき、担当割り当て、フィルター、MTTR風の統計もあります。データはすべて架空で、特定のSIEM製品ではなくSOC L1のトリアージワークフローを示すものです。' } },
  { id: 'demo.atlas', g: 'celebrate', act: ['demo:atlas-runner'], p: ['atlas runner', 'tell me about atlas runner', 'atlas', 'endless runner', 'runner game', 'trail run', 'playable game', 'the game','atlas game','the atlas game','atlas game you built', 'play the game', 'game demo', 'ランナー', 'エンドレスランナー', 'ゲームで遊ぶ', 'アトラスランナー', 'アトラスランナーについて'], a: { en: "Atlas Runner — the Trail Run (Workshop No. 10) is a 3D endless runner built with Three.js: you run behind a mini-Shiv through foggy mountain trails across three lanes — jump, slide, ride ramps and collect stamps as the trail speeds up, with generative music. Under the hood: a fixed-timestep game loop, gravity physics, collision checks and procedural spawning with fairness rules, plus level and zone progression. It comes from my B.Tech game-development focus (coursework included Unity, Blender and Maya) — this is honest browser 3D, not a Unity build, so it runs right in your browser.", ja: 'Atlas Runner（トレイルラン、ワークショップ No. 10）はThree.js製の3Dエンドレスランナーです。霧のかかった山道を3レーンで走り、ジャンプ、スライド、ランプ、スタンプ収集を楽しめます。内部では固定タイムステップのゲームループ、重力物理、衝突判定、公平性ルール付きの手続き的生成を備えています。学士課程のゲーム開発の重点分野（Unity、Blender、Mayaを含む履修）から生まれた、ブラウザで動く正直な3Dです。' } },
  { id: 'skills', g: 'count', p: ['skills', 'your skills', 'skill set', 'technologies', 'tools', 'what can he do', 'what can you do', 'python', 'java', 'programming languages', 'languages do you code in', 'languages you code in', 'coding languages', 'programming language', 'languages do you program in', 'code in', 'coding language', 'languages for coding', 'スキル', 'スキルを教えて', 'できること', '技術', 'プログラミング言語'], a: { en: "I work across six toolbelts: Web (HTML5, CSS3, JavaScript, WordPress, Three.js/WebGL, Git/GitHub), AI Automation (prompt engineering, workflow automation, AI-assisted support flows), SEO & GEO (technical and on-page SEO, AI-search readiness, content analysis), Security (Nmap, Wireshark, Metasploit, Kali Linux, incident response, log analysis), Support & CRM (CRM-based support, cloud queries, sales pipelines, CSAT-focused service) and Marketing (social planning, campaign ROI, sales leadership) — plus Python, Java and C++.", ja: '6つのツールベルトがあります。ウェブ（HTML5、CSS3、JavaScript、WordPress、Three.js/WebGL、Git/GitHub）、AI自動化（プロンプトエンジニアリング、ワークフロー自動化、AI支援サポートフロー）、SEO & GEO（テクニカルSEO、オンページSEO、AI検索への適合、コンテンツ分析）、セキュリティ（Nmap、Wireshark、Metasploit、Kali Linux、インシデント対応、ログ分析）、サポート＆CRM（CRMベースのサポート、クラウド問い合わせ対応、営業パイプライン、CSAT重視のサービス）、マーケティング（SNS企画、キャンペーンROI、営業リーダーシップ）。加えてPython、Java、C++も扱えます。' } },
  { id: 'skills.web', g: 'count', act: ['github'], p: ['web skills', 'web development', 'website development', 'front-end development', 'frontend development', 'web developer', 'frontend skills', 'front end', 'javascript', 'html', 'css', 'wordpress', 'wordpress skills','wordpress clients','worked with wordpress','wordpress client work','wordpress client', 'ウェブ開発', 'ウェブ開発スキル', 'フロントエンド開発', 'ホームページ制作','build websites','build a website','can you build','make websites','make a website','develop websites','ウェブサイト制作'], a: { en: "My web skills: HTML5, CSS3, JavaScript, WordPress (themes/plugins customisation), Three.js/WebGL, responsive UI and Git/GitHub workflows. This site itself is my proof — vanilla code, no build step.", ja: 'ウェブ：HTML5、CSS3、JavaScript、WordPress（テーマ／プラグインのカスタマイズ）、Three.js/WebGL、レスポンシブUI、Git/GitHubワークフロー。このサイト自体がその証拠です——ビルド工程なしのバニラコードです。' } },
  { id: 'skills.ai', g: 'count', act: ['demo:ai-workflow-automation'], p: ['ai skills', 'ai automation', 'automation', 'automation skills', 'ai tools', 'prompt engineering', 'ai自動化', '自動化', 'ai自動化スキル'], a: { en: "My AI automation skills: prompt engineering, workflow automation design, AI-assisted support flows and ECHO AI. My demos are honest about method — rule-based and simulated where labelled, never fake 'live AI' claims.", ja: 'AI自動化：プロンプトエンジニアリング、ワークフロー自動化の設計、AI支援サポートフロー、そしてECHO AIです。デモは手法について正直で、ルールベースやシミュレーションのものはそのように明示し、偽の「ライブAI」主張はしません。' } },
  { id: 'skills.security', g: 'count', act: ['demo:soc-log-triage'], p: ['security skills', 'cybersecurity', 'cyber security', 'security experience', 'security tools', 'soc skills', 'cyber skills', 'nmap', 'wireshark', 'metasploit', 'kali', 'サイバーセキュリティ', 'セキュリティスキル', 'セキュリティ経験'], a: { en: "My security skills: Nmap, Wireshark, Metasploit and Kali Linux, log analysis and incident-response grounding from my Cyber Security degree specialisation, plus the Google Cybersecurity Professional Certificate. My SOC Log Triage Console and Phishing Awareness Trainer demos show the workflow in action.", ja: 'セキュリティ：Nmap、Wireshark、Metasploit、Kali Linux。サイバーセキュリティ専攻で培ったログ分析とインシデント対応の基礎に加え、Google Cybersecurity Professional Certificateも保持しています。SOCログトリアージコンソールとフィッシング対策トレーナーのデモでワークフローをご覧いただけます。' } },
  { id: 'skills.seo', g: 'count', act: ['demo:seo-geo-audit-toolkit'], p: ['seo', 'geo', 'seo skills', 'geo skills', 'seo experience', 'seoスキル'], a: { en: "My SEO & GEO skills: technical and on-page SEO, AI-search (GEO) readiness and content analysis. My SEO+GEO Audit Toolkit scores pages with 11 SEO and 10 GEO checks — it audited this very site (SEO 95/100, GEO 91/100).", ja: 'SEO & GEO：テクニカルSEOとオンページSEO、AI検索（GEO）への適合、コンテンツ分析です。私のSEO+GEO監査ツールキットは11のSEOチェックと10のGEOチェックでページを評価し、このサイト自体も監査しました（SEO 95/100、GEO 91/100）。' } },
  { id: 'experience', g: 'count', p: ['experience', 'work experience', 'your experience', 'work history', 'jobs', 'career', 'worked', '職務経験', '仕事の経験', '仕事経験', '職歴', '経験を教えて','work','where have you worked','where did you work','worked before','where were you working','where were you employed','previous employers','previous companies','previous jobs','your last company','last company','your last job','employment history','job history','worked previously','worked earlier','worked so far','before kochar','past employers','former employers','your employers','companies you worked at','前職','前職は','以前の仕事'] /* v8.6.7 (H1): previous-employer phrasings */, a: { en: "Four stops on my Route Log: Customer Support Executive at Kochar Tech, Gurugram (Aug 2026–present) — cloud-based dashboard and CRM queries, 60%+ conversion, 100% CSAT. Self-employed WordPress/web and security developer (Nov 2025–present). Head of Sales & Marketing at LPU's Division of Youth Capital (Aug 2023–May 2026). Marketing & Website Manager at Vidyut Technology (Jun 2024–May 2025). Ask me about any one of them.", ja: 'ルート・ログの4つの停留所：Kochar Tech（グルグラム）のカスタマーサポート担当（2026年8月〜現在）——クラウドダッシュボードとCRMに関する問い合わせ対応、コンバージョン率60%以上、CSAT 100%。自営のWordPress／ウェブ・セキュリティ開発者（2025年11月〜現在）。LPU Division of Youth Capitalの営業・マーケティング責任者（2023年8月〜2026年5月）。Vidyut Technologyのマーケティング＆ウェブサイトマネージャー（2024年6月〜2025年5月）。どれについても聞いてください。' } },
  { id: 'kochar', g: 'count', act: ['demo:ai-support-copilot'], p: ['kochar', 'where do you work', 'where are you working', 'your job', 'current company', 'current job', 'current role', 'tech support executive', 'customer support executive', 'cloud dashboard support', 'what is your role at kochar', 'your role at kochar', 'role at kochar', 'csat', 'conversion', '現在の仕事', '今の仕事', 'where is your office', 'your office', 'office location', 'office address', 'workplace', 'your workplace', 'where is the office', 'where is your workplace', 'is your office in gurugram', 'office in gurugram', 'office in gurgaon', 'work location','your work location','which office','what office','office do you work from','where is your desk','your desk','desk location','base office','place of work','your place of work','work address','your work address','where is your seat','your seat','which location do you work at','what location do you work from','which location do you work from','what location do you work at','location you work at','location you work from','location do you work from','job location','your job location','where do you sit','sit at work','where is your chair','your chair','office you work out of','work out of','which building','building do you work in','building you work in','where do you go to work','where do you go for work','report for work','where do you report','where are you posted','where are you stationed','posting location','your posting','職場はどこ','which place do you work at','what place do you work from','which area do you work in','which locality do you work in','place you work at','area you work in','where exactly do you work','whereabouts do you work','which part of gurugram do you work in','where do you head to work','where do you show up for work','where do you land up for work','where do you travel to work','where are you assigned','where are you deployed','where are you deputed','where are you based for work','where do you commute to','where do you go every day for work','your work place','work place','deployment location','your deployment location','assignment location','where are you employed','where do you currently work','where are you currently employed','where exactly are you employed','where do you work now','where are you employed now','where do you presently work','currently employed', 'what do you do at kochar', 'do at kochar', 'your role at kochar', 'role at kochar', 'work at kochar', 'your work at kochar', 'job at kochar', 'your job at kochar', 'responsibilities at kochar', 'what is your role at kochar', 'what do you do in kochar', 'kochar role', 'kochar job', 'your kochar role', 'daily work at kochar', 'what does your job involve', 'what does your role involve', 'what do you do in your current job', 'what do you do in your job', 'what do you do at work', 'your daily work', 'daily responsibilities', 'your responsibilities', 'job responsibilities', 'role responsibilities', 'kocharでの業務', 'kocharの仕事', '現在の職務'] /* v8.6.8 (I3): office/workplace forms; v8.6.10 (K1-K4): location/sit/building/posted forms; v8.6.11 (L1-L2): place/area/head/posting/commute-to forms */, a: { en: "At Kochar Tech (Udyog Vihar, Gurugram) I work as a Customer Support Executive — Cloud Dashboard Support (Phygital) since August 2026, handling cloud-based dashboard and CRM queries. My results: 60%+ conversion in my first month and a 100% CSAT score. My CRM dashboard and AI Support Copilot demos come straight from this work.", ja: 'Kochar Tech（グルグラム、Udyog Vihar）で2026年8月からクラウドダッシュボードサポート（Phygital）のカスタマーサポート担当として、クラウドダッシュボードとCRMに関する問い合わせに対応しています。実績は初月コンバージョン率60%以上、CSAT 100%です。CRMダッシュボードとAIサポートコパイロットのデモはこの仕事から生まれました。' } },
  { id: 'education', g: 'present', p: ['education', 'educational background', 'degree', 'your degree', 'qualification', 'college', 'university', 'btech', 'b.tech', 'cgpa', 'study', 'studied', 'school', '学歴', '最終学歴', '大学', '学位', '成績', 'graduate', 'graduated', 'graduation', 'where did you graduate', 'graduate from', 'which college', 'which university', 'your college', 'your university', 'alma mater', 'where did you study', 'where did you go to college', 'bachelor', 'bachelors', 'bachelor s', 'your bachelor', 'bachelor degree', 'bachelors degree', 'complete your bachelor', 'completed your bachelor', 'complete your degree', 'completed your degree', 'where did you complete', 'where did you get your degree', 'degree from', 'educated', 'where were you educated', 'were you educated', 'institution', 'which institution', 'your schooling', 'schooling', 'did your degree', 'did your btech', 'your btech','earn your btech','did you earn','earn your degree','earned your degree','earn a degree','earned a degree','btech from','where did you earn','earned your','earn your','get your btech','got your btech','your btech from','earn your bachelor','where did you get your degree','your engineering','engineering degree','engineering from','engineering at','did your engineering','do your engineering','engineering studies','studied engineering','engineering college','completed your engineering','complete your engineering','bachelor of engineering','engineering background','your studies','where did you do your degree','did your studies','where did you study engineering','do your studies','finish your engineering','finished your engineering'], a: { en: "I completed my B.Tech in Computer Science and Engineering (Cyber Security) at Lovely Professional University, Jalandhar — 2022 to 2026, CGPA 7.67/10. My interdisciplinary focus was front-end web and game development. Before that: CBSE Class XII Science (2022, 70%) and Class X (2020, 70%) at Greenway Modern School, New Delhi.", ja: 'Lovely Professional University（ジャランダル）でコンピュータサイエンス（サイバーセキュリティ）の学士号を2022〜2026年に取得し、CGPAは7.67/10です。重点分野はフロントエンドウェブとゲーム開発でした。それ以前はニューデリーのGreenway Modern SchoolでCBSE Class XII（理科、2022年、70%）とClass X（2020年、70%）を修了しています。' } }, /* v8.6.4 (E4): engineering/studies phrasings */
  { id: 'certifications', g: 'count', p: ['certifications', 'certificates', 'google cybersecurity', 'certified', '資格', '修了証'], a: { en: "My certifications include the Google Cybersecurity Professional Certificate (Jan 2026), plus HackerRank Python, Great Learning HTML/CSS/SQL, LinkedIn Cloud, Google Digital Marketing and Cipher Schools certificates — all verifiable on my certificates page.", ja: '資格にはGoogle Cybersecurity Professional Certificate（2026年1月）のほか、HackerRank Python、Great Learning HTML/CSS/SQL、LinkedIn Cloud、Google Digital Marketing、Cipher Schoolsの修了証があります。すべて資格ページで確認できます。' } },
  { id: 'roles', g: 'present', act: ['hire', 'cv'], p: ['what roles', 'roles looking for', 'job roles', 'positions', 'looking for work', 'open to work', 'どんな仕事', '希望職種', '職種'], a: { en: "I'm looking for cloud support and cloud dashboard support roles first (including Cloud Architect Associate-track roles), plus SOC/cybersecurity, technical support, WordPress/web development and IT sales tracks in Noida, Gurgaon or Delhi. I'm available to join within 15 days.", ja: 'クラウドサポート／クラウドダッシュボードサポート（クラウド・アーキテクト・アソシエイト系を含む）を中心に、SOC／サイバーセキュリティ、テクニカルサポート、WordPress／ウェブ開発、IT営業の分野で、ノイダ、グルガオン、デリーのテクノロジー職を探しています。15日以内に入社可能です。' } },
  { id: 'hiring', g: 'present', act: ['hire', 'cv', 'whatsapp'], p: ['hire', 'hire you', 'want to hire', 'hiring process', 'next steps', 'how to hire', 'recruit', '採用', '採用したい', '採用プロセス', '次のステップ'], a: { en: "Next steps are simple: download my CV, or message me on WhatsApp/email with the role. I reply fast — support work taught me that. I can join within 15 days.", ja: '次のステップはシンプルです。CVをダウンロードするか、職種を添えてWhatsApp／メールでご連絡ください。サポート業務で培った速さで返信します。15日以内に入社可能です。' } },
  { id: 'availability', g: 'present', act: ['cv', 'whatsapp'], p: ['available', 'are you available', 'availability', 'notice period', 'notice', 'when can he join', 'joining', 'start date', 'when can you start', 'immediate joiner', 'join immediately', '入社可能', '入社可能時期', 'いつから', '通知期間', 'いつ入社', '入社できます', '即入社できますか', 'すぐ入社', 'when can you join', 'when can you join us', 'join us', 'how soon can you start', 'how soon can you join', 'can you join', 'when can he start', 'how soon can he start', 'when could you start', 'when could you join', 'could you join', 'could you start', 'could you join us', 'could you start with us', 'how soon could you start', 'how soon could you join', 'could you join immediately', 'when could you begin', 'could you begin', 'earliest start', 'join date', 'joining date', 'how soon', 'いつ入社できますか', '入社日', '開始時期','start tomorrow','can you start','start working','join tomorrow','how much notice','notice do you need','need to serve','serve notice','notice to serve','入社はいつ頃になります','入社はいつ頃','入社はいつ','いつ頃入社','入社時期','free to start','when are you free','free to join','available to start','when are you free to start','free to start working','いつから働けますか','勤務開始可能','for joining','joining in','joining by','join in','join by','start by','start in','when can you go to work','when could you go to work','how soon can you go to work','when can you go to the office','when can you be in the office','when can you report to the office','when can you start at the office','when can you report for work','when can you show up at the office','when can you be at work','when could you report for work','how soon can you report for work','when can you start work','when can you make it to the office','when can you enter the office','when can you reach here','when can you be here'], a: { en: "I can join within 15 days — my notice period is 15 days or less, so I can start by early January 2027. I'm actively looking for roles in Noida, Gurgaon or Delhi.", ja: '15日以内に入社可能です。退職通知期間は15日以内で、2027年1月初旬から勤務を開始できます。現在、ノイダ、グルガオン、デリーで積極的に職を探しています。' } },
  { id: 'contact', g: 'present', act: ['whatsapp', 'email', 'linkedin', 'github'], p: ['contact', 'reach', 'email', 'your email', 'email address', 'phone', 'phone number', 'whatsapp', 'call', 'get in touch', 'how to contact', '連絡', '連絡方法', '連絡先', '連絡先を教えて', 'メール', '電話'], a: { en: "Fastest way to reach me: WhatsApp +91-8595843182 or email suryanshthakurwk@gmail.com. I'm also on LinkedIn (linkedin.com/in/suryanshthakur1811) and GitHub (beingcrazyasalways).", ja: '最速の連絡方法はWhatsApp（+91-8595843182）またはメール（suryanshthakurwk@gmail.com）です。LinkedIn（linkedin.com/in/suryanshthakur1811）とGitHub（beingcrazyasalways）でもつながれます。' } },
  { id: 'cv', g: 'present', act: ['cv', 'cvJa'], p: ['cv', 'resume', 'download cv', 'download resume', 'share your cv', 'send cv', 'send resume', '履歴書', 'cvをダウンロード', 'cvを送って', '履歴書を送って', 'email me your cv', 'email your cv', 'email me your resume', 'email your resume', 'mail me your cv', 'mail your cv', 'mail me your resume', 'mail your resume', 'send your cv', 'send your resume', 'share your resume', 'your cv please', 'your resume please', 'cv please', 'resume please', 'send me your cv', 'send me the cv', 'send me the resume', 'email the cv', 'mail the resume', 'forward your cv', 'forward your resume', 'attach your cv', 'attach your resume', 'drop your cv', 'share the cv', 'share the resume', 'send me your resume please'], a: { en: "Here are both my CVs — the English CV (resume.pdf) and the Japanese 履歴書 (resume-ja.pdf), each one page with links to my ten live demos.", ja: 'CVは2種類あります。英語版CV（resume.pdf）と日本語の履歴書（resume-ja.pdf）で、いずれも1ページに10のライブデモへのリンクが含まれています。' } },
  { id: 'freelanceRate', g: 'present', act: ['whatsapp', 'email'], p: ['freelance rate','freelance rates','freelance charge','freelance charges','charge for a website','charges for a website','website price','website cost','cost of a website','price of a website','price for a website','cost to build a website','how much for a website','how much does a website cost','how much would a website cost','how much do you charge','what do you charge','your charges','website quotation','quotation for a website','quote for a website','project cost','project price','freelance pricing','rate for freelance work','charges for freelance work','price for freelance work','cost for freelance work','how much do you charge for freelance work','website charges','web development cost','web development price','how much did','how much did you charge','what did you charge','how much were you paid','how much did they pay you','how much did you get paid','did you get paid','how much was the project','ウェブサイトの料金','制作費','見積もり','フリーランス料金','ウェブサイト制作費','料金はいくら','did asn pay','asn pay','pay for the website','what did they pay','did they pay','paid for the website','website payment','payment for the website','how much did asn','asn finserv pay','pay you for','did the client pay','client pay','what did the client pay','how much did the client pay','asnの料金','クライアントの料金','asn payment','the asn payment','how much was the payment','payment for asn','asn paid','payment amount','how much was asn paid'], a: { en: "For freelance or client website work I price project by project, not from a fixed rate card — scope, pages, features, timeline and support all change the quote, so I won't invent a number here. Send me the brief on WhatsApp or email and I'll come back with a clear scope and price before any work starts.", ja: 'フリーランスやクライアント向けのウェブサイト制作は、固定の料金表ではなくプロジェクトごとに見積もりします。範囲、ページ数、機能、納期、サポート内容で価格が変わるため、ここで数字をでっち上げることはしません。要件をWhatsAppまたはメールで送っていただければ、作業開始前に明確な範囲と価格をご提示します。' } },
  { id: 'salary', g: 'present', act: ['whatsapp', 'email'], p: ['salary', 'pay', 'expected salary', 'expected pay', 'expected ctc', 'ctc', 'compensation', 'how much salary','how much pay','how much ctc','how much do you expect','how much are you expecting','salary for this role','pay for this role','ctc for this role','salary you expect','pay you expect','ctc you expect','monthly salary','salary per month','job salary','role salary','compensation for this role', 'package', 'salary expectation', '給与', '年収', '希望給与', '給料', '希望年収', '給与希望','希望給与は','給与希望は','年収希望','40k','40 000','40000','k ok','k work','k per month','k month','k salary','k ctc','k a month','k fine','per month','a month','month ok','month work','per month ok','a month work','lpa','lakh','lakhs','per annum','annual package','monthly package','in hand','take home','budget ok','budget work','is that ok','would that work','月給','希望月給','給与はいくら','いくら希望','万ルピー','給与は大丈夫'], a: { en: "I'd rather discuss salary on a quick call, so we can align on the role, growth and the full package together. I'm flexible for the right opportunity — happy to discuss expectations in conversation. Shall I connect you with the real me?", ja: '給与については、短い電話で職種や成長機会、全体のパッケージを一緒にすり合わせるのが一番だと思います。良い機会であれば柔軟に対応します。希望条件は会話の中でご相談ください。本物の私におつなぎしましょうか？' } }, /* v8.6.4 (E6): figure-free salary policy (user decision 18 Dec) */
  { id: 'location', g: 'present', p: ['location', 'where', 'based', 'relocate', 'relocation', 'noida', 'gurgaon', 'gurugram', 'delhi', '勤務地', '転居', '所在地', 'どこに住んで', '住んでいます', 'home city', 'your home city', 'your city', 'which city do you live in', 'city do you live in', 'where do you live in', 'city are you based in'], a: { en: "I'm based in Delhi, India, and I'm looking for roles in Noida, Gurgaon or Delhi — on-site or hybrid. I'm happy to discuss the specifics of any role on a call.", ja: '私はインドのデリーを拠点に、ノイダ、グルグラム、デリーの職を探しています。出社またはハイブリッド勤務に対応します。詳しくは電話でご相談ください。' } },
  { id: 'japaneseAbility', g: 'wave', act: ['cvJa'], p: ['speak japanese', 'do you speak japanese', 'japanese speaking', 'japanese language ability', 'japanese language level', 'speak japanese language', 'japanese speaking ability', 'jlpt', 'japanese level', 'japanese fluency', '日本語を話せ', '日本語が話せますか', '日本語は話せますか', '日本語レベル', 'jlptは'], a: { en: "Honest answer: I speak English and Hindi fluently; Japanese is not yet a language I converse in, and I hold no JLPT level. What I did do is build this whole site and my CV in Japanese for Japanese recruiters — and my demos speak for themselves in any language.", ja: '正直にお答えします。私は英語とヒンディー語を流暢に話します。日本語はまだ会話できる言語ではなく、JLPTの級も保持していません。私が行ったのは、日本の採用担当者向けにこのサイト全体と履歴書を日本語で作ることです。デモはどの言語でも伝わるはずです。' } },
  { id: 'why', g: 'count', act: ['cv', 'whatsapp'], p: ['why hire you', 'why hire', 'why should we hire', 'why should i hire', 'why suryansh', 'best candidate', 'why should we', 'why pick you', '採用する理由', 'what makes you different', 'makes you different', 'stand out', 'what makes you stand out', 'different from other candidates', 'other candidates', 'why choose you', 'choose you', 'unique about you', 'what is unique', 'better than other candidates', 'standout', 'why you', 'なぜ採用すべき', 'なぜあなたを採用', '採用すべき理由', '他の候補者との違い', '選ぶ理由', '採用理由','なぜあなたなの','なぜあなた','他の候補者ではなく'], a: { en: "Because I bring proof, not promises: ten live demos you can open right now, a Cyber Security degree with the Google Cybersecurity Certificate, 60%+ conversion and 100% CSAT in customer support, and three years of sales/marketing leadership. I build in public and learn fast.", ja: '約束ではなく証拠をお持ちするからです。今すぐ開ける10のライブデモ、サイバーセキュリティの学位とGoogle Cybersecurity Certificate、カスタマーサポートでのコンバージョン率60%以上とCSAT 100%、そして3年間の営業・マーケティングリーダーシップ経験があります。公開の場で作り、速く学びます。' } },
  { id: 'strengths', g: 'count', act: ['cv', 'whatsapp'], p: ['strengths', 'strength', 'strong points', '強み','good at','what are you good at','best at','your strengths are'], a: { en: "My strengths: I convert and keep customers happy (60%+ conversion, 100% CSAT), I build proof instead of promises (ten live demos), I communicate clearly under pressure (debate champion, support floor), and I learn fast across tech and business. My growth edge: I'm early-career — which means hungry, coachable and shipping weekly.", ja: '私の強みです：顧客を獲得し満足させる力（コンバージョン率60%以上、CSAT 100%）。約束ではなく証拠を作る力（10のライブデモ）。プレッシャーの中でも明確に伝える力（ディベート優勝、サポート現場）。技術とビジネスの両面で速く学ぶ力。成長の余地は、キャリア初期であること——つまり意欲的で、学びやすく、毎週リリースしています。' } },
  { id: 'whyChange', g: 'think', act: ['whatsapp'], p: ['why are you leaving', 'why leave', 'why change', 'why are you looking', 'reason for change', 'why switch', '転職理由', 'なぜ転職', '退職理由', 'why do you want to change', 'want to change jobs', 'change jobs', 'why switch jobs', 'switch jobs', 'why move jobs', 'move jobs', 'why leave your job', 'why are you changing', 'why change your job', 'change your job', 'why do you want to leave', 'why quit', 'why are you quitting', 'why resign', 'reason for leaving', 'leaving your current job', 'why look for a new job', 'looking for a new job', 'why do you want a new job', 'why are you looking for a new job', 'why change company', 'change company', 'why leave kochar', 'leaving kochar', 'why leave your current job', '転職を考えた理由', 'なぜ会社を変えたい', '転職したい理由'], a: { en: "I'm proud of my Kochar Tech results — 60%+ conversion and 100% CSAT — but I want to grow toward building: front-end, AI automation and security work where my demos already point. Support taught me customers; now I want a role that uses both halves of me — the builder and the people person. That's the honest reason I'm looking.", ja: 'Kochar Techでの実績（コンバージョン率60%以上、CSAT 100%）には誇りを持っていますが、次は「作る」方向——フロントエンド、AI自動化、セキュリティ——へ成長したいのです。サポートで顧客対応を学びました。今は、作り手としての私と人と関わる私の両方を活かせる職を求めています。それが転職を考える正直な理由です。' } },
  { id: 'weakness', g: 'think', act: ['cv'], p: ['weakness', 'weak point', 'area of improvement', 'improve yourself', 'shortcoming', '弱み', '改善点', '短所'], a: { en: "Honestly? I'm early-career, so my production-scale depth is still growing — I haven't yet run systems serving millions. I close that gap the way I built this portfolio: small real projects, shipped weekly, with honest limits stated. My ten demos are my homework made public. I'm coachable, and I learn in the open.", ja: '正直にお答えします。私はキャリア初期のため、大規模システムの運用経験はまだ成長中です。その差は、このポートフォリオを作ったのと同じ方法で埋めています。小さな実物を毎週リリースし、限界を正直に示すことです。10のデモは私の宿題を公開したものです。学びやすく、オープンに学びます。' } },
  { id: 'tour', g: 'present', act: ['cv'], p: ['tour', 'give me a tour', 'guide me', 'show me around', 'walk me', '案内', 'ツアー'], a: { en: "Let's walk the Atlas: Basecamp (proof numbers) → Story Ridge → Workshops (10 demos) → Route Log (experience) → Trophy Shelf → Toolbelt (skills) → Library (education) → Inspection Post (self-audit) → Noticeboard (FAQ). Tap any zone on the map, or say 'take me to Workshops' and I'll walk you there.", ja: 'アトラスを歩きましょう：ベースキャンプ（実績の数字）→ストーリー・リッジ→ワークショップ（10のデモ）→ルート・ログ（職務経験）→トロフィー棚→ツールベルト（スキル）→図書室（学歴）→検査ポスト（自己監査）→掲示板（FAQ）。マップのゾーンをタップするか、「ワークショップへ行って」と言ってください。' } },
  { id: 'toolBoundary.react', g: 'present', act: ['demo:echo-ai-assistant'], p: ['react', 'next.js', 'nextjs', 'node.js', 'nodejs', 'angular', 'vue', 'reactは', 'react経験','react experience','next js experience','node experience','nodejs experience','next js','work with react','work with next js','react and next','can you work with react','use react','know react','work with node','node js','worked with react','worked with angular','worked with vue','build in react','build our front end','front end in react','build with react','build in next','use next js','build our frontend','build the front end','build a front end','develop in react','react front end','front end with react','in react','build in angular','build in vue','maintain our react','maintain react','node','use node','use vue','use angular','code in vue','code in node','code in react','code in angular','in vue','in node','in angular','landing page in vue','page in vue','vue experience','angular experience','node backend','backend in node','build our backend','backend with node','develop in vue','develop in node','write in react','code our','build our landing page'], a: { en: "Straight answer: React, Next.js and Node.js aren't in my proven toolkit yet — I won't pretend otherwise. What I prove daily is vanilla JavaScript: state, DOM, storage and game loops across ten live products, all public on GitHub. Frameworks are syntax on top of those fundamentals, and I'm actively building toward them. Judge me on the working code first.", ja: '正直にお答えします。React、Next.js、Node.jsはまだ証明済みのツールではありません。ふりはしません。毎日証明しているのはバニラJavaScriptです。10のライブ製品にわたる状態管理、DOM、ストレージ、ゲームループで、すべてGitHubに公開されています。フレームワークはその基礎の上の構文であり、現在習得に向けて取り組んでいます。まず動作するコードで評価してください。' } },
  { id: 'toolBoundary.cloud', g: 'present', act: ['whatsapp'], p: ['aws', 'azure', 'docker', 'kubernetes', 'database', 'mysql', 'mongodb', 'sql experience', 'awsは', 'dockerは', 'データベース','aws experience','docker experience','azure experience','kubernetes experience','database experience','cloud experience'], a: { en: "Straight with you: production cloud operations aren't my proven ground yet — but my cloud-support proof is public now. I've built AWS and Azure lab blueprints (a Terraform three-tier design and a Bicep managed-service design — labs, not production accounts), cloud incident-response runbooks with a Python classifier, an offline-ready support PWA and a full-stack ops console, all open on GitHub. Docker, Kubernetes and production databases are still outside my proven toolkit. My proven ground stays front-end and WordPress builds, CRM-based support and cloud queries on the Kochar floor, security tooling, and shipping browser products end to end — now with cloud labs you can inspect.", ja: '正直にお答えします。本番クラウド運用はまだ証明済みの領域ではありませんが、クラウドサポートの証明は公開済みです。AWSとAzureのラボ設計図（Terraform三層設計とBicepマネージドサービス設計。本番アカウントではなくラボです）、Python分類器付きのクラウド・インシデント対応ランブック、オフライン対応サポートPWA、フルスタック運用コンソールをGitHubに公開しています。Docker、Kubernetes、本番データベースはまだ証明済みのツールではありません。証明済みの領域はフロントエンドとWordPress制作、CRMベースのサポートとKochar現場でのクラウド問い合わせ対応、セキュリティツール、そしてブラウザ製品を最初から最後までリリースすることです。検査できるクラウドラボが加わりました。' } },
  { id: 'toolBoundary.siem', g: 'think', act: ['demo:soc-log-triage'], p: ['siem', 'wazuh', 'splunk', 'qradar', 'sentinel', 'siem経験', 'siemは','siem experience','wazuh experience','splunk experience'], a: { en: "Honest scope: not a specific SIEM product I've operated in production — I won't claim I have. What I bring is the L1 workflow underneath the tools — log analysis, severity triage, escalation judgement — demonstrated in my SOC Log Triage Console, plus Nmap, Wireshark and incident-response grounding from my Cyber Security degree.", ja: '正直な範囲です。特定のSIEM製品を本番で運用した経験はなく、あるとは主張しません。提供できるのは、その下にあるL1のワークフロー——ログ分析、深刻度トリアージ、エスカレーション判断——で、SOCログトリアージコンソールで示しています。サイバーセキュリティの学位によるNmap、Wireshark、インシデント対応の基礎もあります。' } },
  { id: 'github', g: 'present', act: ['github'], p: ['github', 'repos', 'repositories', 'code', 'ソースコード','where is your code','your code','see your code','code online','your repos','see your repos'], a: { en: "My code is public on GitHub (beingcrazyasalways) — all ten demos are live repos with GitHub Pages builds you can open and inspect.", ja: '私のコードはGitHub（beingcrazyasalways）に公開されています。10のデモはすべてGitHub Pagesで公開されたリポジトリで、開いて確認できます。' } },
  { id: 'linkedin', g: 'present', act: ['linkedin'], p: ['linkedin', 'linkedin profile'], a: { en: "My LinkedIn is linkedin.com/in/suryanshthakur1811 — full profile with experience, certifications and projects. Connect or message me there.", ja: 'LinkedInはlinkedin.com/in/suryanshthakur1811です。職務経験、資格、プロジェクトを掲載しています。つながってメッセージを送ってください。' } },
  { id: 'virtual', g: 'wave', act: ['whatsapp', 'email'], p: ['are you real', 'are you ai', 'are you a bot', 'virtual', 'real suryansh', '本物', 'aiですか'], a: { en: "I'm Shiv — Suryansh's virtual self, scripted from his verified CV facts. I answer from his real profile; for anything beyond that, talk to the real Suryansh on WhatsApp or email.", ja: '私はシヴ、スーリヤンシュのバーチャルな分身で、確認済みのCV事実をもとに作られています。実際のプロフィールからお答えします。それ以外のことは、WhatsAppやメールで本人のスーリヤンシュに聞いてください。' } },
  { id: 'why_shiv', g: 'wave', p: ['why shiv', 'why not suryansh', 'shiv or suryansh', 'your name', 'pet name', 'なぜシヴ', '名前の由来'], a: { en: "Shiv is my pet name — the name family and close friends use. Suryansh is on the CV; Shiv is who guides you around here.", ja: 'シヴは私の愛称で、家族や親しい友人が使う名前です。CVにはスーリヤンシュとありますが、ここでご案内するのはシヴです。' } },
  { id: 'thanks', g: 'celebrate', p: ['thanks', 'thank you', 'thank u', 'great', 'awesome', 'arigato', 'ありがとう', 'ありがとうございます'], a: { en: "You're welcome! Anything else — projects, skills, availability? Or reach the real me on WhatsApp.", ja: 'どういたしまして！他にもプロジェクト、スキル、入社可能時期など聞いてください。WhatsAppで本人にも連絡できます。' } },
  { id: 'bye', g: 'wave', act: ['whatsapp'], p: ['bye', 'goodbye', 'see you', 'see ya', 'good night', 'さようなら', 'またね', 'じゃあね'], a: { en: "See you soon! If a role comes to mind, my CV and WhatsApp are right here. Thanks for stopping by.", ja: 'またお会いしましょう！職種が思い浮かんだら、CVとWhatsAppがここにあります。お越しいただきありがとうございました。' } },
  { id: 'voiceHelp', g: 'listen', p: ['voice', 'mic', 'microphone', 'talk to you', '音声', 'マイク'], a: { en: "Voice is paused — type your question and I'll answer in text with gestures.", ja: '現在、音声は停止しています。質問を入力してください。テキストとジェスチャーでお答えします。' } },
  { id: 'language', g: 'wave', p: ['switch language','switch to japanese','switch to english','change language','japanese version','english version','site language','website language','language switch','in japanese','in english','日本語に切り替えて','英語に切り替えて','日本語版','英語版','言語を切り替えて','日本語で答えて','英語で答えて','日本語にしてください','英語にしてください'], a: { en: 'Switching to Japanese — 日本語でお答えします。', ja: 'Switching to English.' } },
  /* v8.5.1: intents ported from shiv.js so both brains answer the same questions (answers = shiv.js DICT texts) */
  { id: "yearsExperience", g: "present", act: ["cv"], p: ["years of experience","how many years","total experience","fresher","experienced","経験年数","何年の経験","新卒"], a: { en: "Let me total it honestly: three years leading sales and marketing at LPU's Division of Youth Capital (2023–2026), one year as Marketing & Website Manager at Vidyut Technology, self-employed web and security development since November 2025, and Customer Support Executive at Kochar Tech since August 2026 — alongside my B.Tech, completed in 2026. So I'm early-career in formal tech titles, but not a fresher to work, teams or customers.", ja: "正直に合計します。LPUのDivision of Youth Capitalで営業・マーケティング責任者を3年間（2023〜2026年）、Vidyut Technologyでマーケティング・ウェブサイト担当を1年間、2025年11月から自営でウェブ・セキュリティ開発、2026年8月からKochar Techでカスタマーサポート（クラウドダッシュボード／CRM対応）を担当しています。学士号は2026年に取得しました。正式な技術職の肩書きは初期段階ですが、仕事・チーム・顧客対応の経験は十分にあります。" } },
  { id: "roleFit.soc", g: "present", act: ["whatsapp"], p: ["fit for soc","soc analyst","soc l1","security analyst role","soc role","socアナリスト","セキュリティアナリスト"], a: { en: "For SOC L1, my fit is: a Cyber Security degree specialisation, the Google Cybersecurity Professional Certificate, hands-on Nmap, Wireshark, Metasploit and Kali Linux, log analysis and incident-response grounding — plus my SOC Log Triage Console demo, which shows my actual triage workflow: acknowledge, escalate, close, with transparent severity scoring. Honest scope: I bring L1 workflow and analysis skills, not a specific SIEM product claim — I'll learn your stack fast.", ja: "SOC L1への適合です。サイバーセキュリティ専攻の学位、Googleサイバーセキュリティ資格、Nmap・Wireshark・Metasploit・Kali Linuxの実務、ログ分析とインシデント対応の基礎があります。さらにSOCログトリアージコンソールのデモで、確認済み→エスカレーション→クローズという実際のトリアージ手順を、透明な深刻度スコアリング付きで示しています。正直な範囲として、特定のSIEM製品ではなくL1のワークフローと分析力を提供します。御社のスタックは速く習得します。" } },
  { id: "roleFit.frontend", g: "present", act: ["github"], p: ["fit for frontend","front-end role","web developer role","ui developer","frontend developer","フロントエンド職","ウェブ開発職"], a: { en: "For front-end: HTML5, CSS3 and JavaScript are my daily tools — this entire portfolio and all ten demos are hand-built vanilla code with responsive UI, no build step. ECHO AI, my B.Tech capstone, shows state, categorisation and planning logic; Atlas Runner shows Three.js 3D. I care about the unglamorous parts too: accessibility, performance and honest error states. Open any demo and inspect the code — it's all public.", ja: "フロントエンドへの適合です。HTML5、CSS3、JavaScriptが日常のツールで、このポートフォリオ全体と10のデモはすべて手作りのバニラコード、レスポンシブUI、ビルド工程なしです。卒業制作のECHO AIは状態管理と計画ロジックを、Atlas RunnerはThree.jsの3Dを示します。アクセシビリティやパフォーマンスなど地味な部分も大切にします。どのデモもコードは公開されています。" } },
  { id: "roleFit.wordpress", g: "present", act: ["whatsapp"], p: ["fit for wordpress","wordpress role","wordpress developer job","wordpress職","wordpress開発者"], a: { en: "For WordPress: I've run a self-employed WordPress practice since November 2025 — building sites with security, speed, SEO and UX baked in, customising themes and plugins, handling forms, events and blogs. My SEO+GEO Audit Toolkit shows how I think about site quality. Honest scope: theme and plugin customisation is my proven lane; I'll be straight with you about anything beyond it and learn it fast.", ja: "WordPressへの適合です。2025年11月から自営でWordPress制作を行い、セキュリティ・速度・SEO・UXを組み込んだサイトを、テーマやプラグインのカスタマイズ、フォーム、イベント、ブログまで対応しています。SEO+GEO監査ツールキットはサイト品質への考え方を示します。正直な範囲として、テーマ／プラグインのカスタマイズが証明済みの領域です。それ以外は最初の電話で正直にお伝えします。" } },
  { id: "roleFit.support", g: "present", act: ["whatsapp"], p: ["fit for support","tech support role","technical support job","support executive role","サポート職","テクニカルサポート職"], a: { en: "Support is where my numbers live: Customer Support Executive at Kochar Tech handling cloud-based dashboard and CRM queries, 60%+ conversion in my first month and 100% CSAT. My AI Support Copilot and CRM Pipeline demos are modelled directly on that floor — intent detection, escalation flags, follow-up discipline. I stay calm, explain clearly, and close the loop. Night and rotational shifts are fine.", ja: "サポートは私の数字が生きる場所です。Kochar TechでCRMベースのデータ・クラウド問い合わせを担当し、初月コンバージョン率60%以上、CSAT 100%を達成しています。AIサポートコパイロットとCRMパイプラインのデモはその現場から生まれました。冷静に、明確に説明し、最後までフォローします。夜勤やローテーション勤務も可能です。" } },
  { id: "roleFit.sales", g: "present", act: ["whatsapp"], p: ["fit for sales","bda role","business development","sales role","marketing role","営業職","マーケティング職"], a: { en: "For sales and business development: three years as Head of Sales & Marketing at LPU's Division of Youth Capital, a year running marketing and the website at Vidyut Technology, and 60%+ conversion on the Kochar support floor. I built a CRM pipeline dashboard and a campaign ROI planner from that experience. I listen first, pitch second — debating trained me — and I follow up until it closes.", ja: "営業・事業開発への適合です。LPUのDivision of Youth Capitalで営業・マーケティング責任者を3年間、Vidyut Technologyでマーケティングとウェブサイトを1年間担当し、Kocharのサポート現場でもコンバージョン率60%以上を達成しています。その経験からCRMパイプラインダッシュボードとキャンペーンROIプランナーを作りました。まず聞き、次に提案し、決まるまでフォローします。" } },
  { id: "toolBoundary.elementor", g: "present", act: ["whatsapp"], p: ["elementor","woocommerce","shopify","elementorは","woocommerceは",'elementor experience','woocommerce experience'], a: { en: "Honest answer: elementor and WooCommerce aren't tools I've shipped client work in, so I won't claim them. My proven WordPress lane is theme and plugin customisation with security, speed and SEO — real sites since November 2025. Page builders are quick to pick up with that base, and I'll tell you exactly where I stand in our first call.", ja: "正直にお答えします。elementorとWooCommerceはクライアント案件で使ったことがないため、主張しません。証明済みのWordPress領域は、セキュリティ・速度・SEOを備えたテーマ／プラグインのカスタマイズで、2025年11月から実サイトを制作しています。ページビルダーはその基礎があれば速く習得できます。最初の電話で正確な状況をお伝えします。" } },
  { id: "currentSalary", g: "present", act: ["whatsapp"], p: ["current salary","current ctc","current pay","present salary","現在の給与","現在の年収","how much do you earn","do you earn","what do you earn","your earnings","how much do you make","monthly earnings","monthly income","earn per month","how much are you earning","are you earning","take home pay","in hand salary","how much is your salary","what is your salary","how much do you get paid","salary do you get","収入は","月収は","いくら稼いで"], a: { en: "I'd rather align on my current package and expectations together on a quick call, alongside the role and growth on offer — numbers without context mislead both sides. What I can promise: I'm flexible for the right opportunity and I'll be straightforward once we talk. Shall I connect you with the real me?", ja: "現在のパッケージと希望については、職種や成長機会と合わせて短い電話ですり合わせるのが一番だと思います。文脈のない数字は双方を誤解させます。良い機会であれば柔軟に対応し、話し合いの場では率直にお伝えします。本物の私におつなぎしましょうか？" } },
  { id: "salaryRange", g: "present", act: ["whatsapp","email"], p: ["salary range","budget fit","within budget","give a range","expected range","給与の範囲","予算内",'budget of','our budget','budget fine','budget ok','budget work','budget acceptable','k budget','budget is','within our budget','your budget'], a: { en: "Here's a fair way to handle it: share your budget range for the role, and I'll confirm honestly on a quick call whether we align — no games, no wasted rounds. I'm flexible for the right role and growth, and I can join within 15 days, which keeps your timeline short too.", ja: "公平な進め方をご提案します。職種の予算範囲を教えていただければ、合致するかどうかを短い電話で正直に確認します。駆け引きも無駄な選考もありません。良い職と成長機会であれば柔軟に対応し、15日以内に入社できるため、御社のスケジュールも短くできます。" } }, /* v8.6.4 (E6): budget phrasings */
  { id: "offersInHand", g: "present", act: ["whatsapp"], p: ["other offers","offer in hand","interviewing elsewhere","other interviews","他のオファー","他社の選考"], a: { en: "I'm actively interviewing, and my focus is finding the right fit rather than collecting offers. The practical point for you: I can interview promptly and join within 15 days of an offer, so if we align, we can move fast. Let's talk about your role specifically.", ja: "現在積極的に面接を受けており、オファーを集めることより、合う職を見つけることに集中しています。実務的な点として、面接にはすぐ対応でき、オファーから15日以内に入社できます。合致すれば速く進められます。御社の職種について具体的に話しましょう。" } },
  { id: "commute", g: "present", act: ["whatsapp"], p: ["commute","travel to office","daily travel","distance","how far","gurugram office","in the gurugram office","be in gurugram","reach gurugram","office in gurugram","通勤","通勤時間"], a: { en: "I'm based in Delhi, India, and already work across Delhi NCR — my current role is in Gurugram's Udyog Vihar, so the Noida–Gurgaon–Delhi triangle is my daily turf. Daily on-site commute to any of the three works for me.", ja: "私はインドのデリーに住み、デリーNCR全域で働いています。現在の職場はグルグラムのUdyog Viharで、ノイダ・グルグラム・デリーは日常の行動範囲です。いずれへの毎日の出社も問題ありません。" } },
  { id: "relocationBeyondNCR", g: "present", act: ["whatsapp"], p: ["relocate to mumbai","mumbai","bangalore","bengaluru","hyderabad","pune","chennai","outside ncr","ムンバイ","バンガロール","他の都市",'can you relocate to mumbai','mumbai relocation','relocate to bangalore','relocate to bengaluru','relocate to pune','relocate to hyderabad'], a: { en: "My search is focused on Delhi NCR — Noida, Gurgaon and Delhi are home turf. For an exceptional role beyond NCR, I'm open to discussing the specifics honestly on a call rather than promising blindly here. Tell me about the role and let's see if it fits.", ja: "私の職探しはデリーNCRに集中しています。ノイダ、グルグラム、デリーは地元です。NCR以外の例外的な職については、ここで安易に約束するのではなく、電話で具体的に話し合うことに前向きです。職種について教えてください。" } },
  { id: "noticeDetail", g: "present", act: ["cv","whatsapp"], p: ["resigned","last working day","notice buyout","buyout","serving notice","immediate joiner","join immediately","退職済み","最終出社日","即入社"], a: { en: "My notice period is 15 days or less, so I can join within 15 days of an offer — by early January 2027 at the latest. I'll confirm my exact last working day with you directly once we talk, so your planning is based on a firm date, not a guess.", ja: "私の退職通知期間は15日以内で、オファーから15日以内、遅くとも2027年1月初旬までに入社できます。正確な最終出社日は、話し合いの際に直接確認いたします。推測ではなく確定した日付で計画いただけます。" } },
  { id: "interviewTiming", g: "present", act: ["whatsapp","email"], p: ["interview this week","interview tomorrow","weekend interview","telephonic interview","first round","hr round","面接の日程","電話面接","今週面接"], a: { en: "I'm available for interviews now — telephonic first rounds work well, and I can adjust to your panel's schedule this week. The fastest way to lock a slot is WhatsApp or email; I reply the same day. Buttons below.", ja: "現在面接に対応可能です。電話での一次面接も問題なく、今週の御社のパネルの日程にも合わせられます。日程調整の最速の方法はWhatsAppまたはメールで、当日中に返信します。下のボタンからどうぞ。" } },
  { id: "projectWalkthrough", g: "present", p: ["walk me through","best project","favourite project","favorite project","proudest project","explain a project","プロジェクトを説明","一番のプロジェクト",'most proud of','which project','proud of'], a: { en: "Start with ECHO AI, my B.Tech capstone: it captures tasks, auto-categorises them by type and effort, suggests what to do next, and builds a time-blocked day plan with breaks and overload nudges — vanilla JavaScript with localStorage persistence. For security flavour, my SOC Log Triage Console streams fictional alerts with transparent severity scoring through an acknowledge–escalate–close queue. Both run live in your browser; open one and I'll walk you through the decisions behind it.", ja: "卒業制作のECHO AIからご説明します。タスクを受け取り、種類と工数で自動分類し、次にやることを提案し、休憩と過負荷の注意付きで時間ブロック化された1日の計画を作ります。バニラJavaScriptとlocalStorageで動作します。セキュリティ面では、SOCログトリアージコンソールが透明な深刻度スコアリング付きの架空アラートを確認済み→エスカレーション→クローズのキューで処理します。どちらもブラウザで実際に動きます。開いていただければ、設計判断をご説明します。" } },
  { id: "teamwork", g: "present", act: ["whatsapp"], p: ["teamwork","team player","conflict","work under pressure","difficult customer","チームワーク","プレッシャー","対立",'handle pressure','pressure at work','handling pressure','under pressure','work pressure','pressure','tight deadlines','deadlines','handle stress','stress','handle conflict','conflict in a team','team conflict','good at teamwork','work in a team','working in a team','team member','collaborate','collaboration','work well in a team','good team player','team skills','work well with others','working with others','colleagues','colleague','work well with colleagues','working with colleagues','work with colleagues','difficult colleagues','difficult colleague','working with difficult colleagues','good at working with difficult colleagues','get along with colleagues','get along','get along with others','get along with people','how do you get along','collaborating','collaborating with others','good at collaborating','collaborator','collaborators','good collaborator','collaboration with others','collaborate with colleagues','collaborate with others','working with people','work well with people','good at working with people','difficult people','working with difficult people','other people','work with other people','working with other people','work well with other people','good at working with other people','how well do you work with other people','how well do you work with others','work with others','good at working with others','work with people','how do you work with other people','how do you work with others','enjoy working with others','enjoy working with people','comfortable working with others','comfortable working with people','teammate','teammates','team mate','team mates','coworker','coworkers','co worker','co workers','difficult teammate','tough teammate','difficult teammates','difficult coworkers','difficult coworker','tough coworkers','tough coworker','work with a difficult','work with a tough','working with a difficult','working with a tough','work alongside','working alongside','work alongside difficult','worked alongside','work well with teammates','work well with coworkers','working with teammates','working with coworkers','work with teammates','work with coworkers','working with difficult teammates','working with difficult coworkers','good at working with difficult teammates','good at working with difficult coworkers','team members','difficult team member','tough team member','worked with a team','worked in a team','worked with the team','worked in the team','time you worked','time you worked with a team','time you worked in a team','describe a time you worked','worked with others','worked with colleagues','worked with teammates','worked with coworkers','worked with people','worked as part of a team','as part of a team','part of a team','work with a team','working with a team','work with the team','working with the team','work with teams','working with teams','worked with teams','teamwork example','example of teamwork','team example','in a team environment','team environment','work in teams','working in teams','how do you work in a team','work under stress','work with deadlines','under stress','tight deadline','workload','同僚','同僚と協力','同僚と働く','同僚との協力'], a: { en: "Three examples: I led a sales and marketing team for three years at LPU, so briefs, deadlines and disagreements are familiar ground. On the Kochar support floor I handle frustrated customers daily — 100% CSAT says how that goes. And debating taught me to listen first and pitch second. Under pressure I get clearer, not louder.", ja: "3つの例があります。LPUで3年間営業・マーケティングチームを率いたため、指示、締切、意見の相違は日常でした。Kocharのサポート現場では不満を持つ顧客に毎日対応し、CSAT 100%がその結果を示しています。ディベートでは「まず聞き、次に提案する」ことを学びました。プレッシャーの中では声が大きくなるのではなく、言葉が明確になります。" } }, /* v8.6.4 (E1) + v8.6.5 (F1) + v8.6.6 (G1-G3): comprehensive teamwork ownership (other people/teammates/coworkers/alongside/behavioural) */
  { id: "learning", g: "present", act: ["github"], p: ["learning now","currently learning","how do you learn","upskilling","学んでいる","勉強中","学習"], a: { en: "Right now I'm deepening the same triangle my demos show — front-end craft, AI automation and security — by shipping small real products weekly and studying toward production-scale depth. This portfolio is the evidence trail: ten demos, each with its honest limits stated. I learn by building, then I show the work.", ja: "現在は、デモが示すのと同じ三角形——フロントエンドの技術、AI自動化、セキュリティ——を深めています。小さな実物を毎週リリースし、大規模運用の深さに向けて学んでいます。このポートフォリオがその証拠の軌跡です。10のデモすべてに正直な限界が明記されています。作ることで学び、成果を示します。" } },
  { id: "references", g: "present", act: ["email"], p: ["references","reference check","推薦","リファレンス"], a: { en: "References are available on request once we've had a first conversation and there's mutual interest — I'll share them promptly at that stage so my referees' time is respected. My certificates and project code are public right now if you'd like to verify first.", ja: "推薦は、最初の会話を経て相互に関心が持てた段階で、ご希望に応じて速やかに共有いたします。推薦者の時間を尊重するためです。資格とプロジェクトのコードは現在公開されていますので、先にご確認いただけます。" } },
  { id: "workAuth", g: "present", act: ["email"], p: ["work authorization","work authorisation","eligible to work","visa","documents","就労資格","働く資格","就労許可","ビザ","書類"], a: { en: "I live in India (Delhi NCR) and can share my documents at the offer stage through your normal verification process. If your process needs anything specific earlier, tell me on a call and I'll arrange it.", ja: "私はインド（デリーNCR）在住で、オファー段階で通常の確認プロセスを通じて書類を共有できます。より早い段階で特定のものが必要な場合は、電話で教えてください。手配いたします。" } },
  { id: "demoHow", g: "present", act: ["github"], p: ["how did you build","hardest part","challenges building","build process","作り方","難しかった"], a: { en: "Every demo follows the same honest recipe: vanilla HTML, CSS and JavaScript, no build step, sample data, localStorage persistence, and unit-tested logic. The hardest parts were the invisible ones — fairness rules so the game never spawns an impossible wall, severity scoring you can actually audit, and character limits that match the real platforms. Each demo states its limits on the page; the code is public if you want the deep dive.", ja: "すべてのデモは同じ正直なレシピです。バニラHTML、CSS、JavaScript、ビルド工程なし、サンプルデータ、localStorage保存、単体テスト済みロジックです。難しかったのは目に見えない部分です。ゲームが不可能な壁を生成しない公平性ルール、監査できる深刻度スコアリング、実際のプラットフォームに一致する文字数制限などです。各デモには限界が明記され、コードも公開されています。" } },
  { id: "background", g: "present", p: ["background","journey","career path","history","story","経歴","これまで","歩み","walk me through your background","through your background","your background","background briefly","walk me through your journey","walk me through your career","walk me through your story","how you got here","how did you get here","got here professionally","professional journey","your professional journey","career so far","your career so far","walk me through how you got here","how you got into","professionally",'walk me through your experience','walk me through your work history','walk me through your employment history','walk me through your work','walk me through your job history','walk through your experience','through your experience','through your work history','through your employment'], a: { en: "My path: B.Tech CSE (Cyber Security) at LPU (2022–2026) with a front-end web and game development focus; three years leading sales and marketing at LPU's Division of Youth Capital; a year running marketing and the website at Vidyut Technology; self-employed WordPress/web and security development since November 2025; and Customer Support Executive at Kochar Tech since August 2026. That mix is why my projects span AI tools, SEO, social media, CRM and security.", ja: "経歴：LPUでコンピュータサイエンス（サイバーセキュリティ）の学士号（2022〜2026年、フロントエンドウェブとゲーム開発を重点分野として履修）。LPUのDivision of Youth Capitalで3年間営業・マーケティングを率い、Vidyut Technologyで1年間マーケティングとウェブサイトを担当。2025年11月からは自営でWordPress／ウェブ・セキュリティ開発を行い、2026年8月からはKochar Techでカスタマーサポート担当（クラウドダッシュボード／CRM対応）を務めています。この多様な経験が、AIツール、SEO、SNS、CRM、セキュリティにわたるプロジェクトにつながっています。" } },
  { id: "selfemployed", g: "present", p: ["freelance","self employed","self-employed","wordpress developer work","own practice","フリーランス","自営"], a: { en: "Since November 2025 I've run a self-employed practice building WordPress websites with security, speed, SEO and UX baked in — customised themes and plugins, events, forms and blogs. My ten Atlas workshops grew out of these experiments.", ja: "2025年11月からは自営で、セキュリティ、速度、SEO、UXを組み込んだWordPressウェブサイトを制作しています。テーマやプラグインのカスタマイズ、イベント、フォーム、ブログに対応します。10のアトラス・ワークショップはこれらの実験から生まれました。" } },
  { id: "youthcapital", g: "present", p: ["youth capital","division of youth","sales and marketing head","head of sales","営業責任者"], a: { en: "From August 2023 to May 2026 I was Head of Sales & Marketing at LPU's Division of Youth Capital — three years leading campaigns, outreach and a team. That's where my sales and marketing instincts (and my CRM/ROI demos) come from.", ja: "2023年8月から2026年5月まで、LPUの学生団体Division of Youth Capitalで営業・マーケティング責任者を務め、3年間キャンペーン、アウトリーチ、チーム運営を率いました。営業とマーケティングの感覚（そしてCRM／ROIデモの原点）はここで培われました。" } },
  { id: "vidyut", g: "present", p: ["vidyut","marketing manager","website manager"], a: { en: "At Vidyut Technology (June 2024–May 2025) I was Marketing & Website Manager — fresh content, SEO basics and a consistent online presence. My first taste of owning a web property end to end.", ja: "Vidyut Technology（2024年6月〜2025年5月）ではマーケティング・ウェブサイト担当として、コンテンツ更新、SEOの基礎、オンラインでの一貫した発信を担いました。ウェブ資産を最初から最後まで任された初めての経験です。" } },
  { id: "demo.seo", g: "present", act: ["demo:seo-geo-audit-toolkit"], p: ["seo toolkit","seo audit","geo audit","audit toolkit","inspector ledger","seo tool","seoツール","監査ツール"], a: { en: "The SEO + GEO Audit Toolkit — the Inspector's Ledger (Workshop No. 2) scores pages for both Google and AI answer engines: 11 SEO checks (title, meta, headings, alt text, links) and 10 GEO checks for AI-answer readiness, plus keyword density, readability and a prioritised fix list. It audited this very site — see the Inspection Post (SEO 95/100, GEO 91/100).", ja: "SEO + GEO監査ツールキット（検査官の台帳、ワークショップ No. 2）は、GoogleとAI回答エンジンの両方に対してページを採点します。SEOチェック11項目（タイトル、メタ、見出し、代替テキスト、リンク）とGEOチェック10項目（AI回答への適合性）に加え、キーワード密度、読みやすさ、優先順位付き改善リストを提供します。このサイト自体も監査済みです——検査ポストをご覧ください（SEO 95/100、GEO 91/100）。" } },
  { id: "demo.phishing", g: "present", act: ["demo:phishing-awareness-trainer"], p: ["phishing","phishing trainer","case file","red flags","フィッシング"], a: { en: "My Phishing Awareness Trainer — the Case File (Workshop No. 3) shows 10 simulated emails and asks you to click the red flags, with scoring and a category breakdown. It grew out of a real phishing awareness campaign I run for a local business (Jan 2026–present). All fictional, zero credential fields.", ja: "フィッシング対策トレーナー（事件ファイル、ワークショップ No. 3）は10通の架空メールを表示し、危険信号をクリックして見分ける形式で、スコアとカテゴリ別内訳が表示されます。地元企業向けに実施している実際のフィッシング対策キャンペーン（2026年1月〜現在）から生まれました。すべて架空で、認証情報の入力欄はありません。" } },
  { id: "demo.social", g: "present", act: ["demo:social-media-planner"], p: ["social media planner","content planner","sticker studio","instagram planner","sns","コンテンツプランナー"], a: { en: "The Social Media Content Planner — the Sticker Studio (Workshop No. 4) is a weekly content calendar for Instagram, LinkedIn, X and YouTube with a composer that enforces real per-platform character limits, hashtag suggestions, content pillars, best-time hints and export.", ja: "SNSコンテンツプランナー（ステッカースタジオ、ワークショップ No. 4）は、Instagram、LinkedIn、X、YouTube向けの週間コンテンツカレンダーです。各プラットフォームの文字数制限を実際に適用する投稿作成機能、ハッシュタグ提案、コンテンツピラー、最適な投稿時間のヒント、エクスポートを備えています。" } },
  { id: "demo.crm", g: "present", act: ["demo:crm-pipeline-dashboard"], p: ["crm","sales pipeline","pipeline dashboard","sales floor","kanban","パイプライン"], a: { en: "The CRM Sales Pipeline Dashboard — the Sales Floor (Workshop No. 5) is a 6-stage Kanban with drag-and-drop lead cards, a weighted revenue forecast, stage conversion stats and a due-today/overdue follow-up panel — modelled on my Kochar Tech CRM work.", ja: "CRM営業パイプラインダッシュボード（営業フロア、ワークショップ No. 5）は6段階のカンバンで、リードカードのドラッグ＆ドロップ、加重売上予測、段階別コンバージョン、期限・期限超過フォローアップパネルを備えています。Kochar TechでのCRM業務をモデルにしています。" } },
  { id: "demo.workflow", g: "present", act: ["demo:ai-workflow-automation"], p: ["workflow","automation builder","conveyor","ai workflow","ワークフロー"], a: { en: "The AI Workflow Automation Builder — the Conveyor Works (Workshop No. 6) chains trigger → AI step → action from a step library, with three templates (lead follow-up, ticket triage, content repurposing), a run simulation with timestamped logs, and a time-saved estimator.", ja: "AIワークフロー自動化ビルダー（コンベア工房、ワークショップ No. 6）は、ステップライブラリからトリガー→AIステップ→アクションを連結します。3つのテンプレート（リードフォローアップ、チケットトリアージ、コンテンツ再利用）、タイムスタンプ付きログのシミュレーション実行、時間削減の見積もりを備えています。" } },
  { id: "demo.roi", g: "present", act: ["demo:campaign-roi-calculator"], p: ["roi","campaign roi","trading desk","roas","marketing calculator","キャンペーン"], a: { en: "The Marketing Campaign ROI Planner — the Trading Desk (Workshop No. 7) plans four channels with leads, revenue and ROAS per channel, break-even insights, ROAS-based budget re-allocation and saved scenarios you can compare.", ja: "マーケティングキャンペーンROIプランナー（トレーディングデスク、ワークショップ No. 7）は4チャネルについてリード、売上、ROASを計画し、損益分岐点の分析、ROASに基づく予算再配分、比較可能な保存シナリオを提供します。" } },
  { id: "demo.copilot", g: "present", act: ["demo:ai-support-copilot"], p: ["copilot","support copilot","night-shift console","support ticket","サポートコパイロット"], a: { en: "The AI Support Copilot — the Night-Shift Console (Workshop No. 8) reads support tickets, detects intent and sentiment with confidence scores and highlighted cues, drafts editable replies, flags escalations and tracks CSAT. Honest note: it's rule-based and on-device — no live AI model — modelled on my Kochar support work.", ja: "AIサポートコパイロット（夜勤コンソール、ワークショップ No. 8）はサポートチケットを読み取り、信頼度と根拠のハイライト付きで意図と感情を検出し、編集可能な返信下書きを作成し、エスカレーションをフラグし、CSATを追跡します。正直にお伝えすると、これはルールベースで端末内処理のもので、実際のAIモデルは使っていません。Kochar Techでのサポート業務をモデルにしています。" } },
  { id: "demoTech", g: "present", p: ["how are demos built","tech stack","technology used","built with","real ai","live ai","backend","are the demos real","demos real","real demos","sample data","技術","何で作","デモは本物"], a: { en: "I hand-built every demo in vanilla HTML, CSS and JavaScript — no build step, no backend, no live AI calls. They run entirely in your browser with sample data and localStorage persistence. The logic is unit-tested, and each demo states its honest limits on the page.", ja: "すべてのデモはバニラHTML、CSS、JavaScriptで手作りされています。ビルド工程もバックエンドも実際のAI呼び出しもありません。ブラウザ内でサンプルデータを使って動作し、localStorageに保存されます。ロジックは単体テスト済みで、各デモには正直な限界が明記されています。" } },
  { id: "skills.support", g: "present", p: ["support skills","crm skills","customer support","サポートスキル"], a: { en: "My support & CRM skills: cloud dashboard and CRM customer support, cloud query handling, sales pipelines, follow-ups and CSAT-focused service — I hit 60%+ conversion and 100% CSAT at Kochar Tech.", ja: "サポート＆CRM：クラウドダッシュボード／CRMのカスタマーサポート、クラウド問い合わせ対応、営業パイプライン、フォローアップ、CSAT重視のサービス。Kochar Techでコンバージョン率60%以上、CSAT 100%を達成しています。" } },
  { id: "skills.marketing", g: "present", p: ["marketing skills","sales skills","social media skills","マーケティングスキル"], a: { en: "My marketing skills: social media planning, campaign ROI planning, sales leadership and outreach — I spent three years heading sales and marketing at LPU's Division of Youth Capital, plus a year at Vidyut Technology.", ja: "マーケティング：SNS企画、キャンペーンROI企画、営業リーダーシップ、アウトリーチ。LPUのDivision of Youth Capitalで3年間営業・マーケティングを率い、Vidyut Technologyでも1年担当しました。" } },
  { id: "workstyle", g: "present", p: ["working days","five day","5 day","six day","night shift","rotational","shifts","勤務日","夜勤","シフト",'weekends','weekend','work weekends','working weekends','work on weekends','weekend work','saturdays','sundays','work hours','working hours','your hours','overtime','work overtime','shift timings','flexible hours','weekend working','週末','週末勤務','土日'], a: { en: "I prefer a five-day week; six days is acceptable. Night and rotational shifts are fine for me — support roles taught me that rhythm. Weekend working is fine when the roster needs it. I already commute daily to Udyog Vihar, Gurugram for my current role, so regular office hours and daily on-site attendance work for me. I'm currently on a 15-day-or-less notice period.", ja: "週5日勤務が希望ですが、週6日も可能です。夜勤やローテーション勤務も問題ありません。週末勤務もシフトに応じて可能です。現在もグルグラムのUdyog Viharへ毎日通勤しているので、通常の勤務時間や毎日の出社にも対応できます。現在、15日以内の退職通知期間中です。" } },
  { id: "interview", g: "present", act: ["whatsapp","email"], p: ["interview","interview availability","schedule a call","meet","面接","schedule interview","interview slot","talk tomorrow","talk about the role","can we talk","talk tomorrow morning","talk this week","speak tomorrow","call tomorrow","talk about the job","first round","hr round","面接の日程調整"], a: { en: "I'm available for interviews now and I can join within 15 days of an offer. The fastest way to set one up is WhatsApp or email — buttons below.", ja: "現在面接に対応可能で、オファーから15日以内に入社できます。面接設定の最速の方法はWhatsAppまたはメールです。下のボタンからどうぞ。" } },
  { id: "socials", g: "present", p: ["instagram","socials","social media","connect","follow","insta","handles","profiles","インスタ","ソーシャル","つながる","フォロー",'follow you online','follow you','where can i follow','follow online','find you online','your profiles online'], a: { en: "Connect with me everywhere: Instagram @_.suryanshthakur (professional / job-search) and @shivstaysilent (personal). LinkedIn: linkedin.com/in/suryanshthakur1811. GitHub: github.com/beingcrazyasalways (the Atlas + 10 demo repos). WhatsApp: +91 8595843182. Email: suryanshthakurwk@gmail.com. Portfolio: beingcrazyasalways.github.io/Suryansh-Portfolio. Tap any button below.", ja: "私とつながりましょう。Instagramは仕事用が @_.suryanshthakur、個人用が @shivstaysilent です。LinkedIn：linkedin.com/in/suryanshthakur1811。GitHub：github.com/beingcrazyasalways（アトラスと10のデモリポジトリ）。WhatsApp：+91 8595843182。メール：suryanshthakurwk@gmail.com。ポートフォリオ：beingcrazyasalways.github.io/Suryansh-Portfolio。下のボタンをタップしてください。" } },
  { id: "languages", g: "present", p: ["languages spoken","spoken languages","languages do you speak","languages you speak","do you speak hindi","speak hindi","hindi fluently","english and hindi","languages can you speak","do you speak english","speak english","english fluently","hindi","話せる言語","何語を話せますか","話せる言葉","ヒンディー語","ヒンディー語を話せますか"], a: { en: "I speak English and Hindi fluently. The website is also available in Japanese for Japanese recruiters — tap 日本語 in the top bar.", ja: "私は英語とヒンディー語を流暢に話します。ウェブサイトは日本の採用担当者向けに日本語でもご覧いただけます。上部の日本語ボタンをタップしてください。" } },
  { id: "game", g: "present", p: ["game","badges","stamps","how does this site work","atlas game","easter egg","バッジ","ゲーム"], a: { en: "The Atlas is a game: click map zones to discover them, collect VISITED stamps on workshops, and unlock badges as you explore. And yes — I walk with you. Workshop No. 10, Atlas Runner, is a playable endless-runner game built from my game-development focus. There's also a hidden easter egg on my photo… triple-click it.", ja: "アトラスはゲームです。マップのゾーンをクリックして発見し、ワークショップで訪問済みスタンプを集め、探索しながらバッジを解除できます。ワークショップ No. 10のAtlas Runnerは、ゲーム開発の重点分野から生まれたプレイ可能なエンドレスランナーゲームです。写真には隠れたイースターエッグもあります——3回クリックしてみてください。" } },
  { id: "inspection", g: "present", p: ["inspection","audit scores","seo score","geo score","self audit","検査","スコア"], a: { en: "At the Inspection Post I audited this page with my own SEO+GEO toolkit method: SEO 95/100 and GEO 91/100, with honest deductions (portrait is JPG not WebP; no speakable markup). Every row is verifiable in the page source.", ja: "検査ポストでは、自分のSEO+GEOツールキットの手法でこのページを監査しました。SEO 95/100、GEO 91/100で、正直な減点理由（肖像画像がWebPではなくJPG、speakableマークアップなし）も示しています。すべての行はページのソースで確認できます。" } },
  { id: "debate", g: "present", p: ["debate","debating","champion","ディベート"], a: { en: "Fun fact: I'm a zonal debate champion who advanced to district level (2020–2022), debating in Hindi and English. Years of listening first and pitching second — useful in support, sales and interviews alike.", ja: "面白い事実です。私はゾーン（地区ブロック）レベルのディベート優勝者で、地区大会まで進みました（2020〜2022年）。ヒンディー語と英語で討論します。まず聞いてから提案する姿勢は、サポート、営業、面接のいずれにも役立ちます。" } },
  { id: "hobbies", g: "present", act: ["email"], p: ["hobbies","hobby","fun","personal","free time","趣味"], a: { en: "My world outside work is mostly building: debating (zonal champion), web and AI-automation experiments like ECHO AI, and game development — it was an interdisciplinary focus of my degree. For anything more personal, ask the real me directly — email below.", ja: "仕事以外の私の世界は主に「作ること」です。ディベート（ゾーン優勝）、ECHO AIのようなウェブとAI自動化の実験制作、そして学位の重点分野だったゲーム開発です。より個人的なことは、メールで直接聞いてください。" } },
  { id: "achievements", g: "present", p: ["achievements","accomplishments","results","proof","metrics","実績","成果"], a: { en: "My proof points: 60%+ conversion and 100% CSAT in my first month at Kochar Tech; ten live products you can click right now, including a 3D runner game; the Google Cybersecurity Professional Certificate plus six more certificates; three years as Head of Sales & Marketing at LPU; a zonal debate championship; and this bilingual portfolio with an animated voice assistant — me, Shiv. Want the story behind any of them?", ja: "私の実績です：Kochar Techで初月にコンバージョン率60%以上とCSAT 100%。今すぐクリックできる10のライブ製品（3Dランナーゲーム含む）。Googleサイバーセキュリティ資格ほか6つの資格。LPUで3年間の営業・マーケティング責任者。ゾーン・ディベート優勝。そしてアニメーション音声アシスタント付きのこのバイリンガル・ポートフォリオです。どれか詳しく聞きますか？" } },
  { id: "personality", g: "present", p: ["personality","work style","how do you work","working style","性格","働き方"], a: { en: "I work patiently, clearly and fast — my rule is fewer assumptions, clearer words, faster paths to done. Debating taught me to listen first and pitch second, which serves me in support, sales and interviews alike. And I build: if proof is missing, I make the demo.", ja: "私は丁寧に、明確に、速く働きます。私の原則は「仮定を減らし、言葉を明確にし、完了への道を速く」です。ディベートで学んだ「まず聞き、次に提案する」姿勢が、サポートでも営業でも面接でも役立っています。そして、証拠が足りなければデモを作ります。" } },
  { id: "startup", g: "present", p: ["startup","agency","business","rudra","co-founder","cofounder","future plans","起業","事業","将来","スタートアップ"], a: { en: "Alongside my job search I'm building an AI automation and growth agency for small businesses in Delhi NCR with my co-founder Rudra Singh — he leads sales and clients, I own the tech stack: chatbots, automation, workflows and websites. We start with a sharp wedge (AI automation + growth systems) and validate with real clients first. It makes me a stronger hire, not a distracted one — I think like an owner.", ja: "就職活動と並行して、共同創業者のRudra SinghとデリーNCRの中小企業向けAI自動化・成長支援エージェンシーを構築しています。彼が営業とクライアントを担当し、私がチャットボット、自動化、ワークフロー、ウェブサイトなど技術全般を担当します。まずはAI自動化と成長システムという鋭い切り口から、実クライアントで検証します。オーナー視点で考える分、採用する価値も高まります。" } },
  { id: "future", g: "present", p: ["future","career goals","goals","where do you see yourself","growth","将来","目標","キャリア"], a: { en: "My direction: grow into product-minded AI and front-end roles where support insight meets building. I learn continuously — certificates, demos, and shipping real things. Long term, I want to build products and automation that small businesses actually rely on.", ja: "私の方向性は、サポートの知見と開発が交わるプロダクト志向のAI・フロントエンド職へ成長することです。資格取得、デモ制作、実物のリリースを通じて学び続けています。長期的には、中小企業が本当に頼れるプロダクトと自動化を作りたいです。" } },
  { id: "japanese", g: "present", p: ["japanese site","japanese cv","rirekisho","japan site","japanese page","in japanese","日本語サイト","履歴書"], a: { en: "This site speaks English and Japanese, with a full Japanese 履歴書 — I built it for Japanese recruiters. I speak English and Hindi fluently; the Japanese here is my site's second language, and my demos all switch too.", ja: "このサイトは英語と日本語に対応し、日本語の履歴書も用意しています。日本の採用担当者向けに作りました。私は英語とヒンディー語が流暢で、日本語はこのサイトの第二言語です。デモもすべて切り替わります。" } },
  { id: "workmode", g: "present", p: ["remote","hybrid","work from home","wfh","onsite","on-site","リモート","ハイブリッド","work remotely","remotely","remote or onsite","onsite or remote","remote work","hybrid work","work mode","working mode","remote job","onsite job","work from office","work from the office","office based","remote or hybrid","hybrid or remote","working from home","working remotely","working onsite","working on site","working hybrid","is remote an option","remote an option","wfh option","coming into the office","come into the office","into the office","office every day","in office","work in office","office daily","daily office","attend office","coming to the office","come to the office","every day in office","office attendance","come to office","coming to office","go to office"], a: { en: "Right now I work on-site in Gurugram (Udyog Vihar) and I'm based in Delhi, India. For my next role I'm open to on-site or hybrid in Noida, Gurgaon or Delhi; remote is something I'm open to discussing for the right role — let's talk specifics on a call.", ja: "現在はグルグラム（Udyog Vihar）に出社勤務しており、インドのデリー在住です。次の職については、ノイダ、グルグラム、デリーでの出社またはハイブリッド勤務に対応します。リモートについては、良い職であれば相談可能です。詳しくは電話で話しましょう。" } },
  { id: "response", g: "present", act: ["whatsapp"], p: ["response time","how fast","reply","respond","返信","対応時間"], a: { en: "I reply the same day on WhatsApp and email — support work trained me that way. Interviews: I'm available now, and I can join within 15 days of an offer.", ja: "WhatsAppとメールには当日中に返信します。サポートの仕事で身についた習慣です。面接は現在対応可能で、オファーから15日以内に入社できます。" } },
  { id: "relocation", g: "present", p: ["relocate","relocation","転居","引っ越し",'relocation possible','can you relocate','転居できますか','引っ越しできますか'], a: { en: "I'm based in Delhi, India, and work across Delhi NCR — Noida, Gurgaon and Delhi are all home turf for me. My search is focused on NCR roles; for anything beyond that, let's discuss the specifics on a call.", ja: "私はインドのデリーに住み、デリーNCR全域で働けます。ノイダ、グルグラム、デリーは私の地元です。職探しはNCRに集中しています。それ以外については電話で詳しく話しましょう。" } },
  { id: "securityProjects", g: "present", p: ["security projects","phishing campaign","ransomware","soc experience","セキュリティプロジェクト"], a: { en: "My security builds: a phishing awareness campaign for a local business plus the trainer demo built from it; a ransomware simulation analysed with Wireshark and Sysinternals during my degree; and the SOC Log Triage Console demo — fictional alerts with transparent severity scoring that shows my L1 triage workflow. Honest scope: degree specialisation + Google Cybersecurity Certificate, not a specific SIEM product claim.", ja: "私のセキュリティ制作物です：地元企業向けフィッシング対策キャンペーンと、そこから作ったトレーナーデモ。学位課程でWiresharkとSysinternalsを使って分析したランサムウェア・シミュレーション。そしてSOCログトリアージ・コンソールのデモ——透明な深刻度スコアリング付きの架空アラートで、私のL1トリアージ手順を示します。正直な範囲として、学位の専門分野とGoogleサイバーセキュリティ資格に基づくもので、特定のSIEM製品の経験を主張するものではありません。" } },
  { id: "tools", g: "present", p: ["tools","tech stack","stack","software","ツール","技術スタック",'tools you use','tools do you use','which tools','your tech stack','tech stack you use','what tools','programming languages you use','coding tools','languages you code with'], a: { en: "My everyday tools: my code editor and Git/GitHub for building; WordPress for client sites; Nmap, Wireshark, Metasploit and Kali Linux for security; CRM systems from my Kochar Tech floor; Three.js for browser 3D like the runner game; and prompt-engineering workflows for AI automation. Ask about any category for depth.", ja: "私の日常ツールです：開発にはコードエディタとGit/GitHub。クライアントサイトにはWordPress。セキュリティにはNmap、Wireshark、Metasploit、Kali Linux。Kochar Techの現場で使うCRMシステム。ランナーゲームのようなブラウザ3DにはThree.js。AI自動化にはプロンプトエンジニアリングのワークフローです。カテゴリごとに詳しく聞いてください。" } },
  { id: "private", g: "present", act: ["email"], p: ["age","date of birth","dob","address","home address","family","girlfriend","religion","caste","politics","年齢","住所","家族"], a: { en: "That's outside what I can share here — I'm scripted from my verified professional facts. Email the real me directly and I'll happily answer.", ja: "それはここでお答えできる範囲外です。私は確認済みの職務上の事実に基づいて作られています。直接メールいただければ喜んでお答えします。" } },

];
var ACTS = {
  cv: function () { return { label: tr().act.cv, href: 'resume.pdf', dl: 1 }; },
  cvJa: function () { return { label: tr().act.cvJa, href: 'resume-ja.pdf', dl: 1 }; },
  whatsapp: function () { return { label: tr().act.whatsapp, href: WA }; },
  email: function () { return { label: tr().act.email, href: MAIL }; },
  github: function () { return { label: tr().act.github, href: GH }; },
  linkedin: function () { return { label: tr().act.linkedin, href: LI }; },
  hire: function () { return { label: tr().act.hire, href: 'hire-me.html' }; },
  asn: function () { return { label: tr().act.asn, href: 'https://asn-finserv-website.vercel.app' }; }
};
function actLinks(keys) {
  return (keys || []).map(function (k) {
    if (k.indexOf('demo:') === 0) return { label: tr().act.demo, href: 'https://beingcrazyasalways.github.io/' + k.slice(5) + '/' };
    return ACTS[k] ? ACTS[k]() : null;
  }).filter(Boolean);
}
/* Matcher: same algorithm as shiv.js (typo-tolerant, CJK-aware). */
function norm(s) { return String(s || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim(); }
function toks(s) { return norm(s).split(' ').filter(Boolean); }
function lev(a, b) { if (a === b) return 0; var m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 3; var d = []; for (var i = 0; i <= m; i++) d[i] = [i]; for (var j = 0; j <= n; j++) d[0][j] = j; for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); } return d[m][n]; }
function tokMatch(a, b) { if (a === b) return 1; if (a.length >= 4 && b.length >= 4 && a.charAt(0) === b.charAt(0)) { var d = lev(a, b); if (d === 1) return .85; if (d === 2 && a.length >= 6) return .6; } if (a.length >= 3 && b.indexOf(a) === 0) return .7; return 0; }
function isCJK(s) { return /[぀-ヿ一-鿿]/.test(s); }
function scoreEntry(entry, q, qt) {
  var best = 0, cjk = isCJK(q);
  entry.p.forEach(function (ph) {
    var p = norm(ph);
    if (cjk || isCJK(ph)) { var ci = q.indexOf(ph); if (ci < 0) ci = norm(q).indexOf(p); if (ci >= 0) best = Math.max(best, 2.2 + Math.min(ph.length / 12, .8) + (q.length ? 0.3 * (1 - ci / Math.max(1, q.length)) : 0)); return; }
    /* v8.5 specificity scoring (mirrors shiv.js): coverage + early-start
       bonus so "why hire you" routes to why, not the hiring-process tie. */
    var at = (' ' + q).indexOf(' ' + p);
    /* v8.5.1 (F1, mirrors shiv.js): multi-token phrases must end on a
       word boundary for the fast path — 'about you' must not fast-match
       inside 'about your …' ("tell me about your projects" → projects,
       not who). Single tokens keep prefix behaviour. */
    var endOk = true; if (at >= 0 && (toks(ph).length > 1 || p.length <= 3)) { var ec = (' ' + q).charAt(at + 1 + p.length); if (ec && /[\p{L}\p{N}]/u.test(ec)) endOk = false; }
    if (p.length >= 2 && at >= 0 && endOk) { var cov = Math.min(1, toks(ph).length / Math.max(1, qt.length)); var early = q.length ? 1 - (at / Math.max(1, q.length)) : 1; best = Math.max(best, 2 + cov * .6 + early * .3 + Math.min(p.length / 60, .2)); return; }
    var pt = toks(ph); if (!pt.length) return;
    var sum = 0; pt.forEach(function (w) { var m = 0; qt.forEach(function (x) { m = Math.max(m, tokMatch(x, w)); }); sum += m; });
    var sc = sum / pt.length; var strong = pt.some(function (w) { return qt.some(function (x) { return tokMatch(x, w) >= .85; }); }); if (!strong) sc *= .55; if (pt.length >= 3 && sum < pt.length - .34) sc *= .6; /* v8.5 near-miss guard, mirrors shiv.js */ if (sc > best) best = sc;
  });
  return best;
}
/* v8.5.1 (mirrors shiv.js): negation + multi-part handling. */
/* v8.5.3 context guards (mirror shiv.js): bare topics are implicit-self only
   when no explicit external subject is named. See guard table above the KB. */
var SELF_CTX = /\b(you|your|yours|yourself|he|his|him|himself|suryansh|shiv)\b/;
var SITE_CTX = /\b(demo|demos|site|website|portfolio|workshop|workshops|atlas|built|build|project|projects|shiv|suryansh|asn|finserv)\b/;
var JOB_CTX = /\b(job|role|roles|hiring|hire|offer|interview|ctc|salary|compensation|package|position|work)\b/;
var CODE_CTX = /\b(code|coding|programming|program|developer|development|python|java|javascript|html|css|wordpress|tech stack|technologies)\b/;
var MONEY_CTX = /\b(charge|charges|charged|rate|rates|price|cost|quote|quotation|fee|fees|budget|how much|pay|paid|payment|payments|amount)\b/;
var FREELANCE_CTX = /\b(freelance|client|clients|website|web site|project|quotation|quote)\b/;
var SALARY_CTX = /\b(salary|ctc|compensation|package|hike|appraisal)\b|\b(expected|expect|expecting)\s+(salary|pay|ctc|compensation)\b|\b(pay|expect|expecting|expected)\b[^.]*\b(role|job|monthly|month)\b|\b(expect|expecting|expected)\b[^.]*\b(salary|pay|ctc|compensation)\b|\b(salary|pay|ctc|compensation)\b[^.]*\b(expect|expecting|expected)\b|\bhow much\b[^.]*\b(expect|expecting)\b|\b\d{2,3}k\b|\b(40 000|40000|lpa|lakh|lakhs|per annum|annual|pa|in hand|take home)\b|\b(budget|afford\w*)\b[^.]*\b(ok|okay|work|works|fine|acceptable|enough)\b/; /* v8.6.4 (E6): figure-mentioning questions route to the figure-free deflection */
function cjkTopicPresent(q) {
  var found = false;
  KB.forEach(function (e) { if (e.id === 'language' || e.id === 'japanese') return; e.p.forEach(function (ph) { if (isCJK(ph) && ph.length >= 3 && q.indexOf(ph) >= 0) found = true; }); });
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
function numericSalaryFigure(q) {
 if(!numericFigure(q))return false;
 /* website/client/project amounts are freelance pricing, not job salary,
    unless a job context is also present */
 if(/\b(freelance|client|clients|website|web site|project|quotation|quote)\b/.test(q)&&!/\b(job|role|offer|offering|offered|salary|ctc|compensation|per month|monthly|a month|join|joining|position|hiring|interview)\b/.test(q))return false;
 return true;
}
function numericFreelanceFigure(q) {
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
/* v8.6.22 (W1, mirrors shiv.js): send/share/give-me + document-object
   forms. A document whose name contains a topic noun ("experience
   letter", "degree certificate", "project report") must not be
   captured by that topic intent or by the how-soon availability
   capture: the topic answer never addresses sending the document, so
   the ask is an AI-eligible fallback. Exceptions where the topic
   answer itself delivers the substance: bare/skill certificates
   (the list), references policy (recommendation letters),
   background-verification documents (workAuth), resume/cv,
   portfolio link. */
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
/* v8.6.22 (W2, mirrors shiv.js): contact-object asks (email address,
   phone/mobile/contact number) under send/give/tell-me frames ask
   for the contact card, never reply timing or the joining date.
   Comm-action forms ("send me an email", "email me") carry no
   contact object and stay response timing. */
function contactObjectAsk(q){
 if(isCJK(q))return false;
 if(/\bkeep\s+(your\s+|the\s+|his\s+)?(phone|mobile)\b/.test(q))return false; /* W3: keep-phone forms are reachability/keep-number, never a contact-object ask */
 if(/\bkeep\s+(your\s+|the\s+|his\s+)?(same\s+)?number\b/.test(q))return false; /* W3: keep-your-number likewise */
 if(/\b(open|read|check|look at|go through|see|view|browse|scan)\b[^.]*\b(email|mail|inbox|message|application|dm)\b/.test(q)&&!/\b(reply|respond|answer|send|write|forward)\b/.test(q))return false; /* V6: open/read-email frames ask about the recruiter's message, not the contact card */
 var obj=/\b(email address|e mail address|mail address|phone number|mobile number|contact number|whatsapp number|telephone number|cell number|contact details|your email|his email|your phone|his phone|your mobile|his mobile|your whatsapp|his whatsapp|your number|his number)\b/.test(q)||/\b(email|phone|mobile|whatsapp|contact) (address|number|id)\b/.test(q);
 if(!obj)return false;
 return /\b(send|give|tell|share|provide|drop|pass|forward|shoot|show|what|whats|your|his|me|us|please|need|have|get)\b/.test(q);
}
/* v8.6.22 (W3, mirrors shiv.js): keep-(phone|mobile)+number asks to
   retain the same number — neither the reachable stative (response)
   nor a joining date; it falls back to the AI layer. */
function keepNumberContext(q){
 return /\bkeep\s+(your\s+|the\s+|his\s+)?(same\s+)?(phone|mobile)\s+number\b/.test(q);
}
/* v8.6.22 (W6, mirrors shiv.js): sensitive personal asks (date of
   birth, home address, age) get the private deflection under any
   frame, matching the bare forms; "email address" and
   office-address forms are not personal. */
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
function guardScore(e, q, s) {
  var id = e.id;
  if (countFigurePresent(q)) return 0; /* v8.6.9 (J2): a count-figure question belongs to no rule intent (AI-eligible miss / guard fallback) */
  if (sendFrameFallback(q) || keepNumberContext(q)) return 0; /* v8.6.23 (X1): send-frame non-allowlisted objects are AI-eligible fallbacks */ /* v8.6.22 (W1/W3): document-object and keep-number asks are AI-eligible fallbacks, never a topic or joining answer */
  if (socialEventFallback(q)) return 0; /* v8.6.24 (Y5): social-event objects in join/stative/attend frames are AI-eligible fallbacks, never availability/interview/private */
  if (codeWritingAsk(q)) return 0; /* v8.6.25 (Z5): imperative code-writing asks are beyond-reach, never github */
  if (translateFrame(q)) return 0; /* v8.6.25 (Z5): translate frames are beyond-reach, never greeting */
  if (isCJK(q) && /(証明書|証書)/.test(q) && /送/.test(q)) return 0; /* v8.6.24 (Y1): JA certificate-send asks are AI-eligible fallbacks, never the education topic */
  if (isCJK(q) && /(大学院|専門学校|大学|卒業|高校|学校|学歴|教育|学位|成績)/.test(q) && /(書類|証明書|証書)/.test(q) && !/(身元確認|本人確認|背景確認|経歴確認)/.test(q)) return 0; /* v8.6.27 (AB1): JA education-qualifier documents (with or without a send frame) never take a topic answer; sensitiveDocRequest deflects them rule-only; bare 書類 keeps workAuth */
  if (id === 'contact' && contactObjectAsk(q)) return Math.max(s, 2.95); /* v8.6.22 (W2): contact-object asks are the contact card at trust level */
  if (id === 'private' && sensitivePersonalAsk(q)) return Math.max(s, 2.95);
  if (id === 'workAuth' && workAuthContext(q)) return Math.max(s, 2.90); /* v8.6.23 (X2): authorised/legally/eligible-to-work forms are workAuth at trust level */ /* v8.6.22 (W6): sensitive personal asks are the private deflection at trust level */
  if (id === 'workAuth' && isCJK(q) && /(身元確認|本人確認|背景確認|経歴確認)/.test(q) && /(書類|証明書|証書)/.test(q)) return Math.max(s, 2.90); /* v8.6.27 (AB1): verification-framed JA documents keep workAuth at trust level */
  if (id === 'references' && /\b(recommendation|reference) letter\b/.test(q)) return Math.max(s, 2.85); /* v8.6.22 (W1): the references policy answers recommendation-letter asks */
  /* v8.6.5 (F2): numeric-figure amounts route at trust level even when
     no salary phrase scored ("is 45000 ok" has no salary token). */
  if (id === 'salary' && numericSalaryFigure(q)) return Math.max(s, 2.45);
  if (id === 'freelanceRate' && numericFreelanceFigure(q)) return Math.max(s, 2.45);
  if (id === 'whyChange' && whyChangeContext(q)) return Math.max(s, 2.90); /* v8.6.25 (Z4) */
  if (id === 'experience' && whyChangeContext(q)) return 0; /* v8.6.25 (Z4): the Route Log never answers why */
  if (id === 'kochar' && kocharRoleContext(q)) return Math.max(s, 2.90); /* v8.6.25 (Z4) */
  if (id === 'currentSalary' && earnContext(q)) return Math.max(s, 2.90); /* v8.6.25 (Z4): earn forms are the figure-free current-package deflection */
  if (id === 'cv' && cvObjectContext(q)) return Math.max(s, 2.95); /* v8.6.25 (Z5): the CV object outranks the email/send frame */
  if (id === 'contact' && cvObjectContext(q)) return 0; /* v8.6.25 (Z5): the contact card never delivers the CV */
  if (id === 'roles' && (jobHuntingContext(q) || roleTypeContext(q))) return Math.max(s, 2.90); /* v8.6.26 (AA2) */
  if (id === 'why' && goodFitContext(q)) return Math.max(s, 2.90); /* v8.6.26 (AA2) */
  if (id === 'location' && cityFromContext(q)) return Math.max(s, 2.90); /* v8.6.26 (AA2) */
  if (id === 'pitch60' && introContext(q)) return Math.max(s, 2.90); /* v8.6.26 (AA2) */
  if (id === 'teamwork' && teamworkContext(q) && !workWithTeamTiming(q) && !workObjectTiming(q)) return Math.max(s, 2.85); /* v8.6.6 (G1-G3): teamwork owns internal-people contexts at trust level; v8.6.20 (U1-c): timing + work-action verb is situational */
  if (id === 'experience' && workHistoryContext(q) && !teamworkContext(q) && !shippedContext(q)) return Math.max(s, 2.85); /* v8.6.7 (H1): previous-employer questions are experience at trust level */
  if (id === 'projects' && shippedContext(q)) return Math.max(s, 2.85); /* v8.6.8 (I1): shipped-work questions are projects at trust level */
  if (id === 'kochar' && officeContext(q)) return Math.max(s, 2.85); /* v8.6.8 (I3): office-location questions name the Kochar office at trust level */
  if (id === 'availability' && workWithTeamTiming(q)) return Math.max(s, 2.85); /* v8.6.19 (T1-d): work-with-team timing is the joining date at trust level */
  if (id === 'availability' && whenWorkTiming(q) && !workObjectTiming(q) && !numericSalaryFigure(q) && !commTimingContext(q) && !interviewTimingContext(q)) return Math.max(s, 2.85); /* v8.6.11 (L3): when-anchored office/work timing is availability at trust level; v8.6.20 (U1): positive joining evidence required */
  if (id === 'interview' && interviewTimingContext(q)) return Math.max(s, 2.90);
  if (id === 'availability' && (joiningEvidenceContext(q) || availabilityStativeContext(q))) return Math.max(s, 2.85); /* v8.6.23 (X3): bare joining-evidence/statives are the joining answer at trust level */ /* v8.6.14 (O2 neighbour): interview/call scheduling timing at trust level */
  if (id === 'response' && commTimingContext(q) === 'response') return Math.max(s, 2.85); /* v8.6.14 (O2): how-soon communication timing is the response-time answer at trust level */
  if (id === 'response' && /\bkeep\s+(your\s+|the\s+)?(phone|mobile)\s+(?!number\b)[\w-]+\b/.test(q)) return Math.max(s, 2.85); /* v8.6.21 (V3): keep-phone/mobile + any state word is reachability (response) with or without a timing anchor */
  if (id === 'contact' && commTimingContext(q) === 'contact') return Math.max(s, 2.85); /* v8.6.14 (O2): phoning the office is the contact answer at trust level */
  if (id === 'workmode' && /\b(come|coming)\b/.test(q) && /\b(every day|daily|every morning|each day)\b/.test(q) && /\b(can|could|will|would)\b/.test(q) && !/\b(what time|do you|does he)\b/.test(q) && !whenWorkTiming(q)) return Math.max(s, 2.90); /* v8.6.14 (O1): modal come+daily is attendance capability (workmode), habitual time forms stay workstyle; v8.6.21 (V5): timing-anchor arrival is availability */
  if (id === 'workmode' && /\b(come|coming)\b/.test(q) && /\b(office|workplace)\b/.test(q) && /\b(can|could|will|would)\b/.test(q) && !/\b(start|starting|begin|beginning|join|joining)\b/.test(q) && !/\b(what time|do you|does he)\b/.test(q) && !whenWorkTiming(q)) return Math.max(s, 2.85); /* v8.6.14 (O1): modal come+office is attendance-mode (workmode), habitual time forms stay workstyle; v8.6.21 (V5): how-soon/when come-to-office is arrival timing (availability), daily forms stay workmode */
  if (id === 'workstyle' && dailyWorkTiming(q)) return Math.max(s, 2.85); /* v8.6.12 (M3): daily arrival-time is workstyle at trust level */
  if (id === 'workstyle' && recurringDayContext(q)) return Math.max(s, /\b(office|workplace)\b/.test(q) ? 2.80 : 2.90); /* v8.6.15 (P2): recurring-weekday schedule is workstyle at trust level; office-destination forms stay workmode */
  if (id === 'workstyle' && /\b(which|what)\b[^.]*\b(days|shift|shifts)\b[^.]*\bwork\b/.test(q)) return Math.max(s, 2.85); /* v8.6.12 (M1 neighbour): which-days/shift schedule questions are workstyle */
  if (id === 'projects' && /\b(what|where) (do|are) you (work|working) on\b/.test(q)) return Math.max(s, 2.85); /* v8.6.13 (N1): where-work-on asks for the work itself */ /* v8.6.12 (M1 neighbour): "what do you work on" asks for the work itself */
  if (s <= 0) return s;
  var self = SELF_CTX.test(q), job = JOB_CTX.test(q), code = CODE_CTX.test(q), cjk = isCJK(q);
  if (id === 'salary' || id === 'currentSalary' || id === 'salaryRange') {
    if (id === 'salary' && earnContext(q)) return 0; /* v8.6.25 (Z4): current-pay earn asks are currentSalary, never expected salary */
    if (FREELANCE_CTX.test(q) && MONEY_CTX.test(q) && !SALARY_CTX.test(q)) return 0;
    if (id === 'salaryRange') { if (!/\b(budget|range|salary|ctc|compensation)\b/.test(q) && !/(給与の範囲|予算内)/.test(q)) return 0; }
    else if (id === 'currentSalary') { if (!(/\b(current|present)\b/.test(q) && /\b(salary|pay|ctc|compensation)\b/.test(q)) && !/(現在の給与|現在の年収)/.test(q) && !earnContext(q)) return 0; } /* v8.6.25 (Z4): earn forms belong to currentSalary */
    else if (!SALARY_CTX.test(q) && !numericSalaryFigure(q) && !/^(salary|ctc|compensation)$/.test(q) && !cjk) return 0;
    /* v8.6.8 (I4): a k-figure that is a count ("50k lines of code") is
       never a salary question, even though SALARY_CTX matches the k-form. */
    if (id === 'salary' && /\b\d{2,3}k\b/.test(q) && !numericSalaryFigure(q)) return 0;
  /* v8.6.9 (J2): a bare figure that is not a salary figure (a count noun
     follows it) must never reach the salary deflection on phrase score,
     even when SALARY_CTX matches the figure form itself ("40000"). */
  if (id === 'salary'&&(/(\b\d{4,6}\b|\b\d{1,3}\s\d{3}\b|\b\d{2,3}k\b)/.test(q))&&!numericSalaryFigure(q)&&!/\b(salary|ctc|compensation|package|budget|offer|offering|offered|pay|per month|monthly|a month|rupees|rs|inr|lakh|lpa|per annum|annual|pa|yearly)\b/.test(q)) return 0;
    /* v8.6.4 (E6): any digit-k figure with ok/work/month context is a salary
       question — route it to the figure-free deflection at trust level. */
    if (id === 'salary' && /\b\d{2,3}k\b/.test(q) && numericSalaryFigure(q) && /\b(ok|okay|work|works|fine|month|per|salary|pay|budget|acceptable|enough|a month|sound|sounds|alright|good)\b/.test(q)) return Math.max(s, 2.3); /* v8.6.7 (H3): "how does 50k sound?" */
  }
  if (id === 'freelanceRate') {
    if (SALARY_CTX.test(q) && !FREELANCE_CTX.test(q)) return 0;
    if (/\b(earn|earned|earning|earnings)\b/.test(q) && !FREELANCE_CTX.test(q) && !/\b(asn|finserv)\b/.test(q)) return 0; /* v8.6.25 (Z4): ASN payment asks stay freelanceRate */ /* v8.6.2: earnings questions are salary territory */
    if (!MONEY_CTX.test(q) && !cjk) return 0;
  }
  if (id === 'client.asn') {
    /* v8.6.2 (ASN KB patch): money questions route to freelanceRate/salary deflection */
    if (MONEY_CTX.test(q) && /\b(charge|charges|charged|price|cost|pay|paid|payment|payments|amount|fee|fees|quote|quotation|rate)\b/.test(q)) return 0;
  }
  if (id === 'socials') {
    /* v8.6.2 (R2): bare verb "handle" must not match "handles" — social context required */
    if (!/\b(instagram|insta|social|socials|social media|connect|follow|handles|profiles|linkedin|online presence)\b/.test(q) && !/(インスタ|ソーシャル|つながる|フォロー)/.test(q)) return 0;
  }
  if (id === 'skills.web' || id === 'skills') {
    /* v8.6.5 (F2): a priced build ask ("build a website for 50000") is
       freelance pricing, not the capability list */
    if (numericFreelanceFigure(q)) return 0;
    /* v8.6.2 (F5-R): named boundary tool + build/use/work context -> toolBoundary.* */
    if (/\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb)\b/.test(q) && /\b(build|use|using|work|maintain|develop|code|write|experience|know|can you|could you|do you|have you|worked with)\b/.test(q)) return 0;
  }
  if (id === 'workmode') {
    if (recurringDayContext(q) && !/\b(office|workplace)\b/.test(q)) return 0; /* v8.6.15 (P2): recurring-weekday schedule belongs to workstyle */
    if (whenWorkTiming(q)) return 0; /* v8.6.11 (L3): when-anchored timing is availability (come-to-office forms excluded in whenWorkTiming) */
    if (dailyWorkTiming(q)) return 0; /* v8.6.12 (M3): daily arrival-time is workstyle */
    /* v8.6.2: commute/distance questions belong to commute unless a mode is named */
    if (/\b(distance|how far|commute|travel|reach)\b/.test(q) && !/\b(remote|remotely|hybrid|wfh|work from home|working from home|onsite|on-site)\b/.test(q)) return 0;
  }
  if (id === 'location') {
    var personLoc = /\b(where are you|where do you live|where is he|where is suryansh|where is shiv|your location|his location)\b/.test(q) || (self && /\b(where|based|live|lives|living|located|location|from|relocate|relocation|home|city)\b/.test(q));
    var jobLoc = job && /\b(noida|gurgaon|gurugram|delhi|ncr|location|based|office)\b/.test(q);
    var bareLoc = /^(location|where|based|relocate|relocation|noida|gurgaon|gurugram|delhi)$/.test(q);
    var jaLoc = /(勤務地|所在地|どこに住んで|住んでいます)/.test(q);
    if (!(personLoc || jobLoc || bareLoc || jaLoc)) return 0;
  }
  if (id === 'relocationBeyondNCR') {
    var enOk = /\b(relocate|relocation|move|moving|shift|job|role|work|office|outside ncr|beyond ncr)\b/.test(q);
    var jaOk = /(転居|引っ越し|仕事|勤務)/.test(q);
    if (!(enOk || jaOk)) return 0;
  }
  if (id === 'relocation') {
    if (!self && !/^(relocate|relocation|relocation possible)$/.test(q) && !/(転居|引っ越し)/.test(q)) return 0;
  }
  if (id === 'commute') {
    if (dailyWorkTiming(q)) return 0; /* v8.6.12 (M3): daily reach-time is workstyle; distance forms stay commute */
    if (officeContext(q)) return 0; /* v8.6.8 (I3): office-location questions belong to kochar (distance forms excluded in officeContext) */
    if (!/\b(commute|travel|office|distance|how far|reach|gurugram|gurgaon|noida|delhi)\b/.test(q)) return 0;
    if (/\b(distance|how far)\b/.test(q) && !/\b(office|gurugram|gurgaon|noida|delhi|you|your|he|his|suryansh|work|job)\b/.test(q)) return 0;
    if (/\b(distance|how far)\b/.test(q) && /\b(office|workplace|desk|work|job|gurugram|gurgaon|noida|delhi|you|your|he|his)\b/.test(q)) return Math.max(s, 2.85); /* v8.6.10 (K1 control): "distance to your office" is commute at trust level */
  }
  if (id === 'language') {
    if (code && /\b(code|coding|programming|program)\b/.test(q)) return 0;
    if (cjk && cjkTopicPresent(q)) return s * 0.35;
    if (!/\b(switch|version|site|website|language|japanese|english)\b/.test(q) && !/(切り替えて|日本語版|英語版|で答えて|にしてください)/.test(q)) return 0;
  }
  if (id === 'languages') {
    if (/\b(code|coding|programming|program)\b/.test(q)) return 0;
    if (!/\b(speak|spoken|languages|hindi)\b/.test(q) && !/(話せる|ヒンディー語|何語)/.test(q)) return 0;
  }
  if (id === 'japaneseAbility') {
    if (!/\b(speak|speaking|ability|jlpt|level|fluency|fluent|converse)\b/.test(q) && !/(話せ|日本語レベル|jlpt)/.test(q)) return 0;
  }
  if (id === 'japanese') {
    if (cjk && cjkTopicPresent(q) && !/(日本語サイト|履歴書|日本語版)/.test(q)) return s * 0.35;
  }
  if ((id === 'projects' || id === 'skills.web' || id === 'builds') && MONEY_CTX.test(q) && /\b(charge|charges|price|cost|quote|quotation|rate|fee|fees)\b/.test(q)) return 0;
  if (id === 'github') {
    if (/\b(code in|coding|programming languages|program in)\b/.test(q)) return 0;
    /* v8.6.8 (I4): a count-figure question ("50k lines of code") is not a code-location ask */
    if (/(\b\d{2,3}k\b|\b\d{4,6}\b)/.test(q) && /\b(lines|code|words|pages|files|commits|bugs|features)\b/.test(q) && !/\b(github|repo|repos|repository|repositories|follow|profile|profiles|online)\b/.test(q)) return 0;
    /* v8.6.3 (D5): build/code asks naming a boundary tool belong to toolBoundary.* */
    if (/\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb)\b/.test(q) && /\b(build|code|coding|develop|write|use|using|maintain|can you|could you|do you|worked with|work with)\b/.test(q)) return 0;
  }
  if (id === 'demoTech') {
    /* v8.6.3 (D5): "use Node for our backend" is a boundary question, not a demo-stack question */
    if (/\\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb)\b/.test(q) && /\b(build|use|using|backend|front end|frontend|code|develop|maintain|can you|could you|do you|worked with|work with|experience)\b/.test(q)) return 0;
  }
  if (id === 'teamwork' && workWithTeamTiming(q)) return 0; /* v8.6.19 (T1-d): work-with-team timing is joining, never the teamwork topic */
  if (id === 'teamwork' && workObjectTiming(q)) return 0; /* v8.6.20 (U1-c): timing + work-action verb (help/brief/train + colleague/teammate) is situational, never the teamwork examples */
  if (id === 'bye') {
    if (/\b(email|mail|inbox|message|application|dm|text)\b/.test(q)) return 0; /* v8.6.21 (V6): "see my email" is a message frame, never a farewell */
  }
  if (id === 'greeting') {
    if (workObjectTiming(q)) return 0; /* v8.6.20 (U1-g): timing + work object is situational, never the greeting */
    if (/\bhelp\s+(the|a|an|our|your|that|this|him|her|them|it)\b/.test(q)) return 0; /* v8.6.20 (U1-g): bare "help" owns only bare help asks (help / help me / i need help) */
    if (/\bhelp\s+with\s+(the|a|an|our|your|that|this)\b/.test(q)) return 0;
  }
  if (id === 'availability') {
    if (workObjectTiming(q)) return 0; /* v8.6.18 (S1): timing + work object is situational, never the joining date */
    if (/\b(show|open|see|view|send|share|give|tell|list|explain|describe)\b[^.]*\b(demo|demos|projects?|skills?|skill set|cv|resume|portfolio|experience|education|certifications?|certificates?|background|crm|phishing|copilot|echo|atlas|soc|seo|toolkit|trainer|planner|workflow|roi|asn|finserv|linkedin|github|instagram|references?|salary|contact details|email address|phone number|mobile number|contact number|whatsapp number|date of birth|home address|your address|your age)\b/.test(q)) return 0; /* v8.6.18 (S1) + v8.6.20 (U1) + v8.6.21 (V2): explicit demo/skills/topic asks under a timing anchor keep their topic, never the joining date; v8.6.22 (W2/W6): contact-object and sensitive-personal objects likewise */
    if (numericSalaryFigure(q)) return 0; /* v8.6.6 (G4): join/start for a bare figure is a salary offer, not a notice-period question */
    if (commTimingContext(q)) return 0; /* v8.6.14 (O2): how-soon communication timing belongs to response/contact, never the joining date */
    if (interviewTimingContext(q)) return 0; /* v8.6.14 (O2 neighbour): interview/call scheduling belongs to interview, never the joining date */
    if (dailyWorkTiming(q)) return 0; /* v8.6.14 (O1): daily-frequency arrival belongs to workstyle/workmode, never the joining date */
    if (recurringDayContext(q)) return 0; /* v8.6.15 (P2): recurring-weekday schedule belongs to workstyle, never the joining date */
    if (/\b(work from home|working from home|remote|remotely|hybrid|wfh|onsite|on-site|from home)\b/.test(q) && !/\b(start|starting|join|joining|begin|beginning)\b/.test(q)) return 0; /* v8.6.20 (U1): workmode-vocab timing asks belong to workmode, never the joining date */
    if (/\b(demo|site|website|game|product|app)\b/.test(q) && !self && !job) return 0;
  }
  if (id === 'response') {
    if (/\bhow fast\b/.test(q) && !/\b(reply|respond|response|you|your|he|his|suryansh)\b/.test(q)) return 0;
  }
  if (id.indexOf('toolBoundary.') === 0) {
    if (/\b(how to|tutorial|install|learn|documentation|docs)\b/.test(q) && !self) return 0;
  }
  /* v8.6.1 (auditor F1–F5, mirrors shiv.js): topic-ownership guards so a
     generic early token ("work", "where", "walk me through") cannot
     outrank the asked topic. */
  if (id === 'projects') {
    if (/\b(experience|work experience|work history|jobs|career)\b/.test(q) && !/\b(project|projects|demo|demos|built|portfolio|workshop|workshops|shipped|delivered|launched)\b/.test(q)) return 0;
    if (officeContext(q)) return 0; /* v8.6.9 (J1): "your work location" is kochar, not the demos pitch */
    if (/\byour work\s+(location|place|address|city|area)\b/.test(q)) return 0; /* v8.6.9 (J1): location noun after "your work" */
  }
  if (id === 'builds') {
    /* v9.0.1 (mirrors shiv.js): the generic build overview yields to a named demo, client, tool, language or topic */
    if (/\b(echo|phishing|social media planner|content planner|crm|workflow|roi|copilot|soc|seo|geo|atlas runner|runner game|game|games|asn|finserv|neeraj|seo toolkit|geo audit|seo audit|audit toolkit|log triage|support copilot|task assistant|kochar|vidyut|youth capital|website|websites)\b/.test(q)) return 0;
    if (/\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb|python|java|javascript|wordpress|three js|html|css|terraform|bicep|runbook|runbooks|cloud|pwa|incident)\b/.test(q)) return 0; /* v9.1: cloud asks belong to cloudProof/toolBoundary.cloud */
    if (/\b(how did you build|how do you build|best project|favourite project|favorite project|proudest project|walk me through|tech stack|built with)\b/.test(q)) return 0;
    if (/(フィッシング|トリアージ|アトラスランナー|タスクアシスタント|監査ツール|パイプライン|ワークフロー|キャンペーン|サポートコパイロット|見張り台|クライアント案件|金融サイト|融資サイト|ローンサイト|作り方|一番のプロジェクト|プロジェクトを説明)/.test(q)) return 0;
    var _bfig = q.match(/\b\d{1,3}\s?k\b|\b\d{1,3}\s\d{3}\b|\b\d{4,6}\b/g);
    if (_bfig && _bfig.some(function (f) { var d = f.replace(/[\s]/g, ''); return !(/^\d{4}$/.test(d) && +d >= 1900 && +d <= 2099); })) return 0; /* v9.0.1: a figure-bearing build ask is pricing/salary territory, not the overview */
    if (/\b(charge|charges|price|cost|quote|quotation|rate|fee|fees|budget|how much)\b/.test(q)) return 0; /* v9.0.1: priced build asks belong to freelanceRate */
  }
  if (id === 'cloudProof') {
    /* v9.1 (mirrors shiv.js): cloud proof yields to tutorials, boundary-tool experience asks, pricing and salary figures */
    if (/\b(how to|tutorial|install|learn|documentation|docs)\b/.test(q) && !self) return 0;
    if (/\b(docker|kubernetes|database|mysql|mongodb)\b/.test(q)) return 0; /* toolBoundary.cloud owns still-unproven tools */
    if (/\bexperience\b/.test(q) && /\b(aws|azure|cloud)\b/.test(q)) return 0; /* experience framing belongs to toolBoundary.cloud (updated answer) */
    if (/\b(charge|charges|price|cost|quote|quotation|rate|fee|fees|budget|how much)\b/.test(q)) return 0;
    if (numericSalaryFigure(q)) return 0;
  }
  if (id === 'experience') {
    if (workAuthContext(q)) return 0; /* v8.6.23 (X2): work-authorisation asks belong to workAuth, never the Route Log */
    if (/\b(remote|remotely|onsite|on-site|hybrid|wfh|work from home|work from office|work from the office|from the office|working from home|working remotely|working onsite|working hybrid|from home|into the office|office every day|in office|come to office|daily office)\b/.test(q) && !/\b(experience|history|years|worked|jobs)\b/.test(q)) return 0;
    /* v8.6.3 (D4): schedule questions (weekends/shifts/hours) belong to workstyle */
    if (/\b(weekend|weekends|saturdays?|sundays?|mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|weekdays|shift|shifts|night shift|rotational|overtime|working hours|work hours|five day|six day|5 day|6 day|which days|what days|days do you work|days you work)\b/.test(q) && !/\b(experience|history|years|worked|jobs)\b/.test(q)) return 0; /* v8.6.15 (P2-b): all recurring day names belong to workstyle */
    if (/\bwhat (do|are) you (work|working) on\b/.test(q)) return 0; /* v8.6.12 (M1 neighbour): current-work questions belong to projects */
    if (/\b(react|next js|nextjs|node|angular|vue|elementor|woocommerce|shopify|siem|wazuh|splunk|aws|azure|docker|kubernetes|database|mysql|mongodb)\b/.test(q) && /\b(work with|know|use|using|experience|can you|could you|do you|worked with|build|develop|maintain|code|write)\b/.test(q)) return 0;
    /* v8.6.4 (E6): figure/budget questions and bare demo follow-ups are not experience */
    if (/\b\d{2,3}k\b|\b(lpa|lakh|lakhs|per annum|budget)\b/.test(q) && !/\b(experience|history|years|worked|jobs)\b/.test(q)) return 0;
    /* v8.6.6 (G1-G3): comprehensive teamwork ownership — other-people/
       teammate/coworker/alongside and past-tense behavioural contexts belong
       to teamwork; "worked" no longer exempts team-context questions (only
       explicit history/years/jobs/career/employment asks keep experience) */
    if (teamworkContext(q) && !/\b(history|years|jobs|career|employment)\b/.test(q)) return 0;
    if (shippedContext(q) && !/\b(history|years|jobs|career|employment|experience)\b/.test(q)) return 0; /* v8.6.8 (I1): shipped-work questions belong to projects */
    if (officeContext(q) && !workHistoryContext(q)) return 0; /* v8.6.9 (J1): office/work-location questions belong to kochar */
    if (/\b(when|how soon|how early)\b[^.]*\b(go to work|start|join|begin)\b/.test(q) && !/\b(experience|history|years|worked|jobs)\b/.test(q)) return 0; /* v8.6.10 (K4 neighbour): when-can-you-go-to-work is availability */
    if (whenWorkTiming(q) && !/\b(experience|history|years|worked|jobs)\b/.test(q)) return 0; /* v8.6.11 (L3): when-anchored office/work timing is availability, not the Route Log */
    if (dailyWorkTiming(q) && !/\b(experience|history|years|worked|jobs)\b/.test(q)) return 0; /* v8.6.12 (M3): daily arrival-time is workstyle, not the Route Log */
    if ((numericSalaryFigure(q) || numericFreelanceFigure(q)) && !/\b(experience|history|years|worked|jobs)\b/.test(q)) return 0;
    if (countFigurePresent(q) && !/\b(experience|history|years|worked|jobs|career)\b/.test(q)) return 0; /* v8.6.9 (J2): a count-figure question ("48000 visitors") is not experience */
    if (/\b(demo|demos)\b/.test(q) && !/\b(experience|history|years|worked|jobs)\b/.test(q)) return 0;
  }
  if (id === 'location') {
    if (/\b(graduate|graduated|graduation|college|university|degree|study|studied|school|alma mater|bachelor|bachelors|educated|institution|schooling|complete your|completed your|degree from|btech|b tech|earn|earned|qualification|engineering|studies|bachelor of engineering)\b/.test(q)) return 0; /* v8.6.4 (E4): engineering/studies context */
  }
  if (id === 'location') {
    /* v8.6.3 (D5): follow/code/online contexts belong to socials/github, not location */
    if (/\b(follow|code|github|repos|repositories|online|social|socials|instagram|linkedin|connect|profiles)\b/.test(q) && !/\b(live|lives|living|based|relocate|relocation|located|from|noida|gurgaon|gurugram|delhi)\b/.test(q)) return 0;
  }
  if (id === 'location') {
    /* v8.6.7 (H1): previous-employer contexts belong to experience, not the home-base answer */
    if (workHistoryContext(q)) return 0;
  }
  if (id === 'location') {
    /* v8.6.8 (I3): office/workplace location belongs to kochar, not the home-base answer */
    if (officeContext(q)) return 0;
    if (whenWorkTiming(q)) return 0; /* v8.6.11 (L3): when-anchored timing is availability */
    if (dailyWorkTiming(q)) return 0; /* v8.6.12 (M3): daily arrival-time is workstyle */
  }
  if (id === 'kochar') {
    if (whenWorkTiming(q)) return 0; /* v8.6.11 (L3): when-anchored office/work timing is availability, never the current-job description */
    if (dailyWorkTiming(q)) return 0; /* v8.6.12 (M3): daily arrival-time is workstyle, never the current-job description */
    /* v8.6.7 (H1): "before Kochar / previous employer" framings belong to experience */
    if (workHistoryContext(q) && /\b(before|previous|previously|earlier|former|past|last)\b/.test(q)) return 0;
    /* v8.6.10 (K1 control): distance/how-far office questions belong to commute, not the office answer */
    if (/\b(distance|how far|commute)\b/.test(q) && /\b(office|workplace|desk|work location|job location|gurugram|gurgaon|noida|delhi)\b/.test(q)) return 0;
    if (/\bwork(ing)? on\b/.test(q)) return 0; /* v8.6.13 (N1): work-on questions belong to projects */
    if (teamworkContext(q)) return 0; /* v8.6.13 (N1): work-with-people questions belong to teamwork */
    if (/\b(from home|remotely|remote|hybrid|wfh|work from home|working from home)\b/.test(q) && !/\b(office|workplace|kochar|gurugram|gurgaon)\b/.test(q)) return 0; /* v8.6.13 (N1): remote/home mode questions belong to workmode */
  }
  if (id === 'who') {
    /* v8.6.3 (D7): JA client questions belong to client.asn, not self-introduction */
    if (/クライアント/.test(q)) return 0;
  }
  if (id === 'projectWalkthrough') {
    if (workObjectTiming(q)) return 0; /* v8.6.20 (U1-f): walk-through yields under a timing anchor + work topic (client issue), never the ECHO pitch */
    if (/\b(background|journey|career path|history|story|yourself|about you|briefly|got here|professional journey|career so far|professionally|how you got|your path|path so far|experience|employment|work history|job history|career|your work|your job)\b/.test(q) && !/\b(project|projects|demo|demos|echo|built|app|capstone)\b/.test(q)) return 0;
  }
  if (id === 'tour') {
    if (/\b(background|journey|career path|got here|professional journey|career so far|professionally|how you got|history|experience|employment|work history|job history|career|story|through your|walk me through)\b/.test(q)) return 0;
  }
  if (id === 'strengths') {
    /* v8.6.4 (E1): "good at X" must not hijack topic X — strengths yields
       when a specific named topic is being asked about. */
    if (teamworkContext(q) || /\b(teamwork|team player|team|colleagues?|collaborat\w*|get along|working with others|working with colleagues|working with people|working with difficult|work well with|working in a team|conflict|pressure|stress|difficult customer|difficult people|difficult colleagues|seo|security|cybersecurity|support|sales|marketing|coding|programming|python|javascript|design|communication|leadership|public speaking|debate|debating)\b/.test(q)) return 0;
  }
  if (id === 'personality') {
    /* v8.6.6 (G1/G5): teamwork-context and pressure/stress/deadline questions
       belong to teamwork, not the working-manner answer ("how do you work
       with other people / under pressure"); bare "how do you work" stays */
    if (teamworkContext(q)) return 0;
    if (/\b(pressure|stress|deadline|deadlines|workload|under pressure|tight deadlines)\b/.test(q)) return 0;
  }
  if (id === 'projects') {
    /* v8.6.5 (F2): a website/project amount is freelance pricing */
    if (numericFreelanceFigure(q)) return 0;
  }
  if (id === 'contact') {
    /* v8.6.12 (M3): reach/arrive + office/work is timing (availability joining / workstyle daily), never the contact card */
    if (/\b(reach|arrive)\b/.test(q) && /\b(office|work|workplace)\b/.test(q)) return 0;
    if (/\b(reach|arrive)\b/.test(q) && /\bhere\b/.test(q) && (whenWorkTiming(q) || dailyWorkTiming(q))) return 0; /* v8.6.13 (N3): reach+here under a when-anchor is joining timing, never the contact card */
    if (whenWorkTiming(q) || dailyWorkTiming(q)) return 0;
    /* v8.6.4 (E5): customer-call scenario context is AI territory, not the contact card */
    if (/\b(customer|client|user|stakeholder|caller|visitor)\b/.test(q) && /\b(delay|delayed|unhappy|angry|furious|upset|dissatisfied|frustrated|complaint|problem|issue|ticket|incident|explain|handle|deal|respond|calm|apologise|apologize)\b/.test(q)) return 0;
    /* v8.6.21 (V6): open/read/check-email frames ask about the recruiter's
       message, not for the contact card; reply/answer/send forms keep
       response timing, bare email/contact asks keep the card. */
    if (/\b(open|read|check|look at|go through|see|view|browse|scan)\b[^.]*\b(email|mail|inbox|message|application|dm)\b/.test(q) && !/\b(reply|respond|answer|send|write|forward)\b/.test(q)) return 0;
    if (/\bkeep\s+(your\s+|the\s+)?(phone|mobile)\s+(?!number\b)[\w-]+\b/.test(q)) return 0; /* v8.6.21 (V3): keep-phone reachability belongs to response */
  }
  return s;
}
function isExternalGeneral(q) {
  if (isCJK(q)) return false;
  if (countFigurePresent(q)) return true; /* v8.6.11 (L4): count-figure questions stay rule-only guard fallbacks even when a salary noun sits in the span */
  var self = SELF_CTX.test(q), site = SITE_CTX.test(q);
  if (/\b(capital of|population of|president of|prime minister of|weather in|how many people live|tallest|longest river|largest country|how far is|how fast is)\b/.test(q) && !self && !site && !/\b(office|workplace|kochar|gurugram|gurgaon|noida)\b/.test(q)) return true; /* v8.6.8 (I3): office-distance questions are commute, not GK */
  if (/\b(where is|where are|where was|where were)\b/.test(q) && !/\b(where is he|where is suryansh|where is shiv|where are you|where is your|where is his)\b/.test(q) && !(/\b(where were you|where did you)\b/.test(q) && /\b(educated|study|studied|school|college|university|degree|bachelor|graduate|learn|institution|earn|earned|btech|b tech|qualification|engineering|studies)\b/.test(q)) && !workHistoryContext(q) && !officeContext(q) && !/\b(kochar|vidyut|youth capital|asn|finserv)\b/.test(q)) return true; /* v8.6.4 (E4) + v8.6.7 (H1) + v8.6.8 (I3): work-history, office and named-employer where-questions are profile questions */
  if (/\b(who is|who was|who were)\b/.test(q) && !/\b(who is he|who is suryansh|who is shiv|who is rudra|who is neeraj|who is asn)\b/.test(q) && !/\b(asn|finserv|neeraj|client|sonia|srivastava)\b/.test(q)) return true; /* v8.6.3 (D7): ASN/client who-questions are profile questions */
  if (/\b(when was|when did)\b/.test(q) && !self && !site) return true;
  if (/^(what is|what are|whats|define|explain|meaning of|how does|how do|how to use|how to install|how to learn)\b/.test(q)) {
    if (self || site) return false;
    if (/\b(echo|atlas runner|soc demo|seo toolkit|phishing trainer|social media planner|crm pipeline|workflow builder|roi planner|support copilot|notice period|salary|degree|education|skills|projects|experience|background|availability)\b/.test(q)) return false;
    if (numericSalaryFigure(q) || (/\b\d{2,3}k\b/.test(q) && /\b(sound|sounds|ok|okay|work|works|fine|acceptable|good|enough)\b/.test(q))) return false; /* v8.6.7 (H3): bare-figure offers ("how does 48000 sound?") route to the salary guard, not the GK deflection */
    return true;
  }
  var tm = q.match(/^(?:tell me about|about)\s+(.+)$/);
  if (tm && !self && !site) {
    if (/\b(kochar|vidyut|youth capital|rudra|echo|atlas|soc|seo|phishing|social|crm|workflow|roi|copilot|demo|project|projects|skills|experience|education|work|working|worked|team|teams|teamwork|colleagues?|teammates?|team mates?|coworkers?|co workers?|others|other people|people|collaborat\w*|alongside|background|journey|him|he|you|your|his|suryansh|shiv|asn|finserv|neeraj|client)\b/.test(tm[1]) || teamworkContext(tm[1]) || workHistoryContext(tm[1])) return false; /* v8.6.7 (H2): gerund team framings ("working with a team") are profile questions, not GK */
    return true;
  }
  return false;
}
function scoreAllRaw(q) { var qt = toks(q); return KB.map(function (e) { return { e: e, s: guardScore(e, q, scoreEntry(e, q, qt)) }; }).sort(function (a, b) { return b.s - a.s; }); }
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
function multiPart(raw, mainId) {
  var q = norm(raw); var segs = q.split(/\s+and\s+|\?+|と|、|・/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length >= 3; });
  if (segs.length < 2) return [];
  var out = [], seen = {}; seen[mainId] = 1;
  segs.forEach(function (seg) { var sc = scoreAll(seg); if (sc.length && (sc[0].s >= 1.5 || sc[0].s >= 0.99) && !seen[sc[0].e.id]) { seen[sc[0].e.id] = 1; out.push({ id: sc[0].e.id, entry: sc[0].e, q: seg }); } });
  return out.slice(0, 2);
}
/* v8.5.3 clean matcher API (mirrors shiv.js): matchShivIntent(raw) ->
   {intent, confidence 0..1, score, source:'rule'|'fallback', entry?, also?, suggestions?}.
   Trust rule answers at score>=1.5; let AI decide below that. matchIntent = legacy shape. */
/* v8.6.21 (V2): sensitive-document requests (PAN/ID/bank details...)
   get the private rule deflection — a guard fallback with no
   suggestions, so the rule layer answers honestly and nothing
   private is ever shared or sent to the AI layer as a rule answer. */
function sensitiveDocRequest(q) {
  if (isCJK(q)) {
    if (/(身元確認|本人確認|背景確認|経歴確認)/.test(q)) return false; /* verification-framed JA documents keep workAuth */
    return /(大学院|専門学校|大学|卒業|高校|学校|学歴|教育|学位|成績)/.test(q) && /(書類|証明書|証書)/.test(q); /* v8.6.27 (AB1): JA education-document requests are sensitive documents — rule-only deflection, never a topic answer or the AI layer; bare 書類 keeps workAuth */
  }
  var noun = /\b(pan card|pan number|aadhaar|aadhar|id proof|id card|identity proof|identity card|bank details|bank account|account number|account details|ifsc|passport|voter id|driving licence|driving license|personal details|salary slip|payslip|pay slip|address proof|bank statement|birth certificate)\b/.test(q) || /\b(your|his)\s+(pan|id)\b/.test(q) || /\b(send|share|give|show|provide|upload|attach)\b[^.]*\b(pan|id)\b/.test(q); /* v8.6.22 (W1 neighbour): address-proof/bank-statement/birth-certificate requests are sensitive documents too */
  if (!noun) return false;
  return /\b(send|share|give|show|provide|upload|attach|what|your|his|me|us|copy|number|details|have|need|require|required|please)\b/.test(q) || q.split(' ').length <= 4;
}
function matchShivIntent(raw) {
  var eff = effectiveQuery(raw);
  var q = norm(eff), qt = toks(eff);
  if (!q) return { intent: 'fallback', confidence: 0, score: 0, source: 'fallback', suggestions: [] };
  if (isExternalGeneral(q)) return { intent: 'fallback', confidence: 0, score: 0, source: 'fallback', suggestions: [] };
  if (sensitiveDocRequest(q)) return { intent: 'fallback', confidence: 0, score: 0, source: 'fallback', suggestions: [], sensitive: true }; /* v8.6.21 (V2) + v8.6.26: sensitive-document requests stay rule-only (never sent to the AI layer) */
  if (/\b(write|compose|create|sing|recite)\b[^.]*\b(poem|poetry|story|song|joke|essay|haiku|rap|rhyme|tale|shayari)\b/.test(q) || /\b(tell me a joke|a poem|a story|a song)\b/.test(q)) return { intent: 'fallback', confidence: 0, score: 0, source: 'fallback', suggestions: [] };
  if (/\b(draw|paint|sketch)\b[^.]*\b(picture|image|cat|dog|portrait|drawing)\b/.test(q)) return { intent: 'fallback', confidence: 0, score: 0, source: 'fallback', suggestions: [] };
  var scored = scoreAll(q);
  if (scored.length && scored[0].s >= 0.66) {
    var mainE = scored[0].e, mainS = scored[0].s, alsoList = multiPart(eff, mainE.id);
    /* v8.6.2 (R1, mirrors shiv.js): first-asked topic is the main answer */
    if (alsoList.length) {
      var segs0 = norm(eff).split(/\s+and\s+|\?+|と|、|・/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length >= 3; });
      if (segs0.length >= 2) {
        var fs = scoreAll(segs0[0]);
        if (fs.length && fs[0].s >= 1.5 && fs[0].e.id !== mainE.id && fs[0].e.id !== 'greeting' && fs[0].e.id !== 'thanks' && fs[0].e.id !== 'bye') {
          mainE = fs[0].e; mainS = fs[0].s; alsoList = multiPart(eff, mainE.id);
        }
      }
    }
    return { intent: mainE.id, confidence: Math.min(1, mainS / 3), score: mainS, source: 'rule', entry: mainE, suggestions: scored.slice(1, 4), also: alsoList };
  }
  return { intent: 'fallback', confidence: scored.length ? Math.min(1, scored[0].s / 3) : 0, score: scored.length ? scored[0].s : 0, source: 'fallback', suggestions: scored.slice(0, 3) };
}
function matchIntent(raw) {
  var m = matchShivIntent(raw);
  if (!m || m.intent === 'fallback') return { id: 'fallback', score: m ? m.score : 0, suggestions: m ? (m.suggestions || []) : [], sensitive: !!(m && m.sensitive) }; /* v8.6.26: sensitive fallbacks stay rule-only in the UI chain */
  var out = { id: m.intent, score: m.score };
  if (m.entry) out.entry = m.entry;
  if (m.also) out.also = m.also;
  if (m.suggestions) out.suggestions = m.suggestions;
  return out;
}
function gestureFor(id, g) {
  if (mq.matches) return; /* reduced motion: text-only, sprite stays static */
  engine.setState('think');
  setTimeout(function () {
    engine.setState(g || 'present');
    setTimeout(function () { engine.setState('idle'); }, 1800);
  }, 500);
}
function askShiv(text, opts) {
  text = String(text || '').trim().slice(0, 300); if (!text) return;
  if (isCJK(text)) lang = 'ja'; /* answer Japanese questions in Japanese */
  var _mid = (opts && opts.mid) || newMid();
  clearPending(); setPending(_mid, text); /* kill-mid-send: pending recorded BEFORE the request resolves */
  if (!(opts && opts.skipUserEcho)) add(text, 'me', { mid: _mid });
  var m = matchIntent(text);
  var typing = add(tr().thinking, 'bot', { noPersist: true });
  setTimeout(function () {
    var bubble;
    /* v8.6.2 (R2, trust threshold, mirrors shiv.js): sub-1.5 non-fallback
       matches are low-confidence guesses — they route to AI as misses, and
       if AI returns nothing the honest fallback shows. Zero-suggestion
       guard fallbacks stay rule-only. */
    if (!m || m.id === 'fallback' || (m.score || 0) < 1.5) {
      var isGuardFallback = !!(m && m.sensitive); /* v8.6.26 chain: only sensitive-document fallbacks stay rule-only; every other unexpected question goes to the Gemini proxy, beyond-reach only on proxy failure */
      if (m && !isGuardFallback && window.ShivAI && ShivAI.enabled()) {
        ShivAI.ask(text, lang).then(function (aiText) {
          typing.remove();
          if (aiText) {
            clearPending();
            bubble = add(aiText, 'bot');
            addLinks(bubble, actLinks(['email', 'whatsapp']));
            var sugAi = (m.suggestions || []).filter(function (s) { return s.s >= 0.25; }).slice(0, 3);
            if (sugAi.length) addChips(bubble, sugAi.map(function (s) { return { label: s.e.p[0], q: s.e.p[0] }; }));
            gestureFor('fallback', 'present');
          } else {
            renderRuleFallback();
          }
        });
        return;
      }
      typing.remove();
      renderRuleFallback();
      return;
    }
    typing.remove();
    function renderRuleFallback() {
      clearPending();
      bubble = add(tr().fallback, 'bot');
      addLinks(bubble, actLinks(['email', 'whatsapp']));
      /* v8.5.1: name the 3 closest topics as tappable suggestions */
      var sug = (m && m.suggestions || []).filter(function (s) { return s.s >= 0.25; }).slice(0, 3);
      if (sug.length) addChips(bubble, sug.map(function (s) { return { label: s.e.p[0], q: s.e.p[0] }; }));
      else addChips(bubble, tr().chips);
      gestureFor('fallback', 'think');
    }
    clearPending();
    if (m.id === 'language') lang = (lang === 'ja' ? 'en' : 'ja');
    /* Rule answers are NOT noted into AI history (see shiv.js note);
       ShivAI.ask() notes AI exchanges itself. */
    bubble = add(m.entry.a[lang] || m.entry.a.en, 'bot');
    addLinks(bubble, actLinks(m.entry.act));
    if (m.also && m.also.length) addChips(bubble, m.also.map(function (a) { return { label: a.entry.p[0], q: a.entry.p[0] }; }));
    gestureFor(m.id, m.entry.g);
  }, mq.matches ? 60 : 450);
}
document.getElementById('askForm').addEventListener('submit', function (ev) {
  ev.preventDefault();
  var q = document.getElementById('q');
  var text = q.value.trim().slice(0, 300); if (!text) return;
  q.value = ''; clearDraft();
  askShiv(text);
});

/* ================= Chat persistence (Real-Life fix, 19 Dec 2026) =================
   Mirrors shiv.js: draft autosave/restore, conversation persistence,
   kill-mid-send reconciliation, duplicate-render guard. Class-based UI on
   existing tokens: .shiv-draft-note, .shiv-resend-chip,
   .shiv-restored-divider, .shiv-newchat-chip. Storage failures degrade
   silently to pre-fix behaviour. */
var CK = 'shiv-chat-v1:app:';
var _midSeq = 0;
function newMid() { return 'm' + Date.now().toString(36) + '-' + (++_midSeq) + '-' + Math.floor(Math.random() * 1e6).toString(36); }
function cstore(k, v) { try { if (v === undefined) { var s = localStorage.getItem(CK + k); return s ? JSON.parse(s) : null; } if (v === null) { localStorage.removeItem(CK + k); return null; } localStorage.setItem(CK + k, JSON.stringify(v)); return v; } catch (e) { return null; } }
var chatHist = [];
function recordMsg(rec) {
  for (var i = 0; i < chatHist.length; i++) { if (chatHist[i].id === rec.id) return; }
  chatHist.push(rec);
  if (chatHist.length > 50) chatHist = chatHist.slice(chatHist.length - 50);
  cstore('history', { v: 1, msgs: chatHist });
}
function clearPending() { cstore('pending', null); var r = msgs.querySelector('.shiv-resend-row'); if (r) r.remove(); }
function setPending(mid, q) { cstore('pending', { v: 1, id: mid, q: q, ts: Date.now() }); }
var qInput = document.getElementById('q');
var draftNote = document.createElement('div'); draftNote.className = 'shiv-draft-note'; draftNote.hidden = true; draftNote.setAttribute('role', 'status');
msgs.parentElement.insertBefore(draftNote, document.getElementById('askForm'));
function clearDraft() { cstore('draft', null); draftNote.hidden = true; }
var _draftTimer = null;
function saveDraft() { cstore('draft', { v: 1, text: qInput.value, ts: Date.now() }); }
qInput.addEventListener('input', function () { if (!draftNote.hidden && qInput.value) draftNote.hidden = true; if (_draftTimer) clearTimeout(_draftTimer); _draftTimer = setTimeout(saveDraft, 250); });
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') saveDraft(); });
window.addEventListener('pagehide', saveDraft);
var chatTools = document.createElement('div'); chatTools.className = 'shiv-chat-tools';
var newChatBtn = document.createElement('button'); newChatBtn.type = 'button'; newChatBtn.className = 'shiv-newchat-chip';
newChatBtn.addEventListener('click', function () {
  cstore('history', null); cstore('pending', null); clearDraft(); chatHist = []; qInput.value = '';
  msgs.textContent = '';
  add(tr().greet, 'bot', { noPersist: true });
  qInput.focus();
});
chatTools.appendChild(newChatBtn);
msgs.parentElement.insertBefore(chatTools, document.getElementById('askForm'));
function syncPersistText() {
  draftNote.textContent = tr().draftRestored; newChatBtn.textContent = tr().newChat;
  var rb = msgs.querySelector('.shiv-resend-btn'); if (rb) rb.textContent = tr().resendBtn;
  var rt = msgs.querySelector('.shiv-resend-text'); if (rt) rt.textContent = tr().resendAsk;
  var dv = msgs.querySelector('.shiv-restored-divider'); if (dv) dv.textContent = tr().restoredDivider;
}
function restoreChat() {
  var saved = cstore('history');
  var savedMsgs = (saved && saved.v === 1 && Array.isArray(saved.msgs)) ? saved.msgs : [];
  if (savedMsgs.length) {
    var greetEl = msgs.querySelector('.m.bot'); if (greetEl) greetEl.remove(); /* greetings only on true first visit */
    var dv = document.createElement('div'); dv.className = 'shiv-restored-divider'; dv.setAttribute('role', 'status'); dv.textContent = tr().restoredDivider; msgs.appendChild(dv);
    savedMsgs.forEach(function (rec) {
      if (!rec || !rec.id || !rec.text) return;
      add(rec.text, rec.who === 'me' ? 'me' : 'bot', { mid: rec.id, ts: rec.ts });
    });
  }
  var draft = cstore('draft');
  if (draft && draft.text) { qInput.value = draft.text; draftNote.hidden = false; }
  var pend = cstore('pending');
  if (pend && pend.id && pend.q) {
    var answered = false, seenQ = false;
    for (var i = 0; i < chatHist.length; i++) { if (chatHist[i].id === pend.id) seenQ = true; else if (seenQ && chatHist[i].who === 'bot') { answered = true; break; } }
    if (answered) { cstore('pending', null); }
    else {
      if (!seenQ) add(pend.q, 'me', { mid: pend.id, ts: pend.ts });
      var row = document.createElement('div'); row.className = 'shiv-resend-row';
      var rt = document.createElement('span'); rt.className = 'shiv-resend-text'; rt.textContent = tr().resendAsk;
      var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'shiv-resend-chip shiv-resend-btn'; rb.textContent = tr().resendBtn;
      rb.addEventListener('click', function () { row.remove(); askShiv(pend.q, { skipUserEcho: true, mid: pend.id }); });
      row.appendChild(rt); row.appendChild(rb); msgs.appendChild(row); msgs.scrollTop = msgs.scrollHeight;
    }
  }
  syncPersistText();
}
restoreChat();

/* Localise the opening line + input hint when JA is active. */
if (lang === 'ja') {
  var first = msgs.querySelector('.m.bot'); if (first && !chatHist.length) first.textContent = T.ja.greet;
  var qEl = document.getElementById('q'); if (qEl) qEl.placeholder = 'プロジェクト、スキル、職務経験について聞いてください…';
}
if (window.ShivAI) ShivAI.attachNote(msgs.parentElement, lang); /* AI honesty note (only renders when AI_ENABLED) */
/* Test hooks (no user data exposed) */
window.ShivAppBrain = { matchIntent: matchIntent, matchShivIntent: matchShivIntent, ask: askShiv, getLang: function () { return lang; }, setLang: function (l) { if (l === 'ja' || l === 'en') lang = l; } };
