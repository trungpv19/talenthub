/* NTD – Tìm ứng viên (e-search): candidate list with personal data hidden.
   Ranking: 1) the trend of this employer's search history (most searched field/city/level) comes first,
   2) then by trust score (average of employer rating, verification %, order completion %).
   Searches are saved in the browser (TH.searchStore), so searching "marketing" makes the list lean to marketing, and the
   search box suggests recent searches + roles/skills (with candidate counts), biased to the trend field when empty.
   Layout after the team's Stitch screen "Nhà tuyển dụng — Tìm ứng viên" (2026-12-04): filters in a green banner, pill sort,
   six candidates per page with a pager, paid top candidates (QC) in the right column, ticker of candidates who just closed an order. */
(function () {
  const TH = window.TH, esc = TH.esc;
  const D = TH.data;
  const norm = TH.norm;
  let store = null; /* TH.searchStore('employer', D.searchHistory), created on first render */

  function most(key) {
    const n = {};
    store.list().forEach(function (h) { if (h[key]) n[h[key]] = (n[h[key]] || 0) + 1; });
    return Object.keys(n).sort(function (a, b) { return n[b] - n[a]; })[0];
  }
  function trend() { return { field: most('field'), city: most('city'), level: most('level') }; }
  function matches(c, q) {
    return !q || norm([c.role, c.field, c.skills.join(' ')].join(' ')).indexOf(norm(q)) !== -1;
  }
  /* Field a free-text query points to: the most common field among candidates it matches. */
  function fieldOf(q) {
    const hit = D.marketCandidates.filter(function (c) { return matches(c, q); });
    const n = {};
    hit.forEach(function (c) { n[c.field] = (n[c.field] || 0) + 1; });
    return Object.keys(n).sort(function (a, b) { return n[b] - n[a]; })[0];
  }
  /* Suggestions: field names, roles and skills containing the typed text, with how many candidates match each.
     Empty text → terms from the trend field. Starts-with first, then most candidates. */
  function suggest(q) {
    const n = {}, by = {}, field = {};
    D.marketCandidates.forEach(function (c) {
      [c.field, c.role].concat(c.skills).forEach(function (t) {
        n[t] = (n[t] || 0) + 1;
        by[t] = by[t] || {}; by[t][c.field] = (by[t][c.field] || 0) + 1;
        if (!field[t] || by[t][c.field] > by[t][field[t]]) field[t] = c.field; /* field most of its candidates are in */
      });
    });
    const tf = trend().field;
    return Object.keys(n).filter(function (t) { return q ? TH.wordMatch(t, q) : field[t] === tf; })
      .sort(function (a, b) { return (norm(b).indexOf(q) === 0) - (norm(a).indexOf(q) === 0) || n[b] - n[a]; })
      .map(function (t) { return { label: t, note: n[t] + ' ứng viên' + (D.fields.indexOf(t) === -1 ? ' · ' + field[t] : '') }; });
  }
  function opts(label, list) { return '<option value="">' + label + '</option>' + list.map(function (x) { return '<option>' + x + '</option>'; }).join(''); }

  TH.register('e-search', {
    portal: 'employer',
    title: 'Tìm ứng viên',
    desc: 'Danh sách ứng viên ẩn dữ liệu cá nhân, xếp theo lịch sử tìm kiếm của NTD rồi theo điểm uy tín.',
    render: function () {
      store = store || TH.searchStore('employer', D.searchHistory);
      return '<section class="mk-banner is-search"><div class="mk-banner-in"><div><span class="mk-banner-k">Minh Phát Retail · Kho ứng viên đã xác thực</span><h1>Tìm ứng viên</h1>' +
          '<p>Ứng viên hợp với những gì bạn hay tìm được xếp lên trước, sau đó theo điểm uy tín.</p></div>' +
          '<form class="ph-search mk-bsearch mk-esearch" data-search><label class="input-group mk-bq">' + TH.icon('search', 18) + '<input name="q" aria-label="Vị trí, kỹ năng" placeholder="Vị trí, kỹ năng… ví dụ: marketing" autocomplete="off"></label>' +
            '<select name="field" aria-label="Ngành nghề">' + opts('Tất cả ngành', D.fields) + '</select>' +
            '<select name="city" aria-label="Địa điểm">' + opts('Mọi địa điểm', D.cities) + '</select>' +
            '<select name="level" aria-label="Cấp bậc">' + opts('Mọi cấp bậc', D.levels) + '</select>' +
            '<button class="btn btn-primary">Tìm</button></form></div></section>' +
        '<div class="grid g-main mk-search">' +
          '<div class="stack" style="--gap:32px"><div class="mk-list-h"><span data-count></span><div class="ph-pills" data-sort role="group" aria-label="Sắp xếp">' +
              '<button type="button" class="ph-pill is-active" data-v="trend">Hợp lịch sử</button><button type="button" class="ph-pill" data-v="trust">Điểm uy tín</button></div></div>' +
            '<div data-list></div><div class="mk-pager" data-pager></div></div>' +
          '<aside class="stack mk-side"><div class="card mk-topc"><div class="mk-topc-h"><h2>Top ứng viên nổi bật</h2>' +
            '<p class="small soft">Thông tin cá nhân được ẩn đến khi ứng viên đồng ý lời mời.</p></div>' +
            '<div class="stack" style="--gap:12px">' + TH.boostedCandidates().slice(0, 4).map(TH.boostCard).join('') + '</div></div></aside>' +
        '</div>' + TH.orderTicker();
    },
    mount: function (root) {
      const form = root.querySelector('[data-search]'), list = root.querySelector('[data-list]');
      const sortBox = root.querySelector('[data-sort]'), pagerBox = root.querySelector('[data-pager]');
      const PER_PAGE = 6;
      let byTrend = true, page = 1;
      function update(keepPage) {
        if (!keepPage) page = 1;
        const f = new FormData(form), q = String(f.get('q') || '').trim();
        const t = trend();
        const rows = D.marketCandidates.filter(function (c) {
          return matches(c, q) && (!f.get('field') || c.field === f.get('field')) && (!f.get('city') || c.city === f.get('city')) && (!f.get('level') || c.level === f.get('level'));
        }).map(function (c) {
          return { c: c, trend: c.field === t.field, fit: (c.city === t.city ? 1 : 0) + (c.level === t.level ? 1 : 0), score: TH.trustScore(c) };
        }).sort(function (a, b) {
          return byTrend ? (b.trend - a.trend) || (b.score - a.score) || (b.fit - a.fit) : (b.score - a.score);
        });
        const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
        page = Math.min(page, pages);
        const from = (page - 1) * PER_PAGE, shown = rows.slice(from, from + PER_PAGE);
        const totals = { hit: rows.filter(function (r) { return r.trend; }).length, rest: rows.filter(function (r) { return !r.trend; }).length };
        root.querySelector('[data-count]').innerHTML = '<b>' + rows.length + '</b> ứng viên' + (byTrend && t.field ? ' · ưu tiên <b>' + t.field + '</b>' : '');
        list.innerHTML = rows.length ? TH.candBoard(shown, byTrend, t.field, totals) :
          '<div class="card card-b small muted">Không có ứng viên khớp bộ lọc. Thử bỏ bớt điều kiện.</div>';
        pagerBox.innerHTML = rows.length ? '<span class="small soft">Hiển thị ' + (from + 1) + '–' + (from + shown.length) + ' trên ' + rows.length + ' ứng viên phù hợp</span>' + TH.pager(page, pages) : '';
      }
      form.addEventListener('submit', function () {
        const f = new FormData(form), q = String(f.get('q') || '').trim();
        if (q) store.add({ q: q, field: f.get('field') || fieldOf(q), city: f.get('city') || '', level: f.get('level') || '' });
        sg.close();
        update();
      });
      const sg = TH.searchSuggest(form.q, {
        store: store,
        meta: function (h) { return [h.field, h.city, h.level].filter(Boolean).join(' · '); },
        suggest: suggest,
        pick: function (h) { /* history row restores its filters; a suggestion keeps the current ones */
          form.q.value = h.q;
          if (h.ts) ['field', 'city', 'level'].forEach(function (k) { form[k].value = h[k] || ''; });
          form.requestSubmit();
        }
      });
      form.addEventListener('change', function () { update(); });
      sortBox.addEventListener('click', function (e) {
        const b = e.target.closest('[data-v]'); if (!b) return;
        byTrend = b.dataset.v === 'trend';
        sortBox.querySelectorAll('[data-v]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        update();
      });
      pagerBox.addEventListener('click', function (e) {
        const b = e.target.closest('[data-page]'); if (!b) return;
        page = +b.dataset.page; update(true);
        root.querySelector('.mk-list-h').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      update();
    }
  });
})();
