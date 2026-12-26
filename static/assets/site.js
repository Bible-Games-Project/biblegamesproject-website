/*
 * Bible Games Project — small enhancements for every page. The pages work without it.
 * - mobile menu toggle
 * - scroll fade-in (.reveal)
 * - light videos that replace the old animated GIFs (start when visible; never with
 *   reduced motion or Save-Data, the still image stays)
 * - YouTube: the player loads only when someone presses play
 */
(function () {
  'use strict';

  var doc = document.documentElement;

  /* ---------- Mobile menu ---------- */

  var header = document.querySelector('.site-header');
  var toggle = header && header.querySelector('.menu-toggle');
  if (toggle) {
    var label = toggle.querySelector('[data-label]');
    var setOpen = function (open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (label) label.textContent = open ? toggle.getAttribute('data-close') : toggle.getAttribute('data-open');
    };
    toggle.addEventListener('click', function () { setOpen(!header.classList.contains('nav-open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) { setOpen(false); toggle.focus(); }
    });
  }

  /* ---------- Scroll fade-in ---------- */

  if (doc.classList.contains('js-reveal')) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (node) { reveal.observe(node); });
  }

  /* ---------- Light videos (old GIFs) ---------- */

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Inside another page (the bgp-admin preview) nothing moves unless the person is using the preview:
  // pointer over it or focused. On the real site this is always true.
  var framed = window.self !== window.top;
  var pointerIn = false;
  function inUse() { return !framed || pointerIn || document.hasFocus(); }
  if (framed) {
    document.documentElement.classList.add('is-framed');
    document.documentElement.addEventListener('mouseenter', function () { pointerIn = true; document.documentElement.classList.remove('is-idle'); });
    document.documentElement.addEventListener('mouseleave', function () { pointerIn = false; if (!document.hasFocus()) document.documentElement.classList.add('is-idle'); });
    window.addEventListener('blur', function () { if (!pointerIn) document.documentElement.classList.add('is-idle'); });
    window.addEventListener('focus', function () { document.documentElement.classList.remove('is-idle'); });
    if (!inUse()) document.documentElement.classList.add('is-idle');
  }

  /* ---------- Showcase: fades between the games of a page (stops while hovered or focused) ---------- */

  document.querySelectorAll('[data-showcase]').forEach(function (box) {
    var slides = box.querySelectorAll('.showcase__slide');
    var dots = box.querySelectorAll('.showcase__dots button');
    var current = 0, timer = null, held = false;
    function show(n) {
      var old = slides[current];
      old.classList.remove('is-active'); old.setAttribute('aria-hidden', 'true');
      var oldLink = old.querySelector('a'); if (oldLink) oldLink.setAttribute('tabindex', '-1');
      dots[current].removeAttribute('aria-current');
      current = (n + slides.length) % slides.length;
      var now = slides[current];
      now.classList.add('is-active'); now.removeAttribute('aria-hidden');
      var link = now.querySelector('a'); if (link) link.removeAttribute('tabindex');
      dots[current].setAttribute('aria-current', 'true');
    }
    function restart() {
      clearInterval(timer);
      if (!reduceMotion && slides.length > 1) timer = setInterval(function () { if (!held && !document.hidden && inUse()) show(current + 1); }, 5000);
    }
    dots.forEach(function (dot, n) { dot.addEventListener('click', function () { show(n); restart(); }); });
    box.addEventListener('mouseenter', function () { held = true; });
    box.addEventListener('mouseleave', function () { held = false; });
    box.addEventListener('focusin', function () { held = true; });
    box.addEventListener('focusout', function () { held = false; });
    restart();
  });
  var saveData = navigator.connection && navigator.connection.saveData;
  var videos = document.querySelectorAll('video[data-src]');

  function startVideo(video) {
    if (video.src) return;
    video.addEventListener('playing', function () { video.classList.add('is-playing'); }, { once: true });
    video.src = video.getAttribute('data-src');
    var p = video.play();
    if (p && p.catch) p.catch(function () { /* autoplay refused: the still image stays */ });
  }

  if (videos.length && !reduceMotion && !saveData) {
    // In the bgp-admin preview the looping videos only play while the preview is in use (see inUse).
    var seen = [];
    var update = function () {
      var active = inUse();
      videos.forEach(function (v) {
        var want = seen.indexOf(v) >= 0 && active;
        if (want && !v.src) startVideo(v);
        else if (want && v.paused) v.play().catch(function () {});
        else if (!want && v.src && !v.paused) v.pause();
      });
    };
    if (framed) {
      ['focus', 'blur'].forEach(function (e) { window.addEventListener(e, function () { setTimeout(update, 0); }); });
      ['mouseenter', 'mouseleave'].forEach(function (e) { document.documentElement.addEventListener(e, function () { setTimeout(update, 0); }); });
    }
    var begin = function () {
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            var i = seen.indexOf(entry.target);
            if (entry.isIntersecting && i < 0) seen.push(entry.target);
            else if (!entry.isIntersecting && i >= 0) seen.splice(i, 1);
          });
          update();
        }, { rootMargin: '200px 0px' });
        videos.forEach(function (v) { io.observe(v); });
      } else {
        seen = Array.prototype.slice.call(videos);
        update();
      }
    };
    // A video at the top of the page starts as soon as its still image is shown (owner 2026-12-21: it took
    // long to appear); the others wait for the page to load, so they never compete with the first paint.
    var heroStill = document.querySelector('.page-hero__media video[data-src]') && document.querySelector('.page-hero__media img');
    if (document.readyState === 'complete') begin();
    else if (heroStill && heroStill.complete) begin();
    else if (heroStill) {
      var once = false, go = function () { if (!once) { once = true; begin(); } };
      heroStill.addEventListener('load', go, { once: true });
      heroStill.addEventListener('error', go, { once: true });
      window.addEventListener('load', go, { once: true });
    } else window.addEventListener('load', begin, { once: true });
  }

  /* ---------- Play now: straight to the store of the visitor's device (owner 2026-12-26) ----------
     The link itself goes to the game's page; with a store link for this device, a click goes there instead. */

  var ua = navigator.userAgent || '';
  var device = /Android/i.test(ua) ? 'android'
    : (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) ? 'ios'
    : /Mobi/i.test(ua) ? '' : 'pc';
  document.querySelectorAll('a[data-play-android], a[data-play-ios], a[data-play-pc]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var url = device && link.getAttribute('data-play-' + device);
      if (!url || e.ctrlKey || e.metaKey || e.shiftKey || e.button > 0) return;
      e.preventDefault();
      // Phones: same tab, so the store app opens. Computers: a new tab, like every other store link on the site.
      if (device === 'pc') { var w = window.open(url, '_blank'); if (w) w.opener = null; else location.href = url; }
      else location.href = url;
    });
  });

  /* ---------- YouTube ---------- */

  document.querySelectorAll('.yt a[data-yt]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + link.getAttribute('data-yt') + '?autoplay=1&rel=0';
      iframe.title = link.getAttribute('data-title') || '';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      link.replaceWith(iframe);
      iframe.focus();
    });
  });

  /* ---------- Community figures on the home page (same sums as /donate, from data/stats.json) ---------- */

  var homeStats = document.querySelector('[data-home-stats]');
  if (homeStats && window.fetch) {
    var FIELDS = { playersReached: ['players'], supporters: ['supporters', 'purchases'] };
    var fmt = function (n) { return new Intl.NumberFormat('en-IE').format(n); };
    var countTo = function (node, target) {
      node.textContent = fmt(target); // the real figure first, so it never stays at 0
      if (reduceMotion) return;
      setTimeout(function () { node.textContent = fmt(target); }, 2000);
      var start = null;
      var step = function (ts) {
        if (start === null) start = ts;
        var t = Math.min(1, (ts - start) / 1600);
        node.textContent = fmt(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    fetch('/data/stats.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        var platforms = (data && data.platforms) || {};
        var values = {};
        Object.keys(FIELDS).forEach(function (key) {
          var total = 0, any = false;
          Object.keys(platforms).forEach(function (id) {
            FIELDS[key].forEach(function (f) { var v = (platforms[id] || {})[f]; if (typeof v === 'number' && isFinite(v)) { total += v; any = true; } });
          });
          if (any) values[key] = Math.floor(total);
        });
        if (!Object.keys(values).length) throw new Error('no figures'); // never show made-up numbers
        homeStats.querySelectorAll('[data-home-stat]').forEach(function (li) {
          var key = li.getAttribute('data-home-stat');
          var v = li.hasAttribute('data-count') ? Number(li.getAttribute('data-count')) : values[key];
          if (typeof v !== 'number') { li.hidden = true; return; }
          li.valueToShow = v;
        });
        homeStats.querySelectorAll('[data-home-stat]').forEach(function (li) {
          if (typeof li.valueToShow === 'number') li.querySelector('.home-stats__value').textContent = fmt(li.valueToShow);
        });
        homeStats.removeAttribute('data-pending');
        var run = function () {
          homeStats.querySelectorAll('[data-home-stat]').forEach(function (li) {
            if (typeof li.valueToShow === 'number') countTo(li.querySelector('.home-stats__value'), li.valueToShow);
          });
        };
        if (typeof window.IntersectionObserver !== 'function') { run(); return; }
        var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); run(); } });
        io.observe(homeStats);
      })
      .catch(function () { homeStats.hidden = true; homeStats.removeAttribute('data-pending'); });
  } else if (homeStats) {
    homeStats.hidden = true;
  }

  /* Swipe rows on phones (CSS [data-swipe]): a dot per card under the row, the current one lit. */
  document.querySelectorAll('[data-swipe]').forEach(function (row) {
    var items = row.children;
    if (items.length < 2) return;
    var dots = document.createElement('div');
    dots.className = 'swipe-dots';
    dots.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < items.length; i++) dots.appendChild(document.createElement('span'));
    row.parentNode.insertBefore(dots, row.nextSibling);
    var update = function () {
      var w = items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || 0);
      var at = w ? Math.round(row.scrollLeft / w) : 0;
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) at = items.length - 1;
      for (var j = 0; j < dots.children.length; j++) dots.children[j].classList.toggle('is-on', j === at);
    };
    row.addEventListener('scroll', update, { passive: true });
    update();
  });

  /* In-page links (e.g. "See our games"): if something above the target changes size while the
     page scrolls (an image or the figures loading), land on the target again. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-donate')) return;
    var id = a.getAttribute('href').slice(1);
    var target = id && document.getElementById(id);
    if (!target) return;
    var fix = function () {
      var want = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      var off = target.getBoundingClientRect().top - want;
      if (Math.abs(off) > 4 && Math.abs(off) < 400) window.scrollBy({ top: off, behavior: 'auto' });
    };
    setTimeout(fix, 900);
    setTimeout(fix, 1800);
  });

  /* ---------- Footer year ---------- */

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
