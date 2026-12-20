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
/* Floating dock: More menu + macOS-style magnification (fine pointers only) */
var burger=document.getElementById('burger'),menu=document.getElementById('mobileMenu');
function closeMenu(refocus){if(menu&&menu.classList.contains('open')){menu.classList.remove('open');menu.hidden=true;if(burger)burger.setAttribute('aria-expanded','false');if(refocus&&burger)burger.focus();}}
function openMenu(){if(menu&&burger){menu.hidden=false;menu.classList.add('open');burger.setAttribute('aria-expanded','true');}}
if(burger&&menu){
 burger.addEventListener('click',function(ev){ev.stopPropagation();if(menu.classList.contains('open'))closeMenu(false);else openMenu();});
 menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){closeMenu(false);});});
 document.addEventListener('click',function(ev){if(menu.classList.contains('open')&&!menu.contains(ev.target)&&!burger.contains(ev.target))closeMenu(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open'))closeMenu(true);});
}
function dockScaleForDistance(d){d=Math.abs(d||0);if(d>=150)return 1;if(d<=50)return 1.35-(d/50)*0.20;if(d<=100)return 1.15-((d-50)/50)*0.10;return 1.05-((d-100)/50)*0.05;}
(function(){
 var shell=document.querySelector('.dock-shell');if(!shell)return;
 var items=Array.prototype.slice.call(shell.querySelectorAll('.dock-item'));
 var fine=window.matchMedia&&window.matchMedia('(pointer:fine)').matches;
 function reset(){items.forEach(function(it){it.style.setProperty('--dock-scale','1');});}
 if(!fine||reduced){reset();}
 else{
  var tick=false,lastX=0;
  shell.addEventListener('pointermove',function(ev){lastX=ev.clientX;if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;items.forEach(function(it){var r=it.getBoundingClientRect();var c=r.left+r.width/2;it.style.setProperty('--dock-scale',dockScaleForDistance(lastX-c).toFixed(3));});});});
  shell.addEventListener('pointerleave',reset);
  shell.addEventListener('focusin',function(ev){reset();var it=ev.target.closest?ev.target.closest('.dock-item'):null;if(it)it.style.setProperty('--dock-scale','1.18');});
  shell.addEventListener('focusout',reset);
 }
 window.AtlasDock={scaleForDistance:dockScaleForDistance,reset:reset,closeMenu:closeMenu,openMenu:openMenu};
})();
/* Dock auto-hide: visible at top; hides on scroll down; returns on scroll
   up, top-edge tap/hover, keyboard focus, or while the More menu is open. */
