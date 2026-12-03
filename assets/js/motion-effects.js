/* Motion layer shared by every page: scroll reveal with stagger, count-up numbers, trust rings and bars that
   draw when they come into view. Watches #app, so it also animates lists re-rendered by filters/sorting.
   Styles live in assets/css/motion-effects.css. Does nothing when the viewer prefers reduced motion. */
(function () {
  const app = document.getElementById('app');
  if (!app || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* What reveals on scroll. Sticky/fixed panels and modal content are left alone. */
  const REVEAL = '.page-h, .ph-hero > *, .ph-section-h, .tc-group-h, .tc-legend, .tc-card, .card, .ph-entry, .mk-searchbar, .mk-list-h, .lp-bar, .lp-hero, .lp-sec, .hub-hero > *, .hub-section-h';
  const SKIP = '.mk-filters, .modal, .menu-pop, .mk-side .card, .mk-ticker';
  const COUNT = '.tc-ring-s b, .tc-job-stat b, .ph-co-stats b, .lp-stat b, .tc-more-c, .tc-foot b, .kpi, .stat .v';
  const NUM = /(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?/;

  function countUp(el) {
    if (el.dataset.moCounted) return;
    const text = el.textContent, m = text.match(NUM);
    if (!m) return;
    el.dataset.moCounted = '1';
    const decimals = m[2] ? m[2].length - 1 : 0;
    const target = parseFloat(m[1].replace(/\./g, '') + (m[2] ? '.' + m[2].slice(1) : ''));
    const fmt = new Intl.NumberFormat('vi-VN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: m[1].indexOf('.') !== -1 });
    const start = performance.now(), dur = 900;
    (function tick(now) {
      const t = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - t, 3);
      el.textContent = text.replace(m[0], fmt.format(target * e));
      if (t < 1) requestAnimationFrame(tick); else el.textContent = text;
    })(start);
  }

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      el.classList.add('mo-in');
      el.querySelectorAll(COUNT).forEach(countUp);
      if (el.matches(COUNT)) countUp(el);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

  function scan() {
    app.querySelectorAll(REVEAL).forEach(function (el) {
      if (el.classList.contains('mo') || el.closest(SKIP) || el.parentElement.closest('.mo:not(.mo-in)')) return;
      /* stagger siblings in the same grid/row */
      const sibs = Array.prototype.filter.call(el.parentElement.children, function (x) { return x.matches(REVEAL); });
      el.style.setProperty('--mo-d', Math.min(sibs.indexOf(el), 7) * 60 + 'ms');
      el.classList.add('mo');
      io.observe(el);
    });
  }

  let queued = false;
  new MutationObserver(function (list) {
    /* only when elements were added (count-up text changes are ignored) */
    if (queued || !list.some(function (m) { return Array.prototype.some.call(m.addedNodes, function (n) { return n.nodeType === 1; }); })) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; scan(); });
  }).observe(app, { childList: true, subtree: true });
  scan();
})();
