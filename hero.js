/* Hero 3D — soft floating forms in the v4 palette (amber / deep green / clay).
   Light-background friendly: transparent canvas over the cream paper hero.
   Original code. Respects prefers-reduced-motion and pauses off-screen. */
(function () {
  var canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = window.innerWidth < 820;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 14;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  scene.add(new THREE.AmbientLight(0xfff3d6, 0.9));
  var key = new THREE.DirectionalLight(0xffffff, 0.9);
  key.position.set(4, 6, 6);
  scene.add(key);
  var warm = new THREE.PointLight(0xf6c667, 0.7, 40);
  warm.position.set(-6, -3, 5);
  scene.add(warm);

  var group = new THREE.Group();
  scene.add(group);

  function mat(color, opts) {
    var o = { color: color, roughness: 0.55, metalness: 0.08, flatShading: true };
    if (opts) for (var k in opts) o[k] = opts[k];
    return new THREE.MeshStandardMaterial(o);
  }

  // Main form: amber torus knot, right side
  var knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.55, 0.5, isMobile ? 90 : 140, 14),
    mat(0xd97706)
  );
  knot.position.set(4.6, 0.6, -1);
  group.add(knot);

  // Deep-green icosahedron wireframe
  var ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.15, 0),
    new THREE.MeshBasicMaterial({ color: 0x1e5b3f, wireframe: true, transparent: true, opacity: 0.75 })
  );
  ico.position.set(-5.4, 1.9, -2);
  group.add(ico);

  // Clay dodecahedron
  var dod = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), mat(0xc2552b));
  dod.position.set(-3.6, -2.4, -0.5);
  group.add(dod);

  // Small orbiting spheres
  var spheres = [];
  var sphereColors = [0x2e7d52, 0xf6c667, 0x6d4ac8, 0xc2407a];
  var sphereCount = isMobile ? 4 : 7;
  for (var i = 0; i < sphereCount; i++) {
    var s = new THREE.Mesh(
      new THREE.SphereGeometry(0.16 + Math.random() * 0.16, 20, 20),
      mat(sphereColors[i % sphereColors.length])
    );
    s.userData = {
      angle: Math.random() * Math.PI * 2,
      radius: 2.6 + Math.random() * 2.6,
      speed: 0.15 + Math.random() * 0.3,
      yBase: -1.6 + Math.random() * 3.4,
      bob: Math.random() * Math.PI * 2
    };
    group.add(s);
    spheres.push(s);
  }

  // Ring accent
  var ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.5, 0.05, 10, 80),
    new THREE.MeshBasicMaterial({ color: 0x1e5b3f, transparent: true, opacity: 0.4 })
  );
  ring.position.set(4.6, 0.6, -1.6);
  ring.rotation.x = 1.1;
  group.add(ring);

  var mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
  window.addEventListener('pointermove', function (e) {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function resize() {
    var w = canvas.clientWidth || canvas.parentElement.clientWidth;
    var h = canvas.clientHeight || canvas.parentElement.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // keep main form visible on narrow screens
    knot.position.x = w < 820 ? 2.2 : 4.6;
    ring.position.x = knot.position.x;
    ico.position.x = w < 820 ? -2.4 : -5.4;
  }
  resize();
  window.addEventListener('resize', resize);

  var visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }).observe(canvas);
  }

  var clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    var t = clock.getElapsedTime();

    targetX += (mouseX - targetX) * 0.04;
    targetY += (mouseY - targetY) * 0.04;

    knot.rotation.x = t * 0.22;
    knot.rotation.y = t * 0.3;
    knot.position.y = 0.6 + Math.sin(t * 0.7) * 0.22;

    ico.rotation.x = t * 0.35;
    ico.rotation.y = t * 0.25;
    ico.position.y = 1.9 + Math.cos(t * 0.6) * 0.18;

    dod.rotation.x = t * 0.4;
    dod.rotation.z = t * 0.28;
    dod.position.y = -2.4 + Math.sin(t * 0.8 + 1.4) * 0.2;

    ring.rotation.z = t * 0.15;

    for (var j = 0; j < spheres.length; j++) {
      var s = spheres[j], u = s.userData;
      u.angle += 0.0035 * u.speed * 4;
      s.position.set(
        Math.cos(u.angle) * u.radius,
        u.yBase + Math.sin(t * 0.9 + u.bob) * 0.3,
        Math.sin(u.angle) * u.radius * 0.45 - 1
      );
    }

    group.rotation.y = targetX * 0.18;
    group.rotation.x = targetY * 0.1;
    camera.position.x = targetX * 0.5;
    camera.position.y = -targetY * 0.35;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  if (reduced) {
    renderer.render(scene, camera); // one calm static frame
  } else {
    frame();
  }
})();
