/* Admin verification ops queue: SLA-driven list of expert verification cases with risk flags. */
(function () {
  const TH = window.TH, I = TH.icon;

  /* [code, name, jobFamily, level, evidence(id,work,cert,portfolio), refs [done,total], flags, sla, slaTone, assignee] */
  const cases = [
    ['VR-2611-0142', 'Nguyễn Hoàng Long', 'Chuỗi cung ứng', 3, [1, 1, 1, 1], [3, 3], [], 'Còn 6 giờ', 'ok', 'Đặng Quốc Huy'],
    ['VR-2611-0139', 'Phan Minh Tuấn', 'Tài chính', 3, [1, 1, 0, 1], [1, 3], [['Chức danh không khớp', 'danger']], 'Quá 4 giờ', 'danger', 'Mai Lan Anh'],
    ['VR-2611-0137', 'Hoàng Thị Yến', 'Marketing', 2, [1, 1, 0, 0], [2, 2], [], 'Còn 1 ngày', 'ok', 'Đặng Quốc Huy'],
    ['VR-2611-0135', 'Trương Gia Huy', 'CNTT / ERP', 3, [1, 1, 1, 0], [0, 2], [['Email tham chiếu cá nhân', 'warn']], 'Còn 3 giờ', 'warn', 'Vũ Thảo Nhi'],
    ['VR-2611-0131', 'Lâm Ngọc Diệp', 'Nhân sự', 2, [1, 1, 1, 0], [2, 2], [], 'Còn 2 ngày', 'ok', 'Mai Lan Anh'],
    ['VR-2611-0128', 'Đinh Văn Sơn', 'Dữ liệu & Phân tích', 3, [1, 0, 1, 1], [2, 3], [['Thiếu BHXH 2018–2020', 'warn']], 'Còn 9 giờ', 'ok', 'Vũ Thảo Nhi'],
    ['VR-2611-0124', 'Kiều Anh Thư', 'Pháp chế', 1, [1, 0, 0, 0], [0, 0], [['Ảnh CCCD mờ', 'warn']], 'Quá 1 giờ', 'danger', 'Chưa giao'],
    ['VR-2611-0120', 'Tạ Quang Minh', 'Chuỗi cung ứng', 3, [1, 1, 1, 1], [2, 2], [['Tham chiếu trùng IP', 'danger']], 'Còn 5 giờ', 'warn', 'Đặng Quốc Huy']
  ];
  const evidenceIcons = [['id-card', 'Danh tính'], ['briefcase', 'Quá trình làm việc'], ['graduation', 'Chứng chỉ'], ['layers', 'Hồ sơ năng lực']];

  function evidence(ev) {
    return '<span class="ad-evi">' + ev.map(function (on, i) {
      return '<span class="ad-evi-i' + (on ? ' is-on' : '') + '" title="' + evidenceIcons[i][1] + (on ? ': đã nộp' : ': chưa nộp') + '">' + I(evidenceIcons[i][0], 14) + '</span>';
    }).join('') + '</span>';
  }
  function refs(r) {
    if (!r[1]) return '<span class="empty-cell" title="Cấp Cơ bản không cần tham chiếu">—</span>';
    return '<div class="ad-refs"><span class="num small"><b>' + r[0] + '</b>/' + r[1] + ' phản hồi</span>' + TH.progress(r[0] / r[1] * 100, r[0] < r[1] ? 'warn' : '') + '</div>';
  }
  function row(c) {
    const flags = c[6].length ? c[6].map(function (f) { return TH.badge(f[0], f[1]); }).join('') : '<span class="empty-cell" title="Không có cờ rủi ro">—</span>';
    const who = c[9] === 'Chưa giao'
      ? '<span class="row nowrap" style="--gap:8px"><span class="avatar avatar-sm ad-unassigned" aria-hidden="true"></span><span class="small muted">Chưa giao</span></span>'
      : '<span class="row nowrap" style="--gap:8px">' + TH.avatar(c[9], 'sm') + '<span class="small">' + c[9] + '</span></span>';
    return '<tr><td class="nowrap"><b>' + c[1] + '</b><div class="xs muted"><span class="mono">' + c[0] + '</span> · ' + c[2] + '</div></td><td>' + TH.vbadge(c[3], true) + '</td>' +
      '<td>' + evidence(c[4]) + '</td><td>' + refs(c[5]) + '</td><td><div class="ad-flags">' + flags + '</div></td>' +
      '<td>' + TH.badge('<span class="dot"></span>' + c[7], c[8]) + '</td><td>' + who + '</td>' +
      '<td class="num"><button class="btn btn-sm" data-go="a-review">Thẩm định</button></td></tr>';
  }

  TH.register('a-queue', {
    portal: 'admin',
    title: 'Hàng chờ xác minh',
    desc: 'Hàng chờ thẩm định xác minh chuyên gia theo hạn xử lý, có cờ rủi ro, tiến độ tham chiếu và phân công thẩm định viên.',
    render: function () {
      const stats = [
        ['list', 'Chờ xử lý', '18', '7 xin cấp Xác minh chuyên gia'],
        ['alert', 'Quá hạn xử lý', '2', '<span class="down">Cần xử lý ngay</span>'],
        ['users', 'Chờ tham chiếu phản hồi', '9', 'Tự nhắc lại sau 48 giờ'],
        ['shield-check', 'Tỷ lệ duyệt 30 ngày', '71%', '18% hạ cấp · 11% từ chối']
      ].map(function (s) {
        return '<div class="card stat"><div class="label">' + I(s[0], 15) + s[1] + '</div><div class="value">' + s[2] + '</div><div class="delta">' + s[3] + '</div></div>';
      }).join('');

      const filters = '<div class="card-b ad-filters">' +
        '<div class="row wrap" style="--gap:8px"><span class="section-title">Cấp</span><div class="chips"><button class="chip" data-chip>Cơ bản</button><button class="chip is-on" data-chip>Kinh nghiệm</button><button class="chip is-on" data-chip>Chuyên gia</button></div></div>' +
        '<div class="row wrap" style="--gap:8px"><span class="section-title">Nhóm nghề</span><div class="chips"><button class="chip" data-chip>Chuỗi cung ứng</button><button class="chip" data-chip>Tài chính</button><button class="chip" data-chip>CNTT / ERP</button><button class="chip" data-chip>Dữ liệu</button></div></div>' +
        '<div class="row wrap" style="--gap:8px"><span class="section-title">Rủi ro</span><div class="chips"><button class="chip" data-chip>' + I('flag', 12) + 'Có cờ</button><button class="chip" data-chip>Quá hạn xử lý</button><button class="chip" data-chip>Của tôi</button></div></div></div>';

      return TH.pageHead({
        eyebrow: I('shield-check', 14) + 'VHDV · Đội xác minh · ca sáng',
        title: 'Hàng chờ xác minh',
        sub: 'Hạn xử lý: Cơ bản 24 giờ, Kinh nghiệm 3 ngày, Chuyên gia 5 ngày làm việc tính từ khi đủ bằng chứng. Hồ sơ có cờ đỏ cần 2 người duyệt.',
        actions: '<button class="btn">' + I('download', 16) + 'Xuất CSV</button><button class="btn btn-primary" data-go="a-review">' + I('zap', 16) + 'Nhận hồ sơ tiếp theo</button>'
      }) +
      '<div class="grid g-4" style="margin-bottom:16px">' + stats + '</div>' +
      '<section class="card"><div class="card-h"><h2>Hồ sơ cần thẩm định</h2><label class="input-group ad-search">' + I('search', 15) + '<input id="aq-search" type="search" placeholder="Mã hồ sơ, tên chuyên gia…"></label></div>' + filters +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Chuyên gia · mã hồ sơ</th><th>Xin cấp</th><th>Bằng chứng</th><th>Tham chiếu</th><th>Cờ rủi ro</th><th>Hạn xử lý</th><th>Thẩm định viên</th><th></th></tr></thead><tbody>' +
      cases.map(row).join('') + '</tbody></table></div>' +
      '<div class="card-f"><span class="small muted grow">Hiển thị 8/18 hồ sơ</span><button class="btn btn-sm btn-icon" aria-label="Trang trước">' + I('chevron-left', 14) + '</button><button class="btn btn-sm btn-icon" aria-label="Trang sau">' + I('chevron-right', 14) + '</button></div></section>';
    }
  });
})();