(function(){
 var dock=document.querySelector('.dock');if(!dock)return;
 var strip=document.createElement('div');strip.className='dock-topstrip';strip.setAttribute('aria-hidden','true');
 document.body.appendChild(strip);
 var hidden=false,lastY=window.scrollY||0,tick=false;
 function setHidden(h){
  if(hidden===h)return;hidden=h;
  document.documentElement.classList.toggle('dock-hidden',h);
  strip.classList.toggle('active',h); /* top-edge tap zone live only while dock hidden */
  dock.setAttribute('aria-hidden',h?'true':'false');
  if(h&&menu&&menu.classList.contains('open'))closeMenu(false);
  try{document.dispatchEvent(new CustomEvent('atlas:dockstate',{detail:{hidden:h}}));}catch(e){}
 }
 function show(){setHidden(false);}
 var accumDown=0,accumUp=0;
 function onScroll(){
  var y=window.scrollY||0,dy=y-lastY;lastY=y;
  if(y<80){accumDown=0;accumUp=0;show();return;}
  if(menu&&menu.classList.contains('open')){show();return;}
  /* cumulative-distance thresholds: slow scrolls move <4px/frame, so a
     per-frame delta test never hides the dock. Hide after 120px of
     accumulated downward travel; show after 24px accumulated upward. */
  if(dy>0){accumDown+=dy;accumUp=0;if(accumDown>=120&&y>120)setHidden(true);}
  else if(dy<0){accumUp-=dy;accumDown=0;if(accumUp>=24)show();}
 }
 window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;onScroll();});},{passive:true});
 strip.addEventListener('pointerdown',function(){show();});
 strip.addEventListener('click',function(){show();});
 document.addEventListener('pointermove',function(ev){if(ev.pointerType==='mouse'&&ev.clientY<=8)show();},{passive:true});
 dock.addEventListener('focusin',function(){show();});
 if(burger)burger.addEventListener('click',function(){show();});
 onScroll();
 window.AtlasDock.setHidden=setHidden;
 window.AtlasDock.isHidden=function(){return hidden;};
 window.AtlasDock.show=show;
})();
/* Press Start */
var ps=document.getElementById('pressStart');
var forceIntro=/[?&]intro=1(?:&|$)/.test(location.search);
function dismissPS(){var hadFocus=!!(ps&&ps.contains(document.activeElement));if(ps){ps.hidden=true;}store('atlas-started','1');if(hadFocus){var sk=document.querySelector('.skip');if(sk)sk.focus({preventScroll:true});else{var h=document.querySelector('h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}}}} /* D6: never strand focus at DOM end */
if(ps&&(forceIntro||(!reduced&&!store('atlas-started')))){ps.hidden=false;var left=4,psC=document.getElementById('psCount');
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
function emitToastState(){try{document.dispatchEvent(new CustomEvent('atlas:toaststate',{detail:{visible:toastVisible}}));}catch(e){}}
function pumpToasts(){while(toastVisible<2&&toastQueue.length){var item=toastQueue.shift();toastVisible++;var d=document.createElement('div');d.className='toast';d.textContent=item.key?t(item.key,item.vars):item.raw;toasts.appendChild(d);item.el=d;toastLive.push(item);
(function(it){setTimeout(function(){it.el.remove();toastVisible--;delete toastActive[it.id];var i=toastLive.indexOf(it);if(i>=0)toastLive.splice(i,1);emitToastState();pumpToasts();},2600);})(item);}emitToastState();}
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
if(!Array.isArray(zonesSeen))zonesSeen=[];if(!Array.isArray(workSeen))workSeen=[];if(!Array.isArray(domainsSeen))domainsSeen=[]; /* legacy shapes must not crash sync */
var hud=document.getElementById('hud'),hudZ=document.getElementById('hudZones'),hudW=document.getElementById('hudWork'),hudDots=document.getElementById('hudDots');
function showHUD(){if(hud&&!sstore('atlas-hud-off')){hud.classList.add('show');if(!_hudScrolling)hud.classList.remove('hud-hide');}}
function legacyWorkshopSlugs(){
 /* Reconcile every historical storage shape into the canonical slug list:
    canonical array, object maps {slug:true}, comma strings, per-demo keys
    (atlas-visited-<slug> etc.), and stamps already rendered in the DOM. */
 var found={};
 function add(slug){if(slug&&Object.prototype.hasOwnProperty.call(WORK_DOMAINS,slug))found[slug]=1;}
 function addAny(v){
  if(!v)return;
  if(Array.isArray(v)){v.forEach(add);return;}
  if(typeof v==='object'){Object.keys(v).forEach(function(k){if(v[k])add(k);});return;}
  if(typeof v==='string'){v.split(/[,\s]+/).forEach(add);}
 }
 addAny(jstore('atlas-workshops'));
 try{
  var raw=localStorage.getItem('atlas-workshops');
  if(raw&&raw.charAt(0)!=='['){try{addAny(JSON.parse(raw));}catch(e){addAny(raw);}}
  for(var i=0;i<localStorage.length;i++){
   var k=localStorage.key(i);if(!k)continue;
   var m=k.match(/^atlas-(?:visited|workshop|visit|workshops)[:\-_]([a-z0-9-]+)$/);
   if(m){add(m[1]);continue;}
   if(k==='atlas-visited'||k==='atlas-workshop-visits'||k==='atlas-visits'){try{addAny(JSON.parse(localStorage.getItem(k)||'null'));}catch(e){addAny(localStorage.getItem(k));}}
  }
 }catch(e){}
 try{document.querySelectorAll('[data-workshop].visited').forEach(function(c){add(c.getAttribute('data-workshop'));});}catch(e){}
 /* DOM stamps are a source of truth: a visible VISITED stamp counts even if
    storage shapes disagree (live QA: stamps showed 10 while counter read 4). */
 try{document.querySelectorAll('.proj[data-workshop].visited').forEach(function(c){
  if(c.querySelector('.stamp'))add(c.getAttribute('data-workshop'));
 });}catch(e){}
 return Object.keys(found);
}
function syncWorkshops(){
 var seen={},out=[];
 legacyWorkshopSlugs().forEach(function(slug){if(!seen[slug]){seen[slug]=1;out.push(slug);}});
 workSeen.forEach(function(slug){if(Object.prototype.hasOwnProperty.call(WORK_DOMAINS,slug)&&!seen[slug]){seen[slug]=1;out.push(slug);}});
 workSeen=out.slice(0,10);jstore('atlas-workshops',workSeen);
 var dseen={},dout=[];workSeen.forEach(function(slug){var d=WORK_DOMAINS[slug];if(d&&!dseen[d]){dseen[d]=1;dout.push(d);}});
 domainsSeen=dout;jstore('atlas-domains',domainsSeen);
 return workSeen.length;
}
function renderHUD(){syncWorkshops();
document.querySelectorAll('[data-workshop]').forEach(function(c){c.classList.toggle('visited',workSeen.indexOf(c.getAttribute('data-workshop'))>=0);});
/* Two-phase count: stamps render from the first sync; recount AFTER they
   are in the DOM so visible VISITED stamps and the counter can never
   disagree (ordering bug: counting stamps before they render). */
var before=workSeen.length;syncWorkshops();
if(workSeen.length!==before)document.querySelectorAll('[data-workshop]').forEach(function(c){c.classList.toggle('visited',workSeen.indexOf(c.getAttribute('data-workshop'))>=0);});
if(hudZ)hudZ.textContent=zonesSeen.length+'/8';if(hudW)hudW.textContent=workSeen.length+'/10';if(hudDots){hudDots.innerHTML='';for(var i=0;i<8;i++){var d=document.createElement('i');if(i<zonesSeen.length)d.className='on';hudDots.appendChild(d);}}
var fin=document.getElementById('finale');if(fin&&zonesSeen.length>=8)fin.hidden=false;
if(window.scrollY>240)showHUD();}
function seeZone(name){if(!name)return;if(zonesSeen.indexOf(name)<0){zonesSeen.push(name);jstore('atlas-zones',zonesSeen);renderHUD();toastKey('toast.zoneDiscovered',{zone:zoneLabel(name)});if(zonesSeen.length===1)award('First Click');if(zonesSeen.length===4)award('Zone Explorer');if(name==='The Inspection Post')toastKey('toast.inspectionFound');if(zonesSeen.length>=8){award('Atlas Complete');toastKey('toast.atlasComplete');}}}
var WORK_DOMAINS={'echo-ai-assistant':'ai','seo-geo-audit-toolkit':'seo','phishing-awareness-trainer':'cyber','social-media-planner':'social','crm-pipeline-dashboard':'crm','ai-workflow-automation':'ai','campaign-roi-calculator':'social','ai-support-copilot':'ai','soc-log-triage':'cyber','atlas-runner':'game-dev'};
function seeWork(slug,domain){if(!slug||!Object.prototype.hasOwnProperty.call(WORK_DOMAINS,slug))return;try{localStorage.setItem('atlas-visit-'+slug,'1');}catch(e){}syncWorkshops();if(workSeen.indexOf(slug)<0){workSeen.push(slug);jstore('atlas-workshops',workSeen);renderHUD();toastKey('toast.workshopVisited',{workshop:workLabel(slug)});award('Workshop Visitor');if(domainsSeen.length>=4)award('All Domains');if(workSeen.length>=10)toastKey('toast.allWorkshops');}}
window.addEventListener('storage',function(e){if(!e.key||e.key.indexOf('atlas-')===0)renderHUD();});
window.addEventListener('pageshow',function(){renderHUD();});
window.addEventListener('focus',function(){renderHUD();});
document.addEventListener('visibilitychange',function(){if(!document.hidden)renderHUD();});
renderHUD();
document.addEventListener('DOMContentLoaded',function(){renderHUD();});
window.AtlasHUD={sync:renderHUD,count:function(){return workSeen.length;},slugs:function(){return workSeen.slice();}};
/* catch late demo writes / bfcache restores in the first seconds after load */
var _hudSyncN=0;var _hudSyncT=setInterval(function(){renderHUD();if(++_hudSyncN>=6)clearInterval(_hudSyncT);},800);
var hudClose=document.getElementById('hudClose');if(hudClose)hudClose.addEventListener('click',function(){if(hud)hud.classList.remove('show');sstore('atlas-hud-off','1');});
window.addEventListener('scroll',function(){if(window.scrollY>240)showHUD();},{passive:true});
if(window.scrollY>240)showHUD();
/* v8.4.1: HUD gets out of the way while scrolling down through content
   (it covered stat cards on phones); it returns on scroll up / near top. */
var _hudLastY=window.scrollY,_hudTick=false,_hudFadeT=null;
/* v8.5: HUD auto-fades after 3.5s so it never sits over reading text;
   scroll-up / zone progress brings it back briefly. */
function _hudFadeSoon(){if(_hudFadeT)clearTimeout(_hudFadeT);_hudFadeT=setTimeout(function(){if(hud&&!hud.matches(':hover')&&!hud.contains(document.activeElement))hud.classList.add('hud-hide');},3500);}
var _hudStopT=null,_hudScrolling=false;
window.addEventListener('scroll',function(){
 if(_hudTick)return;_hudTick=true;
 requestAnimationFrame(function(){
  _hudTick=false;
  if(!hud||!hud.classList.contains('show')){_hudLastY=window.scrollY;return;}
  var y=window.scrollY;
  /* v8.8.2: get out of the way the moment scrolling starts (either
     direction); fade back in only once scrolling has stopped. */
  if(Math.abs(y-_hudLastY)>2){_hudScrolling=true;hud.classList.add('hud-hide');}
  if(_hudStopT)clearTimeout(_hudStopT);
  _hudStopT=setTimeout(function(){_hudScrolling=false;if(hud&&hud.classList.contains('show'))hud.classList.remove('hud-hide');},500);
  _hudLastY=y;
 });
},{passive:true});
/* v8.4.1.1 (auditor D2): hologram cluster gets out of the way while
   scrolling down through content on phones — it shrinks/fades and the
   chat pill compacts (html.holo-quiet / html.holo-compact, styled in
   shiv.css); scrolling up or returning near the top restores it. Runs
   independently of the HUD state so it works even with the HUD off. */
var _holoLastY=window.scrollY,_holoTick=false;
window.addEventListener('scroll',function(){
 if(_holoTick)return;_holoTick=true;
 requestAnimationFrame(function(){
  _holoTick=false;
  var y=window.scrollY,root=document.documentElement;
  root.classList.toggle('holo-compact',y>560);
  if(y>560&&y>_holoLastY+6)root.classList.add('holo-quiet');
  else if(y<_holoLastY-4||y<=560)root.classList.remove('holo-quiet');
  _holoLastY=y;
 });
},{passive:true});
/* v8.4.1.2 (user iPhone footer test): while the footer is in view the
   hologram cluster steps aside entirely (html.holo-footer, styled in
   shiv.css) so it can never cover the footer CTA or legal links. The
   footer is the conversion zone; Shiv returns as soon as the reader
   scrolls back up into content. Threshold: footer top above 60% of
   the viewport height. */
(function(){
 var foot=document.querySelector('footer');if(!foot)return;
 function check(){
  var r=foot.getBoundingClientRect();
  document.documentElement.classList.toggle('holo-footer',r.top<window.innerHeight*0.6&&r.bottom>0);
 }
 var tick=false;
 window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;check();});},{passive:true});
 window.addEventListener('resize',check,{passive:true});
 check();
})();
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
document.querySelectorAll('.dock-link,.dock-menu a,.nav-links a,.mobile-menu a').forEach(function(a){a.addEventListener('click',function(){var h=a.getAttribute('href')||'';var i=h.indexOf('#');if(i>=0){var zn=zoneNameFor(h.slice(i));if(zn)seeZone(zn);}});});
/* Workshops visited: any demo link anywhere counts (delegation) */
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a'):null;if(!a||!a.href)return;var m=a.href.match(/github\.io\/([a-z0-9-]+)/);if(m&&WORK_DOMAINS[m[1]])seeWork(m[1],WORK_DOMAINS[m[1]]);});
document.querySelectorAll('.proj[data-workshop]').forEach(function(card){var slug=card.getAttribute('data-workshop'),dom=card.getAttribute('data-domain');card.querySelectorAll('details.built').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)seeWork(slug,dom);});});});
/* Filters */
function applyFilter(f){
 var visible=0;
 document.querySelectorAll('#archiveGrid .proj').forEach(function(p){
  var show=(f==='all'||p.getAttribute('data-domain')===f);
  p.classList.toggle('filter-hidden',!show);
  p.style.display=show?'':'none';
  if(show){visible++;p.classList.add('revealed');p.style.opacity='1';p.style.transform='none';}
 });
 var empty=document.getElementById('archiveEmpty');if(empty){empty.hidden=visible!==0;empty.textContent=t('ws.empty');}
 if(window.ScrollTrigger&&window.ScrollTrigger.refresh)window.ScrollTrigger.refresh();
 return visible;
}
document.querySelectorAll('.filter-chip').forEach(function(ch){ch.addEventListener('click',function(){document.querySelectorAll('.filter-chip').forEach(function(c){c.classList.remove('active');c.setAttribute('aria-pressed','false');});ch.classList.add('active');ch.setAttribute('aria-pressed','true');applyFilter(ch.getAttribute('data-filter'));});});
applyFilter('all');
window.AtlasFilters={apply:applyFilter,count:function(f){var n=0;document.querySelectorAll('#archiveGrid .proj').forEach(function(p){if(f==='all'||p.getAttribute('data-domain')===f)n++;});return n;}};
/* CV badge */
document.querySelectorAll('a[href$="resume.pdf"], a[href$="resume-ja.pdf"]').forEach(function(a){a.addEventListener('click',function(){award('CV Downloaded');});});
/* Easter egg */
var photo=document.getElementById('profilePhoto'),clicks=0,egg=document.getElementById('eggNote');
if(photo){photo.addEventListener('error',function(){var src=photo.parentElement&&photo.parentElement.querySelector('source');if(src){src.remove();photo.src='assets/profile-v3.jpg';}});}
if(photo)photo.addEventListener('click',function(){clicks++;if(clicks>=3){if(egg)egg.hidden=false;award('Easter Egg Found');clicks=0;}});
var ec=document.getElementById('eggClose');if(ec&&egg)ec.addEventListener('click',function(){egg.hidden=true;});
/* Counters: start when visible, ease out from a sensible floor, exact final values */
function runCounter(el){var end=parseFloat(el.getAttribute('data-count')),dec=parseInt(el.getAttribute('data-decimals')||'0',10),suf=el.getAttribute('data-suffix')||'';
function fmt(v){return v.toFixed(dec)+suf;}
if(reduced){el.textContent=fmt(end);return;}
/* v8.5 toolkit: Anime.js eased count-up (React Bits CountUp pattern);
   falls through to the built-in rAF counter when unavailable. */
if(window.anime&&window.anime.animate){var _from=dec>0?Math.max(0,end-1.67):Math.floor(end*0.6);var _obj={v:_from};window.anime.animate(_obj,{v:end,duration:1200,ease:'outExpo',onUpdate:function(){el.textContent=fmt(_obj.v);},onComplete:function(){el.textContent=fmt(end);}});return;}
var from=dec>0?Math.max(0,end-1.67):Math.floor(end*0.6),st=null,dur=1000;
function step(ts){if(!st)st=ts;var p=Math.min((ts-st)/dur,1);var e=1-Math.pow(1-p,3);el.textContent=fmt(from+(end-from)*e);if(p<1)requestAnimationFrame(step);else el.textContent=fmt(end);}
requestAnimationFrame(step);}
var counters=Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
if('IntersectionObserver' in window&&!reduced){var cio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){runCounter(en.target);cio.unobserve(en.target);}});},{threshold:.12,rootMargin:'0px 0px 18% 0px'});counters.forEach(function(el){cio.observe(el);});}
else counters.forEach(runCounter);
/* Role rotator */
var ROLE_KEYS=['role.frontEnd','role.aiBuilder','role.seoGeo','role.cyberGrad','role.techSupport'],ri=0;
function renderRole(){var el=document.getElementById('typed');if(el)el.textContent=t(ROLE_KEYS[ri]);}
renderRole();
if(!reduced)setInterval(function(){ri=(ri+1)%ROLE_KEYS.length;renderRole();},2600);
/* Route progress + IST clock + copy link */
var fill=document.getElementById('routeFill');
var fillTick=false;window.addEventListener('scroll',function(){if(fillTick)return;fillTick=true;requestAnimationFrame(function(){fillTick=false;var h=document.documentElement;var p=h.scrollTop/Math.max(h.scrollHeight-h.clientHeight,1);if(fill)fill.style.height=(p*100)+'%';});},{passive:true});
function clock(){var lt=document.getElementById('localTime');if(lt){var loc=(window.AtlasI18n&&window.AtlasI18n.lang==='ja')?'ja-JP':'en-IN';lt.textContent=new Date().toLocaleTimeString(loc,{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});}}clock();setInterval(clock,30000);
var cl=document.getElementById('copyLink');if(cl)cl.addEventListener('click',function(){var url=location.href;if(navigator.clipboard)navigator.clipboard.writeText(url).then(function(){toastKey('toast.linkCopied');});else toast(url);});
/* Re-render dynamic UI on language change (game state untouched) */
if(window.AtlasI18n&&window.AtlasI18n.onChange){window.AtlasI18n.onChange(function(l){renderBadges();rerenderToasts();renderRole();clock();renderHUD();toastKey('toast.langChanged',{lang:l==='ja'?'日本語':'English'});});}
/* Shortcuts */
var targets=['#story','#projects','#experience','#trophies','#skills','#library','#inspection','#faq'];
function shortcutsOn(){return store('atlas-shortcuts')!=='off';}
var scToggle=document.getElementById('shortcutsToggle');
if(scToggle){scToggle.checked=shortcutsOn();scToggle.addEventListener('change',function(){store('atlas-shortcuts',scToggle.checked?'on':'off');});}
document.addEventListener('keydown',function(e){
 var tag=e.target&&e.target.tagName;
 if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(e.target&&e.target.isContentEditable))return; /* never fire while typing */
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='?'&&!(e.target&&e.target.closest&&e.target.closest('input,textarea,select'))){var h=document.getElementById('shortcutsHelp');if(h)h.hidden=!h.hidden;return;} /* help stays reachable so the off-switch can be found */
 if(!shortcutsOn())return; /* WCAG 2.1.4: single-key shortcuts can be turned off */
 if(e.key>='1'&&e.key<='8'){var el=document.querySelector(targets[+e.key-1]);if(el){seeZone(el.getAttribute('data-zone-section'));el.scrollIntoView({behavior:reduced?'auto':'smooth'});}}if(e.key==='t'||e.key==='T'){if(toggle)toggle.click();}});
