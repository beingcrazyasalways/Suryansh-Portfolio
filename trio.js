/* Device-trio showcase v2 (Rang REVISION 22 Dec 16:43 + founder depth cycle).
   One stage, three angled devices in depth. Auto-cycle focus:
   phone -> tablet -> laptop -> phone, dwell 2.8s, GSAP transitions.
   Pause on hover/touch/hold/offscreen; tap background device to focus it;
   tap front device to advance beat (enquiry -> answered -> booked).
   Project switch: swipe / arrows / dots / keyboard; cycle keeps running.
   Reduced motion / Save-Data: settled phone-front poster, manual taps work,
   no auto-cycle. Poster is the CSS default paint; this enhances. */
(function () {
  "use strict";
  var show = document.querySelector(".trio-show");
  if (!show) return;
  var stage = show.querySelector(".trio-stage");
  var tilt = show.querySelector(".trio-tilt");
  var devs = {};
  ["phone", "ipad", "laptop"].forEach(function (k) {
    devs[k] = show.querySelector('[data-dev="' + k + '"] .trio-anim');
  });
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var still = reduced || saveData;
  if (still) document.documentElement.classList.add("trio-still");
  var gsap = window.gsap || null;

  /* Focus states in design px (canvas 390x520). x,y translate; s scale;
     ry/rx rotation; o opacity; b blur px. */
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
  var focus = "phone", project = 0, beat = 0;
  var beats = [0, 0, 0];
  var paused = false, visible = false, entered = false, timer = null, resumeT = null;

  function unit() { return stage.clientWidth / 390 || 1; }
  function t(key) {
    return (window.AtlasI18n && window.AtlasI18n.t) ? window.AtlasI18n.t(key) : key;
  }

  function applyState(name, dur, ease) {
    var u = unit(), st = STATES[name];
    ORDER.forEach(function (k) {
      var v = st[k], el = devs[k];
      var props = {
        x: v.x * u, y: v.y * u, scale: v.s, rotationY: v.ry, rotationX: v.rx,
        opacity: v.o, filter: "blur(" + (v.b * u) + "px)"
      };
      if (gsap && dur > 0 && ease !== "entry") {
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
  }

  var indexEl = show.querySelector(".trio-index");
  var PROJECTS = ["sahavia", "shiv", "finance"];
  function renderTag() {
    if (indexEl) indexEl.textContent = "0" + (project + 1) + " / 03";
    var pills = show.querySelectorAll(".trio-tagpill");
    pills.forEach(function (pill, i) {
      var key = "trio." + PROJECTS[project] + ".tag" + (i + 1);
      pill.setAttribute("data-i18n", key);
      pill.textContent = t(key);
    });
  }
  function renderChips() {
    show.querySelectorAll("[data-focusbtn]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-focusbtn") === focus);
    });
    show.querySelectorAll("[data-proj]").forEach(function (b) {
      b.classList.toggle("on", parseInt(b.getAttribute("data-proj"), 10) === project);
    });
  }
  var stateEl = show.querySelector(".trio-state");
  function renderState() {
    if (!stateEl) return;
    stateEl.innerHTML = "";
    var b = document.createElement("b");
    b.textContent = t("trio.beat." + beat);
    stateEl.appendChild(b);
    stateEl.appendChild(document.createTextNode(" · " + t("trio.hint")));
  }
  function countKpis() {
    show.querySelectorAll(".layer-p" + project + " .trio-kpi-num").forEach(function (num) {
      var target = parseInt(num.getAttribute("data-kpi") || "0", 10);
      var goal = target;
      if (still || !gsap) { num.textContent = String(goal); return; }
      var obj = { v: parseInt(num.textContent, 10) || 0 };
      gsap.to(obj, { v: goal, duration: .6, ease: "power2.out", overwrite: "auto",
        onUpdate: function () { num.textContent = String(Math.round(obj.v)); } });
    });
  }

  function setFocus(name, dur) {
    focus = name;
    show.setAttribute("data-focus", name);
    applyState(name, still ? 0 : (dur === undefined ? 1 : dur));
    renderTag(); renderChips();
  }
  function schedule() {
    clearTimeout(timer);
    if (still || paused || !visible || !entered) return;
    timer = setTimeout(function () {
      var next = ORDER[(ORDER.indexOf(focus) + 1) % 3];
      setFocus(next);
      schedule();
    }, 3500);
  }
  function pauseCycle() { paused = true; clearTimeout(timer); clearTimeout(resumeT); }
  function resumeCycle() {
    clearTimeout(resumeT);
    resumeT = setTimeout(function () { paused = false; schedule(); }, 1200);
  }

  function setProject(next, animate) {
    project = ((next % 3) + 3) % 3;
    beat = beats[project];
    var swap = function () {
      show.setAttribute("data-project", String(project));
      show.setAttribute("data-beat", String(beat));
      renderTag(); renderChips(); renderState(); countKpis();
    };
    if (animate && !still && gsap) {
      var u = unit();
      var tl = gsap.timeline();
      ORDER.forEach(function (k, i) {
        tl.to(devs[k], { y: "+=" + 20 * u, rotationY: "+=8", duration: .35, ease: "power2.in" }, i * .04);
      });
      tl.add(swap, .35);
      tl.add(function () { applyState(focus, .55, "power3.out"); }, .38);
    } else {
      swap();
    }
    schedule();
  }
  function advanceBeat() {
    beat = (beat + 1) % 3;
    beats[project] = beat;
    show.setAttribute("data-beat", String(beat));
    renderState(); countKpis();
  }

  /* ---- interactions ---- */
  var downX = null, downY = null, downDev = null, dragged = false;
  function devOf(e) {
    var d = e.target.closest ? e.target.closest("[data-dev]") : null;
    return d ? d.getAttribute("data-dev") : null;
  }
  stage.addEventListener("pointerdown", function (e) {
    downX = e.clientX; downY = e.clientY; downDev = devOf(e); dragged = false;
    pauseCycle();
  });
  stage.addEventListener("pointermove", function (e) {
    if (downX === null) return;
    if (Math.abs(e.clientX - downX) > 14) dragged = true;
  });
  stage.addEventListener("pointerup", function (e) {
    if (downX === null) return;
    var dx = e.clientX - downX;
    if (Math.abs(dx) >= 56) {
      setProject(project + (dx < 0 ? 1 : -1), true);
    } else if (!dragged) {
      ripple(e);
      if (downDev && downDev !== focus) { setFocus(downDev); }
      else { advanceBeat(); }
    }
    downX = null; downDev = null;
    resumeCycle();
  });
  stage.addEventListener("pointercancel", function () { downX = null; resumeCycle(); });
  function ripple(e) {
    if (still) return;
    var r = stage.getBoundingClientRect();
    var s = document.createElement("span");
    s.className = "trio-ripple";
    s.style.left = (e.clientX - r.left) + "px";
    s.style.top = (e.clientY - r.top) + "px";
    stage.appendChild(s);
    setTimeout(function () { s.remove(); }, 600);
  }
  stage.addEventListener("mouseleave", function () {
    if (gsap && tilt) gsap.to(tilt, { rotationY: 0, rotationX: 0, duration: .6, ease: "power3.out" });
  });
  /* hover tilt follows pointer +-4deg, lerp via GSAP quickTo */
  if (gsap && tilt && !still && window.matchMedia("(pointer:fine)").matches) {
    var qy = gsap.quickTo(tilt, "rotationY", { duration: .5, ease: "power3.out" });
    var qx = gsap.quickTo(tilt, "rotationX", { duration: .5, ease: "power3.out" });
    stage.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = stage.getBoundingClientRect();
      qy(((e.clientX - r.left) / r.width - .5) * 8);
      qx(-((e.clientY - r.top) / r.height - .5) * 8);
    });
  }
  show.querySelectorAll("[data-dir]").forEach(function (b) {
    b.addEventListener("click", function () {
      setProject(project + parseInt(b.getAttribute("data-dir"), 10), true);
    });
  });
  show.querySelectorAll("[data-proj]").forEach(function (b) {
    b.addEventListener("click", function () {
      var n = parseInt(b.getAttribute("data-proj"), 10);
      if (n !== project) setProject(n, true);
    });
  });
  show.querySelectorAll("[data-focusbtn]").forEach(function (b) {
    b.addEventListener("click", function () {
      pauseCycle(); setFocus(b.getAttribute("data-focusbtn")); resumeCycle();
    });
  });
  stage.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { setProject(project + 1, true); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { setProject(project - 1, true); e.preventDefault(); }
    else if (e.key === "Enter" || e.key === " ") { advanceBeat(); e.preventDefault(); }
  });
  document.addEventListener("atlas:langchange", function () { renderTag(); renderState(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearTimeout(timer); else schedule();
  });
  var resizeT = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { applyState(focus, 0); }, 120);
  });

  /* ---- entry choreography, then cycle ---- */
  renderTag(); renderChips(); renderState(); countKpis();
  function playEntry() {
    if (entered) { schedule(); return; }
    entered = true;
    if (still) { applyState("phone", 0); return; }
    var u = unit();
    if (gsap) {
      var st = STATES.phone;
      var tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: schedule });
      tl.fromTo(devs.laptop,
          { y: (st.laptop.y + 70) * u, x: st.laptop.x * u, rotationY: 30, rotationX: 2, scale: .66, opacity: 0, filter: "blur(" + u + "px)" },
          { y: st.laptop.y * u, rotationY: 14, scale: .72, opacity: .8, duration: 1 }, 0)
        .fromTo(devs.ipad,
          { y: (st.ipad.y + 70) * u, x: st.ipad.x * u, rotationY: 34, rotationX: 2, scale: .74, opacity: 0, filter: "blur(" + u + "px)" },
          { y: st.ipad.y * u, rotationY: 16, scale: .8, opacity: .8, duration: 1 }, .15)
        .fromTo(devs.phone,
          { y: (st.phone.y + 90) * u, x: st.phone.x * u, rotationY: -34, scale: .94, opacity: 0, filter: "blur(0px)" },
          { y: st.phone.y * u, rotationY: -10, scale: 1.06, opacity: 1, duration: .9 }, .3)
        .fromTo(show.querySelectorAll(".trio-screen"),
          { opacity: .25 }, { opacity: 1, duration: .5 }, .5);
    } else {
      applyState("phone", 1);
      schedule();
    }
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        visible = en.isIntersecting;
        if (visible) playEntry(); else clearTimeout(timer);
      });
    }, { threshold: .3 });
    io.observe(stage);
  } else {
    visible = true; playEntry();
  }
  /* Test/debug handle (also lets QA drive the cycle deterministically) */
  window.__trio = {
    setFocus: setFocus, setProject: setProject, advanceBeat: advanceBeat,
    pause: pauseCycle, resume: resumeCycle,
    state: function () { return { focus: focus, project: project, beat: beat, entered: entered }; }
  };
})();
