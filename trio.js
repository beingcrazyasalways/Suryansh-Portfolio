/* Device-trio choreography (Rang board 22 Dec 2026).
   Enter: laptop rises 46px/900ms, phone +180ms, iPad +360ms,
   ease cubic-bezier(.2,.8,.2,1) (GSAP CustomEase-free approx: power3.out
   matches the curve closely; exact cubic applied in IO fallback).
   Idle float + hover lift are CSS. Tap/hover advances one beat:
   enquiry -> answered -> booked; laptop KPI counts up; iPad row highlights.
   Replay: enter plays on first view and once more on scroll-back per session.
   Reduced motion / Save-Data: settled poster, static state text. */
(function () {
  "use strict";
  var stages = Array.prototype.slice.call(document.querySelectorAll(".trio-stage"));
  if (!stages.length) return;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var still = reduced || saveData;
  if (still) document.documentElement.classList.add("trio-still");

  function t(key) {
    return (window.AtlasI18n && window.AtlasI18n.t) ? window.AtlasI18n.t(key) : key;
  }
  function stateEl(stage) {
    var row = stage.closest(".trio-row");
    return row ? row.querySelector(".trio-state") : null;
  }
  function renderState(stage) {
    var el = stateEl(stage);
    if (!el) return;
    var beat = stage.getAttribute("data-beat") || "0";
    el.innerHTML = "";
    var b = document.createElement("b");
    b.textContent = t("trio.beat." + beat);
    el.appendChild(b);
    el.appendChild(document.createTextNode(" · " + t("trio.hint")));
  }
  function countKpi(stage) {
    var num = stage.querySelector(".trio-kpi-num");
    if (!num) return;
    var target = parseInt(num.getAttribute("data-kpi") || "0", 10);
    var beat = parseInt(stage.getAttribute("data-beat") || "0", 10);
    var goal = Math.round(target * (beat + 1) / 3);
    if (still) { num.textContent = String(goal); return; }
    var from = parseInt(num.textContent, 10) || 0;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / 600);
      num.textContent = String(Math.round(from + (goal - from) * p));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function advance(stage) {
    var beat = (parseInt(stage.getAttribute("data-beat") || "0", 10) + 1) % 3;
    stage.setAttribute("data-beat", String(beat));
    renderState(stage);
    countKpi(stage);
  }
  stages.forEach(function (stage) {
    renderState(stage);
    countKpi(stage);
    var hovered = false;
    stage.addEventListener("mouseenter", function () {
      if (!hovered) { hovered = true; advance(stage); }
    });
    stage.addEventListener("mouseleave", function () { hovered = false; });
    stage.addEventListener("click", function () { advance(stage); });
  });
  document.addEventListener("atlas:langchange", function () {
    stages.forEach(renderState);
  });

  if (still) return; /* settled poster */

  function playEnter(stage) {
    var lap = stage.querySelector(".trio-laptop");
    var pho = stage.querySelector(".trio-phone");
    var ipd = stage.querySelector(".trio-ipad");
    if (window.gsap) {
      var tl = window.gsap.timeline({ defaults: { ease: "power3.out", duration: 0.9 } });
      tl.fromTo(lap, { y: 46, opacity: 0 }, { y: 0, opacity: 1 }, 0)
        .fromTo(pho, { y: 46, opacity: 0 }, { y: 0, opacity: 1 }, 0.18)
        .fromTo(ipd, { y: 46, opacity: 0 }, { y: 0, opacity: 1 }, 0.36);
    } else {
      [lap, pho, ipd].forEach(function (el, i) {
        if (!el) return;
        el.style.transition = "none";
        el.style.transform = "translateY(46px)";
        el.style.opacity = "0";
        requestAnimationFrame(function () {
          el.style.transition = "transform .9s cubic-bezier(.2,.8,.2,1) " + (i * 0.18) + "s, opacity .9s cubic-bezier(.2,.8,.2,1) " + (i * 0.18) + "s";
          el.style.transform = "";
          el.style.opacity = "";
        });
      });
    }
  }

  stages.forEach(function (stage, idx) {
    var key = "trio-played-" + idx;
    var plays = 0;
    try { plays = parseInt(sessionStorage.getItem(key) || "0", 10) || 0; } catch (e) {}
    function maybePlay() {
      if (plays >= 2) return;
      plays += 1;
      try { sessionStorage.setItem(key, String(plays)); } catch (e) {}
      playEnter(stage);
    }
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.create({
        trigger: stage, start: "top 85%",
        onEnter: maybePlay, onEnterBack: maybePlay
      });
    } else if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) maybePlay(); });
      }, { threshold: 0.25 });
      io.observe(stage);
    }
  });
})();
