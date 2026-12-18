/* Shiv Engine — self-contained character module.
   Sprite player (24fps optical-flow-interpolated strips) + state machine +
   bridge transitions + envelope lip-sync + blink. Source art: the user's own
   GIF animations of his character; no redrawn model.
   API: ShivEngine.create(canvas, {sprites, manual, reduced, hiRes, preload,
        maxDecodedBytes, evictOnIdle, onReady, onError})
        -> { setState(name), render(now, envLevel, fx), setSpeaking(fn|null),
             setReduced(v), getState(), isReady(), isFailed(), destroy() }
   States: idle, wave, present, speak, count, think, celebrate, hop,
           thumbsup, listen. Gesture variants via setState(name, {rate}).
   Lip-sync: speak frames are chosen by matching per-frame mouth openness to
   the voice-clip envelope level; on gesture states a mouth overlay
   (closed/small/wide, cropped from the speaking frames) follows the envelope.
   Transitions: precomputed optical-flow bridge strips idle<->state.
   Hardening (S1): the manifest is validated once at load — allowlisted state
   names, basename-only strip files (lo AND hi), clamped numerics, finite
   mouth anchors. A structurally invalid manifest fails closed: the engine
   paints the static poster frame and reports onError instead of looping or
   throwing. Reduced motion (D2): no blink, no mouth overlay, no bridge
   mid-poses — the state's own frame 0, truly static.
   Perf (D3/D7): scoped background preloads, decode() gate, LRU eviction of
   decoded strips over the memory cap, render only on frame/fx change with
   an fps accumulator (idle 12fps), paused while the tab is hidden or the
   canvas is offscreen/minimised (IntersectionObserver). */
