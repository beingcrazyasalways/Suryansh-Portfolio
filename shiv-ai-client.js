/* Shiv AI client — Mistral fallback for rule-layer misses.
   Loaded on shiv.html + shiv-app.html BEFORE the brain scripts.
   Behaviour contract:
   - Chain (v8.6.26 user pivot): trusted rule answers first; every
     unexpected question calls ShivAI.ask() for a grounded Gemini
     answer via the proxy; a string means "show this AI answer",
     null (proxy failure/timeout/rate-limit) means "show the
     beyond-reach line + suggestion chips". Sensitive-document
     asks never reach this layer.
   - This file contains NO keys and NO Mistral URL. It only knows the
     proxy URL. The key lives in the proxy's env vars.
   Session throttle protects the free-tier quota: max 12 AI answers
   per page session, min 1.5s between AI calls. */
(function () {
  'use strict';

  var AI_ENABLED = true; /* v8.6.26 (user pivot 18 Dec 15:12 IST): rule answers first; unexpected questions go to Gemini via proxy v1.5; beyond-reach only when the proxy fails. */
  var AI_PROXY_URL = 'https://shiv-ai-proxy.vercel.app/api/shiv-ai'; /* set at deploy time */
  var AI_TIMEOUT_MS = 9000;
  var MAX_AI_PER_SESSION = 12;
  var MIN_GAP_MS = 1500;

  var aiCount = 0;
  var lastCallAt = 0;
  var history = []; /* last exchanges: {role, text} */

  function noteExchange(question, answerText) {
    if (question) history.push({ role: 'user', text: String(question).slice(0, 300) });
    if (answerText) history.push({ role: 'assistant', text: String(answerText).slice(0, 300) });
    if (history.length > 4) history = history.slice(-4);
  }

  function ask(question, lang) {
    if (!AI_ENABLED) return Promise.resolve(null);
    var q = String(question || '').trim().slice(0, 300);
    if (!q) return Promise.resolve(null);
    var now = Date.now();
    if (aiCount >= MAX_AI_PER_SESSION) return Promise.resolve(null);
    if (now - lastCallAt < MIN_GAP_MS) return Promise.resolve(null);
    lastCallAt = now;
    aiCount += 1;

    var controller = null, timer = null, signal;
    if (typeof AbortController !== 'undefined') {
      controller = new AbortController();
      signal = controller.signal;
      timer = setTimeout(function () { try { controller.abort(); } catch (e) {} }, AI_TIMEOUT_MS);
    }

    return fetch(AI_PROXY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: q,
        lang: lang === 'ja' ? 'ja' : 'en',
        history: history.slice(-4)
      }),
      signal: signal
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      if (!res.ok) return null;
      return res.json().then(function (data) {
        if (data && data.ai === true && typeof data.answer === 'string' && data.answer.trim()) {
          var text = data.answer.trim().slice(0, 900);
          noteExchange(q, text);
          return text;
        }
        return null;
      }, function () { return null; });
    }, function () {
      if (timer) clearTimeout(timer);
      return null;
    });
  }

  /* Honesty note: appended once under the chat input when AI is on.
     Brains call ShivAI.attachNote(containerEl, lang) after building UI. */
  var NOTE = {
    en: 'Shiv answers from Suryansh\u2019s verified profile. Some replies are AI-assisted, grounded in the same facts.',
    ja: 'シヴはスーリヤンシュの確認済みプロフィールに基づいて回答します。一部の返信はAI支援で、同じ事実に基づいています。'
  };
  function resolveLang(lang) {
    if (lang === 'ja' || lang === 'en') {
      try {
        var q = new URLSearchParams(location.search).get('lang');
        if (q === 'ja' || q === 'en') return q;
        var s = localStorage.getItem('atlas-lang');
        if (s === 'ja' || s === 'en') return s;
        if (window.AtlasI18n && window.AtlasI18n.lang) return window.AtlasI18n.lang;
        var dl = document.documentElement.getAttribute('data-lang') || document.documentElement.getAttribute('lang');
        if (dl === 'ja' || dl === 'en') return dl;
      } catch (e) {}
      return lang;
    }
    return 'en';
  }
  function attachNote(container, lang) {
    if (!AI_ENABLED || !container || container.querySelector('.shiv-ai-note')) return;
    var p = document.createElement('p');
    p.className = 'shiv-ai-note';
    p.textContent = NOTE[resolveLang(lang)];
    p.setAttribute('data-ai-note', '1');
    container.appendChild(p);
    /* Keep the note in the page language if i18n switches after attach. */
    try {
      var mo = new MutationObserver(function () { p.textContent = NOTE[resolveLang(lang)]; });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-lang'] });
    } catch (e) {}
  }

  window.ShivAI = {
    enabled: function () { return AI_ENABLED; },
    ask: ask,
    attachNote: attachNote,
    noteExchange: noteExchange,
    _config: { proxyUrl: AI_PROXY_URL, maxPerSession: MAX_AI_PER_SESSION }
  };
})();
