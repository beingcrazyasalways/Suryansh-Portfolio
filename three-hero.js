// Three.js hero: interactive particle-wave terrain + morphing wireframe geometry.
// Original code. Graceful: does nothing if THREE is unavailable or reduced motion is preferred.
(function () {
  'use strict';
  var canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = window.innerWidth < 768;

  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05060a, 0.055);
  var camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 2.6, 9);
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !isMobile, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Particle wave terrain
  var cols = isMobile ? 70 : 120, rows = isMobile ? 44 : 72;
  var count = cols * rows;
  var positions = new Float32Array(count * 3);
  var colors = new Float32Array(count * 3);
  var cA = new THREE.Color(0x7c5cff), cB = new THREE.Color(0x22d3ee), tmp = new THREE.Color();
  var i = 0;
  for (var r = 0; r < rows; r++) {
    for (var c = 0; c < cols; c++) {
      positions[i * 3] = (c / (cols - 1) - 0.5) * 22;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = (r / (rows - 1) - 0.5) * 14;
      tmp.copy(cA).lerp(cB, c / (cols - 1));
      colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
      i++;
    }
  }
  var geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  var mat = new THREE.PointsMaterial({ size: isMobile ? 0.055 : 0.045, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false });
  var wave = new THREE.Points(geo, mat);
  wave.position.y = -2.4;
  scene.add(wave);

  // Morphing wireframe geometry (icosahedron <-> torus knot feel via rotation + vertex pulse)
  var shapeGeo = new THREE.IcosahedronGeometry(1.55, 1);
  var basePos = shapeGeo.attributes.position.array.slice();
  var shape = new THREE.Mesh(shapeGeo, new THREE.MeshBasicMaterial({ color: 0x8b7bff, wireframe: true, transparent: true, opacity: 0.5 }));
  shape.position.set(isMobile ? 0 : 3.4, 1.1, -1.5);
  scene.add(shape);
  var core = new THREE.Mesh(new THREE.OctahedronGeometry(0.7, 0), new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.75 }));
  core.position.copy(shape.position);
  scene.add(core);

  // Floating dust
  var dustCount = isMobile ? 140 : 320;
  var dustPos = new Float32Array(dustCount * 3);
  for (var d = 0; d < dustCount; d++) {
    dustPos[d * 3] = (Math.random() - 0.5) * 24;
    dustPos[d * 3 + 1] = Math.random() * 8 - 1;
    dustPos[d * 3 + 2] = (Math.random() - 0.5) * 12;
  }
  var dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  var dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 0.04, color: 0x9fd8ff, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(dust);

  var mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
  window.addEventListener('pointermove', function (e) {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  var visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
  }

  var clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!visible) return;
    var t = clock.getElapsedTime();
    mouseX += (targetX - mouseX) * 0.045;
    mouseY += (targetY - mouseY) * 0.045;

    var pos = geo.attributes.position.array;
    var idx = 0;
    for (var r2 = 0; r2 < rows; r2++) {
      for (var c2 = 0; c2 < cols; c2++) {
        var x = pos[idx * 3], z = pos[idx * 3 + 2];
        var dist = Math.sqrt(Math.pow(x - mouseX * 6, 2) + Math.pow(z - mouseY * 3, 2));
        pos[idx * 3 + 1] = Math.sin(x * 0.55 + t * 1.1) * 0.32 + Math.cos(z * 0.7 + t * 0.8) * 0.28 + Math.max(0, 1.6 - dist * 0.35) * 0.55;
        idx++;
      }
    }
    geo.attributes.position.needsUpdate = true;

    var sp = shapeGeo.attributes.position.array;
    for (var v = 0; v < sp.length; v += 3) {
      var bx = basePos[v], by = basePos[v + 1], bz = basePos[v + 2];
      var s = 1 + Math.sin(t * 1.6 + bx * 2.2 + by * 1.7) * 0.09;
      sp[v] = bx * s; sp[v + 1] = by * s; sp[v + 2] = bz * s;
    }
    shapeGeo.attributes.position.needsUpdate = true;
    shape.rotation.x = t * 0.22 + mouseY * 0.4;
    shape.rotation.y = t * 0.3 + mouseX * 0.5;
    core.rotation.x = -t * 0.5; core.rotation.y = -t * 0.65;
    dust.rotation.y = t * 0.02;

    camera.position.x = mouseX * 1.1;
    camera.position.y = 2.6 - mouseY * 0.7;
    camera.lookAt(0, 0.2, 0);
    renderer.render(scene, camera);
  }
  if (reduced) { renderer.render(scene, camera); }
  else { animate(); }

  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }, { passive: true });
})();
