/*
 * Page content that comes from data files: the community statistics and the donation options
 * in the support section, and the donate button at the bottom of the screen on phones.
 * Donation checkout itself lives in donate.js. The "Our games" cards
 * are written into the page when the site is built, and the scroll fade-in is in site.js.
 */
(function () {
  'use strict';

  var cfg = window.BGP_DONATE_CONFIG || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* ---------- Donation options shown in the support section ---------- */

  var money = function (n) {
    return new Intl.NumberFormat('en-IE', { style: 'currency', currency: cfg.currency || 'EUR', maximumFractionDigits: 0 }).format(n);
  };

  // The monthly levels are written into the page when the site is built (build-site/donate.ts).

  var amountBox = document.querySelector('[data-plan-amounts]');
  if (amountBox) {
    (cfg.oneTimeAmounts || []).forEach(function (n) {
      var b = el('button', 'quick-amount', money(n));
      b.type = 'button';
      b.setAttribute('data-donate', '');
      b.dataset.mode = 'once';
      b.dataset.amount = String(n);
      amountBox.appendChild(b);
    });
    var custom = el('button', 'quick-amount quick-amount--custom', 'Custom');
    custom.type = 'button';
    custom.setAttribute('data-donate', '');
    custom.dataset.mode = 'once';
    custom.dataset.custom = '1';
    amountBox.appendChild(custom);
  }

  /* ---------- Community statistics ---------- */

  /*
   * data/stats.json holds, per platform, the figures it contributes to each statistic and the
   * date they were last verified. A figure that is null is not included. See STATS.md.
   */
  var STATS = {
    playersReached: { fields: ['players'] },
    supporters: { fields: ['supporters', 'purchases'] },
    monthlySupporters: { fields: ['monthlySupporters'] },
    totalContributions: { fields: ['contributions'], money: true },
  };
  var DAY_MS = 24 * 60 * 60 * 1000;
  // Older than this, a figure is flagged: 2 days for daily figures (a refresh that failed twice);
  // figures typed by hand say their own limit (<field>StaleAfterDays or staleAfterDays).
  function staleAfterMs(p, field) {
    var days = p[field + 'StaleAfterDays'] || p.staleAfterDays || 2;
    return days * DAY_MS;
  }
  var dateFmt = function (d) { return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };

  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function toDate(v) { var d = v ? new Date(v) : null; return d && !isNaN(d) ? d : null; }

  function loadStats() {
    if (!window.fetch) return;
    fetch('/data/stats.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(renderStats)
      .catch(function () { /* keep the pending state; never show made-up numbers */ });
  }

  function renderStats(data) {
    var platforms = (data && data.platforms) || {};
    var currency = (data && data.currency) || 'EUR';
    var now = Date.now();
    var anyShown = false;
    var stale = {};

    Object.keys(STATS).forEach(function (key) {
      var def = STATS[key];
      var card = document.querySelector('[data-stat="' + key + '"]');
      if (!card) return;
      var total = 0;
      var included = [];
      Object.keys(platforms).forEach(function (id) {
        var p = platforms[id] || {};
        var used = false;
        def.fields.forEach(function (field) {
          if (!isNum(p[field])) return;
          total += p[field];
          used = true;
          var asOf = toDate(p[field + 'AsOf']) || toDate(p.verifiedAt);
          if (!asOf || now - asOf.getTime() > staleAfterMs(p, field)) {
            var name = p.name || id;
            if (!stale[name] || (asOf && asOf < stale[name])) stale[name] = asOf || true;
          }
        });
        if (used) included.push(p.name || id);
      });
      if (!included.length) return;

      var format = def.money
        ? function (n) { return new Intl.NumberFormat('en-IE', { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(n); }
        : function (n) { return new Intl.NumberFormat('en-IE').format(n); };
      card.classList.add('has-value');
      countUp(card.querySelector('[data-value]'), Math.floor(total), format);
      card.querySelector('[data-sources]').textContent = 'Includes ' + included.join(' · ');
      anyShown = true;
    });

    if (renderGoal(platforms, currency)) anyShown = true;
    if (!anyShown) return;
    // Figures known when the site is built (games released): shown with the others.
    document.querySelectorAll('[data-stat][data-count]').forEach(function (card) {
      card.classList.add('has-value');
      countUp(card.querySelector('[data-value]'), Number(card.getAttribute('data-count')), function (n) { return new Intl.NumberFormat('en-IE').format(n); });
    });
    var section = document.querySelector("[data-community]");
    if (section) section.hidden = false;
    var updated = document.querySelector('[data-stats-updated]');
    var updatedAt = toDate(data.updatedAt);
    if (updated && updatedAt) updated.textContent = 'Last updated ' + dateFmt(updatedAt);

    var staleBox = document.querySelector('[data-stats-stale]');
    var names = Object.keys(stale);
    if (staleBox && names.length) {
      staleBox.textContent = names.map(function (name) {
        return stale[name] === true
          ? name + ' figures may be out of date.'
          : name + ' figures were last verified on ' + dateFmt(stale[name]) + ' and may be out of date.';
      }).join(' ');
    }
  }

  /* Monthly support: the amount given every month, and a bar when a goal is set. */
  function renderGoal(platforms, currency) {
    var box = document.querySelector('[data-goal]');
    if (!box) return false;
    var total = 0, any = false;
    Object.keys(platforms).forEach(function (id) {
      var v = (platforms[id] || {}).monthlyAmount;
      if (isNum(v)) { total += v; any = true; }
    });
    if (!any) return false;
    var fmt = function (n) { return new Intl.NumberFormat('en-IE', { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(n); };
    box.hidden = false;
    countUp(box.querySelector('[data-goal-value]'), Math.floor(total), fmt);
    var bar = box.querySelector('[data-goal-bar]');
    var goal = Number(box.getAttribute('data-goal-amount'));
    if (bar && goal > 0) {
      var pct = Math.min(100, (total / goal) * 100);
      bar.setAttribute('aria-valuenow', String(Math.floor(total)));
      var fill = bar.querySelector('span');
      if (reduceMotion) fill.style.width = pct + '%';
      else requestAnimationFrame(function () { requestAnimationFrame(function () { fill.style.width = pct + '%'; }); });
    }
    return true;
  }

  function countUp(node, target, format) {
    if (reduceMotion || typeof window.IntersectionObserver !== 'function') { node.textContent = format(target); return; }
    // The real figure is written first: if the browser never runs the animation (hidden tab,
    // preview frame, screenshot tools), it stays there instead of a 0.
    node.textContent = format(target);
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      var start = null;
      var duration = 1800;
      setTimeout(function () { node.textContent = format(target); }, duration + 400);
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        node.textContent = format(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, { threshold: 0.01 });
    io.observe(node);
  }

  loadStats();

  /* ---------- Donate button at the bottom of the screen (phones) ---------- */

  // Shown once the hero has scrolled away, hidden again while the support section or the
  // footer is on screen (they have their own buttons).
  var sticky = document.querySelector("[data-sticky]");
  if (sticky && typeof window.IntersectionObserver === "function") {
    var watched = [document.querySelector(".hero"), document.getElementById("support"), document.querySelector(".site-footer")].filter(Boolean);
    var visible = new Map();
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible.set(e.target, e.isIntersecting); });
      var anyVisible = watched.some(function (n) { return visible.get(n); });
      sticky.classList.toggle("is-shown", !anyVisible);
    });
    watched.forEach(function (n) { io2.observe(n); });
  }

  /* ---------- Wall of Honour: names added by the rewards bot ---------- */

  // The names written in content/wall.json are already on the page; the bot's list (monthly
  // supporters who agreed) is added here, everyone together, higher levels first.
  var wall = document.getElementById("wall");
  var wallList = wall && wall.querySelector(".wall__names");
  if (wallList && window.fetch) {
    fetch("/api/wall").then(function (r) { return r.ok ? r.json() : { people: [] }; }).then(function (d) {
      var people = (d && d.people) || [];
      if (!people.length) return;
      var RANK = { "co-creator": 0, pillar: 1, benefactor: 2 };
      var items = Array.prototype.map.call(wallList.children, function (li, i) {
        var m = /wall__name--([a-z-]+)/.exec(li.className);
        return { name: li.textContent, tier: m ? m[1] : null, i: i };
      });
      people.forEach(function (p) {
        var same = items.filter(function (it) { return it.name.toLowerCase() === String(p.name).toLowerCase(); })[0];
        if (same) { if (p.tier && (RANK[p.tier] < (RANK[same.tier] == null ? 3 : RANK[same.tier]))) same.tier = p.tier; }
        else items.push({ name: String(p.name), tier: p.tier in RANK ? p.tier : null, i: items.length });
      });
      items.sort(function (a, b) { return ((RANK[a.tier] == null ? 3 : RANK[a.tier]) - (RANK[b.tier] == null ? 3 : RANK[b.tier])) || a.i - b.i; });
      wallList.textContent = "";
      items.forEach(function (it) {
        var li = document.createElement("li");
        if (it.tier) li.className = "wall__name--" + it.tier;
        li.textContent = it.name;
        wallList.appendChild(li);
      });
      wall.hidden = false;
    }).catch(function () { /* the names already on the page stay */ });
  }

})();
