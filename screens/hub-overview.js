/* Hub: positioning, core value flow, segment differences, screen index and hypotheses this prototype must test. */
(function () {
  const TH = window.TH, I = TH.icon;

  const FLOW = [
    ['e-post', 'NTD đăng tin, thêm yêu cầu ứng viên', 'Có thể đẩy tin lên mục nổi bật (trả phí)'],
    ['e-search', 'NTD tìm ứng viên', 'Xếp theo lịch sử tìm kiếm, rồi theo điểm uy tín'],
    ['c-profile', 'Ứng viên tạo hồ sơ', 'Giới thiệu + CV miễn phí, chuyên trang với Premium'],
    ['c-jobs', 'Ứng viên tìm việc, ứng tuyển', 'Lọc theo nhóm ngành, tin nổi bật ở cuối trang'],
    ['p-home', 'Trang chủ công khai', 'Top việc, top ứng viên, xếp hạng công ty']
  ];

  const SEGMENTS = [
    { p: 'employer', icon: 'building', box: '', title: 'Nhà tuyển dụng', who: 'Trả tiền cho tin nổi bật',
      pts: ['Đăng tin, thêm yêu cầu ứng viên tuỳ ý', 'Danh sách ứng viên ẩn dữ liệu cá nhân', 'Xếp hạng theo lịch sử tìm kiếm và điểm uy tín'] },
    { p: 'candidate', icon: 'user', box: 'info', title: 'Ứng viên', who: 'Free, nâng cấp Premium khi cần',
      pts: ['Giới thiệu cơ bản và CV miễn phí', 'Chuyên trang cá nhân như landing page (Premium)', 'Trả phí đẩy hồ sơ lên top khi NTD tìm'] },
    { p: 'admin', icon: 'shield-check', box: 'gold', title: 'Vận hành dịch vụ (VHDV)', who: 'Nội bộ TopCV Flex, gồm đội xác minh hồ sơ',
      pts: ['Xác thực danh tính, kinh nghiệm, tham chiếu', 'Mức xác thực là 1 trong 3 chỉ số của điểm uy tín', 'Giữ chất lượng danh sách ứng viên'] }
  ];

  const HYPOTHESES = [
    ['H1', 'NTD trả phí để đẩy tin lên mục "Tin đăng nổi bật".', 'Cách kiểm chứng: so lượt ứng tuyển của tin nổi bật và tin thường trong 2 tuần, hỏi NTD mức giá chấp nhận được.'],
    ['H2', 'Ứng viên trả phí cho Premium (chuyên trang) và đẩy top hồ sơ.', 'Cách kiểm chứng: đo tỉ lệ ứng viên bấm Nâng cấp trên màn Tạo hồ sơ, phỏng vấn 20 ứng viên về giá.'],
    ['H3', 'Điểm uy tín (đánh giá NTD, mức xác thực, tỉ lệ hoàn thành đơn) đủ để NTD tin và chọn nhanh.', 'Cách kiểm chứng: cho NTD chọn ứng viên trên màn Tìm ứng viên, hỏi họ dựa vào chỉ số nào.'],
    ['H4', 'Ẩn dữ liệu cá nhân trong danh sách không làm NTD bỏ đi.', 'Cách kiểm chứng: đo tỉ lệ NTD gửi lời mời và tỉ lệ ứng viên đồng ý chia sẻ liên hệ.'],
    ['H5', 'Dòng "ứng viên vừa chốt đơn" làm NTD tin nền tảng đang hoạt động.', 'Chỉ dùng dữ liệu thật đã ẩn tên. Không hiển thị khi chưa đủ giao dịch thật.'],
    ['H6', 'Thu phí kết nối hoặc hoa hồng có thể thuộc phạm vi dịch vụ việc làm và cần điều kiện kinh doanh riêng.', 'Chưa xác minh. Cần bộ phận pháp chế kết luận; bản mẫu ghi các mức phí là minh hoạ.']
  ];

  function segCard(s) {
    return '<article class="card hub-seg">' +
      '<div class="row" style="--gap:10px"><div class="icon-box ' + s.box + '">' + I(s.icon, 20) + '</div><div><h3>' + s.title + '</h3><div class="who">' + s.who + '</div></div></div>' +
      '<ul>' + s.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<a class="btn btn-sm" target="_blank" rel="noopener" href="' + TH.href(TH.portals[s.p].home) + '">Mở trang ' + TH.pages[TH.pageOf(s.p)].label + ' ' + I('arrow-right', 14) + '</a></article>';
  }

  function screenLinks(p) {
    return TH.order.filter(function (k) { return TH.screens[k].portal === p; }).map(function (k) {
      const s = TH.screens[k];
      return '<a class="hub-screen" target="_blank" rel="noopener" href="' + TH.href(k) + '"><div><div class="t">' + TH.esc(s.title) + '</div><div class="d">' + TH.esc(s.desc || '') + '</div></div>' + I('chevron-right', 16) + '</a>';
    }).join('');
  }

  function pageIndex(key) {
    const pg = TH.pages[key];
    const multi = pg.portals.length > 1;
    const count = TH.order.filter(function (k) { return pg.portals.indexOf(TH.screens[k].portal) !== -1; }).length;
    return '<section class="card hub-portal"><div class="hub-portal-h"><b>' + pg.label + '</b><span class="badge">' + count + ' màn</span>' +
      '<a class="btn btn-sm" style="margin-left:auto" target="_blank" rel="noopener" href="' + TH.href(TH.portals[pg.portals[0]].home) + '">Mở ' + I('arrow-right', 14) + '</a></div>' +
      pg.portals.map(function (p) {
        return (multi ? '<div class="hub-sub">Hồ sơ ' + TH.portals[p].label + '</div>' : '') + screenLinks(p);
      }).join('') + '</section>';
  }

  TH.register('hub', {
    portal: 'hub',
    title: 'Tổng quan bản mẫu',
    desc: 'Định vị, luồng giá trị và mục lục màn hình.',
    render: function () {
      /* Animated use-case flows: flows.html on the Worker (built from docs/), the claude.ai artifact elsewhere */
      const flowsHref = (TH.pageLinks && TH.pageLinks.flows) || 'flows.html';
      const deckHref = (TH.pageLinks && TH.pageLinks.deck) || 'trinh-bay.html';
      const total = TH.order.filter(function (k) { return TH.screens[k].portal !== 'hub'; }).length;
      return '<section class="hub-hero"><div>' +
          '<img class="hub-logo" src="assets/img/brand/topcv-flex-logo-with-tagline.png" alt="TopCV Flex: Tiếp lợi thế, Nối thành công" width="235" height="58">' +
          '<div class="eyebrow">' + I('layers', 14) + 'Bản mẫu v0.1 · ' + total + ' màn hình</div>' +
          '<h1>Cần ai, cần bao lâu?<br><span class="hub-h1-answer">TopCV Flex kết nối nhân sự linh hoạt cho mọi quy mô.</span></h1>' +
          '<p class="lead"><b>Thuê bán thời gian, thời vụ, theo dự án hoặc theo sản phẩm.</b> NTD đăng tin và tìm ứng viên xếp theo điểm uy tín; ứng viên tạo hồ sơ miễn phí, nâng cấp Premium khi cần. Bản mẫu dùng để kiểm chứng ai trả tiền cho tin nổi bật, đẩy top và chuyên trang.</p>' +
          '<div class="row wrap" style="margin-top:22px"><a class="btn btn-lg" target="_blank" rel="noopener" href="' + TH.href('p-home') + '">Trang chủ</a><a class="btn btn-primary btn-lg" target="_blank" rel="noopener" href="' + TH.href('e-post') + '">Trang Nhà tuyển dụng ' + I('arrow-right', 16) + '</a><a class="btn btn-lg" target="_blank" rel="noopener" href="' + TH.href('c-profile') + '">Trang Ứng viên</a><a class="btn btn-lg" target="_blank" rel="noopener" href="' + TH.href('a-queue') + '">Trang VHDV</a><a class="btn btn-lg" target="_blank" rel="noopener" href="' + flowsHref + '">Luồng nghiệp vụ</a><a class="btn btn-lg" target="_blank" rel="noopener" href="' + deckHref + '">Trình bày dự án</a></div>' +
        '</div>' +
        '<div class="hub-flow"><div class="section-title" style="padding:0 8px 8px">Luồng giá trị cốt lõi</div>' +
          FLOW.map(function (f, i) {
            return '<a class="hub-flow-step" target="_blank" rel="noopener" href="' + TH.href(f[0]) + '"><span class="n">' + (i + 1) + '</span><span><span class="t">' + f[1] + '</span><br><span class="d">' + f[2] + '</span></span>' + I('chevron-right', 16) + '</a>';
          }).join('') +
        '</div></section>' +

        '<section><div class="hub-section-h"><h2>Ba nhóm người dùng</h2><span class="small muted">NTD và ứng viên đều có thể trả phí</span></div>' +
          '<div class="grid g-3">' + SEGMENTS.map(segCard).join('') + '</div></section>' +

        '<section><div class="hub-section-h"><h2>Bốn trang sản phẩm</h2><span class="small muted">Mỗi trang là một app riêng</span></div>' +
          '<div class="grid g-4 hub-pages">' + Object.keys(TH.pages).map(pageIndex).join('') + '</div></section>' +

        '<section><div class="hub-section-h"><h2>Giả định bản mẫu cần kiểm chứng</h2>' + TH.badge('Chưa có dữ liệu', 'warn') + '</div>' +
          '<div class="card">' + HYPOTHESES.map(function (h) {
            return '<div class="hub-hypo"><span class="k">' + h[0] + '</span><div><b>' + h[1] + '</b><p>' + h[2] + '</p></div></div>';
          }).join('') + '</div></section>';
    }
  });
})();
