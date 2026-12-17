(function(){
"use strict";
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function jstore(k,v){try{if(v===undefined){var s=localStorage.getItem(k);return s?JSON.parse(s):null;}localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
/* Theme */
var toggle=document.getElementById('themeToggle');
function setTheme(t){document.documentElement.setAttribute('data-theme',t);store('atlas-theme',t);document.dispatchEvent(new CustomEvent('atlas-theme',{detail:t}));}
if(toggle)toggle.addEventListener('click',function(){var cur=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';setTheme(cur);award('Theme Switcher');toast('Theme: '+(cur==='light'?'Daylight Atlas':'Midnight Atlas'));});
/* Burger */
var burger=document.getElementById('burger'),menu=document.getElementById('mobileMenu');
if(burger&&menu)burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});
/* Press Start */
var ps=document.getElementById('pressStart');
function dismissPS(){if(ps){ps.hidden=true;}store('atlas-started','1');}
if(ps&&!reduced&&!store('atlas-started')){ps.hidden=false;var t=setTimeout(dismissPS,2000);ps.addEventListener('click',function(){clearTimeout(t);dismissPS();});document.addEventListener('keydown',function h(){clearTimeout(t);dismissPS();document.removeEventListener('keydown',h);});var sb=document.getElementById('startBtn');if(sb)sb.focus();}
else if(ps){ps.hidden=true;}
/* Toasts + badges */
var toasts=document.getElementById('toasts');
function toast(msg){if(!toasts)return;var d=document.createElement('div');d.className='toast';d.textContent=msg;toasts.appendChild(d);setTimeout(function(){d.remove();},4200);}
var BADGES=['First Click','Zone Explorer','Atlas Complete','Workshop Visitor','All Domains','CV Downloaded','Theme Switcher','Easter Egg Found'];
var badges=jstore('atlas-badges')||[];
function renderBadges(){var ul=document.getElementById('badgeList');if(!ul)return;ul.innerHTML='';BADGES.forEach(function(b){var li=document.createElement('li');li.textContent=(badges.indexOf(b)>=0?'★ ':'☆ ')+b;ul.appendChild(li);});}
function award(b){if(badges.indexOf(b)<0){badges.push(b);jstore('atlas-badges',badges);renderBadges();toast('Badge unlocked: '+b);}}
renderBadges();
var bb=document.getElementById('badgeBtn'),shelf=document.getElementById('badgeShelf');
if(bb&&shelf)bb.addEventListener('click',function(){shelf.hidden=!shelf.hidden;});
/* HUD zones + workshops */
var zonesSeen=jstore('atlas-zones')||[],workSeen=jstore('atlas-workshops')||[],domainsSeen=jstore('atlas-domains')||[];
var hudZ=document.getElementById('hudZones'),hudW=document.getElementById('hudWork'),hudDots=document.getElementById('hudDots');
function renderHUD(){if(hudZ)hudZ.textContent=zonesSeen.length+'/8';if(hudW)hudW.textContent=workSeen.length+'/8';if(hudDots){hudDots.innerHTML='';for(var i=0;i<8;i++){var d=document.createElement('i');if(i<zonesSeen.length)d.className='on';hudDots.appendChild(d);}}
document.querySelectorAll('[data-workshop]').forEach(function(c){if(workSeen.indexOf(c.getAttribute('data-workshop'))>=0)c.classList.add('visited');});
var fin=document.getElementById('finale');if(fin&&zonesSeen.length>=8)fin.hidden=false;}
function seeZone(name){if(zonesSeen.indexOf(name)<0){zonesSeen.push(name);jstore('atlas-zones',zonesSeen);renderHUD();toast('Zone discovered: '+name);if(zonesSeen.length===1)award('First Click');if(zonesSeen.length===4)award('Zone Explorer');if(name==='The Inspection Post')toast('Found the Inspection Post — honest scores inside');if(zonesSeen.length>=8){award('Atlas Complete');toast("Atlas complete — you've seen the whole map. Here's my CV ↓");}}}
function seeWork(slug,domain){if(workSeen.indexOf(slug)<0){workSeen.push(slug);jstore('atlas-workshops',workSeen);renderHUD();toast('Workshop visited: '+slug.replace(/-/g,' '));award('Workshop Visitor');if(domain&&domainsSeen.indexOf(domain)<0){domainsSeen.push(domain);jstore('atlas-domains',domainsSeen);if(domainsSeen.length>=4)award('All Domains');}if(workSeen.length>=8)toast('All 8 workshops visited — nice exploring');}}
renderHUD();
var hudClose=document.getElementById('hudClose');if(hudClose)hudClose.addEventListener('click',function(){var h=document.getElementById('hud');if(h)h.style.display='none';});
/* Markers */
var markers=Array.prototype.slice.call(document.querySelectorAll('.marker'));
markers.forEach(function(m,idx){
m.addEventListener('click',function(){award('First Click');m.classList.add('pop','stamped');seeZone(m.getAttribute('data-zone'));var el=document.querySelector(m.getAttribute('data-target'));if(el)el.scrollIntoView({behavior:reduced?'auto':'smooth'});});
m.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=markers[(idx+1)%markers.length];if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=markers[(idx-1+markers.length)%markers.length];if(n){e.preventDefault();n.focus();}});
});
/* Zone observer */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)seeZone(en.target.getAttribute('data-zone-section'));});},{threshold:.25});document.querySelectorAll('[data-zone-section]').forEach(function(s){io.observe(s);});}
/* Workshops visited */
document.querySelectorAll('.proj[data-workshop]').forEach(function(card){var slug=card.getAttribute('data-workshop'),dom=card.getAttribute('data-domain');card.querySelectorAll('.live-link').forEach(function(a){a.addEventListener('click',function(){seeWork(slug,dom);});});card.querySelectorAll('details.built').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)seeWork(slug,dom);});});});
/* Filters */
document.querySelectorAll('.filter-chip').forEach(function(ch){ch.addEventListener('click',function(){document.querySelectorAll('.filter-chip').forEach(function(c){c.classList.remove('active');});ch.classList.add('active');var f=ch.getAttribute('data-filter');document.querySelectorAll('#archiveGrid .proj').forEach(function(p){p.style.display=(f==='all'||p.getAttribute('data-domain')===f)?'':'none';});});});
/* CV badge */
document.querySelectorAll('a[href="resume.pdf"]').forEach(function(a){a.addEventListener('click',function(){award('CV Downloaded');});});
/* Easter egg */
var photo=document.getElementById('profilePhoto'),clicks=0,egg=document.getElementById('eggNote');
if(photo)photo.addEventListener('click',function(){clicks++;if(clicks>=3){if(egg)egg.hidden=false;award('Easter Egg Found');clicks=0;}});
var ec=document.getElementById('eggClose');if(ec&&egg)ec.addEventListener('click',function(){egg.hidden=true;});
/* Counters */
document.querySelectorAll('[data-count]').forEach(function(el){var end=parseFloat(el.getAttribute('data-count')),dec=parseInt(el.getAttribute('data-decimals')||'0',10),suf=el.getAttribute('data-suffix')||'';if(reduced){el.textContent=end.toFixed(dec)+suf;return;}var st=null;function step(ts){if(!st)st=ts;var p=Math.min((ts-st)/1200,1);el.textContent=(end*p).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);});
/* Role rotator */
var roles=['Front-End Developer','AI Automation Builder','SEO & GEO Specialist','Cyber Security Graduate','Tech Support Executive'],ri=0,typed=document.getElementById('typed');
if(typed&&!reduced)setInterval(function(){ri=(ri+1)%roles.length;typed.textContent=roles[ri];},2600);
/* Route progress + IST clock + copy link */
var fill=document.getElementById('routeFill');
window.addEventListener('scroll',function(){var h=document.documentElement;var p=h.scrollTop/Math.max(h.scrollHeight-h.clientHeight,1);if(fill)fill.style.height=(p*100)+'%';},{passive:true});
var lt=document.getElementById('localTime');function clock(){if(lt)lt.textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});}clock();setInterval(clock,30000);
var cl=document.getElementById('copyLink');if(cl)cl.addEventListener('click',function(){var url=location.href;if(navigator.clipboard)navigator.clipboard.writeText(url).then(function(){toast('Link copied');});else toast(url);});
/* Shortcuts */
var targets=['#story','#projects','#experience','#trophies','#skills','#library','#inspection','#faq'];
document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;if(e.key>='1'&&e.key<='8'){var el=document.querySelector(targets[+e.key-1]);if(el)el.scrollIntoView({behavior:reduced?'auto':'smooth'});}if(e.key==='t'||e.key==='T'){if(toggle)toggle.click();}if(e.key==='?'){var h=document.getElementById('shortcutsHelp');if(h)h.hidden=!h.hidden;}});
/* Tilt (fine pointers, motion ok) */
if(!reduced&&window.matchMedia('(pointer:fine)').matches){document.querySelectorAll('.proj').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateY('+(x*4)+'deg) rotateX('+(-y*4)+'deg)';});c.addEventListener('mouseleave',function(){c.style.transform='';});});
var ring=document.getElementById('cursorRing');if(ring){ring.hidden=false;document.addEventListener('mousemove',function(e){ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';});}}
/* GSAP reveals if present */
if(window.gsap&&window.ScrollTrigger&&!reduced){gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('section .card, section .proj').forEach(function(el){gsap.from(el,{y:24,opacity:0,duration:.6,scrollTrigger:{trigger:el,start:'top 88%'}});});}
})();
