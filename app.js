(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile nav ---------- */
  var burger = document.querySelector('.burger');
  var links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', function () { links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  /* ---------- typing rotator ---------- */
  var typedEl = document.querySelector('.typed');
  if (typedEl) {
    var roles = [
      'Tech Support Executive',
      'Web & Security Developer',
      'Cyber Security Graduate',
      'WordPress Developer',
      'IT Sales & Marketing'
    ];
    if (reduced) {
      typedEl.textContent = roles[0];
    } else {
      var ri = 0, ci = 0, deleting = false;
      (function tick() {
        var word = roles[ri];
        ci += deleting ? -1 : 1;
        typedEl.textContent = word.slice(0, ci);
        var delay = deleting ? 38 : 72;
        if (!deleting && ci === word.length) { delay = 1700; deleting = true; }
        else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 380; }
        setTimeout(tick, delay);
      })();
    }
  }

  /* ---------- animated counters ---------- */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduced || isNaN(target)) { el.textContent = target.toFixed(decimals) + suffix; return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCounter(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- 3D tilt cards ---------- */
  if (!reduced && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (ev) {
        var r = card.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width;
        var y = (ev.clientY - r.top) / r.height;
        card.style.transform = 'perspective(900px) rotateY(' + ((x - 0.5) * 10).toFixed(2) + 'deg) rotateX(' + ((0.5 - y) * 10).toFixed(2) + 'deg) translateY(-4px)';
        card.style.setProperty('--mx', (x * 100) + '%');
        card.style.setProperty('--my', (y * 100) + '%');
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });
  }

  /* ---------- GSAP scroll reveals (progressive enhancement) ---------- */
  if (!reduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.fromTo(el, { y: 42, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%' }
      });
    });
    gsap.utils.toArray('.reveal-group').forEach(function (group) {
      gsap.fromTo(group.children, { y: 46, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 84%' }
      });
    });
  }

  /* ---------- Three.js hero background ---------- */
  var canvas = document.getElementById('hero-canvas');
  if (canvas && window.THREE && !reduced) {
    try {
      var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
      camera.position.z = 9;

      // particle field
      var count = window.innerWidth < 700 ? 500 : 1100;
      var positions = new Float32Array(count * 3);
      var colors = new Float32Array(count * 3);
      var palette = [new THREE.Color(0x7c5cff), new THREE.Color(0x22d3ee), new THREE.Color(0xf472b6), new THREE.Color(0xffffff)];
      for (var i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 26;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        var c = palette[Math.floor(Math.random() * palette.length)];
        colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
      }
      var pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      var points = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false }));
      scene.add(points);

      // rotating wireframe shapes
      var ico = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.1, 1),
        new THREE.MeshBasicMaterial({ color: 0x7c5cff, wireframe: true, transparent: true, opacity: 0.5 })
      );
      ico.position.set(3.4, 0.4, -1.5);
      scene.add(ico);
      var torus = new THREE.Mesh(
        new THREE.TorusGeometry(1.35, 0.42, 12, 42),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.35 })
      );
      torus.position.set(-4.2, -1.2, -2);
      scene.add(torus);
      var octa = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.85, 0),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, wireframe: true, transparent: true, opacity: 0.55 })
      );
      octa.position.set(-2.6, 2.2, -0.5);
      scene.add(octa);

      var mouseX = 0, mouseY = 0;
      window.addEventListener('mousemove', function (ev) {
        mouseX = (ev.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (ev.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });

      function resize() {
        var w = canvas.clientWidth || window.innerWidth;
        var h = canvas.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener('resize', resize);

      var visible = true;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
      }
      var clock = new THREE.Clock();
      (function loop() {
        requestAnimationFrame(loop);
        if (!visible) return;
        var t = clock.getElapsedTime();
        points.rotation.y = t * 0.03;
        points.rotation.x = t * 0.012;
        ico.rotation.x = t * 0.22; ico.rotation.y = t * 0.3;
        ico.position.y = 0.4 + Math.sin(t * 0.8) * 0.25;
        torus.rotation.x = t * 0.18; torus.rotation.y = t * 0.24;
        octa.rotation.y = t * 0.5; octa.rotation.x = t * 0.3;
        octa.position.y = 2.2 + Math.cos(t * 1.1) * 0.2;
        camera.position.x += (mouseX * 1.1 - camera.position.x) * 0.045;
        camera.position.y += (-mouseY * 0.7 - camera.position.y) * 0.045;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      })();
    } catch (err) {
      canvas.style.display = 'none';
    }
  } else if (canvas && reduced) {
    canvas.style.display = 'none';
  }
})();
