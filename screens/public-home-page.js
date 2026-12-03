/* Public home (p-home): entry for employers and candidates, top jobs, top candidates, company ranking.
   Built from the shared card components (talent-card-components.js) so it matches the employer and candidate pages:
   job cards and company cards share the card shell; only candidate cards carry the trust ring.
   Jobs open on the candidate page (c-jobs/<jobId>); companies open their career site (p-company/<companyId>). */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const nf = new Intl.NumberFormat('vi-VN');
  const job = function (id) { return TH.byId(TH.data.jobs, id); };
  const jobHref = function (id) { return TH.pageHref('candidate', 'c-jobs/' + id); };
  const LOGIN_NTD = 'Đăng nhập tài khoản nhà tuyển dụng để xem hồ sơ đầy đủ';
  const VIEW = '<button class="btn btn-sm" data-toast="' + LOGIN_NTD + '">Xem hồ sơ</button>';

  function entry(o) {
    return '<article class="card ph-entry ' + o.cls + '"><div class="eyebrow">' + o.eyebrow + '</div><h2>' + o.title + '</h2><p class="soft">' + o.text + '</p>' +
      '<ul class="ph-entry-list">' + o.points.map(function (p) { return '<li>' + I('check', 16) + '<span>' + p + '</span></li>'; }).join('') + '</ul>' +
      '<div class="row wrap ph-entry-cta">' + o.cta + '</div></article>';
  }
  function head(kicker, title, aside) {
    return '<div class="ph-section-h"><div><div class="ph-kicker">' + kicker + '</div><h2>' + title + '</h2></div>' + (aside || '') + '</div>';
  }
  function groupH(title, note) { return '<div class="tc-group-h"><b>' + title + '</b><span class="muted">' + note + '</span></div>'; }
  function board(cards, cols) { return '<div class="tc-board" style="--cols:' + cols + '">' + cards.join('') + '</div>'; }

  function industries(list) {
    return '<div data-tabs><div class="tabs ph-tabs" role="tablist">' + list.map(function (g, i) {
      return '<button class="tab' + (i ? '' : ' is-active') + '" data-tab="ind-' + i + '" role="tab">' + g.name + '</button>';
    }).join('') + '</div>' + list.map(function (g, i) {
      const cards = g.people.slice(0, 3).map(function (p) { return TH.playerCard(p, { actions: VIEW }); }); /* 3 + "Xem thêm" = one row of 4 */
      cards.push('<a class="tc-card tc-player tc-more" target="_blank" rel="noopener" href="' + TH.pageHref('employer', 'e-search') + '"><span class="tc-more-c">+' + (g.more + g.people.length - 3) + '</span><b>Xem thêm</b><span class="tc-foot">ứng viên ngành ' + g.name + '</span></a>');
      return '<div data-panel="ind-' + i + '"' + (i ? ' hidden' : '') + '>' + board(cards, 4) + '</div>';
    }).join('') + '</div>';
  }

  function rated(list) {
    const sorted = list.slice().sort(function (a, b) { return b.ratings - a.ratings; });
    const cards = sorted.slice(0, 4).map(function (p) {
      return TH.playerCard(p, { actions: VIEW, foot: '<span class="tc-foot"><b>' + nf.format(p.ratings) + '</b> đánh giá từ NTD</span>' });
    });
    return board(cards, 4);
  }

  function company(c) {
    const site = 'p-company/' + c.id;
    return '<article class="tc-card ph-co" style="--h:' + TH.brandHue(c.name) + '">' +
      '<button class="ph-co-id" data-go="' + site + '">' + TH.brandLogo(c.name, 'lg') + '<span class="grow"><span class="t">' + esc(c.name) + '</span><span class="d">' + esc(c.industry) + ' · ' + esc(c.hq) + '</span></span></button>' +
      '<div class="ph-co-stats"><span><b>' + c.open + '</b> việc đang tuyển</span><span><b>' + nf.format(c.followers) + '</b> theo dõi</span></div>' +
      '<div class="row ph-co-f">' + TH.followBtn() + '<button class="btn btn-sm btn-ghost" data-go="' + site + '">Trang tuyển dụng</button></div></article>';
  }

  TH.register('p-home', {
    portal: 'public',
    title: 'Trang chủ',
    desc: 'Lối vào cho NTD và ứng viên, top việc làm, top ứng viên, xếp hạng công ty.',
    render: function () {
      const h = TH.data.home;
      const ranked = TH.data.companies.slice().sort(function (a, b) { return b.open - a.open; }).slice(0, 6);
      return '<section class="ph-hero"><h1>Cần ai, cần bao lâu?<br><span class="ph-answer">TalentHub kết nối đúng người.</span></h1>' +
          '<p class="soft">Thuê và nhận việc ngắn hạn theo giờ, theo ngày hoặc theo dự án.</p></section>' +
        '<section class="grid g-2 ph-entries">' +
          entry({ cls: 'is-ntd', eyebrow: 'Dành cho doanh nghiệp', title: 'Bạn là nhà tuyển dụng', text: 'Tìm người cho việc ngắn hạn mà không cần tuyển chính thức.',
            points: ['Đăng tin, thêm yêu cầu ứng viên tuỳ ý', 'Tìm ứng viên xếp theo điểm uy tín', 'Đẩy tin lên mục nổi bật khi cần gấp'],
            cta: '<a class="btn btn-primary" target="_blank" rel="noopener" href="' + TH.pageHref('employer', 'e-post') + '">Đăng yêu cầu tuyển</a><a class="btn" target="_blank" rel="noopener" href="' + TH.pageHref('employer', 'e-search') + '">Tìm ứng viên</a>' }) +
          entry({ cls: 'is-uv', eyebrow: 'Dành cho người tìm việc', title: 'Bạn là ứng viên', text: 'Một tài khoản, chọn cách làm việc phù hợp với bạn.',
            points: ['Tạo hồ sơ miễn phí, CV không bắt buộc', 'Việc thời vụ, theo giờ, theo dự án', 'Chuyên trang cá nhân với gói Premium'],
            cta: '<a class="btn btn-primary" target="_blank" rel="noopener" href="' + TH.pageHref('candidate', 'c-jobs') + '">Tìm việc ngay</a><a class="btn" target="_blank" rel="noopener" href="' + TH.pageHref('candidate', 'c-profile') + '">Tạo hồ sơ miễn phí</a>' }) +
        '</section>' +

        '<section>' + head('Top công việc', 'Việc đang được chú ý', '<a class="text-btn small" target="_blank" rel="noopener" href="' + TH.pageHref('candidate', 'c-jobs') + '">Xem tất cả việc làm</a>') +
          groupH('Tin đăng nổi bật', 'Nhà tuyển dụng đang cần gấp') +
          board(h.featured.map(function (id) { return TH.jobCard(job(id), { href: jobHref(id) }); }), 3) +
          groupH('Được ứng tuyển nhiều nhất', 'Số lượt thật, 7 ngày qua') +
          board(h.mostApplied.map(function (a) { return TH.jobCard(job(a[0]), { href: jobHref(a[0]), stat: '<b>' + nf.format(a[1]) + '</b>ứng tuyển' }); }), 3) +
        '</section>' +

        '<section class="ph-band">' + head('Top ứng viên', 'Ứng viên nổi bật tuần này', '<span class="small muted">Chỉ hiển thị ứng viên bật hồ sơ công khai</span>') + TH.trustLegend() +
          groupH('Nổi bật theo ngành', 'Chọn ngành để xem') + industries(h.industries) +
          groupH('Được đánh giá nhiều nhất', 'Xếp theo số đánh giá thật từ NTD') + rated(h.topRated) +
        '</section>' +

        '<section>' + head('Xếp hạng công ty', 'Công ty tuyển nhiều nhất', '<span class="small muted">Theo số việc đang tuyển</span>') +
          board(ranked.map(company), 3) + '</section>' +
        '<p class="ph-credit small muted">Ảnh đại diện minh hoạ: Personas by Draftbit (CC BY 4.0).</p>';
    }
  });
})();