/* Tilt (fine pointers, motion ok) */
if(!reduced&&window.matchMedia('(pointer:fine)').matches){document.querySelectorAll('.proj').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateY('+(x*4)+'deg) rotateX('+(-y*4)+'deg)';});c.addEventListener('mouseleave',function(){c.style.transform='';});});
var ring=document.getElementById('cursorRing');if(ring){ring.hidden=false;document.addEventListener('mousemove',function(e){ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';});}}
/* Reveals: content-first. Elements are visible by default; JS adds a
   subtle pre-reveal state only when an observer is available, triggers
   well before the element reaches the viewport, and a safety timer
   reveals everything so no section can stay blank. */
(function(){
 var els=Array.prototype.slice.call(document.querySelectorAll('section .card, section .proj')).filter(function(el){return !el.querySelector('#profilePhoto');}); /* hero photo card is never reveal-gated (blank-photo bug) */
 function revealAll(){els.forEach(function(el){el.classList.add('revealed');el.style.opacity='1';el.style.transform='none';});}
 window.addEventListener('pageshow',function(){revealAll();}); /* bfcache return: never leave content at reveal-init opacity */
 if(reduced||!('IntersectionObserver' in window)){revealAll();return;}
 els.forEach(function(el){el.classList.add('reveal-init');});
 var rio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('revealed');rio.unobserve(en.target);}});},{threshold:.01,rootMargin:'0px 0px 22% 0px'});
 els.forEach(function(el){rio.observe(el);});
 setTimeout(revealAll,1600);
 window.addEventListener('load',function(){setTimeout(revealAll,300);});
})();

