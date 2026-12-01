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
    var begin = function () {
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            var v = entry.target;
            if (entry.isIntersecting) {
              if (!v.src) startVideo(v); else if (v.paused) v.play().catch(function () {});
            } else if (v.src && !v.paused) {
              v.pause();
            }
          });
        }, { rootMargin: '200px 0px' });
        videos.forEach(function (v) { io.observe(v); });
      } else {
        videos.forEach(startVideo);
      }
    };
    // After the page has loaded, so the videos never compete with the first paint.
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
  }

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

  /* ---------- Footer year ---------- */

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
