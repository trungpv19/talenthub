/* Shared render helpers. Screens return HTML strings built from these + shared CSS classes. */
(function () {
  const TH = (window.TH = window.TH || {});
  TH.screens = {};
  TH.order = [];

  /* Register a screen: TH.register('e-brief', { portal, title, desc, navParent?, render(), mount?(root) }) */
  TH.register = function (id, def) {
    TH.screens[id] = Object.assign({ id: id }, def);
    if (TH.order.indexOf(id) === -1) TH.order.push(id);
  };

  TH.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  const HUES = [168, 204, 28, 330, 262, 96, 12, 186];
  /* level (1–3, optional): verified candidate → tier ring; lg/xl also show a corner tier mark */
  /* Signed-in accounts and VHDV staff have photos too (generated in Stitch, assets/img/photos/), so headers and the
     admin queue match the candidate cards. Anyone else keeps the initials tile. */
  const STAFF_PHOTOS = ['Trần Minh Hà', 'Đặng Quốc Huy', 'Mai Lan Anh', 'Vũ Thảo Nhi', 'Bùi Thanh Tùng'];
  const slugOf = function (n) { return String(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-'); };
  TH.avatar = function (name, size, level) {
    if (STAFF_PHOTOS.indexOf(String(name)) !== -1) {
      const sv = TH.VERIFY[level];
      return '<span class="avatar avatar-' + (size || 'md') + ' has-photo' + (sv ? ' has-v ' + sv.cls : '') + '" aria-hidden="true"><img src="assets/img/photos/' + slugOf(name) + '.webp" alt="" loading="lazy"></span>';
    }
    const parts = String(name).trim().split(/\s+/);
    const ini = parts.length > 1 ? parts[parts.length - 2][0] + parts[parts.length - 1][0] : parts[0].slice(0, 2);
    let h = 0;
    for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const v = TH.VERIFY[level], big = size === 'lg' || size === 'xl';
    return '<span class="avatar avatar-' + (size || 'md') + (v ? ' has-v ' + v.cls : '') + '" aria-hidden="true">' + TH.esc(ini.toUpperCase()) +
      (v && big ? '<span class="av-v">' + TH.icon(v.icon, size === 'xl' ? 14 : 12) + '</span>' : '') + '</span>';
  };

  /* Organisation logo: rounded square, initials of the first two words ("Minh Phát Retail" → MP).
     People use TH.avatar (circle, last two words of a Vietnamese name). */
  TH.orgLogo = function (name, size) {
    const w = String(name).trim().split(/\s+/);
    return '<span class="org org-' + (size || 'md') + '" aria-hidden="true">' + TH.esc((w[1] ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase()) + '</span>';
  };

  /* Verification levels — the product's core trust ladder */
  TH.VERIFY = {
    1: { label: 'Xác minh cơ bản', short: 'Cơ bản', cls: 'v1', icon: 'id-card', desc: 'Đã xác minh danh tính (eKYC) và liên hệ' },
    2: { label: 'Xác minh kinh nghiệm', short: 'Kinh nghiệm', cls: 'v2', icon: 'shield-check', desc: 'Đã đối chiếu quá trình làm việc với bằng chứng' },
    3: { label: 'Xác minh chuyên gia', short: 'Chuyên gia', cls: 'v3', icon: 'award', desc: 'Kinh nghiệm + ≥2 tham chiếu + thẩm định chuyên môn' }
  };
  TH.vbadge = function (level, compact) {
    const v = TH.VERIFY[level] || TH.VERIFY[1];
    return '<span class="vbadge ' + v.cls + '" title="' + TH.esc(v.desc) + '">' + TH.icon(v.icon, 14) + (compact ? v.short : v.label) + '</span>';
  };

  TH.badge = function (text, tone) {
    return '<span class="badge badge-' + (tone || 'neutral') + '">' + text + '</span>';
  };
  TH.tags = function (list) {
    return '<div class="tags">' + list.map(function (t) { return '<span class="tag">' + TH.esc(t) + '</span>'; }).join('') + '</div>';
  };
  TH.score = function (pct, size) {
    return '<span class="score' + (size >= 60 ? ' lg' : '') + '" title="Mức độ phù hợp ' + pct + '%">' + pct + '<small>%</small></span>';
  };
  TH.progress = function (pct, tone) {
    return '<div class="progress ' + (tone || '') + '"><span style="width:' + pct + '%"></span></div>';
  };
  TH.stars = function (rating) {
    return '<span class="rating">' + rating.toFixed(1).replace('.', ',') + '<small>/5</small></span>';
  };

  /* Row status + action columns. o: { status | score, action } — action undefined → single status column;
     action '' → empty action column kept so the list still lines up. */
  TH.sa = function (o) {
    const compact = o.action == null;
    return '<div class="sa' + (o.score ? ' is-score' : '') + (compact ? ' compact' : '') + '"><span class="sa-s">' + (o.score || o.status || '') + '</span>' +
      (compact ? '' : '<span class="sa-a">' + o.action + '</span>') + '</div>';
  };

  /* Money (VND) */
  TH.vnd = function (n) { return new Intl.NumberFormat('vi-VN').format(n) + ' ₫'; };
  TH.vndShort = function (n) {
    if (n >= 1e9) return (n / 1e9).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' tỷ';
    if (n >= 1e6) return (n / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' tr';
    return (n / 1e3).toLocaleString('vi-VN') + 'k';
  };

  /* Page header block */
  TH.pageHead = function (o) {
    return '<div class="page-h"><div class="grow">' +
      (o.eyebrow ? '<div class="eyebrow">' + o.eyebrow + '</div>' : '') +
      '<h1>' + o.title + '</h1>' +
      (o.sub ? '<p class="sub">' + o.sub + '</p>' : '') +
      '</div>' + (o.actions ? '<div class="actions">' + o.actions + '</div>' : '') + '</div>';
  };

  /* Compact expert identity row (avatar + name + headline + badge) */
  TH.expertMini = function (e, opts) {
    const o = opts || {};
    return '<div class="row" style="--gap:12px">' + TH.avatar(e.name, o.size || 'md', e.verify) +
      '<div class="grow"><div class="row wrap" style="--gap:8px"><b>' + TH.esc(e.name) + '</b>' + (o.noBadge ? '' : TH.vbadge(e.verify, true)) + '</div>' +
      '<div class="small soft ellipsis">' + TH.esc(e.headline) + '</div></div></div>';
  };

  /* Find helpers */
  TH.byId = function (list, id) { return list.find(function (x) { return x.id === id; }); };
  /* Page buttons: 1 2 3 … last (current page highlighted). */
  TH.pager = function (page, pages) {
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
  };
})();
