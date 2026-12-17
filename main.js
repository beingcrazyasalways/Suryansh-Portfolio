/* Suryansh Thakur — Portfolio v4 interactions.
   Typing rotator, counters, domain filters, tilt, GSAP reveals,
   marquee, photo parallax, mobile menu, IST clock. Original code. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;

  /* ---------- Typing rotator ---------- */
  var typed = document.getElementById('typed');
  if (typed) {
    var roles = [
      'Front-End Developer',
      'AI Automation Builder',
      'SEO & GEO Specialist',
      'Social Media Marketer',
      'CRM & Support Specialist',
      'Cyber Security Graduate'
    ];
    if (reduced) {
      typed.textContent = roles[0];
    } else {
      var ri = 0, ci = roles[0].length, deleting = false;
      (function tick() {
        var word = roles[ri];
        if (deleting) {
          ci--;
          typed.textContent = word.slice(0, ci);
          if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(tick, 350); return; }
          setTimeout(tick, 34);
        } else {
          ci++;
          typed.textContent = word.slice(0, ci);
          if (ci === word.length) { deleting = true; setTimeout(tick, 1900); return; }
          setTimeout(tick, 62);
        }
      })();
    }
  }

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  /* ---------- Counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduced || typeof gsap === 'undefined') {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }
    var obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 1.6, ease: 'power2.out',
      onUpdate: function () { el.textContent = obj.v.toFixed(decimals) + suffix; }
    });
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- Project domain filters ---------- */
  var chips = document.querySelectorAll('.filter-chip');
  var groups = document.querySelectorAll('.domain-group');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      var f = chip.getAttribute('data-filter');
      groups.forEach(function (g) {
        var show = f === 'all' || g.getAttribute('data-group') === f;
        g.classList.toggle('hidden-by-filter', !show);
        if (show && !reduced && typeof gsap !== 'undefined') {
          gsap.fromTo(g.querySelectorAll('.proj-card'),
            { opacity: 0, y: 22, rotate: -0.6 },
            { opacity: 1, y: 0, rotate: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out', clearProps: 'transform' });
        }
      });
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    });
  });

  /* ---------- Tilt (desktop, subtle) ---------- */
  if (fine && !reduced) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-py * 4).toFixed(2) + 'deg) rotateY(' + (px * 5).toFixed(2) + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  /* ---------- Marquee ---------- */
  var marquee = document.getElementById('marquee');
  if (marquee && !reduced) {
    marquee.innerHTML += marquee.innerHTML; // duplicate for seamless loop
    var mx = 0;
    (function loop() {
      mx -= 0.7;
      var half = marquee.scrollWidth / 2;
      if (-mx >= half) mx += half;
      marquee.style.transform = 'translateX(' + mx + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Photo parallax ---------- */
  var photo = document.querySelector('[data-parallax]');
  if (photo && !reduced && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(photo, {
      y: -34, rotate: 0.5, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
    });
  }

  /* ---------- Reveals ---------- */
  if (!reduced && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
    gsap.utils.toArray('.reveal-group').forEach(function (group) {
      gsap.fromTo(group.children, { opacity: 0, y: 26 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 86%' }
      });
    });
    // Hero entrance
    gsap.fromTo('.hero-copy > *', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo('.photo-frame', { opacity: 0, y: 40, rotate: 5 }, { opacity: 1, y: 0, rotate: 2, duration: 1, ease: 'power3.out', delay: 0.3 });
    gsap.fromTo('.sticker', { scale: 0 }, { scale: 1, duration: 0.55, stagger: 0.12, ease: 'back.out(2.2)', delay: 0.8 });
  }

  /* ---------- Smooth scroll (Lenis, desktop) ---------- */
  if (!reduced && typeof Lenis !== 'undefined' && fine) {
    var lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (typeof ScrollTrigger !== 'undefined') lenis.on('scroll', ScrollTrigger.update);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length > 1) {
          var target = document.querySelector(id);
          if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -70 }); }
        }
      });
    });
  }

  /* ---------- IST clock ---------- */
  var clockEl = document.getElementById('local-time');
  if (clockEl) {
    function tickClock() {
      try {
        clockEl.textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST';
      } catch (e) { clockEl.textContent = ''; }
    }
    tickClock();
    setInterval(tickClock, 30000);
  }
})();
