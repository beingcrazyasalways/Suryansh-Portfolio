// Portfolio v3 interactions: preloader, Lenis + GSAP choreography, cursor, magnetic buttons,
// tilt cards, counters, typing rotator, marquee, horizontal projects. Original code.
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer:fine)').matches;
  var hasGsap = typeof gsap !== 'undefined';
  if (!hasGsap) document.documentElement.classList.add('no-gsap');
  if (reduced) document.documentElement.classList.add('reduced');

  /* ---------- Typing rotator ---------- */
  var roles = ['Front-End Developer', 'AI Automation Builder', 'SEO & GEO Specialist', 'Cyber Security', 'WordPress Developer'];
  var typedEl = document.getElementById('typed');
  if (typedEl && !reduced) {
    var ri = 0, ci = roles[0].length, deleting = false;
    (function tick() {
      var word = roles[ri];
      typedEl.textContent = word.slice(0, ci);
      var delay = deleting ? 42 : 82;
      if (!deleting && ci === word.length) { delay = 1700; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 380; }
      ci += deleting ? -1 : 1;
      setTimeout(tick, delay);
    })();
  }

  /* ---------- Counters ---------- */
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduced || !hasGsap) { el.textContent = target.toFixed(dec) + suffix; return; }
    var obj = { v: 0 };
    gsap.to(obj, { v: target, duration: 1.8, ease: 'power3.out', onUpdate: function () { el.textContent = obj.v.toFixed(dec) + suffix; } });
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else { counters.forEach(runCounter); }

  /* ---------- Marquee (velocity-reactive) ---------- */
  var marquee = document.getElementById('marquee');
  var mqTween = null;
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML;
    if (hasGsap && !reduced) {
      mqTween = gsap.to(marquee, { xPercent: -50, ease: 'none', duration: 26, repeat: -1 });
    }
  }

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('.burger');
  var mobileMenu = document.querySelector('.mobile-menu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { mobileMenu.classList.remove('open'); }); });
  }

  /* ---------- Local time ---------- */
  var timeEl = document.getElementById('local-time');
  if (timeEl) {
    var fmt = function () { timeEl.textContent = 'Local time ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST'; };
    fmt(); setInterval(fmt, 60000);
  }

  /* ---------- Tilt cards ---------- */
  if (fine && !reduced) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * 9).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * 11).toFixed(2) + 'deg) translateY(-3px)';
        card.style.setProperty('--gx', (px * 100) + '%');
        card.style.setProperty('--gy', (py * 100) + '%');
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (fine && !reduced) {
    document.querySelectorAll('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = 'translate(' + (x * 0.28) + 'px,' + (y * 0.28) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- Custom cursor ---------- */
  var dot = document.querySelector('.cursor-dot'), ring = document.querySelector('.cursor-ring');
  if (fine && dot && ring && !reduced) {
    var mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; }, { passive: true });
    (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(loop); })();
    document.querySelectorAll('a, button, [data-tilt]').forEach(function (el) {
      el.addEventListener('pointerenter', function () { ring.classList.add('hovering'); });
      el.addEventListener('pointerleave', function () { ring.classList.remove('hovering'); });
    });
  }

  /* ---------- Preloader + hero intro (one timeline) ---------- */
  var preloader = document.getElementById('preloader');
  var preFill = document.getElementById('pre-fill');
  var preNum = document.getElementById('pre-num');
  var seen = false;
  try { seen = sessionStorage.getItem('st-preloaded') === '1'; } catch (e) {}
  function heroIntro() {
    if (!hasGsap || reduced) return;
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.hero-title .line > span', { y: 0, duration: 1.05, stagger: 0.12 })
      .fromTo('.reveal-hero', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09 }, '-=0.55');
  }
  function finishPreload() {
    if (preloader) preloader.classList.add('done');
    try { sessionStorage.setItem('st-preloaded', '1'); } catch (e) {}
    heroIntro();
  }
  if (!preloader || seen || reduced) {
    if (preloader) preloader.classList.add('done');
    if (hasGsap && !reduced) gsap.set('.hero-title .line > span', { y: 0 });
    heroIntro();
  } else {
    var p = 0;
    var iv = setInterval(function () {
      p = Math.min(100, p + Math.random() * 16 + 6);
      if (preFill) preFill.style.width = p + '%';
      if (preNum) preNum.textContent = Math.floor(p);
      if (p >= 100) { clearInterval(iv); setTimeout(finishPreload, 180); }
    }, 90);
    setTimeout(finishPreload, 2400); // hard cap
  }

  /* ---------- Lenis + GSAP ScrollTrigger ---------- */
  if (!hasGsap) return;
  gsap.registerPlugin(ScrollTrigger);
  var lenis = null;
  if (typeof Lenis !== 'undefined' && !reduced) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', function (e) {
      ScrollTrigger.update();
      if (mqTween && e && typeof e.velocity === 'number') mqTween.timeScale(1 + Math.min(3, Math.abs(e.velocity) * 0.35));
    });
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        var target = document.querySelector(a.getAttribute('href'));
        if (target) { ev.preventDefault(); lenis.scrollTo(target, { offset: -70 }); }
      });
    });
  }

  if (!reduced) {
    // Generic reveals
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.95, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    gsap.utils.toArray('.reveal-group').forEach(function (group) {
      gsap.fromTo(group.children, { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: group, start: 'top 86%' } });
    });
    // Split-line headline reveals (word-mask style, no plugin needed)
    document.querySelectorAll('.split-lines').forEach(function (h) {
      gsap.fromTo(h, { opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.05, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
    });
    // Timeline progress
    var tProg = document.querySelector('.t-progress');
    if (tProg) {
      gsap.to(tProg, { height: '100%', ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.6 } });
    }
    // Horizontal projects (desktop only)
    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function () {
      var track = document.getElementById('projects-track');
      var bar = document.getElementById('proj-progress');
      if (!track) return;
      var getDist = function () { return Math.max(0, track.scrollWidth - window.innerWidth + 80); };
      var tween = gsap.to(track, {
        x: function () { return -getDist(); }, ease: 'none',
        scrollTrigger: {
          trigger: '.projects-section', start: 'top top', end: function () { return '+=' + getDist(); },
          pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: function (self) { if (bar) bar.style.width = (self.progress * 100) + '%'; }
        }
      });
      return function () { tween.scrollTrigger && tween.scrollTrigger.kill(); tween.kill(); gsap.set(track, { x: 0 }); };
    });
    // Parallax meshes
    gsap.utils.toArray('.mesh').forEach(function (m) {
      gsap.to(m, { y: 90, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } });
    });
  } else {
    gsap.set('.reveal, .reveal-group > *', { opacity: 1, y: 0 });
  }
})();
