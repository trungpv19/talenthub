/* Candidate board for e-search, built from the shared card components (talent-card-components.js):
   equal player cards, 4 per row, grouped into "matches your search history" and "others".
   Personal data stays hidden (masked name + lock). Each signal value explains itself on hover, so there is no colour legend. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const INVITE = 'Đã gửi lời mời. Họ tên và liên hệ hiện khi ứng viên đồng ý.';
  const ACTIONS = '<button class="btn btn-sm btn-icon" data-toast="Đã lưu vào danh sách theo dõi" aria-label="Lưu ứng viên">' + I('bookmark', 16) + '</button>' +
    '<button class="btn btn-sm btn-primary" data-toast="' + INVITE + '">Mời ứng tuyển</button>';

  function card(c) {
    return TH.playerCard(c, { display: TH.maskName(c.name), lock: true, actions: ACTIONS });
  }

  /* rows: [{ c, trend }] already sorted. Groups only when ranking by search history and both groups exist. */
  TH.candBoard = function (rows, byTrend, trendField) {
    /* Equal cards, 4 per row everywhere (being first is already the highlight). */
    function grid(list) { return '<div class="tc-board" style="--cols:4">' + list.map(function (r) { return card(r.c); }).join('') + '</div>'; }
    const hit = rows.filter(function (r) { return r.trend; }), rest = rows.filter(function (r) { return !r.trend; });
    if (!byTrend || !hit.length || !rest.length) return grid(rows);
    return '<div class="tc-group-h"><span class="mk-trend">Hợp lịch sử tìm kiếm</span><b>' + esc(trendField) + '</b><span class="muted">' + hit.length + ' ứng viên</span></div>' + grid(hit) +
      '<div class="tc-group-h"><b>Ứng viên khác</b><span class="muted">' + rest.length + ' ứng viên · theo điểm uy tín</span></div>' + grid(rest);
  };
})();
