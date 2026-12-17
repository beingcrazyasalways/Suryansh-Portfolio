(function(){
"use strict";
/* Hero ridge — lightweight 2D canvas (replaces Three.js: -149KB gzip, no CDN).
   Layered mountain ridgelines + contour verticals + compass rings + ember sun,
   drag-orbit illusion via layer parallax, theme-aware colours. */
var canvas=document.getElementById('hero-canvas');if(!canvas)return;
var ctx=canvas.getContext('2d');if(!ctx)return;
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function colors(){var light=document.documentElement.getAttribute('data-theme')==='light';return{line:light?'#17181A':'#EDE9E1',faint:light?'#5C6268':'#9BA1A8',ember:light?'#96600A':'#E9A13B'};}
var W=0,H=0,DPR=1;
function resize(){var r=canvas.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);DPR=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);if(reduced)draw(0);}
window.addEventListener('resize',resize);
function ridgePts(seed,n){var pts=[];var i;for(i=0;i<n;i++){var x=i/(n-1);var h=Math.abs(Math.sin(i*1.7+seed))*.62+Math.cos(i*.6+seed)*.14;pts.push([x,h]);}return pts;}
var R1=ridgePts(1,28),R2=ridgePts(4,28),R3=ridgePts(8,28);
function drawRidge(pts,baseY,amp,offX,stroke,alpha,width){
 ctx.beginPath();
 for(var i=0;i<pts.length;i++){var x=pts[i][0]*W+offX;var y=baseY-pts[i][1]*amp;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
 ctx.strokeStyle=stroke;ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.stroke();ctx.globalAlpha=1;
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
function draw(t){
 var c=colors();
 ctx.clearRect(0,0,W,H);
 var sway=reduced?0:Math.sin(t*.0002)*.02;
 var ox=(ry+mx*.25+sway)*W*.06, oy=(rx+my*.12)*H*.05;
 var base=H*.78, amp=H*.34;
 ctx.beginPath();
 for(var i=0;i<R2.length;i++){var x=R2[i][0]*W+ox*.6;var y=base-R2[i][1]*amp;ctx.moveTo(x,base+H*.06);ctx.lineTo(x,y);}
 ctx.strokeStyle=c.faint;ctx.globalAlpha=.4;ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=1;
 drawRidge(R3,base+H*.05,amp,ox*1.3,c.faint,.5,1);
 drawRidge(R2,base,amp,ox*.8,c.faint,.72,1);
 drawRidge(R1,base-H*.05,amp,ox*.45,c.line,1,1.2);
 var cx=W*.5+ox*.3, cy=H*.42+oy;
 drawRing(cx,cy,Math.min(W,H)*.34,.42,reduced?0:t*.00025,c.faint,.9);
 drawRing(cx,cy,Math.min(W,H)*.42,.3,reduced?0:-t*.00018,c.faint,.7);
 var sx=W*.68+ox*.5, sy=H*.3+oy+(reduced?0:Math.sin(t*.0008)*4);
 ctx.beginPath();ctx.arc(sx,sy,Math.min(W,H)*.045,0,Math.PI*2);ctx.fillStyle=c.ember;ctx.fill();
 drawRing(sx,sy,Math.min(W,H)*.075,1,0,c.ember,.9);
}
var visible=true,rafId=0;
function loop(){if(!visible||reduced)return;rafId=requestAnimationFrame(loop);draw(performance.now());}
if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible&&!reduced)loop();else if(rafId)cancelAnimationFrame(rafId);}).observe(canvas);}
document.addEventListener('atlas-theme',function(){if(reduced)draw(0);});
new MutationObserver(function(){if(reduced)draw(0);}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
resize();
if(reduced){draw(0);}else{loop();}
})();