/* Network-aware Shiv loader: slow connections get a static pill only.
   Fast connections lazy-load Three.js + hero + Shiv after first paint/idle.
   Shiv adds zero blocking resources to the critical path. */
(function(){
 var pill=document.getElementById('shivLitePill');
 var state={loaded:false,loading:false,slow:false,three:false,error:null};
 function isSlowConnection(conn){
  if(!conn)return false;
  if(conn.saveData)return true;
  var et=String(conn.effectiveType||'').toLowerCase();
  if(et==='slow-2g'||et==='2g'||et==='3g')return true;
  if(typeof conn.downlink==='number'&&conn.downlink>0&&conn.downlink<1.5)return true;
  return false;
 }
 function conn(){return navigator.connection||navigator.mozConnection||navigator.webkitConnection||null;}
 function setPill(mode){
  if(!pill)return;
  if(mode==='loading'){pill.disabled=true;pill.setAttribute('data-i18n','common.loadingShiv');pill.textContent=t('common.loadingShiv');}
  else if(mode==='paused'){pill.disabled=false;pill.setAttribute('data-i18n','common.shivPaused');pill.textContent=t('common.shivPaused');}
  else{pill.disabled=false;pill.setAttribute('data-i18n','common.chatShiv');pill.textContent=t('common.chatShiv');}
 }
 function loadStyle(href){return new Promise(function(res,rej){var l=document.createElement('link');l.rel='stylesheet';l.href=href;l.onload=function(){res(true);};l.onerror=function(){rej(new Error('style '+href));};document.head.appendChild(l);});}
 function loadScript(src,timeoutMs){return new Promise(function(res,rej){var sc=document.createElement('script');sc.src=src;sc.defer=true;var done=false;var to=setTimeout(function(){if(!done){done=true;rej(new Error('timeout '+src));}},timeoutMs||8000);sc.onload=function(){if(!done){done=true;clearTimeout(to);res(true);}};sc.onerror=function(){if(!done){done=true;clearTimeout(to);rej(new Error('script '+src));}};document.body.appendChild(sc);});}
 function loadShiv(openOnLoad){
  if(window.Shiv){state.loaded=true;document.documentElement.classList.add('shiv-loaded');if(pill)pill.remove();if(openOnLoad)window.Shiv.openChat();return Promise.resolve(true);} /* shiv.html loads shiv.js directly */
  if(document.querySelector('script[src*="shiv.js"]')){ /* page loads shiv.js itself (shiv.html): wait for it, never inject a second copy (duplicate-widget bug) */
   state.loading=true;if(openOnLoad)window.__shivOpenOnLoad=true;
   return new Promise(function(res){var tries=0;var iv=setInterval(function(){tries++;if(window.Shiv){clearInterval(iv);state.loaded=true;state.loading=false;document.documentElement.classList.add('shiv-loaded');if(pill)pill.remove();if(openOnLoad)window.Shiv.openChat();res(true);}else if(tries>80){clearInterval(iv);state.loading=false;state.error='shiv.js tag present but Shiv never booted';setPill('paused');res(false);}},100);});
  }
  if(state.loaded){if(openOnLoad&&window.Shiv)window.Shiv.openChat();return Promise.resolve(true);}
  if(state.loading)return Promise.resolve(false);
  state.loading=true;state.error=null;setPill('loading');
  if(openOnLoad)window.__shivOpenOnLoad=true;
  return loadStyle('shiv.css?v=60').catch(function(){return true;})
   .then(function(){if(document.getElementById('hero-canvas'))return loadScript('hero.js?v=59',4000).catch(function(){return true;});return true;})
   .then(function(){return loadScript('assets/shiv-app/shiv-engine.js?v=59',8000);})
   .then(function(){return loadScript('shiv-ai-client.js?v=59',4000).catch(function(){return true;});}) /* Shiv AI client (Gemini fallback); failure = rule-only chat */
   .then(function(){return loadScript('shiv.js?v=62',8000);})
   .then(function(){state.loaded=true;state.loading=false;document.documentElement.classList.add('shiv-loaded');if(pill)pill.remove();return true;})
   .catch(function(e){state.loading=false;state.error=String(e&&e.message||e);setPill('paused');return false;});
 }
 function scheduleLoad(){
  var run=function(){loadShiv(false);};
  if(window.requestIdleCallback)requestIdleCallback(run,{timeout:1500});
  else setTimeout(run,1200);
 }
 function evaluate(){
  /* Shiv AI page: Shiv IS the page — never gate him behind the network
     check (live blocker: slow-connection detection left "Loading Shiv…"
     stuck forever). Load immediately. */
  if(document.getElementById('shiv-page')){if(!state.loaded&&!state.loading)loadShiv(false);
   /* watchdog: the loading indicator must never stick, even if shiv.js fails to load */
   setTimeout(function(){var ld=document.getElementById('shivLoading');if(ld&&!document.querySelector('.shiv-svg')){ld.innerHTML='';var sp=document.createElement('span');sp.textContent=t('common.chatShiv');ld.appendChild(sp);var im=document.createElement('img');im.src='assets/og-shiv.png';im.alt='Shiv';im.style.maxWidth='220px';im.style.borderRadius='16px';ld.appendChild(im);}},6000);
   return;}
  state.slow=isSlowConnection(conn())||navigator.onLine===false;
  document.documentElement.classList.toggle('shiv-slow',state.slow);
  if(state.slow){setPill(navigator.onLine===false?'paused':'ready');return;}
  if(!state.loaded&&!state.loading)scheduleLoad();
 }
 if(pill)pill.addEventListener('click',function(){loadShiv(true);});
 var c=conn();if(c&&c.addEventListener)c.addEventListener('change',evaluate);
 window.addEventListener('online',evaluate);
 window.addEventListener('offline',function(){state.slow=true;document.documentElement.classList.add('shiv-slow');if(!state.loaded)setPill('paused');});
 window.AtlasShivLoader={isSlowConnection:isSlowConnection,loadShiv:loadShiv,getState:function(){return{loaded:state.loaded,loading:state.loading,slow:state.slow,three:state.three,error:state.error};}};
 /* First paint first: two rAFs, then idle-load on fast connections. */
 requestAnimationFrame(function(){requestAnimationFrame(evaluate);});
})();

