/* UV – Tìm việc (c-jobs): search bar with a location select (same list as the employer's e-search),
   filters on the left (field group, form,
   salary, level) beside the job list, paid featured jobs below. Deep link c-jobs/<jobId> opens that job (used by the public home).
   Searches are saved in the browser (TH.searchStore 'jobs'); the search box suggests recent searches, fields, companies and titles. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const jobs = function () { return TH.data.jobs; };
  const norm = TH.norm;
  const CITY_NAME = { hn: 'Hà Nội', hcm: 'TP.HCM', dn: 'Đà Nẵng', remote: 'Làm từ xa' };
  let store = null;
  /* Location names shared with e-search (TH.data.cities) → job city codes in sample-job-board-data.js */
  const CITY_CODE = { 'Hà Nội': 'hn', 'TP.HCM': 'hcm', 'Đà Nẵng': 'dn', 'Làm từ xa': 'remote' };
  const SAL = [['', 'Tất cả'], ['lt10', 'Dưới 10 triệu'], ['10-20', '10–20 triệu'], ['gt20', 'Trên 20 triệu']];
  const LEVELS = ['Mới đi làm', 'Junior', 'Middle', 'Senior', 'Trưởng nhóm'];

  function count(key, v) { return jobs().filter(function (j) { return j[key] === v; }).length; }
  function checks(name, key, values, label) {
    return values.map(function (v) {
      return '<label class="check mk-check"><input type="checkbox" name="' + name + '" value="' + esc(v) + '"><span class="grow">' + (label ? label(v) : v) + '</span><span class="muted small">' + count(key, v) + '</span></label>';
    }).join('');
  }
  function group(title, body, open) { return '<details class="mk-fgroup"' + (open ? ' open' : '') + '><summary>' + title + I('chevron-down', 16) + '</summary><div class="stack" style="--gap:8px">' + body + '</div></details>'; }

  function filters() {
    const fields = jobs().map(function (j) { return j.dept; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return '<form class="card mk-filters" data-filters><div class="mk-filters-h"><h2>Lọc</h2><div class="row" style="--gap:12px"><button type="reset" class="text-btn small">Đặt lại</button><button type="button" class="btn btn-sm mk-filter-close" data-filter-toggle>Xong</button></div></div>' +
      group('Nhóm ngành nghề', checks('dept', 'dept', fields), true) +
      group('Hình thức', checks('form', 'form', ['Ngắn hạn', 'Theo giờ']), true) +
      group('Mức lương', SAL.map(function (s, i) { return '<label class="check mk-check"><input type="radio" name="sal" value="' + s[0] + '"' + (i ? '' : ' checked') + '><span>' + s[1] + '</span></label>'; }).join('')) +
      group('Cấp bậc', checks('level', 'level', LEVELS)) + '</form>';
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

  function salaryOk(j, s) {
    return !s || (s === 'lt10' ? j.max < 10 : s === '10-20' ? j.max >= 10 && j.min <= 20 : j.max > 20);
  }

  TH.register('c-jobs', {
    portal: 'candidate',
    title: 'Tìm việc',
    desc: 'Tìm kiếm, bộ lọc bên trái theo nhóm ngành nghề, danh sách tin và tin nổi bật của NTD trả phí.',
    render: function () {
      store = store || TH.searchStore('jobs', []);
      return TH.pageHead({ eyebrow: 'Việc làm ngắn hạn', title: 'Tìm việc', sub: 'Thời vụ, theo giờ, theo dự án. Ứng tuyển bằng hồ sơ TopCV Flex của bạn.' }) +
        '<form class="card mk-searchbar" data-q><div class="input-group grow">' + I('search', 16) + '<input name="q" placeholder="Vị trí, kỹ năng, công ty…" autocomplete="off"></div>' +
          '<select class="select" name="city" aria-label="Địa điểm"><option value="">Mọi địa điểm</option>' + TH.data.cities.map(function (c) {
            return '<option value="' + CITY_CODE[c] + '">' + c + ' (' + count('city', CITY_CODE[c]) + ')</option>'; }).join('') + '</select>' +
          '<button class="btn btn-primary">Tìm kiếm</button><button type="button" class="btn mk-filter-toggle" data-filter-toggle>' + I('sliders', 16) + 'Lọc</button></form>' +
        '<div class="mk-jobs">' +
          '<div class="stack" style="--gap:12px"><div class="mk-list-h"><span data-count></span><select class="select mk-sort" data-sort><option value="new">Mới nhất</option><option value="pay">Lương cao nhất</option></select></div>' +
            '<div data-list></div></div>' +
          '<aside class="mk-side" data-filter-panel>' + filters() + '</aside><div class="mk-scrim" data-filter-toggle></div>' +
        '</div>' + TH.featuredJobs() + TH.jobModal();
    },
    mount: function (root) {
      const qf = root.querySelector('[data-q]'), ff = root.querySelector('[data-filters]'), list = root.querySelector('[data-list]');
      const sort = root.querySelector('[data-sort]');
      function update() {
        const q = norm(qf.q.value.trim()), f = new FormData(ff), city = qf.city.value;
        const pick = function (k) { return f.getAll(k); };
        const rows = jobs().filter(function (j) {
          return (!q || norm(j.title + ' ' + j.company + ' ' + j.dept).indexOf(q) !== -1) &&
            (!city || j.city === city) && ['dept', 'form', 'level'].every(function (k) { const v = pick(k); return !v.length || v.indexOf(j[k]) !== -1; }) && salaryOk(j, f.get('sal'));
        }).sort(function (a, b) { return sort.value === 'pay' ? b.max - a.max : a.days - b.days; });
        root.querySelector('[data-count]').innerHTML = '<b>' + rows.length + '</b> việc phù hợp';
        list.innerHTML = rows.length ? '<div class="tc-board" style="--cols:2">' + rows.map(function (j) { return TH.jobCard(j); }).join('') + '</div>' :
          '<div class="card card-b small muted">Không có việc khớp bộ lọc. Thử bỏ bớt điều kiện.</div>';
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
      qf.city.addEventListener('change', update);
      ff.addEventListener('change', update);
      ff.addEventListener('reset', function () { setTimeout(update); });
      sort.addEventListener('change', update);
      const panel = root.querySelector('[data-filter-panel]');
      root.querySelectorAll('[data-filter-toggle]').forEach(function (b) { b.addEventListener('click', function () { panel.classList.toggle('is-open'); }); });
      update();
      if (TH.routeArg) TH.openJob(TH.routeArg);
    }
  });
})();
