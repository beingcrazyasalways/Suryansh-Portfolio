(function(){
"use strict";
/* Hero ridge — lightweight 2D canvas (replaces Three.js: -149KB gzip, no CDN).
   Layered mountain ridgelines + contour verticals + compass rings + ember sun,
   drag-orbit illusion via layer parallax, theme-aware colours.
   v8.5 (user iPhone screenshots 18 Dec): ridges are now smooth curves
   (quadratic through midpoints) instead of spiky polylines, contour
   verticals are sparse and faint on phones, and the canvas fades out
   behind the stats panel (CSS mask in style.css). Anime.js (vendored,
   MIT) drives a one-time line-draw intro + ring settle; without it the
   ridge simply renders complete. */
var canvas=document.getElementById('hero-canvas');if(!canvas)return;
var ctx=canvas.getContext('2d');if(!ctx)return;
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function colors(){var light=document.documentElement.getAttribute('data-theme')==='light';return{line:light?'#17181A':'#EDE9E1',faint:light?'#5C6268':'#9BA1A8',ember:light?'#96600A':'#E9A13B'};}
var W=0,H=0,DPR=1;
function resize(){var r=canvas.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);DPR=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);if(reduced)draw(0);}
window.addEventListener('resize',resize);
/* Smooth ridge profile: layered sines (no abs() spikes), sampled densely
   so the quadratic smoothing has gentle control points. */
function ridgePts(seed,n){var pts=[];for(var i=0;i<n;i++){var x=i/(n-1);var h=.34+.26*Math.sin(i*.42+seed)+.13*Math.sin(i*.17+seed*2.3)+.06*Math.cos(i*.83+seed);pts.push([x,Math.max(.06,h)]);}return pts;}
var R1=ridgePts(1,36),R2=ridgePts(4,36),R3=ridgePts(8,36);
function drawRidge(pts,baseY,amp,offX,stroke,alpha,width,prog){
 var n=pts.length,last=Math.max(1,Math.floor(n*prog));
 ctx.beginPath();
 var x0=pts[0][0]*W+offX,y0=baseY-pts[0][1]*amp;ctx.moveTo(x0,y0);
 for(var i=1;i<last;i++){
  var x=pts[i][0]*W+offX,y=baseY-pts[i][1]*amp;
  var px=pts[i-1][0]*W+offX,py=baseY-pts[i-1][1]*amp;
  ctx.quadraticCurveTo(px,py,(px+x)/2,(py+y)/2);
 }
 var lx=pts[last-1][0]*W+offX,ly=baseY-pts[last-1][1]*amp;ctx.lineTo(lx,ly);
 ctx.strokeStyle=stroke;ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();ctx.globalAlpha=1;
}
function drawRing(cx,cy,rad,tilt,rot,stroke,alpha){
 ctx.beginPath();
 for(var i=0;i<=72;i++){var a=i/72*Math.PI*2;var x=cx+Math.cos(a+rot)*rad;var y=cy+Math.sin(a+rot)*rad*tilt;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
 ctx.closePath();ctx.strokeStyle=stroke;ctx.globalAlpha=alpha;ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=1;
}
var dragging=false,px=0,py=0,ry=0,rx=0,mx=0,my=0;
canvas.addEventListener('pointerdown',function(e){dragging=true;px=e.clientX;py=e.clientY;try{canvas.setPointerCapture(e.pointerId);}catch(err){}});
canvas.addEventListener('pointermove',function(e){if(dragging){ry+=(e.clientX-px)*.004;rx+=(e.clientY-py)*.003;rx=Math.max(-.3,Math.min(.3,rx));px=e.clientX;py=e.clientY;}mx=(e.clientX/(window.innerWidth||1)-.5);my=(e.clientY/(window.innerHeight||1)-.5);});
canvas.addEventListener('pointerup',function(){dragging=false;});
canvas.addEventListener('pointercancel',function(){dragging=false;});
/* Anime.js intro: ridges draw in left-to-right, rings settle. `intro`
   is a plain object Anime tweens; the rAF loop reads it. */
var intro={p:reduced?1:0};
if(!reduced&&window.anime&&window.anime.animate){
 window.anime.animate(intro,{p:1,duration:1600,ease:'outExpo',delay:150});
}
function draw(t){
 var c=colors();
 ctx.clearRect(0,0,W,H);
 var small=W<640;
 var sway=reduced?0:Math.sin(t*.0002)*.02;
 var ox=(ry+mx*.25+sway)*W*.06, oy=(rx+my*.12)*H*.05;
 var base=H*.8, amp=H*(small?.24:.32);
 /* contour verticals: every 3rd point, faint — texture, not scribble */
 ctx.beginPath();
 for(var i=0;i<R2.length;i+=3){var x=R2[i][0]*W+ox*.6;var y=base-R2[i][1]*amp;ctx.moveTo(x,base+H*.05);ctx.lineTo(x,y);}
 ctx.strokeStyle=c.faint;ctx.globalAlpha=small?.14:.22;ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=1;
 drawRidge(R3,base+H*.05,amp,ox*1.3,c.faint,small?.3:.42,1,intro.p);
 drawRidge(R2,base,amp,ox*.8,c.faint,small?.45:.6,1,intro.p);
 drawRidge(R1,base-H*.05,amp,ox*.45,c.line,small?.8:.92,1.2,intro.p);
 var cx=W*.5+ox*.3, cy=H*.42+oy;
 drawRing(cx,cy,Math.min(W,H)*.34,.42,reduced?0:t*.00025,c.faint,small?.35:.7);
 drawRing(cx,cy,Math.min(W,H)*.42,.3,reduced?0:-t*.00018,c.faint,small?.25:.5);
 /* v8.5.1 (F4): on phones the hero is tall, so H*.3 put the ember
    compass sun directly behind the notice line ("early Jan 2027").
    The sun + its ring are desktop-only; phones keep the calm ridges
    and faint rings, and the CSS mask fades the canvas out before the
    CTA/notice zone — hero text never sits under the compass. */
 if(!small){
  var sx=W*.68+ox*.5, sy=H*.3+oy+(reduced?0:Math.sin(t*.0008)*4);
  ctx.beginPath();ctx.arc(sx,sy,Math.min(W,H)*.045,0,Math.PI*2);ctx.fillStyle=c.ember;ctx.fill();
  drawRing(sx,sy,Math.min(W,H)*.075,1,0,c.ember,.8);
 }
}
var visible=true,rafId=0;
function loop(){if(!visible||reduced)return;rafId=requestAnimationFrame(loop);draw(performance.now());}
if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible&&!reduced)loop();else if(rafId)cancelAnimationFrame(rafId);}).observe(canvas);}
document.addEventListener('atlas-theme',function(){if(reduced)draw(0);});
new MutationObserver(function(){if(reduced)draw(0);}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
resize();
if(reduced){draw(0);}else{loop();}
})();
