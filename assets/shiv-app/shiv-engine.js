/* Shiv Engine — self-contained character module.
   Sprite player (24fps optical-flow-interpolated strips) + state machine +
   bridge transitions + envelope lip-sync + blink. Source art: the user's own
   GIF animations of his character; no redrawn model.
   API: ShivEngine.create(canvas, {sprites, manual, reduced, onReady})
        -> { setState(name), render(now, envLevel, fx), setSpeaking(fn|null),
             getState(), isReady(), destroy() }
   States: idle, wave, present, speak, count, think, celebrate, hop,
           thumbsup, listen. Gesture variants via setState(name, {rate}).
   Lip-sync: speak frames are chosen by matching per-frame mouth openness to
   the voice-clip envelope level; on gesture states a mouth overlay
   (closed/small/wide, cropped from the speaking frames) follows the envelope.
   Transitions: precomputed optical-flow bridge strips idle<->state. */
(function (global) {
  'use strict';
  var V = '?v=14';
  var PINGPONG = { idle: 1, wave: 1, present: 1, think: 1, listen: 1, count: 1 };
  var ONCE = { hop: 1, thumbsup: 1 };
  function create(canvas, opts) {
    opts = opts || {};
    var base = opts.sprites || 'assets/shiv-app/sprites/';
    var ctx = null;
    try { ctx = canvas.getContext('2d'); } catch (e) { ctx = null; }
    if (!ctx) { ctx = { clearRect: function () {}, save: function () {}, restore: function () {}, translate: function () {}, rotate: function () {}, scale: function () {}, beginPath: function () {}, ellipse: function () {}, fill: function () {}, drawImage: function () {}, fillStyle: '', globalAlpha: 1 }; }
    var manifest = null, strips = {}, bridges = {}, loading = {};
    var mouthsImg = null, blinkImg = null;
    var state = 'idle', frame = 0, dir = 1, rate = 1, lastT = 0, raf = 0, destroyed = false;
    var speakingFn = null, envSmooth = 0, speakFrame = 0;
    var blinkUntil = 0, nextBlink = performance.now() + 1800 + Math.random() * 2500;
    var transition = null; /* {steps:[{img,f}], i, then} */
    var ready = false, pendingState = null;

    function loadImg(src) { return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = src; }); }
    function loadState(name) {
      if (strips[name] || loading[name]) return loading[name] || Promise.resolve();
      var def = manifest.states[name]; if (!def) return Promise.resolve();
      loading[name] = loadImg(base + def.strip + V).then(function (img) { strips[name] = img; }).catch(function () {});
      if (def.bridge) loading[name] = loading[name].then(function () { return loadImg(base + def.bridge + V).then(function (img) { bridges[name] = img; }).catch(function () {}); });
      return loading[name];
    }
    function load() {
      if (typeof fetch === 'undefined') return Promise.resolve();
      return fetch(base + 'manifest.json' + V).then(function (r) { return r.json(); }).then(function (m) {
        manifest = m;
        canvas.width = m.canvas.w; canvas.height = m.canvas.h;
        var jobs = [loadState('idle'), loadState('speak'), loadState('wave'), loadState('present')];
        jobs.push(loadImg(base + 'mouths.webp' + V).then(function (i) { mouthsImg = i; }).catch(function () {}));
        jobs.push(loadImg(base + 'blink.webp' + V).then(function (i) { blinkImg = i; }).catch(function () {}));
        return Promise.all(jobs);
      }).then(function () { ready = true; if (pendingState) { var p = pendingState; pendingState = null; setState(p.name, p.opts); } });
    }
    function bridgeSteps(from, to) {
      var steps = [], W = manifest.canvas.w;
      function pushBridge(name, reverse) {
        var img = bridges[name]; if (!img) return;
        var idx = [0, 1, 2]; if (reverse) idx = [2, 1, 0];
        idx.forEach(function (f) { steps.push({ img: img, f: f }); });
      }
      if (from === 'idle') pushBridge(to, false);
      else if (to === 'idle') pushBridge(from, true);
      else { pushBridge(from, true); steps.push({ img: strips.idle, f: 0 }); pushBridge(to, false); }
      return steps;
    }
    function setState(name, o) {
      o = o || {};
      if (!manifest) { pendingState = { name: name, opts: o }; return; }
      if (!manifest.states[name]) return;
      rate = o.rate || 1;
      if (name === state && !transition) return;
      if (!strips[name]) { loadState(name).then(function () { setState(name, o); }); return; }
      var steps = bridgeSteps(state, name);
      state = name; frame = 0; dir = 1; speakFrame = 0;
      transition = steps.length ? { steps: steps, i: 0, acc: 0 } : null;
    }
    function advance(dt) {
      var def = manifest.states[state]; if (!def) return;
      var fps = manifest.fps || 24;
      if (transition) {
        transition.acc += dt / (1000 / fps);
        while (transition.acc >= 1) { transition.acc -= 1; transition.i++; if (transition.i >= transition.steps.length) { transition = null; break; } }
        return;
      }
      if (state === 'speak' && speakingFn) {
        var op = def.openness || [];
        var target = 0, best = 9;
        for (var i = 0; i < op.length; i++) { var d = Math.abs(op[i] - envSmooth); if (d < best) { best = d; target = i; } }
        var diff = target - speakFrame;
        speakFrame += Math.max(-3, Math.min(3, diff)) * Math.min(1, dt / 16.7);
        frame = speakFrame;
        return;
      }
      var step = dt / (1000 / fps) * rate;
      frame += dir * step;
      var n = def.frames;
      if (PINGPONG[state]) { if (frame >= n - 1) { frame = n - 1; dir = -1; } if (frame <= 0) { frame = 0; dir = 1; } }
      else if (ONCE[state]) { if (frame >= n - 1) frame = n - 1; }
      else frame = frame % n;
    }
    function draw(now, fx) {
      if (!ready) return;
      fx = fx || {};
      var W = manifest.canvas.w, H = manifest.canvas.h;
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      var bob = fx.bobY || 0, sqx = fx.squashX || 1, sqy = fx.squashY || 1, lean = fx.leanDeg || 0, zoom = fx.zoom || 1;
      ctx.translate(W / 2, manifest.baseline);
      ctx.rotate(lean * Math.PI / 180);
      ctx.scale(sqx * zoom, sqy * zoom);
      ctx.translate(-W / 2, -manifest.baseline + bob);
      /* ground shadow */
      ctx.save(); ctx.globalAlpha = 0.20; ctx.fillStyle = '#000';
      ctx.beginPath(); ctx.ellipse(W / 2, manifest.baseline + 7, W * 0.30, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      var img, f, def = manifest.states[state];
      if (transition) { var s = transition.steps[Math.min(transition.i, transition.steps.length - 1)]; img = s.img; f = s.f; def = manifest.states[state]; }
      else { img = strips[state]; f = Math.max(0, Math.min(def.frames - 1, Math.round(frame))); }
      if (!img) { ctx.restore(); return; }
      ctx.drawImage(img, f * W, 0, W, H, 0, 0, W, H);
      var mx = def.mouth[0], my = def.mouth[1];
      if (speakingFn && mouthsImg && state !== 'speak') {
        var mi = envSmooth > 0.55 ? 2 : envSmooth > 0.22 ? 1 : 0;
        var mw = manifest.mouths.w, mh = manifest.mouths.h;
        ctx.drawImage(mouthsImg, mi * mw, 0, mw, mh, mx - mw / 2, my + manifest.mouths.dy, mw, mh);
      }
      if (blinkImg && now < blinkUntil && state !== 'celebrate' && state !== 'hop' && !transition) {
        var bw = manifest.blink.w, bh = manifest.blink.h;
        ctx.drawImage(blinkImg, 0, 0, bw, bh, mx - bw / 2 + manifest.blink.off[0], my + manifest.blink.eyeDy + manifest.blink.off[1], bw, bh);
      }
      ctx.restore();
    }
    function render(now, envLevel, fx) {
      if (!ready || destroyed) return;
      var dt = Math.min(100, now - lastT); if (!(dt > 0)) dt = 16.7; lastT = now;
      var env = speakingFn ? speakingFn() : (typeof envLevel === 'number' ? envLevel : 0);
      envSmooth += (env - envSmooth) * Math.min(1, dt / 40);
      if (!opts.reduced) advance(dt);
      if (now > nextBlink) { blinkUntil = now + 140; nextBlink = now + 2200 + Math.random() * 3300; }
      draw(now, fx);
    }
    function loop(now) { if (destroyed) return; render(now); raf = requestAnimationFrame(loop); }
    var api = {
      setState: setState,
      setSpeaking: function (fn) { speakingFn = fn; },
      render: render,
      getState: function () { return state; },
      isReady: function () { return ready; },
      destroy: function () { destroyed = true; cancelAnimationFrame(raf); }
    };
    load().then(function () { lastT = performance.now(); if (!opts.manual) raf = requestAnimationFrame(loop); if (opts.onReady) opts.onReady(api); });
    return api;
  }
  global.ShivEngine = { create: create };
})(window);
