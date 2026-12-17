(function(){
"use strict";
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function jstore(k,v){try{if(v===undefined){var s=localStorage.getItem(k);return s?JSON.parse(s):null;}localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function sstore(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){return null;}}
/* i18n: canonical IDs (zones/badges/slugs) stay English; only display text localizes */
function t(k,v){return (window.AtlasI18n&&window.AtlasI18n.t)?window.AtlasI18n.t(k,v):k;}
var ZONE_KEYS={'The Story Ridge':'zone.1.name','The Workshops':'zone.2.name','The Route Log':'zone.3.name','The Trophy Shelf':'zone.4.name','The Toolbelt':'zone.5.name','The Library':'zone.6.name','The Inspection Post':'zone.7.name','The Noticeboard':'zone.8.name'};
var WORK_KEYS={'echo-ai-assistant':'wsname.echo','seo-geo-audit-toolkit':'wsname.seo','phishing-awareness-trainer':'wsname.phish','social-media-planner':'wsname.social','crm-pipeline-dashboard':'wsname.crm','ai-workflow-automation':'wsname.flow','campaign-roi-calculator':'wsname.roi','ai-support-copilot':'wsname.copilot','soc-log-triage':'wsname.soc','atlas-runner':'wsname.runner'};
var BADGE_KEYS={'First Click':'badge.firstClick','Zone Explorer':'badge.zoneExplorer','Atlas Complete':'badge.atlasComplete','Workshop Visitor':'badge.workshopVisitor','All Domains':'badge.allDomains','CV Downloaded':'badge.cvDownloaded','Theme Switcher':'badge.themeSwitcher','Easter Egg Found':'badge.easterEgg'};
var BADGE_DESC={'First Click':'badge.desc.firstClick','Zone Explorer':'badge.desc.zoneExplorer','Atlas Complete':'badge.desc.atlasComplete','Workshop Visitor':'badge.desc.workshopVisitor','All Domains':'badge.desc.allDomains','CV Downloaded':'badge.desc.cvDownloaded','Theme Switcher':'badge.desc.themeSwitcher','Easter Egg Found':'badge.desc.easterEgg'};
function zoneLabel(n){return ZONE_KEYS[n]?t(ZONE_KEYS[n]):n;}
function workLabel(s){return WORK_KEYS[s]?t(WORK_KEYS[s]):s.replace(/-/g,' ');}
function badgeLabel(b){return BADGE_KEYS[b]?t(BADGE_KEYS[b]):b;}
/* Theme */
var toggle=document.getElementById('themeToggle');
function setTheme(t){document.documentElement.setAttribute('data-theme',t);store('atlas-theme',t);document.dispatchEvent(new CustomEvent('atlas-theme',{detail:t}));}
if(toggle)toggle.addEventListener('click',function(){var cur=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';setTheme(cur);award('Theme Switcher');toastKey(cur==='light'?'toast.themeDaylight':'toast.themeMidnight');});
/* Burger */
var burger=document.getElementById('burger'),menu=document.getElementById('mobileMenu');
function closeMenu(){if(menu&&menu.classList.contains('open')){menu.classList.remove('open');if(burger)burger.setAttribute('aria-expanded','false');}}
if(burger&&menu){burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});
menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu();});}
/* Press Start */
var ps=document.getElementById('pressStart');
function dismissPS(){if(ps){ps.hidden=true;}store('atlas-started','1');}
if(ps&&!reduced&&!store('atlas-started')){ps.hidden=false;var left=4,psC=document.getElementById('psCount');
var tick=setInterval(function(){left--;var c=document.getElementById('psCount');if(c)c.textContent=Math.max(left,0);if(left<=0){clearInterval(tick);dismissPS();}},1000);
function stopPS(){clearInterval(tick);dismissPS();}
ps.addEventListener('click',function(e){if(e.target.closest('a')){clearInterval(tick);store('atlas-started','1');return;}stopPS();});
document.addEventListener('keydown',function h(e){if(e.key==='Tab')return;stopPS();document.removeEventListener('keydown',h);});
var sb=document.getElementById('startBtn');if(sb)sb.focus();}
else if(ps){ps.hidden=true;}
/* Toasts (queued, max 2 visible) + badges */
var toasts=document.getElementById('toasts'),toastQueue=[],toastVisible=0,toastActive={},toastLive=[];
function toastKey(key,vars){if(!toasts)return;var id=key+'|'+JSON.stringify(vars||{});if(toastActive[id])return;toastActive[id]=true;toastQueue.push({key:key,vars:vars||{},id:id,raw:null});pumpToasts();}
function toast(msg){if(!toasts)return;var id='raw|'+msg;if(toastActive[id])return;toastActive[id]=true;toastQueue.push({key:null,vars:null,id:id,raw:msg});pumpToasts();}
function pumpToasts(){while(toastVisible<2&&toastQueue.length){var item=toastQueue.shift();toastVisible++;var d=document.createElement('div');d.className='toast';d.textContent=item.key?t(item.key,item.vars):item.raw;toasts.appendChild(d);item.el=d;toastLive.push(item);
(function(it){setTimeout(function(){it.el.remove();toastVisible--;delete toastActive[it.id];var i=toastLive.indexOf(it);if(i>=0)toastLive.splice(i,1);pumpToasts();},2600);})(item);}}
function rerenderToasts(){toastLive.forEach(function(it){if(it.key&&it.el)it.el.textContent=t(it.key,it.vars);});}
var BADGES=['First Click','Zone Explorer','Atlas Complete','Workshop Visitor','All Domains','CV Downloaded','Theme Switcher','Easter Egg Found'];
var badges=jstore('atlas-badges')||[];
function renderBadges(){var ul=document.getElementById('badgeList');if(!ul)return;ul.innerHTML='';BADGES.forEach(function(b){var li=document.createElement('li');var owned=badges.indexOf(b)>=0;li.textContent=(owned?'★ ':'☆ ')+badgeLabel(b);var desc=document.createElement('div');desc.className='badge-shelf-desc';desc.textContent=owned?t(BADGE_DESC[b]):t('badge.locked');li.appendChild(desc);ul.appendChild(li);});}
function award(b){if(badges.indexOf(b)<0){badges.push(b);jstore('atlas-badges',badges);renderBadges();toastKey('toast.badgeUnlocked',{badge:badgeLabel(b)});}}
renderBadges();
var bb=document.getElementById('badgeBtn'),shelf=document.getElementById('badgeShelf');
if(bb&&shelf)bb.addEventListener('click',function(){shelf.hidden=!shelf.hidden;});
/* HUD zones + workshops */
var zonesSeen=jstore('atlas-zones')||[],workSeen=jstore('atlas-workshops')||[],domainsSeen=jstore('atlas-domains')||[];
var hud=document.getElementById('hud'),hudZ=document.getElementById('hudZones'),hudW=document.getElementById('hudWork'),hudDots=document.getElementById('hudDots');
function showHUD(){if(hud&&!sstore('atlas-hud-off'))hud.classList.add('show');}
function renderHUD(){if(hudZ)hudZ.textContent=zonesSeen.length+'/8';if(hudW)hudW.textContent=workSeen.length+'/10';if(hudDots){hudDots.innerHTML='';for(var i=0;i<8;i++){var d=document.createElement('i');if(i<zonesSeen.length)d.className='on';hudDots.appendChild(d);}}
document.querySelectorAll('[data-workshop]').forEach(function(c){if(workSeen.indexOf(c.getAttribute('data-workshop'))>=0)c.classList.add('visited');});
var fin=document.getElementById('finale');if(fin&&zonesSeen.length>=8)fin.hidden=false;
if(zonesSeen.length>0)showHUD();}
function seeZone(name){if(!name)return;if(zonesSeen.indexOf(name)<0){zonesSeen.push(name);jstore('atlas-zones',zonesSeen);renderHUD();toastKey('toast.zoneDiscovered',{zone:zoneLabel(name)});if(zonesSeen.length===1)award('First Click');if(zonesSeen.length===4)award('Zone Explorer');if(name==='The Inspection Post')toastKey('toast.inspectionFound');if(zonesSeen.length>=8){award('Atlas Complete');toastKey('toast.atlasComplete');}}}
var WORK_DOMAINS={'echo-ai-assistant':'ai','seo-geo-audit-toolkit':'seo','phishing-awareness-trainer':'cyber','social-media-planner':'social','crm-pipeline-dashboard':'crm','ai-workflow-automation':'ai','campaign-roi-calculator':'social','ai-support-copilot':'ai','soc-log-triage':'cyber','atlas-runner':'game-dev'};
function seeWork(slug,domain){if(!slug)return;if(workSeen.indexOf(slug)<0){workSeen.push(slug);jstore('atlas-workshops',workSeen);renderHUD();toastKey('toast.workshopVisited',{workshop:workLabel(slug)});award('Workshop Visitor');domain=domain||WORK_DOMAINS[slug];if(domain&&domainsSeen.indexOf(domain)<0){domainsSeen.push(domain);jstore('atlas-domains',domainsSeen);if(domainsSeen.length>=4)award('All Domains');}if(workSeen.length>=10)toastKey('toast.allWorkshops');}}
renderHUD();
var hudClose=document.getElementById('hudClose');if(hudClose)hudClose.addEventListener('click',function(){if(hud)hud.classList.remove('show');sstore('atlas-hud-off','1');});
window.addEventListener('scroll',function(){if(window.scrollY>240)showHUD();},{passive:true});
if(window.scrollY>240)showHUD();
/* Markers + small-screen zone buttons */
var markers=Array.prototype.slice.call(document.querySelectorAll('.marker'));
function goZone(btn){award('First Click');btn.classList.add('pop','stamped');var zone=btn.getAttribute('data-zone');seeZone(zone);
document.querySelectorAll('.marker,.zone-btn').forEach(function(b){if(b.getAttribute('data-zone')===zone)b.classList.add('stamped');});
var el=document.querySelector(btn.getAttribute('data-target'));if(el)el.scrollIntoView({behavior:reduced?'auto':'smooth'});}
markers.forEach(function(m,idx){
m.addEventListener('click',function(){goZone(m);});
m.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=markers[(idx+1)%markers.length];if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=markers[(idx-1+markers.length)%markers.length];if(n){e.preventDefault();n.focus();}});
});
document.querySelectorAll('.zone-btn').forEach(function(b){b.addEventListener('click',function(){goZone(b);});});
/* Zone detection: centre-band observer + scroll fallback + nav clicks */
var zoneSections=Array.prototype.slice.call(document.querySelectorAll('[data-zone-section]'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)seeZone(en.target.getAttribute('data-zone-section'));});},{threshold:0,rootMargin:'-40% 0px -55% 0px'});zoneSections.forEach(function(s){io.observe(s);});}
var zoneTick=false;
window.addEventListener('scroll',function(){if(zoneTick)return;zoneTick=true;requestAnimationFrame(function(){zoneTick=false;var vh=window.innerHeight;zoneSections.forEach(function(s){var r=s.getBoundingClientRect();if(r.top<vh*0.6&&r.bottom>vh*0.25)seeZone(s.getAttribute('data-zone-section'));});});},{passive:true});
function zoneNameFor(hash){var el=document.querySelector(hash);return el?el.getAttribute('data-zone-section'):null;}
document.querySelectorAll('.nav-links a,.mobile-menu a').forEach(function(a){a.addEventListener('click',function(){var h=a.getAttribute('href')||'';var i=h.indexOf('#');if(i>=0){var zn=zoneNameFor(h.slice(i));if(zn)seeZone(zn);}});});
/* Workshops visited: any demo link anywhere counts (delegation) */
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a'):null;if(!a||!a.href)return;var m=a.href.match(/github\.io\/([a-z0-9-]+)/);if(m&&WORK_DOMAINS[m[1]])seeWork(m[1],WORK_DOMAINS[m[1]]);});
document.querySelectorAll('.proj[data-workshop]').forEach(function(card){var slug=card.getAttribute('data-workshop'),dom=card.getAttribute('data-domain');card.querySelectorAll('details.built').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)seeWork(slug,dom);});});});
/* Filters */
document.querySelectorAll('.filter-chip').forEach(function(ch){ch.addEventListener('click',function(){document.querySelectorAll('.filter-chip').forEach(function(c){c.classList.remove('active');});ch.classList.add('active');var f=ch.getAttribute('data-filter');document.querySelectorAll('#archiveGrid .proj').forEach(function(p){p.style.display=(f==='all'||p.getAttribute('data-domain')===f)?'':'none';});});});
/* CV badge */
document.querySelectorAll('a[href$="resume.pdf"], a[href$="resume-ja.pdf"]').forEach(function(a){a.addEventListener('click',function(){award('CV Downloaded');});});
/* Easter egg */
var photo=document.getElementById('profilePhoto'),clicks=0,egg=document.getElementById('eggNote');
if(photo)photo.addEventListener('click',function(){clicks++;if(clicks>=3){if(egg)egg.hidden=false;award('Easter Egg Found');clicks=0;}});
var ec=document.getElementById('eggClose');if(ec&&egg)ec.addEventListener('click',function(){egg.hidden=true;});
/* Counters: start when visible, ease out from a sensible floor, exact final values */
function runCounter(el){var end=parseFloat(el.getAttribute('data-count')),dec=parseInt(el.getAttribute('data-decimals')||'0',10),suf=el.getAttribute('data-suffix')||'';
function fmt(v){return v.toFixed(dec)+suf;}
if(reduced){el.textContent=fmt(end);return;}
var from=dec>0?Math.max(0,end-1.67):Math.floor(end*0.6),st=null,dur=1000;
function step(ts){if(!st)st=ts;var p=Math.min((ts-st)/dur,1);var e=1-Math.pow(1-p,3);el.textContent=fmt(from+(end-from)*e);if(p<1)requestAnimationFrame(step);else el.textContent=fmt(end);}
requestAnimationFrame(step);}
var counters=Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
if('IntersectionObserver' in window&&!reduced){var cio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){runCounter(en.target);cio.unobserve(en.target);}});},{threshold:.4});counters.forEach(function(el){cio.observe(el);});}
else counters.forEach(runCounter);
/* Role rotator */
var ROLE_KEYS=['role.frontEnd','role.aiBuilder','role.seoGeo','role.cyberGrad','role.techSupport'],ri=0;
function renderRole(){var el=document.getElementById('typed');if(el)el.textContent=t(ROLE_KEYS[ri]);}
renderRole();
if(!reduced)setInterval(function(){ri=(ri+1)%ROLE_KEYS.length;renderRole();},2600);
/* Route progress + IST clock + copy link */
var fill=document.getElementById('routeFill');
window.addEventListener('scroll',function(){var h=document.documentElement;var p=h.scrollTop/Math.max(h.scrollHeight-h.clientHeight,1);if(fill)fill.style.height=(p*100)+'%';},{passive:true});
function clock(){var lt=document.getElementById('localTime');if(lt){var loc=(window.AtlasI18n&&window.AtlasI18n.lang==='ja')?'ja-JP':'en-IN';lt.textContent=new Date().toLocaleTimeString(loc,{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});}}clock();setInterval(clock,30000);
var cl=document.getElementById('copyLink');if(cl)cl.addEventListener('click',function(){var url=location.href;if(navigator.clipboard)navigator.clipboard.writeText(url).then(function(){toastKey('toast.linkCopied');});else toast(url);});
/* Re-render dynamic UI on language change (game state untouched) */
if(window.AtlasI18n&&window.AtlasI18n.onChange){window.AtlasI18n.onChange(function(l){renderBadges();rerenderToasts();renderRole();clock();renderHUD();toastKey('toast.langChanged',{lang:l==='ja'?'日本語':'English'});});}
/* Shortcuts */
var targets=['#story','#projects','#experience','#trophies','#skills','#library','#inspection','#faq'];
document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;if(e.key>='1'&&e.key<='8'){var el=document.querySelector(targets[+e.key-1]);if(el){seeZone(el.getAttribute('data-zone-section'));el.scrollIntoView({behavior:reduced?'auto':'smooth'});}}if(e.key==='t'||e.key==='T'){if(toggle)toggle.click();}if(e.key==='?'){var h=document.getElementById('shortcutsHelp');if(h)h.hidden=!h.hidden;}});
/* Tilt (fine pointers, motion ok) */
if(!reduced&&window.matchMedia('(pointer:fine)').matches){document.querySelectorAll('.proj').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateY('+(x*4)+'deg) rotateX('+(-y*4)+'deg)';});c.addEventListener('mouseleave',function(){c.style.transform='';});});
var ring=document.getElementById('cursorRing');if(ring){ring.hidden=false;document.addEventListener('mousemove',function(e){ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';});}}
/* GSAP reveals if present */
if(window.gsap&&window.ScrollTrigger&&!reduced){gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('section .card, section .proj').forEach(function(el){gsap.from(el,{y:24,opacity:0,duration:.6,scrollTrigger:{trigger:el,start:'top 88%'}});});}
/* CV language selector: keep auto links + primary highlight in sync with site language */
function syncCvLinks(lang){document.querySelectorAll('[data-cv-auto]').forEach(function(a){a.href=lang==='ja'?'resume-ja.pdf':'resume.pdf';});document.querySelectorAll('[data-cv-lang]').forEach(function(a){a.classList.toggle('btn-primary',a.dataset.cvLang===lang);});}
window.addEventListener('atlas:langchange',function(e){syncCvLinks(e.detail&&e.detail.lang?e.detail.lang:(document.documentElement.lang==='ja'?'ja':'en'));});
document.addEventListener('atlas:langchange',function(e){syncCvLinks(e.detail&&e.detail.lang?e.detail.lang:(document.documentElement.lang==='ja'?'ja':'en'));});
syncCvLinks(document.documentElement.lang==='ja'?'ja':'en');
})();
