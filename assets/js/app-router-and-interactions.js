/* Hash router + app shell for one standalone page (set window.TH_PAGE = 'candidate' | 'employer' | 'admin' | 'hub').
   Interaction attributes usable in any screen markup:
   data-go="screen-id"        navigate (screens on another page show a toast)
   data-tabs / data-tab="x" / data-panel="x"   tab switching (no nesting)
   data-chip                  toggle .is-on
   .seg > button              single-select segmented control
   data-pick-group + data-pick   single-select cards (.is-selected)
   data-open="modal-id" / data-close   show/hide a .modal-backdrop
   data-toast="message"       show a toast
   data-job="job-id"          open that job's detail modal (candidate page, see candidate-shared-blocks.js) */
(function () {
  const TH = window.TH;
  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const I = TH.icon;
  const esc = TH.esc;
  const pageKey = window.TH_PAGE || 'hub';
  const page = TH.pages[pageKey] || { portals: ['hub'] };
  const startId = pageKey === 'hub' ? 'hub' : TH.portals[page.portals[0]].home;

  function onPage(id) {
    const s = TH.screens[id];
    return !!s && (pageKey === 'hub' ? s.portal === 'hub' : page.portals.indexOf(s.portal) !== -1);
  }
  /* Hash is "screen-id" or "screen-id/arg"; the arg is exposed as TH.routeArg (e.g. p-company/minh-phat, c-jobs/jb-cs). */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)), i = h.indexOf('/');
    return i > 0 ? [h.slice(0, i), h.slice(i + 1)] : [h, ''];
  }
  function currentId() {
    const h = route()[0];
    return onPage(h) ? h : startId;
  }

  /* Candidate app: switch between expert / freelancer / job-seeker profiles */
  function profileMenu(active) {
    const cur = TH.portals[active];
    const items = page.portals.map(function (p) {
      const cfg = TH.portals[p];
      return '<button class="menu-item" data-go="' + cfg.home + '">' + (TH.userAvatar || TH.avatar)(cfg.user.name, 'sm', cfg.user.verify) +
        '<span><span class="t">' + cfg.label + '</span><span class="s">' + esc(cfg.user.name) + '</span></span>' + (p === active ? I('check', 16) : '') + '</button>';
    }).join('');
    return '<details class="menu"><summary aria-label="Đổi hồ sơ">' + (TH.userAvatar || TH.avatar)(cur.user.name, 'sm', cur.user.verify) + '<span class="hide-sm">' + cur.label + '</span>' + I('chevron-down', 14) + '</summary>' +
      '<div class="menu-pop"><div class="menu-label">Hồ sơ đang dùng</div>' + items + '</div></details>';
  }

  function topnav(s) {
    const cfg = TH.portals[s.portal];
    const navId = s.navParent || s.id;
    const links = cfg.nav.map(function (n) {
      if (n[4]) return '<a class="nav-link" target="_blank" rel="noopener" href="' + TH.pageHref(n[4], n[0]) + '">' + n[1] + '</a>';
      return '<button class="nav-link' + (n[0] === navId ? ' is-active' : '') + '" data-go="' + n[0] + '"' + (n[0] === navId ? ' aria-current="page"' : '') + '>' + n[1] + (n[3] ? '<span class="cnt">' + n[3] + '</span>' : '') + '</button>';
    }).join('');
    const multi = page.portals.length > 1;
    const who = cfg.guest ? '<a class="btn btn-sm hide-sm" target="_blank" rel="noopener" href="' + TH.pageHref('employer', 'e-post') + '">Dành cho NTD</a><button class="btn btn-sm btn-primary" data-toast="Bản mẫu chưa có màn đăng nhập">Đăng nhập</button>' :
      multi ? profileMenu(s.portal) : '<span class="row hide-sm" style="--gap:8px">' + (TH.userAvatar || TH.avatar)(cfg.user.name, 'sm') + '<span class="small strong">' + esc(cfg.user.name) + '</span></span>';
    return '<header class="topnav"><div class="topnav-in">' +
      '<span class="brand"><img class="brand-logo" src="assets/img/brand/topcv-flex-logo-with-tagline.png" alt="TopCV Flex: Tiếp lợi thế, Nối thành công" width="162" height="40"><span class="app">' + (multi ? 'Ứng viên' : cfg.tag) + '</span></span>' +
      '<nav class="nav-links" aria-label="' + cfg.label + '">' + links + '</nav>' +
      '<div class="nav-actions"><button class="icon-btn" aria-label="Tìm kiếm">' + I('search', 18) + '</button>' +
      (cfg.guest ? '' : '<button class="icon-btn" aria-label="Thông báo">' + I('bell', 18) + '<span class="pip"></span></button>') + who + '</div>' +
      '</div></header>';
  }

  function shell(s, body) {
    const cfg = TH.portals[s.portal];
    const parent = s.navParent && cfg.nav.find(function (n) { return n[0] === s.navParent; });
    const back = parent ? '<button class="back-link" data-go="' + parent[0] + '">' + I('arrow-left', 14) + parent[1] + '</button>' : '';
    return topnav(s) + '<main class="content">' + back + body + '</main>';
  }

  function render() {
    const id = currentId();
    const s = TH.screens[id];
    TH.routeArg = id === route()[0] ? route()[1] : '';
    let body;
    try { body = s.render(); } catch (err) {
      console.error(err);
      body = '<div class="note note-danger">' + I('alert', 16) + '<div>Không hiển thị được màn <b>' + esc(id) + '</b>: ' + esc(err.message) + '</div></div>';
    }
    app.innerHTML = s.portal === 'hub' ? '<main class="hub"><div class="hub-in">' + body + '</div></main>' : shell(s, body);
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
    if (typeof s.mount === 'function') {
      try { s.mount(app); } catch (err) { console.error(err); }
    }
  }

  let toastTimer;
  TH.toast = function (msg) {
    toastEl.innerHTML = I('check', 16) + '<span>' + esc(msg) + '</span>';
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
  };

  document.addEventListener('click', function (e) {
    const t = e.target;
    document.querySelectorAll('details.menu[open]').forEach(function (m) { if (!m.contains(t)) m.open = false; });
    const toast = t.closest('[data-toast]');
    if (toast) TH.toast(toast.dataset.toast);

    const go = t.closest('[data-go]');
    if (go) {
      e.preventDefault();
      const target = go.dataset.go;
      if (onPage(target.split('/')[0])) { location.hash = target; return; }
      const other = TH.screens[target] && TH.pages[TH.pageOf(TH.screens[target].portal)];
      TH.toast(other ? 'Màn “' + TH.screens[target].title + '” nằm ở trang ' + other.label : 'Màn này chưa có trong bản mẫu');
      return;
    }

    const tab = t.closest('[data-tab]');
    if (tab) {
      const box = tab.closest('[data-tabs]');
      if (box) {
        box.querySelectorAll('[data-tab]').forEach(function (x) { x.classList.toggle('is-active', x === tab); });
        box.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== tab.dataset.tab; });
      }
    }
    const chip = t.closest('[data-chip]');
    if (chip) chip.classList.toggle('is-on');

    const segBtn = t.closest('.seg > button');
    if (segBtn) segBtn.parentElement.querySelectorAll(':scope > button').forEach(function (b) { b.classList.toggle('is-active', b === segBtn); });

    const pick = t.closest('[data-pick]');
    if (pick) {
      const group = pick.closest('[data-pick-group]');
      if (group) group.querySelectorAll('[data-pick]').forEach(function (x) { x.classList.toggle('is-selected', x === pick); });
    }
    const open = t.closest('[data-open]');
    if (open) { const m = document.getElementById(open.dataset.open); if (m) m.hidden = false; }
    const close = t.closest('[data-close]');
    if (close) { const b = close.closest('.modal-backdrop'); if (b) b.hidden = true; }
    if (t.classList.contains('modal-backdrop')) t.hidden = true;
  });

  document.addEventListener('submit', function (e) { e.preventDefault(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.modal-backdrop').forEach(function (m) { m.hidden = true; });
  });

  window.addEventListener('hashchange', render);
  render();
})();
