/* UV – Tìm việc (c-jobs), laid out after the team's Google Stitch screen "Ứng viên — Tìm việc" (2026-12-04):
   green banner holding the search bar (location select with job counts); open filter panel on the left (field group, kind of
   work, salary band, level of the person; same labels as the job card); results with pill sort, 6 per page and a pager;
   three paid featured jobs in a band below. Deep link c-jobs/<jobId> opens that job (used by the public home).
   Searches are saved in the browser (TH.searchStore 'jobs'); the search box suggests recent searches, fields, companies and titles. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const jobs = function () { return TH.data.jobs; };
  const norm = TH.norm;
  const PER_PAGE = 6;
  const CITY_NAME = { hn: 'Hà Nội', hcm: 'TP.HCM', dn: 'Đà Nẵng', remote: 'Làm từ xa' };
  let store = null;
  /* Location names shared with e-search (TH.data.cities) → job city codes in sample-job-board-data.js */
  const CITY_CODE = { 'Hà Nội': 'hn', 'TP.HCM': 'hcm', 'Đà Nẵng': 'dn', 'Làm từ xa': 'remote' };
  /* Salary bands (multi-select): paid by hour/session/piece, or monthly 10–20 / over 20 million */
  const SAL = [['unit', 'Theo giờ / buổi'], ['10-20', '10–20 tr/tháng'], ['gt20', 'Trên 20 tr/tháng']];
  const TIERS = [['Chưa kinh nghiệm', ['Chưa kinh nghiệm']], ['Có kinh nghiệm', ['Có kinh nghiệm']], ['Chuyên gia / C-level', ['Chuyên gia', 'C-level']]];

  const perUnit = function (j) { return !/tr\/tháng/.test(j.salary); };
  function salaryOk(j, picked) {
    return !picked.length || picked.some(function (s) {
      return s === 'unit' ? perUnit(j) : s === '10-20' ? !perUnit(j) && j.max >= 10 && j.min <= 20 : !perUnit(j) && j.max > 20;
    });
  }
  function tierOk(j, picked) {
    return !picked.length || picked.some(function (t) { const row = TIERS.filter(function (x) { return x[0] === t; })[0]; return row && row[1].indexOf(j.tier) !== -1; });
  }

  function count(key, v) { return jobs().filter(function (j) { return j[key] === v; }).length; }
  function check(name, value, label, n) {
    return '<label class="mk-check"><input type="checkbox" name="' + name + '" value="' + esc(value) + '"><span class="grow">' + label + '</span>' + (n == null ? '' : '<span class="mk-n">' + n + '</span>') + '</label>';
  }
  function group(title, body) { return '<fieldset class="mk-fgroup"><legend>' + title + '</legend>' + body + '</fieldset>'; }

  function filters() {
    const fields = jobs().map(function (j) { return j.dept; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return '<form class="card mk-filters" data-filters><div class="mk-filters-h"><h2>Lọc kết quả</h2><div class="row" style="--gap:12px"><button type="reset" class="text-btn small">Đặt lại</button><button type="button" class="btn btn-sm mk-filter-close" data-filter-toggle>Xong</button></div></div>' +
      group('Nhóm ngành nghề', fields.map(function (f) { return check('dept', f, f, count('dept', f)); }).join('')) +
      group('Loại công việc', TH.data.jobKinds.map(function (k) { return check('kind', k, k, count('kind', k)); }).join('')) +
      group('Mức lương', SAL.map(function (s) { return check('sal', s[0], s[1]); }).join('')) +
      group('Trình độ', TIERS.map(function (t) { return check('tier', t[0], t[0]); }).join('')) + '</form>';
  }

  /* Fields and companies (with job counts), then job titles, containing the typed text. Empty → busiest fields. */
  function suggest(q) {
    const n = {};
    jobs().forEach(function (j) { [j.dept, j.company].forEach(function (t) { n[t] = (n[t] || 0) + 1; }); });
    const terms = Object.keys(n).filter(function (t) { return TH.wordMatch(t, q); })
      .sort(function (a, b) { return n[b] - n[a]; }).map(function (t) { return { label: t, note: n[t] + ' việc' }; });
    const titles = !q ? [] : jobs().filter(function (j) { return TH.wordMatch(j.title, q); })
      .map(function (j) { return { label: j.title, note: j.company }; });
    return terms.concat(titles);
  }

  /* Page buttons: 1 2 3 … last (current page highlighted). */
  function pager(page, pages) {
    if (pages < 2) return '';
    const nums = [];
    for (let p = 1; p <= pages; p++) if (p <= 3 || p === pages || Math.abs(p - page) <= 1) nums.push(p);
    let out = '', prev = 0;
    nums.forEach(function (p) {
      if (p - prev > 1) out += '<span class="mk-gap">…</span>';
      out += '<button type="button" class="mk-page' + (p === page ? ' is-active' : '') + '" data-page="' + p + '"' + (p === page ? ' aria-current="page"' : '') + '>' + p + '</button>';
      prev = p;
    });
    return '<div class="mk-pages">' + out + '</div>';
  }

  TH.register('c-jobs', {
    portal: 'candidate',
    title: 'Tìm việc',
    desc: 'Tìm kiếm, bộ lọc bên trái theo nhóm ngành nghề, danh sách tin và tin nổi bật của NTD trả phí.',
    render: function () {
      store = store || TH.searchStore('jobs', []);
      return '<section class="mk-banner is-search"><div class="mk-banner-in"><div><span class="mk-banner-k">Việc làm ngắn hạn</span><h1>Tìm việc</h1>' +
          '<p>Bán thời gian, thời vụ, theo dự án hoặc theo sản phẩm. Ứng tuyển bằng hồ sơ TopCV Flex của bạn.</p></div>' +
          '<form class="ph-search mk-bsearch" data-q><label class="input-group mk-bq">' + I('search', 18) + '<input type="search" name="q" aria-label="Tìm vị trí, kỹ năng, công ty" placeholder="Vị trí, kỹ năng, công ty..." autocomplete="off"></label>' +
            '<select name="city" aria-label="Địa điểm"><option value="">Mọi địa điểm</option>' + TH.data.cities.map(function (c) {
              return '<option value="' + CITY_CODE[c] + '">' + c + ' (' + count('city', CITY_CODE[c]) + ')</option>'; }).join('') + '</select>' +
            '<button class="btn btn-primary">Tìm kiếm</button><button type="button" class="btn mk-filter-toggle" data-filter-toggle>' + I('sliders', 16) + 'Lọc</button></form></div></section>' +
        '<div class="mk-jobs">' +
          '<div class="stack" style="--gap:24px"><div class="mk-list-h"><span data-count></span><div class="ph-pills" data-sort role="group" aria-label="Sắp xếp">' +
              '<button type="button" class="ph-pill is-active" data-v="new">Mới nhất</button><button type="button" class="ph-pill" data-v="pay">Lương cao nhất</button></div></div>' +
            '<div data-list></div><div class="mk-pager" data-pager></div></div>' +
          '<aside class="mk-side" data-filter-panel>' + filters() + '</aside><div class="mk-scrim" data-filter-toggle></div>' +
        '</div>' + TH.featuredJobs(3) + TH.jobModal();
    },
    mount: function (root) {
      const qf = root.querySelector('[data-q]'), ff = root.querySelector('[data-filters]'), list = root.querySelector('[data-list]');
      const sortBox = root.querySelector('[data-sort]'), pagerBox = root.querySelector('[data-pager]');
      let sort = 'new', page = 1;
      function update(keepPage) {
        if (!keepPage) page = 1;
        const q = norm(qf.q.value.trim()), f = new FormData(ff), city = qf.city.value;
        const pick = function (k) { return f.getAll(k); };
        const rows = jobs().filter(function (j) {
          return (!q || norm(j.title + ' ' + j.company + ' ' + j.dept).indexOf(q) !== -1) &&
            (!city || j.city === city) && ['dept', 'kind'].every(function (k) { const v = pick(k); return !v.length || v.indexOf(j[k]) !== -1; }) &&
            salaryOk(j, pick('sal')) && tierOk(j, pick('tier'));
        }).sort(function (a, b) { return sort === 'pay' ? b.max - a.max : a.days - b.days; });
        const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
        page = Math.min(page, pages);
        const from = (page - 1) * PER_PAGE, shown = rows.slice(from, from + PER_PAGE);
        root.querySelector('[data-count]').innerHTML = '<b>' + rows.length + '</b> việc phù hợp';
        list.innerHTML = rows.length ? '<div class="tc-board" style="--cols:2">' + shown.map(function (j) { return TH.jobCard(j); }).join('') + '</div>' :
          '<div class="card card-b small muted">Không có việc khớp bộ lọc. Thử bỏ bớt điều kiện.</div>';
        pagerBox.innerHTML = rows.length ? '<span class="small soft">Hiển thị ' + (from + 1) + '–' + (from + shown.length) + ' trên ' + rows.length + ' việc phù hợp</span>' + pager(page, pages) : '';
      }
      const sg = TH.searchSuggest(qf.q, {
        store: store,
        meta: function (h) { return CITY_NAME[h.city] || ''; },
        suggest: suggest,
        pick: function (h) { qf.q.value = h.q; if (h.ts) qf.city.value = h.city || ''; qf.requestSubmit(); }
      });
      qf.addEventListener('submit', function () {
        if (qf.q.value.trim()) store.add({ q: qf.q.value.trim(), city: qf.city.value });
        sg.close();
        update();
      });
      qf.city.addEventListener('change', function () { update(); });
      ff.addEventListener('change', function () { update(); });
      ff.addEventListener('reset', function () { setTimeout(update); });
      sortBox.addEventListener('click', function (e) {
        const b = e.target.closest('[data-v]'); if (!b) return;
        sort = b.dataset.v;
        sortBox.querySelectorAll('[data-v]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        update();
      });
      pagerBox.addEventListener('click', function (e) {
        const b = e.target.closest('[data-page]'); if (!b) return;
        page = +b.dataset.page; update(true);
        root.querySelector('.mk-list-h').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      const panel = root.querySelector('[data-filter-panel]');
      root.querySelectorAll('[data-filter-toggle]').forEach(function (b) { b.addEventListener('click', function () { panel.classList.toggle('is-open'); }); });
      update();
      if (TH.routeArg) TH.openJob(TH.routeArg);
    }
  });
})();
