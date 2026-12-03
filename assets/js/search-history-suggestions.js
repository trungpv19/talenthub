/* Search history saved in the browser + suggestion dropdown under a search input.
   TH.searchStore(key, seed): history list newest first, persisted in localStorage ("th.search.<key>"), seed shown until
     the user searches. Entries: { q, ts, ...filters }. Seed entries use { days } instead of ts.
   TH.searchSuggest(input, o): dropdown with "Tìm gần đây" (history matching the typed text) and "Gợi ý" (o.suggest(q)).
     o.store, o.meta(entry) → text under a history row, o.suggest(q) → [{ label, note }], o.pick(entry | { q }) applies it.
   Styles: .sg-* in employer-and-candidate-marketplace.css. */
(function () {
  const TH = window.TH, esc = TH.esc;
  const DAY = 864e5, MAX = 20;
  TH.norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase().trim(); };

  /* Normalized text has a word starting with q (q already normalized): "se" → "SEO", "Content & SEO", not "Upsell". */
  TH.wordAt = function (text, q) {
    const m = new RegExp('(^|[^a-z0-9])(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')').exec(TH.norm(text));
    return m ? m.index + m[1].length : -1;
  };
  TH.wordMatch = function (text, q) { return !q || TH.wordAt(text, q) !== -1; };

  TH.ago = function (ts) {
    const m = Math.max(0, Math.round((Date.now() - ts) / 6e4));
    if (m < 1) return 'Vừa xong';
    if (m < 60) return m + ' phút trước';
    if (m < 1440) return Math.round(m / 60) + ' giờ trước';
    const d = Math.round(m / 1440);
    return d === 1 ? 'Hôm qua' : d < 7 ? d + ' ngày trước' : Math.round(d / 7) + ' tuần trước';
  };

  TH.searchStore = function (key, seed) {
    const KEY = 'th.search.' + key;
    let list = null;
    try { list = JSON.parse(localStorage.getItem(KEY)); } catch (e) { list = null; }
    if (!Array.isArray(list)) list = (seed || []).map(function (s) { return Object.assign({}, s, { ts: Date.now() - (s.days || 0) * DAY }); });
    const same = function (a, b) { return TH.norm(a.q) === TH.norm(b.q); };
    function save() { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* private mode: keep in memory */ } }
    return {
      list: function () { return list.slice(); },
      add: function (entry) {
        if (!TH.norm(entry.q)) return;
        const e = Object.assign({}, entry, { ts: Date.now() });
        list = [e].concat(list.filter(function (x) { return !same(x, e); })).slice(0, MAX);
        save();
      },
      remove: function (q) { list = list.filter(function (x) { return !same(x, { q: q }); }); save(); },
      clear: function () { list = []; save(); }
    };
  };

  TH.searchSuggest = function (input, o) {
    const wrap = input.closest('.input-group');
    const pop = document.createElement('div');
    pop.className = 'sg-pop'; pop.hidden = true; pop.setAttribute('role', 'listbox');
    wrap.classList.add('sg-wrap'); wrap.appendChild(pop);
    let items = [], active = -1;

    function row(i, title, note, del) {
      return '<div class="sg-row" role="option" data-i="' + i + '"><span class="sg-t">' + title + '</span><span class="sg-n">' + note + '</span>' +
        (del ? '<button type="button" class="sg-x" data-del="' + i + '" aria-label="Xoá khỏi lịch sử">' + TH.icon('x', 14) + '</button>' : '') + '</div>';
    }
    function mark(text, q) {
      const at = q ? TH.wordAt(text, q) : -1;
      return at < 0 ? esc(text) : esc(text.slice(0, at)) + '<b>' + esc(text.slice(at, at + q.length)) + '</b>' + esc(text.slice(at + q.length));
    }
    function render() {
      const q = TH.norm(input.value);
      const hist = o.store.list().filter(function (h) { return TH.wordMatch(h.q, q); }).slice(0, 5);
      const seen = hist.map(function (h) { return TH.norm(h.q); });
      const sug = o.suggest(q).filter(function (s) { return seen.indexOf(TH.norm(s.label)) === -1; }).slice(0, 6);
      items = hist.map(function (h) { return { hist: h }; }).concat(sug.map(function (s) { return { q: s.label }; }));
      active = -1;
      if (!items.length) { pop.hidden = true; return; }
      pop.innerHTML =
        (hist.length ? '<div class="sg-h"><span>Tìm gần đây</span><button type="button" class="text-btn small" data-clear>Xoá lịch sử</button></div>' +
          hist.map(function (h, i) { return row(i, TH.icon('clock', 14) + '<span class="sg-l">' + mark(h.q, q) + '</span>', esc((o.meta(h) ? o.meta(h) + ' · ' : '') + TH.ago(h.ts)), true); }).join('') : '') +
        (sug.length ? '<div class="sg-h"><span>' + (q ? 'Gợi ý' : 'Gợi ý cho bạn') + '</span></div>' +
          sug.map(function (s, i) { return row(hist.length + i, TH.icon('search', 14) + '<span class="sg-l">' + mark(s.label, q) + '</span>', esc(s.note)); }).join('') : '');
      pop.hidden = false;
    }
    function choose(i) {
      const it = items[i];
      if (!it) return;
      pop.hidden = true;
      o.pick(it.hist || { q: it.q });
    }
    function move(d) {
      if (pop.hidden || !items.length) return;
      active = (active + d + items.length) % items.length;
      pop.querySelectorAll('.sg-row').forEach(function (r) { r.classList.toggle('is-active', +r.dataset.i === active); });
    }

    input.addEventListener('focus', render);
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); move(e.key === 'ArrowDown' ? 1 : -1); }
      else if (e.key === 'Enter' && !pop.hidden && active >= 0) { e.preventDefault(); choose(active); }
      else if (e.key === 'Escape') pop.hidden = true;
    });
    pop.addEventListener('mousedown', function (e) { e.preventDefault(); }); /* keep focus in the input */
    pop.addEventListener('click', function (e) {
      const del = e.target.closest('[data-del]');
      if (del) { o.store.remove(items[+del.dataset.del].hist.q); render(); return; }
      if (e.target.closest('[data-clear]')) { o.store.clear(); render(); return; }
      const r = e.target.closest('.sg-row');
      if (r) choose(+r.dataset.i);
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) pop.hidden = true; });
    return { close: function () { pop.hidden = true; } };
  };
})();
