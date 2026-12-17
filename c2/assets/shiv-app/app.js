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
function add(text, who) { var d = document.createElement('div'); d.className = 'm ' + who; d.textContent = text; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; requestAnimationFrame(function () { msgs.scrollTop = msgs.scrollHeight; }); return d; }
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
    fallback: "That's outside what I can answer from Suryansh's profile. Ask me about his projects, skills, experience, education or availability — or reach the real Suryansh directly:",
    thinking: 'Shiv is thinking…',
    chips: [{ label: 'Who are you?', q: 'who are you' }, { label: 'Show me projects', q: 'show me projects' }, { label: 'Are you available to hire?', q: 'are you available to hire' }, { label: 'Download CV', q: 'download cv' }],
    act: { cv: 'Download CV', cvJa: 'Japanese CV （履歴書）', whatsapp: 'WhatsApp', email: 'Email', github: 'GitHub', linkedin: 'LinkedIn', demo: 'Open demo', hire: 'Hiring page' }
  },
  ja: {
    greet: 'こんにちは！スーリヤンシュです——シヴ、私のバーチャルな分身です。仕事について何でも聞いてください！',
    fallback: 'その質問はスーリヤンシュのプロフィールからはお答えできません。プロジェクト、スキル、職務経験、学歴、入社可能時期について聞いてください。または、スーリヤンシュ本人へ直接ご連絡ください：',
    thinking: 'シヴが考えています…',
    chips: [{ label: 'あなたは誰ですか', q: 'あなたは誰ですか' }, { label: 'プロジェクトを見せて', q: 'プロジェクトを見せて' }, { label: '採用できますか', q: 'いつ入社できますか' }, { label: '履歴書をダウンロード', q: '履歴書を送って' }],
    act: { cv: 'CVをダウンロード', cvJa: '履歴書（日本語）', whatsapp: 'WhatsApp', email: 'メール', github: 'GitHub', linkedin: 'LinkedIn', demo: 'デモを開く', hire: '採用ページ' }
  }
};
function tr() { return T[lang] || T.en; }
/* KB: p = phrases, a = {en, ja}, g = engine gesture, act = action keys */
var KB = [
  { id: 'greeting', g: 'wave', p: ['hi', 'hello', 'hey', 'hey there', 'hello there', 'hii', 'namaste', 'good morning', 'good afternoon', 'good evening', 'yo', 'sup', 'whats up', 'greetings', 'help', 'what can i ask', 'こんにちは', 'やあ', 'おはよう', 'こんばんは', 'やっほー', 'もしもし'], a: { en: "Hi! I'm Suryansh — Shiv, my virtual self. Ask me about my projects, skills, experience or availability.", ja: 'こんにちは！スーリヤンシュ——シヴ、私のバーチャルな分身です。プロジェクト、スキル、職務経験、入社可能時期について聞いてください。' } },
  { id: 'who', g: 'wave', act: ['cv', 'whatsapp'], p: ['who is suryansh', 'who are you', 'who is he', 'about you', 'tell me about suryansh', 'introduce', 'profile', 'スーリヤンシュとは', '自己紹介', 'どんな人', '誰ですか', 'あなたは誰', '名前は'], a: { en: "I'm Suryansh Thakur, a Delhi NCR-based technologist working where front-end development, AI automation, SEO/GEO and cybersecurity meet. By day I work as a Tech Support Executive at Kochar Tech in Gurugram (60%+ conversion in my first month, 100% CSAT); I also build WordPress websites as a self-employed developer. I hold a B.Tech in Computer Science (Cyber Security) from Lovely Professional University, 2026, CGPA 7.67/10.", ja: '私はスーリヤンシュ・タークル、デリーNCRを拠点にフロントエンド開発、AI自動化、SEO/GEO、サイバーセキュリティの交わる領域で活動するテクノロジストです。日中はグルグラムのKochar Techでテクニカルサポート担当として働き（初月コンバージョン率60%以上、CSAT 100%）、自営でWordPressサイトも制作しています。Lovely Professional Universityでコンピュータサイエンス（サイバーセキュリティ）の学士号を2026年に取得し、CGPAは7.67/10です。' } },
  { id: 'pitch60', g: 'wave', act: ['cv', 'whatsapp'], p: ['tell me about yourself', 'introduce yourself', 'your introduction', '60 second', 'elevator pitch', '自己紹介してください', 'あなたのことを教えて'], a: { en: "I'm Suryansh Thakur — a Delhi NCR technologist who builds proof. B.Tech in Cyber Security from LPU (2026, CGPA 7.67), Tech Support Executive at Kochar Tech with 60%+ conversion and 100% CSAT, and a self-employed WordPress/web developer. I've shipped ten live demos spanning AI automation, SEO/GEO, CRM, support tooling and a SOC triage console — every one runs in your browser.", ja: '私はスーリヤンシュ・タークル、デリーNCRのテクノロジストです。LPUでサイバーセキュリティの学士号（2026年、CGPA 7.67）を取得し、Kochar Techでテクニカルサポート担当としてコンバージョン率60%以上・CSAT 100%を達成。自営でWordPress／ウェブ開発も行い、AI自動化、SEO/GEO、CRM、サポートツール、SOCトリアージコンソールなど10のライブデモを公開しています。すべてブラウザで動作します。' } },
  { id: 'projects', g: 'present', act: ['github'], p: ['projects', 'your projects', 'what have you built', 'show me projects', 'portfolio work', 'what has he built', 'built', 'demos', 'best work', 'your work', 'プロジェクト', 'プロジェクトを見せて', 'プロジェクトを教えて', '作品', 'デモを見せて', '制作物'], a: { en: "I built ten live, working demos — every one runs in your browser with sample data: ECHO AI (task assistant), SEO+GEO Audit Toolkit, Phishing Awareness Trainer, Social Media Content Planner, CRM Sales Pipeline, AI Workflow Builder, Campaign ROI Planner, AI Support Copilot, the SOC Log Triage Console and Atlas Runner, a playable endless-runner game. Ask about any by name.", ja: '10の実際に動作するデモがあります。すべてブラウザ内でサンプルデータを使って動きます：ECHO AI（タスクアシスタント）、SEO+GEO監査ツールキット、フィッシング対策トレーナー、SNSコンテンツプランナー、CRM営業パイプライン、AIワークフロービルダー、キャンペーンROIプランナー、AIサポートコパイロット、SOCログトリアージコンソール、そしてプレイ可能なエンドレスランナーゲームAtlas Runnerです。名前で聞いてください。' } },
  { id: 'demo.echo', g: 'present', act: ['demo:echo-ai-assistant'], p: ['echo', 'echo ai', 'task assistant', 'capstone', 'タスクアシスタント'], a: { en: "ECHO AI is my B.Tech capstone: an intelligent work assistant that captures tasks, auto-categorises them by type and effort, suggests what to do next, and builds a time-blocked 'Plan my day' with breaks and overload nudges. Built in vanilla JavaScript with localStorage persistence.", ja: 'ECHO AIは私の卒業制作です。タスクを取り込み、種類と工数で自動分類し、次にやることを提案し、休憩と過負荷の注意を含む時間ブロック型の「Plan my day」を作るインテリジェントな作業アシスタントです。バニラJavaScriptとlocalStorageで構築しました。' } },
  { id: 'demo.soc', g: 'present', act: ['demo:soc-log-triage'], p: ['soc', 'soc demo', 'watchtower', 'log triage', 'security console', 'triage', 'トリアージ'], a: { en: "The SOC Log Triage Console simulates a Security Operations Center desk: fictional alerts stream in (brute force, malware, DNS tunnelling), each with transparent rule-based severity scoring and a visible breakdown; you acknowledge, escalate or close them in a triage queue with assignments, filters and MTTR-style stats. All data is fictional — it demonstrates SOC L1 triage workflow, not a specific SIEM product.", ja: 'SOCログトリアージコンソールはセキュリティオペレーションセンターのデスクをシミュレーションします。架空のアラート（ブルートフォース、マルウェア、DNSトンネリング）が流れ込み、それぞれに透明なルールベースの深刻度スコアと内訳が表示されます。トリアージキューで確認・エスカレーション・クローズでき、担当割り当て、フィルター、MTTR風の統計もあります。データはすべて架空で、特定のSIEM製品ではなくSOC L1のトリアージワークフローを示すものです。' } },
  { id: 'demo.atlas', g: 'celebrate', act: ['demo:atlas-runner'], p: ['atlas runner', 'tell me about atlas runner', 'atlas', 'endless runner', 'runner game', 'trail run', 'playable game', 'the game', 'play the game', 'game demo', 'ランナー', 'エンドレスランナー', 'ゲームで遊ぶ', 'アトラスランナー', 'アトラスランナーについて'], a: { en: "Atlas Runner — the Trail Run (Workshop No. 10) is a 3D endless runner built with Three.js: you run behind a mini-Shiv through foggy mountain trails across three lanes — jump, slide, ride ramps and collect stamps as the trail speeds up, with generative music. Under the hood: a fixed-timestep game loop, gravity physics, collision checks and procedural spawning with fairness rules, plus level and zone progression. It comes from my B.Tech game-development focus (coursework included Unity, Blender and Maya) — this is honest browser 3D, not a Unity build, so it runs right in your browser.", ja: 'Atlas Runner（トレイルラン、ワークショップ No. 10）はThree.js製の3Dエンドレスランナーです。霧のかかった山道を3レーンで走り、ジャンプ、スライド、ランプ、スタンプ収集を楽しめます。内部では固定タイムステップのゲームループ、重力物理、衝突判定、公平性ルール付きの手続き的生成を備えています。学士課程のゲーム開発の重点分野（Unity、Blender、Mayaを含む履修）から生まれた、ブラウザで動く正直な3Dです。' } },
  { id: 'skills', g: 'count', p: ['skills', 'your skills', 'skill set', 'technologies', 'tools', 'what can he do', 'what can you do', 'python', 'java', 'スキル', 'スキルを教えて', 'できること', '技術'], a: { en: "I work across six toolbelts: Web (HTML5, CSS3, JavaScript, WordPress, Three.js/WebGL, Git/GitHub), AI Automation (prompt engineering, workflow automation, AI-assisted support flows), SEO & GEO (technical and on-page SEO, AI-search readiness, content analysis), Security (Nmap, Wireshark, Metasploit, Kali Linux, incident response, log analysis), Support & CRM (CRM-based support, cloud queries, sales pipelines, CSAT-focused service) and Marketing (social planning, campaign ROI, sales leadership) — plus Python, Java and C++.", ja: '6つのツールベルトがあります。ウェブ（HTML5、CSS3、JavaScript、WordPress、Three.js/WebGL、Git/GitHub）、AI自動化（プロンプトエンジニアリング、ワークフロー自動化、AI支援サポートフロー）、SEO & GEO（テクニカルSEO、オンページSEO、AI検索への適合、コンテンツ分析）、セキュリティ（Nmap、Wireshark、Metasploit、Kali Linux、インシデント対応、ログ分析）、サポート＆CRM（CRMベースのサポート、クラウド問い合わせ対応、営業パイプライン、CSAT重視のサービス）、マーケティング（SNS企画、キャンペーンROI、営業リーダーシップ）。加えてPython、Java、C++も扱えます。' } },
  { id: 'skills.web', g: 'count', act: ['github'], p: ['web skills', 'web development', 'website development', 'front-end development', 'frontend development', 'web developer', 'frontend skills', 'front end', 'javascript', 'html', 'css', 'wordpress', 'wordpress skills', 'ウェブ開発', 'ウェブ開発スキル', 'フロントエンド開発', 'ホームページ制作'], a: { en: "My web skills: HTML5, CSS3, JavaScript, WordPress (themes/plugins customisation), Three.js/WebGL, responsive UI and Git/GitHub workflows. This site itself is my proof — vanilla code, no build step.", ja: 'ウェブ：HTML5、CSS3、JavaScript、WordPress（テーマ／プラグインのカスタマイズ）、Three.js/WebGL、レスポンシブUI、Git/GitHubワークフロー。このサイト自体がその証拠です——ビルド工程なしのバニラコードです。' } },
  { id: 'skills.ai', g: 'count', act: ['demo:ai-workflow-automation'], p: ['ai skills', 'ai automation', 'automation', 'automation skills', 'ai tools', 'prompt engineering', 'ai自動化', '自動化', 'ai自動化スキル'], a: { en: "My AI automation skills: prompt engineering, workflow automation design, AI-assisted support flows and ECHO AI. My demos are honest about method — rule-based and simulated where labelled, never fake 'live AI' claims.", ja: 'AI自動化：プロンプトエンジニアリング、ワークフロー自動化の設計、AI支援サポートフロー、そしてECHO AIです。デモは手法について正直で、ルールベースやシミュレーションのものはそのように明示し、偽の「ライブAI」主張はしません。' } },
  { id: 'skills.security', g: 'count', act: ['demo:soc-log-triage'], p: ['security skills', 'cybersecurity', 'cyber security', 'security experience', 'security tools', 'soc skills', 'cyber skills', 'nmap', 'wireshark', 'metasploit', 'kali', 'サイバーセキュリティ', 'セキュリティスキル', 'セキュリティ経験'], a: { en: "My security skills: Nmap, Wireshark, Metasploit and Kali Linux, log analysis and incident-response grounding from my Cyber Security degree specialisation, plus the Google Cybersecurity Professional Certificate. My SOC Log Triage Console and Phishing Awareness Trainer demos show the workflow in action.", ja: 'セキュリティ：Nmap、Wireshark、Metasploit、Kali Linux。サイバーセキュリティ専攻で培ったログ分析とインシデント対応の基礎に加え、Google Cybersecurity Professional Certificateも保持しています。SOCログトリアージコンソールとフィッシング対策トレーナーのデモでワークフローをご覧いただけます。' } },
  { id: 'skills.seo', g: 'count', act: ['demo:seo-geo-audit-toolkit'], p: ['seo', 'geo', 'seo skills', 'geo skills', 'seo experience', 'seoスキル'], a: { en: "My SEO & GEO skills: technical and on-page SEO, AI-search (GEO) readiness and content analysis. My SEO+GEO Audit Toolkit scores pages with 11 SEO and 10 GEO checks — it audited this very site (SEO 95/100, GEO 91/100).", ja: 'SEO & GEO：テクニカルSEOとオンページSEO、AI検索（GEO）への適合、コンテンツ分析です。私のSEO+GEO監査ツールキットは11のSEOチェックと10のGEOチェックでページを評価し、このサイト自体も監査しました（SEO 95/100、GEO 91/100）。' } },
  { id: 'experience', g: 'count', p: ['experience', 'work experience', 'your experience', 'work history', 'jobs', 'career', 'worked', '職務経験', '仕事の経験', '仕事経験', '職歴', '経験を教えて'], a: { en: "Four stops on my Route Log: Tech Support Executive at Kochar Tech, Gurugram (Aug 2026–present) — CRM data and cloud queries, 60%+ conversion, 100% CSAT. Self-employed WordPress/web and security developer (Nov 2025–present). Head of Sales & Marketing at LPU's Division of Youth Capital (Aug 2023–May 2026). Marketing & Website Manager at Vidyut Technology (Jun 2024–May 2025). Ask me about any one of them.", ja: 'ルート・ログの4つの停留所：Kochar Tech（グルグラム）のテクニカルサポート担当（2026年8月〜現在）——CRMデータとクラウドに関する問い合わせ対応、コンバージョン率60%以上、CSAT 100%。自営のWordPress／ウェブ・セキュリティ開発者（2025年11月〜現在）。LPU Division of Youth Capitalの営業・マーケティング責任者（2023年8月〜2026年5月）。Vidyut Technologyのマーケティング＆ウェブサイトマネージャー（2024年6月〜2025年5月）。どれについても聞いてください。' } },
  { id: 'kochar', g: 'count', act: ['demo:ai-support-copilot'], p: ['kochar', 'where do you work', 'where are you working', 'your job', 'current company', 'current job', 'current role', 'tech support executive', 'csat', 'conversion', '現在の仕事', '今の仕事'], a: { en: "At Kochar Tech (Udyog Vihar, Gurugram) I work as a Tech Support Executive in the Tech Support (Phygital) team since August 2026, handling CRM-based data and cloud queries. My results: 60%+ conversion in my first month and a 100% CSAT score. My CRM dashboard and AI Support Copilot demos come straight from this work.", ja: 'Kochar Tech（グルグラム、Udyog Vihar）で2026年8月からテクニカルサポート（Phygital）チームの担当として、CRMベースのデータとクラウドに関する問い合わせに対応しています。実績は初月コンバージョン率60%以上、CSAT 100%です。CRMダッシュボードとAIサポートコパイロットのデモはこの仕事から生まれました。' } },
  { id: 'education', g: 'present', p: ['education', 'educational background', 'degree', 'your degree', 'qualification', 'college', 'university', 'btech', 'b.tech', 'cgpa', 'study', 'studied', 'school', '学歴', '最終学歴', '大学', '学位', '成績'], a: { en: "I completed my B.Tech in Computer Science and Engineering (Cyber Security) at Lovely Professional University, Jalandhar — 2022 to 2026, CGPA 7.67/10. My interdisciplinary focus was front-end web and game development. Before that: CBSE Class XII Science (2022, 70%) and Class X (2020, 70%) at Greenway Modern School, New Delhi.", ja: 'Lovely Professional University（ジャランダル）でコンピュータサイエンス（サイバーセキュリティ）の学士号を2022〜2026年に取得し、CGPAは7.67/10です。重点分野はフロントエンドウェブとゲーム開発でした。それ以前はニューデリーのGreenway Modern SchoolでCBSE Class XII（理科、2022年、70%）とClass X（2020年、70%）を修了しています。' } },
  { id: 'certifications', g: 'count', p: ['certifications', 'certificates', 'google cybersecurity', 'certified', '資格', '修了証'], a: { en: "My certifications include the Google Cybersecurity Professional Certificate (Jan 2026), plus HackerRank Python, Great Learning HTML/CSS/SQL, LinkedIn Cloud, Google Digital Marketing and Cipher Schools certificates — all verifiable on my certificates page.", ja: '資格にはGoogle Cybersecurity Professional Certificate（2026年1月）のほか、HackerRank Python、Great Learning HTML/CSS/SQL、LinkedIn Cloud、Google Digital Marketing、Cipher Schoolsの修了証があります。すべて資格ページで確認できます。' } },
  { id: 'roles', g: 'present', act: ['hire', 'cv'], p: ['what roles', 'roles looking for', 'job roles', 'positions', 'looking for work', 'open to work', 'どんな仕事', '希望職種', '職種'], a: { en: "I'm looking for tech roles in Noida, Gurgaon or Delhi — SOC/cybersecurity, technical support, WordPress/web development and IT sales tracks. I'm available to join within 15 days.", ja: 'ノイダ、グルガオン、デリーでテクノロジー職を探しています。SOC／サイバーセキュリティ、テクニカルサポート、WordPress／ウェブ開発、IT営業の分野です。15日以内に入社可能です。' } },
  { id: 'hiring', g: 'present', act: ['hire', 'cv', 'whatsapp'], p: ['hire', 'hire you', 'want to hire', 'hiring process', 'next steps', 'how to hire', 'recruit', '採用', '採用したい', '採用プロセス', '次のステップ'], a: { en: "Next steps are simple: download my CV, or message me on WhatsApp/email with the role. I reply fast — support work taught me that. I can join within 15 days.", ja: '次のステップはシンプルです。CVをダウンロードするか、職種を添えてWhatsApp／メールでご連絡ください。サポート業務で培った速さで返信します。15日以内に入社可能です。' } },
  { id: 'availability', g: 'present', act: ['cv', 'whatsapp'], p: ['available', 'are you available', 'availability', 'notice period', 'notice', 'when can he join', 'joining', 'start date', 'when can you start', 'immediate joiner', 'join immediately', '入社可能', '入社可能時期', 'いつから', '通知期間', 'いつ入社', '入社できます', '即入社できますか', 'すぐ入社'], a: { en: "I can join within 15 days — my notice period is 15 days or less, so I can start by early January 2027. I'm actively looking for roles in Noida, Gurgaon or Delhi.", ja: '15日以内に入社可能です。退職通知期間は15日以内で、2027年1月初旬から勤務を開始できます。現在、ノイダ、グルガオン、デリーで積極的に職を探しています。' } },
  { id: 'contact', g: 'present', act: ['whatsapp', 'email', 'linkedin', 'github'], p: ['contact', 'reach', 'email', 'your email', 'email address', 'phone', 'phone number', 'whatsapp', 'call', 'get in touch', 'how to contact', '連絡', '連絡方法', '連絡先', '連絡先を教えて', 'メール', '電話'], a: { en: "Fastest way to reach me: WhatsApp +91-8595843182 or email suryanshthakurwk@gmail.com. I'm also on LinkedIn (linkedin.com/in/suryanshthakur1811) and GitHub (beingcrazyasalways).", ja: '最速の連絡方法はWhatsApp（+91-8595843182）またはメール（suryanshthakurwk@gmail.com）です。LinkedIn（linkedin.com/in/suryanshthakur1811）とGitHub（beingcrazyasalways）でもつながれます。' } },
  { id: 'cv', g: 'present', act: ['cv', 'cvJa'], p: ['cv', 'resume', 'download cv', 'download resume', 'share your cv', 'send cv', 'send resume', '履歴書', 'cvをダウンロード', 'cvを送って', '履歴書を送って'], a: { en: "Here are both my CVs — the English CV (resume.pdf) and the Japanese 履歴書 (resume-ja.pdf), each one page with links to my ten live demos.", ja: 'CVは2種類あります。英語版CV（resume.pdf）と日本語の履歴書（resume-ja.pdf）で、いずれも1ページに10のライブデモへのリンクが含まれています。' } },
  { id: 'salary', g: 'present', act: ['whatsapp', 'email'], p: ['salary', 'pay', 'expected salary', 'ctc', 'compensation', 'how much', 'package', 'salary expectation', '給与', '年収', '希望給与', '給料', 'いくら', '希望年収', '給与希望'], a: { en: "I'm targeting around ₹40,000/month for the right role, and I'm flexible for the right fit and growth. Happy to discuss specifics on a call — WhatsApp or email me.", ja: '希望は月額約40,000ルピー程度で、職種の適合度や成長機会によって柔軟に対応します。詳細は電話でご相談ください。WhatsAppまたはメールでご連絡いただけます。' } },
  { id: 'location', g: 'present', p: ['location', 'where', 'based', 'relocate', 'relocation', 'noida', 'gurgaon', 'gurugram', 'delhi', '勤務地', '転居', '所在地', 'どこに住んで', '住んでいます'], a: { en: "I'm based in Delhi NCR (Ghaziabad) and I'm looking for roles in Noida, Gurgaon or Delhi — on-site or hybrid.", ja: 'デリーNCR（ガーズィヤーバード）在住で、ノイダ、グルガオン、デリーの職種を探しています。出社またはハイブリッド勤務に対応します。' } },
  { id: 'japaneseAbility', g: 'wave', act: ['cvJa'], p: ['speak japanese', 'do you speak japanese', 'japanese speaking', 'japanese language', 'jlpt', 'japanese level', 'japanese fluency', '日本語を話せ', '日本語が話せますか', '日本語は話せますか', '日本語レベル', 'jlptは'], a: { en: "Honest answer: I speak English and Hindi fluently; Japanese is not yet a language I converse in, and I hold no JLPT level. What I did do is build this whole site and my CV in Japanese for Japanese recruiters — and my demos speak for themselves in any language.", ja: '正直にお答えします。私は英語とヒンディー語を流暢に話します。日本語はまだ会話できる言語ではなく、JLPTの級も保持していません。私が行ったのは、日本の採用担当者向けにこのサイト全体と履歴書を日本語で作ることです。デモはどの言語でも伝わるはずです。' } },
  { id: 'why', g: 'count', act: ['cv', 'whatsapp'], p: ['why hire', 'why suryansh', 'strengths', 'best candidate', 'why should we', '採用する理由', '強み'], a: { en: "Because I bring proof, not promises: ten live demos you can open right now, a Cyber Security degree with the Google Cybersecurity Certificate, 60%+ conversion and 100% CSAT in tech support, and three years of sales/marketing leadership. I build in public and learn fast.", ja: '約束ではなく証拠をお持ちするからです。今すぐ開ける10のライブデモ、サイバーセキュリティの学位とGoogle Cybersecurity Certificate、テクニカルサポートでのコンバージョン率60%以上とCSAT 100%、そして3年間の営業・マーケティングリーダーシップ経験があります。公開の場で作り、速く学びます。' } },
  { id: 'toolBoundary.react', g: 'present', act: ['demo:echo-ai-assistant'], p: ['react', 'next.js', 'nextjs', 'node.js', 'nodejs', 'angular', 'vue', 'reactは', 'react経験'], a: { en: "Straight answer: React, Next.js and Node.js aren't in my proven toolkit yet — I won't pretend otherwise. What I prove daily is vanilla JavaScript: state, DOM, storage and game loops across ten live products, all public on GitHub. Frameworks are syntax on top of those fundamentals, and I'm actively building toward them. Judge me on the working code first.", ja: '正直にお答えします。React、Next.js、Node.jsはまだ証明済みのツールではありません。ふりはしません。毎日証明しているのはバニラJavaScriptです。10のライブ製品にわたる状態管理、DOM、ストレージ、ゲームループで、すべてGitHubに公開されています。フレームワークはその基礎の上の構文であり、現在習得に向けて取り組んでいます。まず動作するコードで評価してください。' } },
  { id: 'toolBoundary.cloud', g: 'present', act: ['whatsapp'], p: ['aws', 'azure', 'docker', 'kubernetes', 'database', 'mysql', 'mongodb', 'sql experience', 'awsは', 'dockerは', 'データベース'], a: { en: "Straight with you: AWS, Docker and production databases aren't in my proven toolkit yet. My proven ground is front-end and WordPress builds, CRM-based support and cloud queries on the Kochar floor, security tooling, and shipping browser products end to end. I learn fast and in public — but I'd rather you hire me for what's proven today.", ja: '正直にお答えします。AWS、Docker、本番データベースはまだ証明済みのツールではありません。証明済みの領域はフロントエンドとWordPress制作、CRMベースのサポートとKochar現場でのクラウド問い合わせ対応、セキュリティツール、そしてブラウザ製品を最初から最後までリリースすることです。速く学びますが、今日証明できることで採用していただくのが一番だと思います。' } },
  { id: 'toolBoundary.siem', g: 'think', act: ['demo:soc-log-triage'], p: ['siem', 'wazuh', 'splunk', 'qradar', 'sentinel', 'siem経験', 'siemは'], a: { en: "Honest scope: not a specific SIEM product I've operated in production — I won't claim I have. What I bring is the L1 workflow underneath the tools — log analysis, severity triage, escalation judgement — demonstrated in my SOC Log Triage Console, plus Nmap, Wireshark and incident-response grounding from my Cyber Security degree.", ja: '正直な範囲です。特定のSIEM製品を本番で運用した経験はなく、あるとは主張しません。提供できるのは、その下にあるL1のワークフロー——ログ分析、深刻度トリアージ、エスカレーション判断——で、SOCログトリアージコンソールで示しています。サイバーセキュリティの学位によるNmap、Wireshark、インシデント対応の基礎もあります。' } },
  { id: 'github', g: 'present', act: ['github'], p: ['github', 'repos', 'repositories', 'code', 'ソースコード'], a: { en: "My code is public on GitHub (beingcrazyasalways) — all ten demos are live repos with GitHub Pages builds you can open and inspect.", ja: '私のコードはGitHub（beingcrazyasalways）に公開されています。10のデモはすべてGitHub Pagesで公開されたリポジトリで、開いて確認できます。' } },
  { id: 'linkedin', g: 'present', act: ['linkedin'], p: ['linkedin', 'linkedin profile'], a: { en: "My LinkedIn is linkedin.com/in/suryanshthakur1811 — full profile with experience, certifications and projects. Connect or message me there.", ja: 'LinkedInはlinkedin.com/in/suryanshthakur1811です。職務経験、資格、プロジェクトを掲載しています。つながってメッセージを送ってください。' } },
  { id: 'virtual', g: 'wave', act: ['whatsapp', 'email'], p: ['are you real', 'are you ai', 'are you a bot', 'virtual', 'real suryansh', '本物', 'aiですか'], a: { en: "I'm Shiv — Suryansh's virtual self, scripted from his verified CV facts. I answer from his real profile; for anything beyond that, talk to the real Suryansh on WhatsApp or email.", ja: '私はシヴ、スーリヤンシュのバーチャルな分身で、確認済みのCV事実をもとに作られています。実際のプロフィールからお答えします。それ以外のことは、WhatsAppやメールで本人のスーリヤンシュに聞いてください。' } },
  { id: 'why_shiv', g: 'wave', p: ['why shiv', 'why not suryansh', 'shiv or suryansh', 'your name', 'pet name', 'なぜシヴ', '名前の由来'], a: { en: "Shiv is my pet name — the name family and close friends use. Suryansh is on the CV; Shiv is who guides you around here.", ja: 'シヴは私の愛称で、家族や親しい友人が使う名前です。CVにはスーリヤンシュとありますが、ここでご案内するのはシヴです。' } },
  { id: 'thanks', g: 'celebrate', p: ['thanks', 'thank you', 'thank u', 'great', 'awesome', 'arigato', 'ありがとう', 'ありがとうございます'], a: { en: "You're welcome! Anything else — projects, skills, availability? Or reach the real me on WhatsApp.", ja: 'どういたしまして！他にもプロジェクト、スキル、入社可能時期など聞いてください。WhatsAppで本人にも連絡できます。' } },
  { id: 'bye', g: 'wave', act: ['whatsapp'], p: ['bye', 'goodbye', 'see you', 'see ya', 'good night', 'さようなら', 'またね', 'じゃあね'], a: { en: "See you soon! If a role comes to mind, my CV and WhatsApp are right here. Thanks for stopping by.", ja: 'またお会いしましょう！職種が思い浮かんだら、CVとWhatsAppがここにあります。お越しいただきありがとうございました。' } },
  { id: 'voiceHelp', g: 'listen', p: ['voice', 'mic', 'microphone', 'talk to you', '音声', 'マイク'], a: { en: "Voice is paused — type your question and I'll answer in text with gestures.", ja: '現在、音声は停止しています。質問を入力してください。テキストとジェスチャーでお答えします。' } },
  { id: 'language', g: 'wave', p: ['japanese', 'language', 'english', 'switch language', '日本語', '言語'], a: { en: 'Switching to Japanese — 日本語でお答えします。', ja: 'Switching to English.' } }
];
var ACTS = {
  cv: function () { return { label: tr().act.cv, href: 'resume.pdf', dl: 1 }; },
  cvJa: function () { return { label: tr().act.cvJa, href: 'resume-ja.pdf', dl: 1 }; },
  whatsapp: function () { return { label: tr().act.whatsapp, href: WA }; },
  email: function () { return { label: tr().act.email, href: MAIL }; },
  github: function () { return { label: tr().act.github, href: GH }; },
  linkedin: function () { return { label: tr().act.linkedin, href: LI }; },
  hire: function () { return { label: tr().act.hire, href: 'hire-me.html' }; }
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
function tokMatch(a, b) { if (a === b) return 1; if (a.length >= 4 && b.length >= 4) { var d = lev(a, b); if (d === 1) return .85; if (d === 2 && a.length >= 6) return .6; } if (a.length >= 3 && b.indexOf(a) === 0) return .7; return 0; }
function isCJK(s) { return /[぀-ヿ一-鿿]/.test(s); }
function scoreEntry(entry, q, qt) {
  var best = 0, cjk = isCJK(q);
  entry.p.forEach(function (ph) {
    var p = norm(ph);
    if (cjk || isCJK(ph)) { if (q.indexOf(ph) >= 0 || norm(q).indexOf(p) >= 0) best = Math.max(best, 2.2 + Math.min(ph.length / 40, .5)); return; }
    if (p.length > 2 && (' ' + q).indexOf(' ' + p) >= 0) { best = Math.max(best, 2 + Math.min(p.length / 24, .8)); return; }
    var pt = toks(ph); if (!pt.length) return;
    var sum = 0; pt.forEach(function (w) { var m = 0; qt.forEach(function (x) { m = Math.max(m, tokMatch(x, w)); }); sum += m; });
    var sc = sum / pt.length; var strong = pt.some(function (w) { return qt.some(function (x) { return tokMatch(x, w) >= .85; }); }); if (!strong) sc *= .55; if (sc > best) best = sc;
  });
  return best;
}
function matchIntent(raw) {
  var q = norm(raw), qt = toks(raw);
  if (!q) return null;
  var scored = KB.map(function (e) { return { e: e, s: scoreEntry(e, q, qt) }; }).sort(function (a, b) { return b.s - a.s; });
  if (scored.length && scored[0].s >= 0.66) return { id: scored[0].e.id, entry: scored[0].e, score: scored[0].s };
  return { id: 'fallback', score: scored.length ? scored[0].s : 0 };
}
function gestureFor(id, g) {
  if (mq.matches) return; /* reduced motion: text-only, sprite stays static */
  engine.setState('think');
  setTimeout(function () {
    engine.setState(g || 'present');
    setTimeout(function () { engine.setState('idle'); }, 1800);
  }, 500);
}
function askShiv(text) {
  text = String(text || '').trim().slice(0, 300); if (!text) return;
  if (isCJK(text)) lang = 'ja'; /* answer Japanese questions in Japanese */
  add(text, 'me');
  var m = matchIntent(text);
  var typing = add(tr().thinking, 'bot');
  setTimeout(function () {
    typing.remove();
    var bubble;
    if (!m || m.id === 'fallback') {
      bubble = add(tr().fallback, 'bot');
      addLinks(bubble, actLinks(['email', 'whatsapp']));
      addChips(bubble, tr().chips);
      gestureFor('fallback', 'think');
      return;
    }
    if (m.id === 'language') lang = (lang === 'ja' ? 'en' : 'ja');
    bubble = add(m.entry.a[lang] || m.entry.a.en, 'bot');
    addLinks(bubble, actLinks(m.entry.act));
    gestureFor(m.id, m.entry.g);
  }, mq.matches ? 60 : 450);
}
document.getElementById('askForm').addEventListener('submit', function (ev) {
  ev.preventDefault();
  var q = document.getElementById('q');
  var text = q.value.trim().slice(0, 300); if (!text) return;
  q.value = '';
  askShiv(text);
});
/* Localise the opening line + input hint when JA is active. */
if (lang === 'ja') {
  var first = msgs.querySelector('.m.bot'); if (first) first.textContent = T.ja.greet;
  var qEl = document.getElementById('q'); if (qEl) qEl.placeholder = 'プロジェクト、スキル、職務経験について聞いてください…';
}
/* Test hooks (no user data exposed) */
window.ShivAppBrain = { matchIntent: matchIntent, ask: askShiv, getLang: function () { return lang; }, setLang: function (l) { if (l === 'ja' || l === 'en') lang = l; } };
