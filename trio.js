/* Device-trio showcase v3 (founder 22 Dec 16:53: side-by-side scroll track,
   reference pattern). Three project cards in a horizontal track; each card
   runs its own depth auto-cycle phone -> tablet -> laptop (phase-offset).
   Phone/tablet: native swipe + snap, next card peeks. Desktop >=1024:
   pinned section, vertical scroll scrubs the track (GSAP ScrollTrigger),
   native track fallback if GSAP missing. Reduced motion / Save-Data:
   settled phone-front posters, manual swipe/taps, no pin, no auto-cycle. */
(function () {
  "use strict";
  var show = document.querySelector(".trio-show");
  if (!show) return;
  var wrap = show.querySelector(".trio-trackwrap");
  var track = show.querySelector(".trio-track");
  var cardEls = Array.prototype.slice.call(show.querySelectorAll(".trio-card"));
  if (!wrap || !track || !cardEls.length) return;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var still = reduced || saveData;
  if (still) document.documentElement.classList.add("trio-still");
  var gsap = window.gsap || null;
  var desktopMQ = window.matchMedia("(min-width:1024px)");

  /* Focus states in design px (canvas 390x520). */
  var STATES = {
    phone: {
      phone:  { x: 11,   y: -40, s: 1.06, ry: -10, rx: 2, o: 1,   b: 0 },
      laptop: { x: -53,  y: 26,  s: 0.72, ry: 14,  rx: 2, o: .8,  b: .6 },
      ipad:   { x: 2,    y: -3,  s: 0.8,  ry: 16,  rx: 2, o: .8,  b: .6 }
    },
    ipad: {
      ipad:   { x: -103, y: 82,  s: 1.5,  ry: -10, rx: 2, o: 1,   b: 0 },
      phone:  { x: -96,  y: -54, s: 0.8,  ry: 14,  rx: 2, o: .8,  b: .6 },
      laptop: { x: 122,  y: 21,  s: 0.7,  ry: 12,  rx: 2, o: .78, b: .8 }
    },
    laptop: {
      laptop: { x: 37,   y: 91,  s: 0.96, ry: -10, rx: 2, o: 1,   b: 0 },
      phone:  { x: 121,  y: 6,   s: 0.8,  ry: 14,  rx: 2, o: .8,  b: .6 },
      ipad:   { x: -206, y: 7,   s: 0.78, ry: 16,  rx: 2, o: .78, b: .8 }
    }
  };
  var ORDER = ["phone", "ipad", "laptop"];
  function t(key) {
    return (window.AtlasI18n && window.AtlasI18n.t) ? window.AtlasI18n.t(key) : key;
  }

  /* ---------- per-card device cycle ---------- */
  function Card(el, idx) {
    this.el = el; this.idx = idx;
    this.stage = el.querySelector(".trio-stage");
    this.tilt = el.querySelector(".trio-tilt");
    this.devs = {};
    var self = this;
    ORDER.forEach(function (k) {
      self.devs[k] = el.querySelector('[data-dev="' + k + '"] .trio-anim');
    });
    this.focus = "phone"; this.beat = 0;
    this.paused = false; this.visible = false; this.entered = false;
    this.timer = null; this.resumeT = null;
    this.phase = idx * 1200; /* neighbours rarely flip together */
    this.bind();
  }
  Card.prototype.unit = function () { return this.stage.clientWidth / 390 || 1; };
  Card.prototype.applyState = function (name, dur, entry) {
    var u = this.unit(), st = STATES[name], self = this;
    ORDER.forEach(function (k) {
      var v = st[k], el = self.devs[k];
      var props = {
        x: v.x * u, y: v.y * u, scale: v.s, rotationY: v.ry, rotationX: v.rx,
        opacity: v.o, filter: "blur(" + (v.b * u) + "px)"
      };
      if (gsap && dur > 0 && !entry) {
        var midRy = (k === name) ? -58 : 46;
        gsap.timeline({ overwrite: "auto" })
          .to(el, { x: props.x, y: props.y, scale: v.s * .92, rotationY: midRy,
                    rotationX: v.rx, opacity: v.o, filter: props.filter,
                    duration: dur / 2, ease: "power2.in" })
          .to(el, Object.assign({ duration: dur / 2, ease: "power2.out" }, props));
      } else if (gsap && dur > 0) {
        gsap.to(el, Object.assign({ duration: dur, ease: "power3.out", overwrite: "auto" }, props));
      } else if (gsap) {
        gsap.set(el, props);
      } else {
        el.style.transition = dur > 0
          ? "transform " + dur + "s cubic-bezier(.65,0,.25,1),opacity " + dur + "s,filter " + dur + "s"
          : "none";
        el.style.transform = "translate(" + props.x + "px," + props.y + "px) scale(" + v.s +
          ") rotateY(" + v.ry + "deg) rotateX(" + v.rx + "deg)";
        el.style.opacity = String(v.o);
        el.style.filter = props.filter;
      }
    });
  };
  Card.prototype.setFocus = function (name, dur) {
    this.focus = name;
    this.el.setAttribute("data-focus", name);
    this.applyState(name, still ? 0 : (dur === undefined ? 1 : dur));
    if (this.idx === active) renderChips();
  };
  Card.prototype.schedule = function (first) {
    clearTimeout(this.timer);
    if (still || this.paused || !this.visible || !this.entered || document.hidden) return;
    var self = this;
    this.timer = setTimeout(function () {
      self.setFocus(ORDER[(ORDER.indexOf(self.focus) + 1) % 3]);
      self.schedule(false);
    }, 3500 + (first ? this.phase : 0));
  };
  Card.prototype.pauseCycle = function () {
    this.paused = true; clearTimeout(this.timer); clearTimeout(this.resumeT);
  };
  Card.prototype.resumeCycle = function () {
    var self = this;
    clearTimeout(this.resumeT);
    this.resumeT = setTimeout(function () { self.paused = false; self.schedule(false); }, 1200);
  };
  Card.prototype.countKpis = function () {
    this.el.querySelectorAll(".trio-kpi-num").forEach(function (num) {
      var goal = parseInt(num.getAttribute("data-kpi") || "0", 10);
      if (still || !gsap) { num.textContent = String(goal); return; }
      var obj = { v: parseInt(num.textContent, 10) || 0 };
      gsap.to(obj, { v: goal, duration: .6, ease: "power2.out", overwrite: "auto",
        onUpdate: function () { num.textContent = String(Math.round(obj.v)); } });
    });
  };
  Card.prototype.advanceBeat = function () {
    this.beat = (this.beat + 1) % 3;
    this.el.setAttribute("data-beat", String(this.beat));
    if (this.idx === active) renderState();
    this.countKpis();
  };
  Card.prototype.playEntry = function () {
    if (this.entered) { this.schedule(false); return; }
    this.entered = true;
    if (still) { this.applyState("phone", 0); return; }
    var u = this.unit(), self = this;
    if (gsap) {
      var st = STATES.phone, d = this.devs;
      gsap.timeline({ defaults: { ease: "power3.out" },
                      onComplete: function () { self.schedule(true); } })
        .fromTo(d.laptop,
          { y: (st.laptop.y + 70) * u, x: st.laptop.x * u, rotationY: 30, rotationX: 2, scale: .66, opacity: 0, filter: "blur(" + u + "px)" },
          { y: st.laptop.y * u, rotationY: 14, scale: .72, opacity: .8, duration: 1 }, 0)
        .fromTo(d.ipad,
          { y: (st.ipad.y + 70) * u, x: st.ipad.x * u, rotationY: 34, rotationX: 2, scale: .74, opacity: 0, filter: "blur(" + u + "px)" },
          { y: st.ipad.y * u, rotationY: 16, scale: .8, opacity: .8, duration: 1 }, .15)
        .fromTo(d.phone,
          { y: (st.phone.y + 90) * u, x: st.phone.x * u, rotationY: -34, scale: .94, opacity: 0, filter: "blur(0px)" },
          { y: st.phone.y * u, rotationY: -10, scale: 1.06, opacity: 1, duration: .9 }, .3)
        .fromTo(this.el.querySelectorAll(".trio-screen"),
          { opacity: .25 }, { opacity: 1, duration: .5 }, .5);
    } else {
      this.applyState("phone", 1);
      this.schedule(true);
    }
  };
  Card.prototype.bind = function () {
    var self = this, stage = this.stage;
    var downX = null, downY = null, downDev = null, moved = false;
    function devOf(e) {
      var d = e.target.closest ? e.target.closest("[data-dev]") : null;
      return d ? d.getAttribute("data-dev") : null;
    }
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".trio-cardarrow")) return;
      downX = e.clientX; downY = e.clientY; downDev = devOf(e); moved = false;
      self.pauseCycle();
    });
    stage.addEventListener("pointermove", function (e) {
      if (downX === null) return;
      if (Math.abs(e.clientX - downX) > 12 || Math.abs(e.clientY - downY) > 12) moved = true;
    });
    stage.addEventListener("pointerup", function (e) {
      if (downX === null) return;
      if (!moved) {
        ripple(stage, e);
        if (downDev && downDev !== self.focus) self.setFocus(downDev);
        else self.advanceBeat();
        setActive(self.idx, false);
      }
      downX = null; downDev = null;
      self.resumeCycle();
    });
    stage.addEventListener("pointercancel", function () { downX = null; self.resumeCycle(); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { goTo(active + 1); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { goTo(active - 1); e.preventDefault(); }
      else if (e.key === "Enter" || e.key === " ") { self.advanceBeat(); e.preventDefault(); }
    });
    stage.addEventListener("mouseleave", function () {
      if (gsap && self.tilt) gsap.to(self.tilt, { rotationY: 0, rotationX: 0, duration: .6, ease: "power3.out" });
    });
    if (gsap && this.tilt && !still && window.matchMedia("(pointer:fine)").matches) {
      var qy = gsap.quickTo(this.tilt, "rotationY", { duration: .5, ease: "power3.out" });
      var qx = gsap.quickTo(this.tilt, "rotationX", { duration: .5, ease: "power3.out" });
      stage.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var r = stage.getBoundingClientRect();
        qy(((e.clientX - r.left) / r.width - .5) * 8);
        qx(-((e.clientY - r.top) / r.height - .5) * 8);
      });
    }
    var detailBtn = this.el.querySelector(".trio-detailbtn");
    if (detailBtn) detailBtn.addEventListener("click", function () {
      var det = self.el.querySelector(".trio-details");
      if (det) { det.open = !det.open; if (det.open) det.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" }); }
    });
  };
  function ripple(stage, e) {
    if (still) return;
    var r = stage.getBoundingClientRect();
    var s = document.createElement("span");
    s.className = "trio-ripple";
    s.style.left = (e.clientX - r.left) + "px";
    s.style.top = (e.clientY - r.top) + "px";
    stage.appendChild(s);
    setTimeout(function () { s.remove(); }, 600);
  }

  var cards = cardEls.map(function (el, i) { return new Card(el, i); });
  var active = 0;

  /* ---------- active card / controls ---------- */
  var stateEl = show.querySelector(".trio-state");
  function renderState() {
    if (!stateEl) return;
    stateEl.innerHTML = "";
    var b = document.createElement("b");
    b.textContent = t("trio.beat." + cards[active].beat);
    stateEl.appendChild(b);
    stateEl.appendChild(document.createTextNode(" · " + t("trio.hint")));
  }
  function renderChips() {
    show.querySelectorAll("[data-focusbtn]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-focusbtn") === cards[active].focus);
    });
    show.querySelectorAll("[data-proj]").forEach(function (b) {
      b.classList.toggle("on", parseInt(b.getAttribute("data-proj"), 10) === active);
    });
  }
  function setActive(i, scroll) {
    active = Math.max(0, Math.min(cards.length - 1, i));
    show.setAttribute("data-active", String(active));
    cards.forEach(function (c, j) { c.el.classList.toggle("on", j === active); });
    renderChips(); renderState();
    if (scroll) goTo(active);
  }

  /* ---------- track movement ---------- */
  var pinST = null;
  function trackShift() {
    return Math.max(0, track.scrollWidth - wrap.clientWidth);
  }
  function goTo(i) {
    i = Math.max(0, Math.min(cards.length - 1, i));
    setActive(i, false);
    if (pinST) {
      var y = pinST.start + (pinST.end - pinST.start) * (i / (cards.length - 1));
      window.scrollTo({ top: y, behavior: still ? "auto" : "smooth" });
    } else {
      var card = cards[i].el;
      var pad = parseFloat(getComputedStyle(wrap).paddingLeft) || 0;
      wrap.scrollTo({ left: card.offsetLeft - pad, behavior: still ? "auto" : "smooth" });
    }
  }
  function syncActiveFromScroll() {
    if (pinST) return;
    var pad = parseFloat(getComputedStyle(wrap).paddingLeft) || 0;
    var x = wrap.scrollLeft + pad, best = 0, bestD = Infinity;
    cards.forEach(function (c, j) {
      var d = Math.abs(c.el.offsetLeft - x);
      if (d < bestD) { bestD = d; best = j; }
    });
    if (best !== active) setActive(best, false);
  }
  var scrollTick = false;
  wrap.addEventListener("scroll", function () {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () { scrollTick = false; syncActiveFromScroll(); });
  }, { passive: true });

  show.querySelectorAll("[data-dir]").forEach(function (b) {
    b.addEventListener("click", function () {
      goTo(active + parseInt(b.getAttribute("data-dir"), 10));
    });
  });
  show.querySelectorAll("[data-proj]").forEach(function (b) {
    b.addEventListener("click", function () {
      goTo(parseInt(b.getAttribute("data-proj"), 10));
    });
  });
  show.querySelectorAll("[data-focusbtn]").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = cards[active];
      c.pauseCycle(); c.setFocus(b.getAttribute("data-focusbtn")); c.resumeCycle();
    });
  });
  document.addEventListener("atlas:langchange", renderState);
  document.addEventListener("visibilitychange", function () {
    cards.forEach(function (c) {
      if (document.hidden) clearTimeout(c.timer); else c.schedule(false);
    });
  });

  /* drag on desktop pinned track: drag maps to page scroll through the pin */
  var dragX = null;
  wrap.addEventListener("pointerdown", function (e) {
    if (!pinST || e.pointerType !== "mouse") return;
    dragX = e.clientX;
  });
  window.addEventListener("pointermove", function (e) {
    if (dragX === null || !pinST) return;
    var dx = e.clientX - dragX;
    if (Math.abs(dx) > 4) {
      var ratio = (pinST.end - pinST.start) / Math.max(1, trackShift());
      window.scrollBy(0, -dx * ratio);
      dragX = e.clientX;
    }
  });
  window.addEventListener("pointerup", function () { dragX = null; });

  /* ---------- desktop pinned scrub ---------- */
  function setupPin() {
    if (pinST) { pinST.kill(); pinST = null; }
    show.classList.remove("pinned");
    if (still || !gsap || !window.ScrollTrigger || !desktopMQ.matches) return;
    gsap.registerPlugin(window.ScrollTrigger);
    show.classList.add("pinned");
    var shift = trackShift();
    if (shift <= 0) { show.classList.remove("pinned"); return; }
    var tween = gsap.fromTo(track, { x: 0 }, {
      x: -shift, ease: "none",
      scrollTrigger: {
        trigger: show, start: "top 2%", end: "+=" + Math.round(shift * 2.2),
        pin: true, scrub: .6, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: function (self) {
          var i = Math.round(self.progress * (cards.length - 1));
          if (i !== active) setActive(i, false);
        }
      }
    });
    pinST = tween.scrollTrigger;
  }
  var resizeT = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () {
      cards.forEach(function (c) { c.applyState(c.focus, 0); });
      setupPin();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, 180);
  });

  /* ---------- visibility: entry + cycle gating per card ---------- */
  cards.forEach(function (c) { c.countKpis(); });
  setActive(0, false);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var c = cards[cardEls.indexOf(en.target)];
        if (!c) return;
        c.visible = en.isIntersecting && en.intersectionRatio > .25;
        if (c.visible) c.playEntry(); else clearTimeout(c.timer);
      });
    }, { threshold: [0, .25, .6] });
    cardEls.forEach(function (el) { io.observe(el); });
  } else {
    cards.forEach(function (c) { c.visible = true; c.playEntry(); });
  }
  setupPin();

  /* Test/debug handle (QA drives cycle/track deterministically) */
  window.__trio = {
    cards: cards,
    goTo: goTo,
    setActive: setActive,
    setFocus: function (name, dur) { cards[active].setFocus(name, dur); },
    advanceBeat: function () { cards[active].advanceBeat(); },
    pause: function () { cards.forEach(function (c) { c.pauseCycle(); }); },
    resume: function () { cards.forEach(function (c) { c.paused = false; c.schedule(false); }); },
    state: function () {
      return {
        active: active, pinned: !!pinST, pinStart: pinST ? pinST.start : null, pinEnd: pinST ? pinST.end : null,
        focus: cards[active].focus, beat: cards[active].beat,
        entered: cards.map(function (c) { return c.entered; }),
        focuses: cards.map(function (c) { return c.focus; })
      };
    }
  };
})();
