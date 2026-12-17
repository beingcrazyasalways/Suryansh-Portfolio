(function(){
"use strict";
var canvas=document.getElementById('hero-canvas');if(!canvas||!window.THREE)return;
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function colors(){var light=document.documentElement.getAttribute('data-theme')==='light';return{line:light?0x17181A:0xEDE9E1,faint:light?0x5C6268:0x9BA1A8,ember:light?0xB97A14:0xE9A13B};}
var renderer;try{renderer=new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:true});}catch(e){return;}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
var scene=new THREE.Scene();var camera=new THREE.PerspectiveCamera(45,1,0.1,100);camera.position.set(0,2.2,9);
var group=new THREE.Group();scene.add(group);
/* Mountain ridge: thin line segments */
function ridge(y,z,seed){var pts=[];var n=28;for(var i=0;i<n;i++){var x=-7+i*(14/(n-1));var h=Math.abs(Math.sin(i*1.7+seed))*2.2+Math.cos(i*.6+seed)*.5;pts.push(new THREE.Vector3(x,y+h,z));}var g=new THREE.BufferGeometry().setFromPoints(pts);return new THREE.Line(g,new THREE.LineBasicMaterial({color:colors().line,transparent:true,opacity:1}));}
var r1=ridge(-1.6,-1,1),r2=ridge(-1.9,0,4),r3=ridge(-2.2,1,8);r2.material.opacity=.72;r3.material.opacity=.5;group.add(r1,r2,r3);
/* Contour verticals */
var vpts=[];for(var i=0;i<28;i++){var x=-7+i*(14/27);var h=Math.abs(Math.sin(i*1.7+4))*2.2+Math.cos(i*.6+4)*.5;vpts.push(new THREE.Vector3(x,-2.4,0),new THREE.Vector3(x,-1.9+h,0));}
var vg=new THREE.BufferGeometry().setFromPoints(vpts);var vlines=new THREE.LineSegments(vg,new THREE.LineBasicMaterial({color:colors().faint,transparent:true,opacity:.55}));group.add(vlines);
/* Compass rings */
function ring(rad,tilt){var pts=[];for(var i=0;i<=72;i++){var a=i/72*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*rad,Math.sin(a)*rad,0));}var g=new THREE.BufferGeometry().setFromPoints(pts);var l=new THREE.Line(g,new THREE.LineBasicMaterial({color:colors().faint,transparent:true,opacity:.95}));l.rotation.x=tilt;return l;}
var ring1=ring(3.4,1.1),ring2=ring(4.1,.6);ring1.position.y=.6;ring2.position.y=.6;group.add(ring1,ring2);
/* Ember sun */
var sun=new THREE.Mesh(new THREE.SphereGeometry(.32,24,24),new THREE.MeshBasicMaterial({color:colors().ember}));sun.position.set(2.6,1.6,-1);group.add(sun);
var sunRing=ring(.55,0);sunRing.position.copy(sun.position);group.add(sunRing);
function recolor(){var c=colors();[r1].forEach(function(r){r.material.color.setHex(c.line);});[r2,r3,vlines,ring1,ring2].forEach(function(r){r.material.color.setHex(c.faint);});sun.material.color.setHex(c.ember);sunRing.material.color.setHex(c.ember);}
document.addEventListener('atlas-theme',recolor);
new MutationObserver(recolor).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
function resize(){var w=canvas.clientWidth||canvas.parentElement.clientWidth,h=canvas.clientHeight||400;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
window.addEventListener('resize',resize);resize();
/* Drag to orbit + parallax */
var dragging=false,px=0,py=0,ry=0,rx=0,mx=0,my=0;
canvas.addEventListener('pointerdown',function(e){dragging=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',function(e){if(dragging){ry+=(e.clientX-px)*.008;rx+=(e.clientY-py)*.005;rx=Math.max(-.5,Math.min(.5,rx));px=e.clientX;py=e.clientY;}mx=(e.clientX/window.innerWidth-.5);my=(e.clientY/window.innerHeight-.5);});
canvas.addEventListener('pointerup',function(){dragging=false;});
var visible=true;if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible&&!reduced)loop();}).observe(canvas);}
function draw(t){group.rotation.y=ry+mx*.25+Math.sin(t*.0002)*.08;group.rotation.x=rx+my*.12;ring1.rotation.z=t*.00025;ring2.rotation.z=-t*.00018;sun.position.y=1.6+Math.sin(t*.0008)*.12;sunRing.position.copy(sun.position);renderer.render(scene,camera);}
function loop(){if(!visible||reduced)return;requestAnimationFrame(loop);draw(performance.now());}
if(reduced){draw(0);}else{loop();}
})();
