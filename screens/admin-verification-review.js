/* Admin case review: layered verification checklist, consent log, decision panel and audit trail. */
(function () {
  const TH = window.TH, I = TH.icon, D = TH.data;

  const ST = { ok: ['Đạt', 'ok', 'check'], warn: ['Cần xem lại', 'warn', 'alert'], wait: ['Chờ phản hồi', 'info', 'clock'] };
  function status(k) { const s = ST[k]; return TH.badge(I(s[2], 12) + s[0], s[1]); }
  function item(title, sub, st) {
    return '<div class="ad-check"><div class="grow"><b class="small">' + title + '</b><div class="xs muted">' + sub + '</div></div>' + status(st) + '</div>';
  }
  function layer(n, title, done, body) {
    return '<section class="card"><div class="card-h"><div class="row" style="--gap:10px"><span class="ad-layer-n' + (done ? ' is-done' : '') + '">' + (done ? I('check', 14) : n) + '</span><h3>' + title + '</h3></div></div><div class="card-b stack" style="--gap:10px">' + body + '</div></section>';
  }

  const refs = [
    ['Người tham chiếu 1 · COO', 'Quản lý trực tiếp 2019–2025 · email tên miền công ty ✓ · LinkedIn khớp ✓', [5, 5, 4.5], 'ok'],
    ['Người tham chiếu 2 · CFO', 'Đồng nghiệp 2020–2025 · email tên miền công ty ✓ · gọi xác nhận 24/11', [5, 5, 4.5], 'ok'],
    ['Người tham chiếu 3 · Warehouse Manager', 'Cấp dưới 2016–2019 · email cá nhân, đã gọi điện xác nhận', [4.5, 5], 'warn']
  ];
  const rubric = [['Chiều sâu chuyên môn', 5], ['Dự án tiêu biểu có số liệu', 4], ['Khả năng tư vấn cấp lãnh đạo', 4.5], ['Phù hợp dự án 3–6 tháng', 5]];
  const consent = [
    ['20/11/2026 09:14', 'Chuyên gia đồng ý xử lý dữ liệu cá nhân cho mục đích xác minh (v2.1)'],
    ['20/11/2026 09:15', 'Chuyên gia cho phép liên hệ 3 người tham chiếu'],
    ['21/11/2026 14:02', 'Người tham chiếu 1 đồng ý chia sẻ tóm tắt đánh giá với NTD'],
    ['22/11/2026 10:47', 'Người tham chiếu 2 đồng ý chia sẻ tóm tắt đánh giá với NTD'],
    ['24/11/2026 16:30', 'Người tham chiếu 3 đồng ý, không cho hiển thị chức danh']
  ];
  const audit = [
    ['is-done', '20/11 09:20', 'Hồ sơ được tạo, eKYC tự động đạt (khớp khuôn mặt 98%)'],
    ['is-done', '21/11 11:05', 'Đặng Quốc Huy nhận hồ sơ'],
    ['is-done', '25/11 15:00', 'Phỏng vấn chuyên môn với người thẩm định ngành chuỗi cung ứng'],
    ['is-current', 'Hôm nay', 'Chờ quyết định cuối cùng · hạn xử lý còn 6 giờ']
  ];

  TH.register('a-review', {
    portal: 'admin',
    title: 'Thẩm định hồ sơ',
    desc: 'Thẩm định một hồ sơ xin cấp Xác minh chuyên gia theo 4 lớp (danh tính, kinh nghiệm, tham chiếu, chuyên môn), kèm nhật ký đồng ý và quyết định công khai.',
    render: function () {
      const e = D.experts[0];
      const l1 = item('eKYC CCCD gắn chip + khớp khuôn mặt', 'Tự động · 20/11/2026 09:20', 'ok') + item('Số điện thoại & email', 'OTP đã xác thực', 'ok');
      const l2 = item('Head of Supply Chain · 2019–2025', 'HĐLĐ + quyết định bổ nhiệm · BHXH quá trình đóng khớp đơn vị', 'ok') +
        item('Logistics Manager · 2013–2019', 'BHXH quá trình đóng khớp · thiếu quyết định bổ nhiệm, tham chiếu 3 bổ sung', 'ok') +
        item('Supply Chain Analyst · 2011–2013', 'Tự khai, không nộp bằng chứng → không hiển thị nhãn xác minh', 'warn');
      const l3 = refs.map(function (r) {
        return '<div class="ad-check"><div class="grow"><b class="small">' + r[0] + '</b><div class="xs muted">' + r[1] + '</div><div class="row xs muted" style="--gap:6px;margin-top:4px">Điểm: ' + r[2].map(function (v) { return '<span class="tag num">' + v.toFixed(1) + '</span>'; }).join('') + '</div></div>' + status(r[3]) + '</div>';
      }).join('');
      const l4 = '<div class="row between wrap"><div class="row" style="--gap:10px">' + TH.avatar('Bùi Thanh Tùng', 'sm') + '<div><b class="small">Bùi Thanh Tùng</b><div class="xs muted">Người thẩm định ngành · ex-Supply Chain Director · 25/11 15:00</div></div></div>' + status('ok') + '</div>' +
        '<div class="stack" style="--gap:8px">' + rubric.map(function (r) { return '<div class="ad-rubric"><span class="small soft">' + r[0] + '</span>' + TH.progress(r[1] / 5 * 100, 'gold') + '<b class="num small">' + r[1].toFixed(1) + '</b></div>'; }).join('') + '</div>';

      const doc = '<section class="card"><div class="card-h"><h3>Tài liệu: Quyết định bổ nhiệm 2019.pdf</h3><div class="row" style="--gap:6px"><button class="btn btn-sm btn-icon btn-ghost" aria-label="Trang trước">' + I('chevron-left', 14) + '</button><span class="small muted num">2/7</span><button class="btn btn-sm btn-icon btn-ghost" aria-label="Trang sau">' + I('chevron-right', 14) + '</button></div></div>' +
        '<div class="card-b"><div class="ad-doc"><div class="ad-doc-page"><div class="ad-doc-line w60"></div><div class="ad-doc-line w40"></div><div class="ad-doc-line"></div><div class="ad-doc-line"></div><div class="ad-doc-line w80"></div><span class="ad-doc-mask">Thông tin lương đã được che tự động</span><div class="ad-doc-line w70"></div><div class="ad-doc-line w50"></div></div></div>' +
        '<div class="note" style="margin-top:12px">' + I('lock', 16) + '<div>Tài liệu gốc chỉ thẩm định viên xem được, tự xoá sau 90 ngày kể từ khi có quyết định. NTD không bao giờ thấy file gốc.</div></div></div></section>';

      const consentBox = '<section class="card"><div class="card-h"><h3>Nhật ký đồng ý</h3>' + TH.badge('5 bản ghi', 'neutral') + '</div><div class="list">' +
        consent.map(function (c) { return '<div class="list-item"><span class="mono xs muted ad-ts">' + c[0] + '</span><span class="small grow">' + c[1] + '</span></div>'; }).join('') + '</div></section>';

      const options = [['approve', 'Duyệt cấp Xác minh chuyên gia', true], ['down', 'Hạ xuống cấp Xác minh kinh nghiệm', false], ['more', 'Yêu cầu bổ sung', false], ['reject', 'Từ chối', false]];
      const publicList = ['Nhãn Xác minh chuyên gia, ngày xác minh 26/11/2026', '2 vai trò đã xác minh (ẩn tên công ty)', '3 tóm tắt tham chiếu đã đồng ý', '3 thành tựu đã đối chiếu bằng chứng'];
      const decision = '<aside class="stack ad-sticky">' +
        '<section class="card"><div class="card-b stack" style="--gap:12px">' + TH.expertMini(e, { noBadge: true }) +
        '<div class="row wrap" style="--gap:8px"><span class="xs muted">Xin cấp</span>' + TH.vbadge(3) + '</div><dl class="kv small"><dt>Mã hồ sơ</dt><dd class="mono">VR-2611-0142</dd><dt>Hạn xử lý</dt><dd>' + TH.badge('Còn 6 giờ', 'ok') + '</dd></dl></div></section>' +
        '<section class="card"><div class="card-h"><h3>Quyết định</h3></div><div class="card-b stack" style="--gap:12px">' +
        options.map(function (o) { return '<label class="check"><input type="radio" name="ar-decision" id="ar-' + o[0] + '"' + (o[2] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') +
        '<div class="field"><label class="label" for="ar-note">Ghi chú thẩm định <span class="opt">(bắt buộc)</span></label><textarea class="textarea" id="ar-note">Đủ 4 lớp. Vai trò 2011–2013 không có bằng chứng nên không gắn nhãn. Tham chiếu 3 dùng email cá nhân, đã gọi điện xác nhận.</textarea></div>' +
        '<div class="stack" style="--gap:6px"><div class="section-title">Sẽ công khai cho NTD</div>' + publicList.map(function (p) { return '<div class="row small" style="--gap:8px"><span class="up">' + I('eye', 14) + '</span>' + p + '</div>'; }).join('') + '</div>' +
        '<button class="btn btn-primary btn-block" data-toast="Đã duyệt cấp Xác minh chuyên gia cho VR-2611-0142">' + I('shield-check', 16) + 'Xác nhận quyết định</button>' +
        '<button class="btn btn-ghost btn-block" data-toast="Đã chuyển hồ sơ cho người duyệt thứ hai">Chuyển người duyệt thứ hai</button></div></section>' +
        '<section class="card"><div class="card-h"><h3>Lịch sử xử lý</h3></div><div class="card-b"><div class="timeline">' +
        audit.map(function (a) { return '<div class="tl-item ' + a[0] + '"><div class="xs muted">' + a[1] + '</div><div class="small">' + a[2] + '</div></div>'; }).join('') + '</div></div></section></aside>';

      return '<button class="back-link" data-go="a-queue">' + I('arrow-left', 14) + 'Hàng chờ xác minh</button>' + TH.pageHead({
        title: 'Thẩm định: ' + e.name,
        sub: 'Xin cấp Xác minh chuyên gia. Cần đạt đủ 4 lớp: danh tính, quá trình làm việc, ≥2 tham chiếu hợp lệ và phỏng vấn chuyên môn.'
      }) +
      '<div class="grid g-main"><div class="stack">' +
        layer(1, 'Danh tính', true, l1) + layer(2, 'Quá trình làm việc', true, l2) + layer(3, 'Tham chiếu (3/3 phản hồi)', true, l3) + layer(4, 'Thẩm định chuyên môn', true, l4) +
        doc + consentBox +
      '</div>' + decision + '</div>';
    }
  });
})();
