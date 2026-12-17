/* Shiv app page wiring. Voice paused (VOICE_ENABLED=false): gesture-only
   answers, no lip-sync, no mic. Reduced motion: static sprite frame. */
var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
var engine = ShivEngine.create(document.getElementById('shivCanvas'), {
  sprites: 'assets/shiv-app/sprites/',
  reduced: mq.matches,
  onReady: function (api) {
    if (mq.matches) { api.setState('idle'); return; }
    api.setState('wave');
    setTimeout(function () { api.setState('idle'); }, 1800);
  }
});
if (mq.addEventListener) mq.addEventListener('change', function (e) { engine.setReduced(e.matches); });
var msgs = document.getElementById('msgs');
function add(text, who) { var d = document.createElement('div'); d.className = 'm ' + who; d.textContent = text; msgs.appendChild(d); }
var VOICE_ENABLED = false; /* voice paused: gesture-only answers, no lip-sync */
function demoSpeak() {
  if (mq.matches) return; /* reduced motion: answers are text-only, sprite stays static */
  engine.setState('present');
  setTimeout(function () { engine.setState('idle'); }, 1800);
}
document.getElementById('askForm').addEventListener('submit', function (ev) {
  ev.preventDefault();
  var q = document.getElementById('q');
  var text = q.value.trim().slice(0, 300); if (!text) return;
  add(text, 'me'); q.value = '';
  add("Great question — here's the short version from my profile. (Full knowledge base wires in next.)", 'bot');
  demoSpeak();
});