/* CV language selector: keep auto links + primary highlight in sync with site language */
function syncCvLinks(lang){document.querySelectorAll('[data-cv-auto]').forEach(function(a){a.href=lang==='ja'?'resume-ja.pdf':'resume.pdf';});document.querySelectorAll('[data-cv-lang]').forEach(function(a){a.classList.toggle('btn-primary',a.dataset.cvLang===lang);});}
window.addEventListener('atlas:langchange',function(e){syncCvLinks(e.detail&&e.detail.lang?e.detail.lang:(document.documentElement.lang==='ja'?'ja':'en'));});
document.addEventListener('atlas:langchange',function(e){syncCvLinks(e.detail&&e.detail.lang?e.detail.lang:(document.documentElement.lang==='ja'?'ja':'en'));});
syncCvLinks(document.documentElement.lang==='ja'?'ja':'en');
})();

/* ===== v8.5 (user iPhone screenshots 18 Dec 05:48 IST) ===== */
/* D2: hologram cluster steps aside while the hero is in view
   (html.holo-hero, styled in shiv.css) so it never covers the hero
   notice line, CTAs or photo. Returns once the hero scrolls away. */
(function(){
 var hero=document.querySelector('.hero');if(!hero)return;
 function check(){
  var r=hero.getBoundingClientRect();
  document.documentElement.classList.toggle('holo-hero',r.bottom>window.innerHeight*0.35&&r.top<window.innerHeight);
 }
 var tick=false;
 window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;check();});},{passive:true});
 window.addEventListener('resize',check,{passive:true});
 check();
})();
/* D4: stamp each table cell with its column header so the stacked
   phone layout can label rows (CSS td::before). Re-stamps on language
   change because headers re-render from the dictionary. */
function stampTableLabels(){
 document.querySelectorAll('table').forEach(function(tb){
  var heads=Array.prototype.map.call(tb.querySelectorAll('thead th'),function(th){return th.textContent.trim();});
  tb.querySelectorAll('tbody tr').forEach(function(tr){
   Array.prototype.forEach.call(tr.children,function(td,i){if(heads[i])td.setAttribute('data-label',heads[i]);});
  });
 });
}
stampTableLabels();
if(window.AtlasI18n&&window.AtlasI18n.onChange)window.AtlasI18n.onChange(function(){setTimeout(stampTableLabels,0);});
/* Toolkit note: Anime.js count-ups live inside runCounter (above);
   the ridge line-draw lives in hero.js. */