(function (global) {
  'use strict';
  var V = '?v=48';
  var PINGPONG = { idle: 1, wave: 1, present: 1, think: 1, listen: 1, count: 1 };
  var ONCE = { hop: 1, thumbsup: 1 };
  var STATES = { idle: 1, wave: 1, present: 1, speak: 1, count: 1, think: 1, celebrate: 1, hop: 1, thumbsup: 1, listen: 1 };
  var FILE_RE = /^[a-z0-9-]+\.webp$/;
  function num(v, lo, hi, dflt) { v = +v; return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : dflt; }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function validFile(f) { return typeof f === 'string' && FILE_RE.test(f); }
  function pair(v, lo, hi, dx, dy) {
    if (!Array.isArray(v) || v.length !== 2) return [dx, dy];
    return [num(v[0], lo, hi, dx), num(v[1], lo, hi, dy)];
  }
  function dims(v, dw, dh, ddy) {
    v = (v && typeof v === 'object') ? v : {};
    return { w: num(v.w, 1, 256, dw), h: num(v.h, 1, 256, dh), dy: num(v.dy, -512, 512, ddy) };
  }
  function blinkDims(v) {
    v = (v && typeof v === 'object') ? v : {};
    var d = dims(v, 23, 6, 0);
    d.eyeDy = num(v.eyeDy, -512, 512, -16);
    d.off = pair(v.off, -512, 512, 0, -1);
    return d;
  }
  /* Validate + sanitise a manifest. Returns a clean manifest or null when
     structurally unusable (no states object, or no valid idle state). */
  function validateManifest(m) {
    if (!m || typeof m !== 'object' || !m.states || typeof m.states !== 'object') return null;
    var out = { states: Object.create(null) };
    var cv = (m.canvas && typeof m.canvas === 'object') ? m.canvas : {};
    out.canvas = { w: Math.round(num(cv.w, 16, 1024, 100)), h: Math.round(num(cv.h, 16, 1024, 180)) };
    if (m.canvasHi && typeof m.canvasHi === 'object') {
      out.canvasHi = { w: Math.round(num(m.canvasHi.w, 16, 1024, out.canvas.w)), h: Math.round(num(m.canvasHi.h, 16, 1024, out.canvas.h)) };
    }
    out.baseline = num(m.baseline, 0, 1024, out.canvas.h - 7);
    out.baselineHi = num(m.baselineHi, 0, 1024, out.baseline);
    out.fps = num(m.fps, 1, 30, 24);
    out.mouths = dims(m.mouths, 12, 7, -3);
    out.mouthsHi = dims(m.mouthsHi, out.mouths.w, out.mouths.h, out.mouths.dy);
    out.blink = blinkDims(m.blink);
    out.blinkHi = blinkDims(m.blinkHi);
    Object.keys(m.states).forEach(function (name) {
      if (!STATES[name]) return; /* allowlist: 'constructor'/'__proto__'/unknown never resolve */
      var d = m.states[name];
      if (!d || typeof d !== 'object') return;
      if (!validFile(d.strip)) return;
      if (!Array.isArray(d.mouth) || d.mouth.length !== 2 || !isFinite(+d.mouth[0]) || !isFinite(+d.mouth[1])) return;
      var frames = Math.round(num(d.frames, 1, 64, 1));
      var def = {
        strip: d.strip,
        frames: frames,
        fps: num(d.fps, 1, 30, out.fps),
        mouth: pair(d.mouth, -256, 1024, out.canvas.w / 2, out.canvas.h / 5)
      };
      if (validFile(d.stripHi)) def.stripHi = d.stripHi;
      if (validFile(d.bridge)) def.bridge = d.bridge;
      if (validFile(d.bridgeHi)) def.bridgeHi = d.bridgeHi;
      if (Array.isArray(d.openness)) {
        var op = [];
        for (var i = 0; i < frames; i++) op.push(num(d.openness[i], 0, 1, 0));
        def.openness = op;
      }
      out.states[name] = def;
    });
    if (!has(out.states, 'idle')) return null;
    return out;
  }

  function create(canvas, opts) {
    opts = opts || {};
    var base = opts.sprites || 'assets/shiv-app/sprites/';
    var HI = !!opts.hiRes;
    var MAX_BYTES = num(opts.maxDecodedBytes, 1048576, 67108864, 4 * 1024 * 1024); /* D3: ≤4MB retained decoded */
    var PRELOAD = Array.isArray(opts.preload)
      ? opts.preload.filter(function (s) { return !!STATES[s]; })
      : ['speak', 'wave', 'present'];
    var CV = null, BASELINE = 0, ASCALE = 1; /* chosen rendition canvas/baseline/anchor scale */
    var ctx = null;
    try { ctx = canvas.getContext('2d'); } catch (e) { ctx = null; }
    if (!ctx) { ctx = { clearRect: function () {}, save: function () {}, restore: function () {}, translate: function () {}, rotate: function () {}, scale: function () {}, beginPath: function () {}, ellipse: function () {}, fill: function () {}, drawImage: function () {}, fillStyle: '', globalAlpha: 1 }; }
    var manifest = null, failed = false;
    var strips = Object.create(null), bridges = Object.create(null), loading = Object.create(null);
    var lastUsed = Object.create(null), useTick = 0;
    var mouthsImg = null, blinkImg = null, posterImg = null;
    var state = 'idle', frame = 0, dir = 1, rate = 1, lastT = 0, raf = 0, destroyed = false;
    var speakingFn = null, envSmooth = 0, speakFrame = 0;
    var blinkUntil = 0, nextBlink = performance.now() + 1800 + Math.random() * 2500;
    var transition = null; /* {steps:[{img,f}], i, acc} */
    var ready = false, pendingState = null;
    var visible = true, io = null; /* D7: offscreen/minimised pause */
    var acc = 0, lastSig = '', lastFxSig = '', lastBlinkOn = false;

    function safeDraw(img, sx, sy, sw, sh, dx, dy, dw, dh) {
      if (!img || !(sw > 0) || !(sh > 0)) return;
      try { ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh); } catch (e) { /* S1: a bad image must never break the loop */ }
    }
    /* Poster first-frame (idle frame 0, <=30KB): paints before strip decode so
       the character appears on first paint instead of after the idle strip.
       Also the static fallback when the manifest fails validation (S1/S3). */
    loadImg(base + 'poster.webp' + V).then(function (i) { posterImg = i; if (!ready) drawPoster(); }).catch(function () {});
    function drawPoster() {
      if (!posterImg || !canvas.width || !canvas.height) return;
      try {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        safeDraw(posterImg, 0, 0, posterImg.width, posterImg.height, 0, 0, canvas.width, canvas.height);
      } catch (e) {}
    }
    function loadImg(src) {
      return new Promise(function (res, rej) {
        var i = new Image(), done = false;
        function ok() { if (!done) { done = true; res(i); } }
        i.onload = ok;
        i.onerror = function (e) { if (!done) { done = true; rej(e); } };
        try { i.decoding = 'async'; } catch (e) {}
        i.src = src;
        /* D3 decode gate: resolve after decode so first drawImage never pays it */
        if (i.decode) { try { i.decode().then(ok).catch(function () { if (i.complete && i.naturalWidth) ok(); }); } catch (e) {} }
      });
    }
    function imgBytes(img) {
      if (!img) return 0;
      var w = img.naturalWidth || img.width || 0, h = img.naturalHeight || img.height || 0;
      return (w > 0 && h > 0) ? w * h * 4 : 0;
    }
    function decodedBytes() {
      var total = imgBytes(mouthsImg) + imgBytes(blinkImg) + imgBytes(posterImg);
      Object.keys(strips).forEach(function (k) { total += imgBytes(strips[k]); });
      Object.keys(bridges).forEach(function (k) { total += imgBytes(bridges[k]); });
      return total;
    }
    function touch(name) { lastUsed[name] = ++useTick; }
    /* D3: evict least-recently-used non-active strips (and their bridges)
       until retained decoded memory fits the cap. Idle + active + any
       in-flight transition images are never evicted. */
    function evict() {
      if (decodedBytes() <= MAX_BYTES) return;
      var keep = Object.create(null);
      keep.idle = 1; keep[state] = 1;
      if (transition) transition.steps.forEach(function (s) {
        Object.keys(strips).forEach(function (k) { if (strips[k] === s.img) keep[k] = 1; });
        Object.keys(bridges).forEach(function (k) { if (bridges[k] === s.img) keep[k] = 1; });
      });
      var names = Object.keys(strips).filter(function (k) { return strips[k] && !keep[k]; })
        .sort(function (a, b) { return (lastUsed[a] || 0) - (lastUsed[b] || 0); });
      for (var i = 0; i < names.length && decodedBytes() > MAX_BYTES; i++) {
        delete strips[names[i]];
        delete bridges[names[i]];
        delete loading[names[i]];
      }
    }
    function evictNonPreloaded() {
      Object.keys(strips).forEach(function (k) {
        if (k !== 'idle' && k !== state && PRELOAD.indexOf(k) < 0) {
          delete strips[k]; delete bridges[k]; delete loading[k];
        }
      });
    }
    function loadState(name) {
      if (!manifest || failed) return Promise.resolve();
      if (strips[name]) { touch(name); return Promise.resolve(); }
      if (strips[name] === null) return Promise.resolve(); /* failed state: never retry-loop (S1) */
      if (loading[name]) return loading[name];
      if (!STATES[name] || !has(manifest.states, name)) { strips[name] = null; return Promise.resolve(); }
      var def = manifest.states[name];
      var stripFile = HI && def.stripHi ? def.stripHi : def.strip;
      if (!validFile(stripFile)) { strips[name] = null; return Promise.resolve(); }
      loading[name] = loadImg(base + stripFile + V).then(function (img) {
        strips[name] = img; touch(name);
      }).catch(function () { strips[name] = null; });
      var bridgeFile = HI && def.bridgeHi ? def.bridgeHi : def.bridge;
      if (bridgeFile && validFile(bridgeFile)) {
        loading[name] = loading[name].then(function () {
          return loadImg(base + bridgeFile + V).then(function (img) { bridges[name] = img; }).catch(function () {});
        });
      }
      loading[name] = loading[name].then(function () { delete loading[name]; evict(); });
      return loading[name];
    }
    function fail() {
      failed = true; manifest = null; ready = false;
      drawPoster(); /* static fallback frame; host keeps its labelled state */
      if (opts.onError) { try { opts.onError(api); } catch (e) {} }
    }
    function load() {
      if (typeof fetch === 'undefined') { fail(); return Promise.resolve(); }
      return fetch(base + 'manifest.json' + V).then(function (r) {
        if (r && r.ok === false) throw new Error('manifest http ' + r.status);
        return r.json();
      }).then(function (m) {
        var clean = validateManifest(m);
        if (!clean) { fail(); return null; }
        manifest = clean;
        CV = HI && manifest.canvasHi ? manifest.canvasHi : manifest.canvas;
        BASELINE = HI ? manifest.baselineHi : manifest.baseline;
        ASCALE = CV.w / manifest.canvas.w;
        canvas.width = CV.w; canvas.height = CV.h;
        ready = true; /* poster paints from here while the idle strip decodes */
        if (!opts.manual && !raf) { lastT = performance.now(); raf = requestAnimationFrame(loop); }
        var jobs = [loadState('idle')];
        jobs.push(loadImg(base + (HI ? 'mouths-hi.webp' : 'mouths.webp') + V).then(function (i) { mouthsImg = i; }).catch(function () {}));
        jobs.push(loadImg(base + (HI ? 'blink-hi.webp' : 'blink.webp') + V).then(function (i) { blinkImg = i; }).catch(function () {}));
        return Promise.all(jobs);
      }).then(function () {
        if (failed || !manifest) return;
        if (pendingState) { var p = pendingState; pendingState = null; setState(p.name, p.opts); }
        var bg = function () {
          if (opts.preload) { PRELOAD.forEach(loadState); }
          else { loadState('speak'); loadState('wave'); loadState('present'); }
        };
        if (window.requestIdleCallback) requestIdleCallback(bg, { timeout: 2500 }); else setTimeout(bg, 600);
      }).catch(function () { if (!failed) fail(); });
    }
    function bridgeSteps(from, to) {
      var steps = [];
      function pushBridge(name, reverse) {
        var img = bridges[name]; if (!img) return;
        var idx = [0, 1, 2]; if (reverse) idx = [2, 1, 0];
        idx.forEach(function (f) { steps.push({ img: img, f: f }); });
      }
      if (from === 'idle') pushBridge(to, false);
      else if (to === 'idle') pushBridge(from, true);
      else { pushBridge(from, true); if (strips.idle) steps.push({ img: strips.idle, f: 0 }); pushBridge(to, false); }
      return steps;
    }
    function setState(name, o) {
      o = o || {};
      if (failed) return;
      if (!manifest) { pendingState = { name: name, opts: o }; return; }
      if (!STATES[name] || !has(manifest.states, name)) return; /* prototype-safe (S1) */
      rate = num(o.rate, 0.25, 3, 1);
      if (name === state && !transition) return;
      if (strips[name] === null) return; /* failed state: stay on current frame, never loop */
      if (!strips[name]) { loadState(name).then(function () { if (strips[name]) setState(name, o); }); return; }
      touch(name);
      var prev = state;
      state = name; frame = 0; dir = 1; speakFrame = 0;
      if (opts.reduced) { transition = null; } /* D2: static frame is the state's own frame 0 */
      else {
        var steps = bridgeSteps(prev, name);
        transition = steps.length ? { steps: steps, i: 0, acc: 0 } : null;
      }
      if (name === 'idle' && opts.evictOnIdle) evictNonPreloaded();
      evict();
    }
    function advance(dt) {
      var def = has(manifest.states, state) ? manifest.states[state] : null;
      if (!def) return;
      var fps = def.fps || manifest.fps || 24;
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
        /* Rate-limit the openness walk to 1 frame/tick: speak frames are ordered
           by mouth openness, so a faster walk skips intermediate hand poses and
           the hands visibly jump. 1/tick glides through every pose (~0.4s full
           range) while the envelope smoothing keeps lip-sync responsive. */
        speakFrame += Math.max(-1, Math.min(1, diff)) * Math.min(1, dt / 16.7);
        frame = speakFrame;
        return;
      }
      var step = dt / (1000 / fps) * rate;
      frame += dir * step;
      var n = def.frames;
      if (PINGPONG[state]) { if (frame >= n - 1) { frame = n - 1; dir = -1; } if (frame <= 0) { frame = 0; dir = 1; } }
      else if (ONCE[state]) { if (frame >= n - 1) frame = n - 1; }
      else frame = frame % n;
      if (!isFinite(frame)) frame = 0;
    }
    function fxSig(fx) {
      fx = fx || {};
      return [Math.round((fx.bobY || 0) * 2), Math.round(((fx.squashX || 1)) * 50),
        Math.round(((fx.squashY || 1)) * 50), Math.round((fx.leanDeg || 0) * 5),
        Math.round(((fx.zoom || 1)) * 100)].join('|');
    }
    function draw(now, fx) {
      if (!ready || !manifest || !CV) { drawPoster(); return; }
      fx = fx || {};
      var W = CV.w, H = CV.h;
      var def = has(manifest.states, state) ? manifest.states[state] : null;
      if (!def || !Array.isArray(def.mouth)) { drawPoster(); return; } /* S1 draw guard */
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      var bob = fx.bobY || 0, sqx = fx.squashX || 1, sqy = fx.squashY || 1, lean = fx.leanDeg || 0, zoom = fx.zoom || 1;
      ctx.translate(W / 2, BASELINE);
      ctx.rotate(lean * Math.PI / 180);
      ctx.scale(sqx * zoom, sqy * zoom);
      ctx.translate(-W / 2, -BASELINE + bob);
      /* ground shadow */
      ctx.save(); ctx.globalAlpha = 0.20; ctx.fillStyle = '#000';
      ctx.beginPath(); ctx.ellipse(W / 2, BASELINE + 7, W * 0.30, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      var img, f;
      if (transition && !opts.reduced) {
        var s = transition.steps[Math.min(transition.i, transition.steps.length - 1)];
        img = s && s.img; f = s ? s.f : 0;
      } else {
        img = strips[state];
        f = opts.reduced ? 0 : Math.max(0, Math.min(def.frames - 1, Math.round(frame) || 0));
      }
      if (!img) { /* strip still decoding: hold the poster frame */
        if (posterImg) safeDraw(posterImg, 0, 0, posterImg.width, posterImg.height, 0, 0, W, H);
        ctx.restore(); return;
      }
      f = Math.max(0, Math.min(def.frames - 1, f || 0));
      safeDraw(img, f * W, 0, W, H, 0, 0, W, H);
      var mx = def.mouth[0] * ASCALE, my = def.mouth[1] * ASCALE;
      var MD = HI ? manifest.mouthsHi : manifest.mouths;
      var BD = HI ? manifest.blinkHi : manifest.blink;
      if (!opts.reduced && speakingFn && mouthsImg && state !== 'speak' && MD) {
        var mi = envSmooth > 0.55 ? 2 : envSmooth > 0.22 ? 1 : 0;
        safeDraw(mouthsImg, mi * MD.w, 0, MD.w, MD.h, mx - MD.w / 2, my + MD.dy, MD.w, MD.h);
      }
      if (!opts.reduced && blinkImg && now < blinkUntil && state !== 'celebrate' && state !== 'hop' && !transition && BD) {
        safeDraw(blinkImg, 0, 0, BD.w, BD.h, mx - BD.w / 2 + BD.off[0], my + BD.eyeDy + BD.off[1], BD.w, BD.h);
      }
      ctx.restore();
    }
    function frameInterval() {
      if (opts.reduced) return Infinity;
      var def = manifest && has(manifest.states, state) ? manifest.states[state] : null;
      var fps = def ? def.fps : 24;
      if (state === 'speak' && speakingFn) fps = 60; /* envelope walk stays smooth */
      return Math.max(16.7, Math.min(100, 1000 / (fps * rate || 24)));
    }
    function paused() {
      if (typeof document !== 'undefined' && document.hidden) return true;
      if (!visible) return true;
      return false;
    }
    function render(now, envLevel, fx) {
      if (destroyed) return;
      if (!ready) { drawPoster(); return; }
      if (paused()) { lastT = now; return; } /* D7: hidden/offscreen — no work */
      var dt = Math.min(100, now - lastT); if (!(dt > 0)) dt = 16.7; lastT = now;
      var env = speakingFn ? speakingFn() : (typeof envLevel === 'number' ? envLevel : 0);
      if (!isFinite(env)) env = 0;
      envSmooth += (env - envSmooth) * Math.min(1, dt / 40);
      /* D7 fps accumulator: advance on frame-interval ticks (idle 12fps),
         but redraw immediately when fx (lean/zoom/bob) or blink/mouth edges move. */
      acc += dt;
      var blinkOn = !opts.reduced && now < blinkUntil;
      var mouthIdx = envSmooth > 0.55 ? 2 : envSmooth > 0.22 ? 1 : 0;
      var fs = fxSig(fx);
      var fxChanged = fs !== lastFxSig || blinkOn !== lastBlinkOn;
      var interval = frameInterval();
      if (!opts.reduced && acc >= interval) { advance(acc); acc = 0; }
      else if (!opts.reduced && !fxChanged && state !== 'speak') {
        /* between frame ticks with nothing visual changing: skip the draw */
        if (acc < interval) return;
      }
      if (!opts.reduced && now > nextBlink) { blinkUntil = now + 140; nextBlink = now + 2200 + Math.random() * 3300; blinkOn = true; }
      var fIdx = transition ? ('t' + transition.i) : Math.round(frame);
      var sig = [state, fIdx, blinkOn ? 1 : 0, speakingFn ? mouthIdx : -1, fs, opts.reduced ? 'r' : ''].join('|');
      if (sig === lastSig && !fxChanged) return; /* D7: nothing changed — no draw */
      lastSig = sig; lastFxSig = fs; lastBlinkOn = blinkOn;
      draw(now, fx);
    }
    function loop(now) {
      if (destroyed) return;
      render(now);
      raf = requestAnimationFrame(loop);
    }
    /* D7: pause while the canvas is offscreen or minimised (display:none) */
    try {
      if (typeof IntersectionObserver !== 'undefined' && canvas && canvas.nodeType === 1) {
        io = new IntersectionObserver(function (es) {
          es.forEach(function (en) { visible = !!en.isIntersecting; });
          if (visible) { lastT = performance.now(); lastSig = ''; }
        }, { threshold: 0 });
        io.observe(canvas);
      }
    } catch (e) { io = null; }
    var api = {
      setState: setState,
      setSpeaking: function (fn) { speakingFn = fn; },
      setReduced: function (v) {
        opts.reduced = !!v;
        if (opts.reduced) { blinkUntil = 0; frame = 0; speakFrame = 0; transition = null; }
        lastSig = ''; acc = 0;
      },
      render: render,
      getState: function () { return state; },
      isReady: function () { return ready; },
      isFailed: function () { return failed; },
      destroy: function () { destroyed = true; cancelAnimationFrame(raf); if (io) { try { io.disconnect(); } catch (e) {} } }
    };
    load().then(function () { lastT = performance.now(); if (!opts.manual && !raf && !failed) raf = requestAnimationFrame(loop); if (!failed && opts.onReady) opts.onReady(api); });
    return api;
  }
  global.ShivEngine = { create: create };
})(window);
