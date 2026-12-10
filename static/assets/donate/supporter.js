/*
 * /supporter: a monthly supporter chooses their name for the games (and the Wall of Honour)
 * and connects Discord to get their role. Talks to the rewards bot (functions/api/).
 * The PayPal subscription ID (I-…) identifies the supporter; it is kept in this browser only.
 */
(function () {
  'use strict';

  var T = JSON.parse(document.getElementById('supporter-texts').textContent);
  var $ = function (s) { return document.querySelector(s); };
  var KEY = 'bgp-subscription';
  var RE = /^I-[A-Z0-9]{10,20}$/;

  var findForm = $('[data-sup-find]');
  var status = $('[data-sup-status]');
  var details = $('[data-sup-details]');
  var nameForm = $('[data-sup-name]');
  var nameNote = $('[data-sup-name-note]');
  var discordBtn = $('[data-sup-discord]');
  var discordNote = $('[data-sup-discord-note]');
  var surveyForm = $('[data-sup-survey]');
  var surveyNote = $('[data-sup-survey-note]');
  var sub = null;
  var waitTimer = null;

  function show(el, text) { el.textContent = text || ''; el.hidden = !text; }

  function load(id, attempt) {
    sub = id;
    clearTimeout(waitTimer);
    fetch('/api/supporter?sub=' + encodeURIComponent(id), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.found) {
          // PayPal's confirmation arrives a few seconds after paying: keep trying for about 2 minutes.
          if ((attempt || 0) < 24) {
            show(status, T.waiting);
            waitTimer = setTimeout(function () { load(id, (attempt || 0) + 1); }, 5000);
          } else {
            show(status, T.notFound);
            findForm.hidden = false;
          }
          details.hidden = true;
          return;
        }
        try { localStorage.setItem(KEY, id); } catch (e) { /* private mode */ }
        findForm.hidden = true;
        show(status, '');
        render(d);
      })
      .catch(function () { show(status, T.error); findForm.hidden = false; });
  }

  function render(d) {
    details.hidden = false;
    $('[data-sup-level]').textContent = d.level || '—';
    var until = $('[data-sup-until]');
    if (!d.current) show(until, T.ended);
    else if (d.until) show(until, T.endsOn + ' ' + new Date(d.until).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '.');
    else show(until, '');

    nameForm.elements.name.value = d.name || '';
    $('[data-sup-wall-wrap]').hidden = !d.canWall;
    nameForm.elements.wall.checked = !!d.wall;
    show(nameNote, d.name ? (d.nameStatus === 'approved' ? T.approved : T.pending) : '');

    discordBtn.href = '/api/discord/login?sub=' + encodeURIComponent(sub);
    discordBtn.hidden = !d.current;
    if (d.discord && !discordNote.textContent) show(discordNote, T.discordDone);

    surveyForm.hidden = !!d.surveyed;
  }

  // Optional questions, answered once per subscription.
  surveyForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var found = surveyForm.elements.found.value;
    var why = surveyForm.elements.why.value.trim();
    if (!found && !why) return;
    var btn = surveyForm.querySelector('button');
    btn.disabled = true;
    fetch('/api/survey', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sub: sub, found: found, why: why }),
    })
      .then(function (r) { if (!r.ok) throw new Error(r.status); })
      .then(function () { surveyForm.hidden = true; show(surveyNote, T.surveyThanks); })
      .catch(function () { show(surveyNote, T.error); })
      .then(function () { btn.disabled = false; });
  });

  findForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var id = findForm.elements.sub.value.trim().toUpperCase();
    if (!RE.test(id)) { show(status, T.notFound); return; }
    load(id, 99); // typed by hand: no long wait
  });

  nameForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = nameForm.elements.name.value.trim();
    if (name.length > 40) { show(nameNote, T.tooLong); return; }
    var btn = nameForm.querySelector('button');
    btn.disabled = true;
    fetch('/api/supporter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sub: sub, name: name, wall: nameForm.elements.wall.checked }),
    })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        render(d);
        show(nameNote, d.name ? (d.nameStatus === 'approved' ? T.approved : T.saved) : '');
      })
      .catch(function () { show(nameNote, T.error); })
      .then(function () { btn.disabled = false; });
  });

  // Coming back from Discord, or from the thank-you window after paying.
  var q = new URLSearchParams(location.search);
  var result = q.get('discord');
  if (result) show(discordNote, { ok: T.discordDone, cancelled: T.discordCancelled }[result] || T.discordError);
  var id = (q.get('sub') || '').toUpperCase();
  if (!RE.test(id)) { try { id = localStorage.getItem(KEY) || ''; } catch (e) { id = ''; } }
  if (q.has('sub') || q.has('discord')) history.replaceState(null, '', location.pathname); // keep the ID out of the address bar
  if (RE.test(id)) { findForm.hidden = true; load(id, 0); }
})();
