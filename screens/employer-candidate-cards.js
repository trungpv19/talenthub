/* Candidate board for e-search, after the team's Stitch screen "Nhà tuyển dụng — Tìm ứng viên" (2026-12-04):
   horizontal cards two per row (small trust ring around the photo, masked name + lock, role, verification tag,
   2-line intro, city · level · years chips, the three signal values explained on hover, invite button),
   grouped into "matches your search history" and "others". Personal data stays hidden (masked name + lock). */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const INVITE = 'Đã gửi lời mời. Họ tên và liên hệ hiện khi ứng viên đồng ý.';

  function card(c) {
    const tag = c.verify >= 100 ? '<span class="mk-ctag is-ok">Đã xác minh</span>' : '<span class="mk-ctag">' + c.verify + '% xác thực</span>';
    const chips = [c.city, c.level, c.years ? c.years + ' năm' : ''].filter(Boolean);
    return '<article class="tc-card mk-cand">' +
      '<header class="mk-cand-h">' + TH.trustRing(c, 'sm', { plain: true }) +
        '<span class="grow"><span class="tc-name"><b>' + esc(TH.maskName(c.name)) + '</b>' + TH.onlineDot(c) +
          '<span class="tc-lock" title="Ẩn họ tên đầy đủ, số điện thoại, email, CV">' + I('lock', 13) + '</span></span>' +
          '<span class="mk-cand-r">' + esc(c.role) + '</span></span>' + tag + '</header>' +
      (c.bio ? '<p class="mk-cand-bio" title="' + esc(c.bio) + '">' + esc(c.bio) + '</p>' : '') +
      '<div class="mk-cand-chips">' + chips.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<footer class="mk-cand-f">' + TH.signalDots(c) +
        '<span class="row" style="--gap:8px"><button class="btn btn-sm btn-icon" data-toast="Đã lưu vào danh sách theo dõi" aria-label="Lưu ứng viên">' + I('bookmark', 16) + '</button>' +
        '<button class="btn btn-sm btn-primary" data-toast="' + INVITE + '">Mời ứng tuyển</button></span></footer></article>';
  }
  function grid(list) { return '<div class="tc-board mk-cands" style="--cols:2">' + list.map(function (r) { return card(r.c); }).join('') + '</div>'; }
  function head(title, chip, note) {
    return '<div class="mk-group-h"><div class="row" style="--gap:8px"><h2>' + title + '</h2>' + (chip ? '<span class="mk-ctag is-ok">' + esc(chip) + '</span>' : '') + '</div><span class="small soft">' + note + '</span></div>';
  }

  /* rows: this page's rows [{ c, trend }], already sorted; totals: { hit, rest } over all pages.
     Groups only when ranking by search history and the whole result has both groups. */
  TH.candBoard = function (rows, byTrend, trendField, totals) {
    const hit = rows.filter(function (r) { return r.trend; }), rest = rows.filter(function (r) { return !r.trend; });
    if (!byTrend || !totals.hit || !totals.rest) return grid(rows);
    return (hit.length ? '<section class="mk-group">' + head('Hợp lịch sử tìm kiếm', trendField, totals.hit + ' ứng viên') + grid(hit) + '</section>' : '') +
      (rest.length ? '<section class="mk-group">' + head('Ứng viên khác', '', totals.rest + ' ứng viên · theo điểm uy tín') + grid(rest) + '</section>' : '');
  };
})();
