/* Globe hero v8.8 — denser Orbit-type CSS-3D project globe (34/21/13 tiles).
   CSP-safe: DOM + CSSOM only (no inline style attributes, no eval).
   i18n: static copy via data-i18n; dive copy via AtlasI18n.t('proj.<slug>.*')
   with EN fallbacks so the hero works even if i18n.js is delayed.
   Themes: colours come from globe.css vars; this file only moves geometry. */
(function(){
"use strict";
var stage=document.getElementById('globeStage');if(!stage)return;
var globe=document.getElementById('globe'),gscale=document.getElementById('globeScale'),
    counter=document.getElementById('globeCounter'),dive=document.getElementById('globeDive');
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function t(key,fallback){try{if(window.AtlasI18n&&window.AtlasI18n.t){var v=window.AtlasI18n.t(key);if(v&&v!==key)return v;}}catch(e){}return fallback;}
var P=[
 {slug:"shiv",n:"Shiv AI",c:"#123B2F",a:"#4ADE80",art:"chat",u:"shiv.html",k:"Flagship · Virtual Suryansh",d:"A virtual Suryansh that answers recruiters 24×7 — character, gestures and a guarded brain that answers what it knows and honestly declines the rest."},
 {slug:"asn",n:"ASN Finserv",c:"#0E2A47",a:"#E9A13B",art:"dash",u:"https://asn-finserv-website.vercel.app",k:"Client website · Finance",d:"Client finance website with loan services, EMI calculator, booking and an admin panel — private code, public site."},
 {slug:"echo",n:"Echo AI Assistant",c:"#1B1F3B",a:"#7B5CFF",art:"chat",u:"https://beingcrazyasalways.github.io/echo-ai-assistant/",k:"Live demo · AI",d:"Browser-based AI assistant demo with real interaction logic and saved state."},
 {slug:"seo",n:"SEO · GEO Audit",c:"#3B2A12",a:"#F2994A",art:"chart",u:"https://beingcrazyasalways.github.io/seo-geo-audit-toolkit/",k:"Live demo · Search",d:"Audit toolkit that scores pages for classic SEO and AI-search (GEO) readiness."},
 {slug:"phishing",n:"Phishing Trainer",c:"#3B1220",a:"#F36B8A",art:"shield",u:"https://beingcrazyasalways.github.io/phishing-awareness-trainer/",k:"Live demo · Security",d:"Security-awareness trainer that teaches people to spot phishing, with scored scenarios."},
 {slug:"social",n:"Social Planner",c:"#122E3B",a:"#7EC8E3",art:"phone",u:"https://beingcrazyasalways.github.io/social-media-planner/",k:"Live demo · Marketing",d:"Content-planning workspace for scheduling and organising social posts."},
 {slug:"crm",n:"CRM Pipeline",c:"#14261B",a:"#4ADE80",art:"dash",u:"https://beingcrazyasalways.github.io/crm-pipeline-dashboard/",k:"Live demo · CRM",d:"CRM pipeline dashboard — leads move through stages with live totals."},
 {slug:"workflow",n:"AI Workflow",c:"#241B3B",a:"#B79CFF",art:"flow",u:"https://beingcrazyasalways.github.io/ai-workflow-automation/",k:"Live demo · Automation",d:"Visual AI-workflow automation builder demo — steps, triggers and runs."},
 {slug:"roi",n:"ROI Calculator",c:"#33240F",a:"#E9A13B",art:"chart",u:"https://beingcrazyasalways.github.io/campaign-roi-calculator/",k:"Live demo · Marketing",d:"Campaign ROI calculator that turns spend and returns into clear decisions."},
 {slug:"copilot",n:"AI Support Copilot",c:"#10262B",a:"#5ED3C6",art:"chat",u:"https://beingcrazyasalways.github.io/ai-support-copilot/",k:"Live demo · Support",d:"Support copilot demo — drafted replies grounded in a knowledge base."},
 {slug:"soc",n:"SOC Log Triage",c:"#26121E",a:"#FF8FA3",art:"dash",u:"https://beingcrazyasalways.github.io/soc-log-triage/",k:"Live demo · Security",d:"SOC log-triage console demo — sort, score and escalate security events."},
 {slug:"runner",n:"Atlas Runner",c:"#1E2A16",a:"#A6E36B",art:"game",u:"https://beingcrazyasalways.github.io/atlas-runner/",k:"Game · 3D",d:"A 3D endless-runner game — foggy mountains, ramps and music, playable in the browser."},
 {slug:"atlas",n:"Builder's Atlas",c:"#2A2118",a:"#EDE9E1",art:"web",u:"#projects",k:"This portfolio",d:"This site itself: a playable map of ten workshops, every one real and clickable."}
];
function bar(parent,css){var s=document.createElement('span');s.className='bar';for(var k in css)s.style[k]=css[k];parent.appendChild(s);return s;}
function buildArt(p){
  var art=document.createElement('div');art.className='art';art.style.background=p.c;
  var a=p.a;
  if(p.art==='dash'||p.art==='chart'){
    bar(art,{left:'10%',bottom:'18%',width:'12%',height:'34%',background:a});
    bar(art,{left:'28%',bottom:'18%',width:'12%',height:'58%',background:a,opacity:'.75'});
    bar(art,{left:'46%',bottom:'18%',width:'12%',height:'44%',background:a,opacity:'.55'});
    bar(art,{left:'64%',bottom:'18%',width:'12%',height:'70%',background:a,opacity:'.9'});
    bar(art,{left:'82%',bottom:'18%',width:'10%',height:'52%',background:'#fff',opacity:'.35'});
  }else if(p.art==='chat'){
    bar(art,{left:'10%',top:'16%',width:'52%',height:'20%',background:'#fff',opacity:'.85',borderRadius:'8px'});
    bar(art,{right:'10%',top:'44%',width:'44%',height:'20%',background:a,borderRadius:'8px'});
    bar(art,{left:'10%',top:'72%',width:'36%',height:'16%',background:'#fff',opacity:'.5',borderRadius:'8px'});
  }else if(p.art==='phone'){
    bar(art,{left:'34%',top:'10%',width:'32%',height:'82%',background:'#0B0D10',border:'2px solid '+a,borderRadius:'9px'});
    bar(art,{left:'40%',top:'22%',width:'20%',height:'8%',background:a});
    bar(art,{left:'40%',top:'38%',width:'20%',height:'8%',background:'#fff',opacity:'.5'});
    bar(art,{left:'40%',top:'54%',width:'20%',height:'8%',background:'#fff',opacity:'.35'});
  }else if(p.art==='shield'){
    var sh=bar(art,{left:'38%',top:'14%',width:'24%',height:'56%',background:a});
    sh.style.clipPath='polygon(50% 0,100% 18%,100% 55%,50% 100%,0 55%,0 18%)';
    bar(art,{left:'46%',top:'34%',width:'8%',height:'22%',background:'#fff'});
  }else if(p.art==='flow'){
    bar(art,{left:'8%',top:'38%',width:'20%',height:'24%',background:a,borderRadius:'6px'});
    bar(art,{left:'40%',top:'16%',width:'20%',height:'24%',background:'#fff',opacity:'.8',borderRadius:'6px'});
    bar(art,{left:'40%',top:'60%',width:'20%',height:'24%',background:'#fff',opacity:'.55',borderRadius:'6px'});
    bar(art,{left:'72%',top:'38%',width:'20%',height:'24%',background:a,opacity:'.75',borderRadius:'6px'});
  }else if(p.art==='game'){
    var tr=bar(art,{left:'42%',bottom:'0',width:'16%',height:'100%',background:'#fff',opacity:'.22'});
    tr.style.clipPath='polygon(38% 0,62% 0,100% 100%,0 100%)';
    bar(art,{left:'46%',bottom:'22%',width:'8%',height:'14%',background:a,borderRadius:'50%'});
  }else{
    bar(art,{left:'10%',top:'14%',width:'46%',height:'12%',background:'#fff',opacity:'.9'});
    bar(art,{left:'10%',top:'34%',width:'66%',height:'8%',background:'#fff',opacity:'.5'});
    bar(art,{left:'10%',top:'50%',width:'56%',height:'8%',background:'#fff',opacity:.35});
    bar(art,{left:'10%',bottom:'14%',width:'30%',height:'16%',background:a,borderRadius:'999px'});
  }
  var lab=document.createElement('div');lab.className='lab';
  var dot=document.createElement('i');dot.style.background=a;lab.appendChild(dot);
  lab.appendChild(document.createTextNode(p.n));
  /* Real project screenshot over the CSS art; if it ever fails to load,
     the img removes itself and the CSS art underneath shows instead. */
  var img=document.createElement('img');img.className='art-img';img.alt='';img.decoding='async';
  img.onerror=function(){if(img.parentNode)img.parentNode.removeChild(img);};
  img.src='assets/globe-tiles/'+p.slug+'.webp';
  art.appendChild(img);
  var wrap=document.createElement('div');wrap.appendChild(art);wrap.appendChild(lab);
  return wrap;
}
var RINGS_FULL=[[-66,3],[-42,6],[-16,8],[10,8],[36,6],[62,3]];
var RINGS_TAB=[[-50,3],[-22,5],[4,6],[30,5],[56,2]];
var RINGS_MOB=[[-48,3],[-16,4],[16,4],[48,2]];
var tiles=[],ry=-18,rx=10,vry=0,vrx=0,auto=reduced?0:6,diving=false,R=260,mode='full',focusIdx=0,visible=true;
function pickMode(){var w=window.innerWidth;return w<=640?'mob':(w<=1100?'tab':'full');}
function build(){
  globe.textContent='';tiles=[];
  var rings=mode==='mob'?RINGS_MOB:(mode==='tab'?RINGS_TAB:RINGS_FULL),pi=0;
  rings.forEach(function(rg){
    var lat=rg[0],n=rg[1];
    for(var i=0;i<n;i++){
      var lon=(i/n)*360+(lat===0?0:180/n);
      var p=P[pi%P.length];pi++;
      var el=document.createElement('button');el.type='button';el.className='globe-card';
      el.setAttribute('aria-label',p.n);
      el.appendChild(buildArt(p));
      (function(proj,lo,la){el.addEventListener('click',function(){openDive(proj,lo,la);});})(p,lon,lat);
      globe.appendChild(el);
      tiles.push({el:el,lon:lon,lat:lat,ringN:n,proj:p,idx:P.indexOf(p)});
    }
  });
  place();
}
function place(){
  var W=stage.clientWidth;if(!W)return;
  R=W*0.45;
  tiles.forEach(function(tl){
    var cosLat=Math.cos(tl.lat*Math.PI/180);
    var fill=mode==='mob'?0.66:(mode==='tab'?0.78:0.82);
    var w=Math.max(48,(2*Math.PI*R*cosLat/tl.ringN)*fill);
    if(mode==='mob')w=Math.min(w,122);
    var h=w*(mode==='mob'?0.60:0.72);
    tl.el.style.width=w+'px';tl.el.style.height=h+'px';
    tl.el.style.margin=(-h/2)+'px 0 0 '+(-w/2)+'px';
    tl.base='rotateY('+tl.lon+'deg) rotateX('+(-tl.lat)+'deg) translateZ('+R+'px)';
    tl.el.style.transform=tl.base;
  });
}
function facing(tl){
  var lo=(tl.lon+ry)*Math.PI/180,la=tl.lat*Math.PI/180,rxr=rx*Math.PI/180;
  var y=-Math.sin(la),z=Math.cos(lo)*Math.cos(la);
  return y*Math.sin(rxr)+z*Math.cos(rxr);
}
function draw(){
  globe.style.transform='rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)';
  var best=-2,bestT=null;
  tiles.forEach(function(tl){
    var f=facing(tl);
    tl.el.style.opacity=(f<=0?0:Math.min(1,0.14+0.86*f)).toFixed(3);
    if(tl.base)tl.el.style.transform=tl.base+' scale('+(0.82+0.26*Math.max(0,f)).toFixed(3)+')';
    tl.el.style.filter='brightness('+(0.62+0.5*Math.max(0,f)).toFixed(3)+') saturate('+(0.75+0.35*Math.max(0,f)).toFixed(3)+')';
    tl.el.style.pointerEvents=f>0.45?'auto':'none';
    tl.el.tabIndex=f>0.45?0:-1;
    if(f>best){best=f;bestT=tl;}
  });
  if(bestT&&counter){focusIdx=bestT.idx;counter.textContent=String(focusIdx+1).padStart(2,'0')+' / '+P.length;}
}
var last=performance.now();
function loop(now){
  requestAnimationFrame(loop);
  var dt=Math.min(50,now-last);last=now;
  if(!visible||diving||reduced)return;
  ry+=(auto+vry)*dt/1000;rx+=vrx*dt/1000;
  vry*=0.94;vrx*=0.94;
  rx=Math.max(-38,Math.min(38,rx));
  draw();
}
var dragging=false,px=0,py=0,moved=0;
stage.addEventListener('pointerdown',function(e){dragging=true;moved=0;px=e.clientX;py=e.clientY;});
stage.addEventListener('pointermove',function(e){
  if(!dragging)return;
  var dx=e.clientX-px,dy=e.clientY-py;
  moved+=Math.abs(dx)+Math.abs(dy);
  if(moved<6)return;
  try{stage.setPointerCapture(e.pointerId);}catch(err){}
  px=e.clientX;py=e.clientY;
  ry+=dx*0.28;rx-=dy*0.18;rx=Math.max(-38,Math.min(38,rx));
  vry=dx*2.4;vrx=-dy*1.4;
  draw();
});
['pointerup','pointercancel'].forEach(function(ev){stage.addEventListener(ev,function(){dragging=false;});});
stage.addEventListener('click',function(e){if(moved>8){e.stopPropagation();e.preventDefault();moved=0;}},true);
var anim=null,openProj=null;
function animateTo(try_,trx,done){
  if(anim)cancelAnimationFrame(anim);
  var sy=ry,sx=rx,t0=performance.now();
  function step(now){
    var k=Math.min(1,(now-t0)/700);k=1-Math.pow(1-k,3);
    ry=sy+(try_-sy)*k;rx=sx+(trx-sx)*k;draw();
    if(k<1)anim=requestAnimationFrame(step);else if(done)done();
  }
  anim=requestAnimationFrame(step);
}
function fillDive(p){
  var dimg=document.getElementById('globeDiveImg');
  if(dimg){dimg.hidden=false;dimg.alt=p.n;dimg.onerror=function(){dimg.hidden=true;};dimg.src='assets/globe-tiles/'+p.slug+'.webp';}
  document.getElementById('globeDiveKind').textContent=t('proj.'+p.slug+'.kind',p.k);
  document.getElementById('globeDiveTitle').textContent=p.n;
  document.getElementById('globeDiveText').textContent=t('proj.'+p.slug+'.desc',p.d);
  var link=document.getElementById('globeDiveLink');
  link.href=p.u;link.textContent=t('globe.diveOpen','Open live demo ↗');
  document.getElementById('globeDiveClose').textContent=t('globe.diveBack','Back to globe (Esc)');
}
function openDive(p,lon,lat){
  diving=true;openProj=p;gscale.classList.add('diving');
  fillDive(p);
  var targetRy=-lon;while(targetRy-ry>180)targetRy-=360;while(targetRy-ry<-180)targetRy+=360;
  animateTo(targetRy,lat,function(){dive.classList.add('open');var c=document.getElementById('globeDiveClose');if(c)c.focus();});
  if(counter)counter.textContent=String(P.indexOf(p)+1).padStart(2,'0')+' / '+P.length;
}
function closeDive(){dive.classList.remove('open');gscale.classList.remove('diving');diving=false;openProj=null;animateTo(ry,10);stage.focus&&stage.focus({preventScroll:true});}
var closeBtn=document.getElementById('globeDiveClose');
if(closeBtn)closeBtn.addEventListener('click',closeDive);
if(dive)dive.addEventListener('click',function(e){if(e.target===dive)closeDive();});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&diving){closeDive();return;}
  if(diving)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    var r=stage.getBoundingClientRect();
    if(r.bottom<0||r.top>window.innerHeight)return;
    focusIdx=(focusIdx+(e.key==='ArrowRight'?1:-1)+P.length)%P.length;
    var tl=tiles.filter(function(x){return x.idx===focusIdx;})[0];
    if(tl){var tr=-tl.lon;while(tr-ry>180)tr-=360;while(tr-ry<-180)tr+=360;animateTo(tr,tl.lat);}
  }
});
function relayout(){
  var m=pickMode();
  if(m!==mode){mode=m;build();}
  place();draw();
}
if('ResizeObserver' in window)new ResizeObserver(relayout).observe(stage);
if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(stage);
window.addEventListener('resize',relayout);
if(window.AtlasI18n&&window.AtlasI18n.onChange){window.AtlasI18n.onChange(function(){if(openProj)fillDive(openProj);});}
mode=pickMode();
build();draw();
if(!reduced)requestAnimationFrame(loop);
})();
