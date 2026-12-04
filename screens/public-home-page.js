/* Public home (p-home), laid out after the team's Google Stitch design "Trang chủ — TopCV Flex" (2026-12-04):
   full-width green hero with one search bar, popular chips and three proof numbers; two role cards; "Việc làm đang được chú ý"
   (featured / most-viewed toggle, Stitch job cards); "Ứng viên & Chuyên gia nổi bật" by industry (trust-ring cards, kept at the
   owner's request); "Công ty tuyển nhiều nhất" (top 3); footer. Cards come from talent-card-components.js so every page matches.
   Jobs open on the candidate page (c-jobs/<jobId>); companies open their career site (p-company/<companyId>). */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const nf = new Intl.NumberFormat('vi-VN');
  const job = function (id) { return TH.byId(TH.data.jobs, id); };
  const jobHref = function (id) { return TH.pageHref('candidate', 'c-jobs/' + id); };
  const page = function (portal, screen) { return 'target="_blank" rel="noopener" href="' + TH.pageHref(portal, screen) + '"'; };
  const LOGIN_NTD = 'Đăng nhập tài khoản nhà tuyển dụng để xem hồ sơ đầy đủ';
  const VIEW = '<button class="btn btn-sm" data-toast="' + LOGIN_NTD + '">Xem hồ sơ</button>';
  const POPULAR = ['Theo dự án', 'Bán thời gian', 'Chuyên gia C-level', 'Thời vụ Tết'];
  const PROOF = [['1.240+', 'Chuyên gia đã xác minh'], ['48 giờ', 'Nhận hồ sơ phù hợp'], ['98,2%', 'Hoàn thành đúng cam kết']];

  function head(title, sub, aside) {
    return '<div class="ph-section-h"><div><h2>' + title + '</h2><p>' + sub + '</p></div>' + (aside || '') + '</div>';
  }
  function board(cards) { return '<div class="tc-board" style="--cols:3">' + cards.join('') + '</div>'; }
  function pills(list) {
    return '<div class="ph-pills" role="tablist">' + list.map(function (p, i) {
      return '<button class="ph-pill' + (i ? '' : ' is-active') + '" data-tab="' + p[0] + '" role="tab">' + p[1] + '</button>';
    }).join('') + '</div>';
  }

  function hero() {
    return '<section class="ph-hero"><div class="ph-hero-in">' +
      '<span class="ph-hero-badge">' + I('shield-check', 14) + 'Nền tảng nhân sự linh hoạt &amp; chuyên gia xác minh</span>' +
      '<h1>Cần ai, cần bao lâu? Kết nối nhân sự linh hoạt cho mọi quy mô.</h1>' +
      '<p>Thuê chuyên gia theo dự án, nhân sự bán thời gian hoặc thời vụ từ đội ngũ đã qua thẩm định 4 lớp.</p>' +
      '<form class="ph-search" data-home-search>' + I('search', 18) +
        '<input type="search" name="q" aria-label="Tìm việc hoặc chuyên gia" placeholder="Tìm vị trí, kỹ năng (VD: React, CSKH ca tối, CFO)...">' +
        '<select name="mode" aria-label="Bạn muốn tìm"><option value="jobs">Tìm việc làm</option><option value="people">Tìm chuyên gia</option></select>' +
        '<button class="btn btn-primary">Tìm kiếm</button></form>' +
      '<div class="ph-popular"><span>Phổ biến:</span>' + POPULAR.map(function (p) { return '<a ' + page('candidate', 'c-jobs') + '>' + p + '</a>'; }).join('') + '</div>' +
      '<div class="ph-proof">' + PROOF.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('') + '</div>' +
    '</div></section>';
  }

  function role(o) {
    return '<article class="ph-role ' + o.cls + '"><div class="ph-role-k"><span>' + o.eyebrow + '</span>' + I(o.icon, 22) + '</div>' +
      '<h2>' + o.title + '</h2><p>' + o.text + '</p><div class="ph-role-a">' + o.cta + '</div></article>';
  }

  function industries(list) {
    return list.map(function (g, i) {
      const more = g.more + g.people.length - 3;
      return '<div data-panel="ind-' + i + '"' + (i ? ' hidden' : '') + '>' +
        board(g.people.slice(0, 3).map(function (p) { return TH.playerCard(p, { actions: VIEW }); })) +
        '<div class="ph-more"><a class="btn btn-sm" ' + page('employer', 'e-search') + '>+' + more + ' Xem thêm ứng viên ngành ' + g.name + ' →</a></div></div>';
    }).join('');
  }

  function company(c, rank) {
    const site = 'p-company/' + c.id;
    return '<article class="tc-card ph-co">' +
      '<div class="ph-co-top"><button class="ph-co-id" data-go="' + site + '">' + TH.brandLogo(c.name, 'lg') +
        '<span class="grow"><span class="t">' + esc(c.name) + '</span><span class="d">' + esc(c.industry) + ' · ' + esc(c.hq) + '</span></span></button>' +
        '<span class="ph-co-rank">#' + rank + '</span></div>' +
      '<div class="ph-co-stats"><span><b>' + c.open + '</b>đang tuyển</span><span><b>' + nf.format(c.followers) + '</b>theo dõi</span><span><b>' + nf.format(c.completed) + '</b>hoàn thành</span></div>' +
      '<div class="ph-co-f">' + TH.followBtn() + '<button class="btn btn-sm btn-soft" data-go="' + site + '">Trang tuyển dụng</button></div></article>';
  }

  function footer() {
    const col = function (title, links) { return '<div><b>' + title + '</b>' + links.map(function (l) { return '<a ' + page(l[1], l[2]) + '>' + l[0] + '</a>'; }).join('') + '</div>'; };
    return '<footer class="ph-foot"><div class="ph-foot-in">' +
      '<div><img src="assets/img/brand/topcv-flex-logo.png" alt="TopCV Flex" width="124" height="24"><p>Nền tảng việc làm ngắn hạn, bán thời gian và chuyên gia theo dự án tại Việt Nam.</p></div>' +
      col('Dành cho ứng viên', [['Tìm việc ngắn hạn', 'candidate', 'c-jobs'], ['Tạo hồ sơ miễn phí', 'candidate', 'c-profile'], ['Chuyên trang Premium', 'candidate', 'c-landing']]) +
      col('Dành cho nhà tuyển dụng', [['Đăng yêu cầu tuyển', 'employer', 'e-post'], ['Tìm chuyên gia xác minh', 'employer', 'e-search']]) +
      '<div><b>Hỗ trợ &amp; Pháp lý</b><a data-toast="Bản mẫu chưa có trang này">Điều khoản sử dụng</a><a data-toast="Bản mẫu chưa có trang này">Chính sách bảo mật</a></div>' +
      '</div></footer>';
  }

  TH.register('p-home', {
    portal: 'public',
    title: 'Trang chủ',
    desc: 'Lối vào cho NTD và ứng viên, việc làm nổi bật, ứng viên nổi bật theo ngành, xếp hạng công ty.',
    render: function () {
      const h = TH.data.home;
      const ranked = TH.data.companies.slice().sort(function (a, b) { return b.open - a.open; }); /* top 3 shown, the rest open from "+N công ty khác" */
      return hero() +
        '<section class="ph-roles">' +
          role({ cls: 'is-ntd', eyebrow: 'Dành cho doanh nghiệp', icon: 'briefcase', title: 'Bạn là nhà tuyển dụng',
            text: 'Đăng yêu cầu tuyển chuyên gia, freelancer hoặc nhân sự thời vụ. Ứng viên được xếp hạng theo điểm uy tín và lịch sử hoàn thành đơn.',
            cta: '<a class="btn btn-primary" ' + page('employer', 'e-post') + '>Đăng yêu cầu tuyển</a><a class="btn" ' + page('employer', 'e-search') + '>Tìm ứng viên</a>' }) +
          role({ cls: 'is-uv', eyebrow: 'Dành cho người tìm việc', icon: 'search', title: 'Bạn là ứng viên / Chuyên gia',
            text: 'Tạo hồ sơ miễn phí trong 3 phút, tích luỹ điểm uy tín qua từng dự án và tiếp cận việc làm ngắn hạn, bán thời gian từ doanh nghiệp uy tín.',
            cta: '<a class="btn btn-primary" ' + page('candidate', 'c-jobs') + '>Tìm việc ngay</a><a class="btn" ' + page('candidate', 'c-profile') + '>Tạo hồ sơ miễn phí</a>' }) +
        '</section>' +

        /* Ranked by real applications, but the count stays hidden: on TopCV only paying candidates see it. */
        '<section data-tabs>' + head('Việc làm đang được chú ý', 'Tin đăng nổi bật từ các doanh nghiệp đang cần nhân sự gấp.',
            '<div class="ph-section-a">' + pills([['jobs-featured', 'Tin đăng nổi bật'], ['jobs-viewed', 'Quan tâm nhiều nhất']]) +
            '<a class="text-btn small" ' + page('candidate', 'c-jobs') + '>Xem tất cả →</a></div>') +
          '<div data-panel="jobs-featured">' + board(h.featured.map(function (id) { return TH.jobCard(job(id), { href: jobHref(id) }); })) + '</div>' +
          '<div data-panel="jobs-viewed" hidden>' + board(h.mostApplied.map(function (a) { return TH.jobCard(job(a[0]), { href: jobHref(a[0]) }); })) + '</div>' +
        '</section>' +

        '<section class="ph-band" data-tabs>' + head('Ứng viên &amp; Chuyên gia nổi bật', 'Chỉ hiển thị ứng viên bật hồ sơ công khai và đã xác minh thông tin.',
            pills(h.industries.map(function (g, i) { return ['ind-' + i, g.name]; }))) + industries(h.industries) + '</section>' +

        '<section class="ph-cos is-collapsed" data-cos>' + head('Công ty tuyển nhiều nhất', 'Xếp hạng theo số việc đang tuyển và lịch sử hoàn thành đơn.') +
          '<div class="tc-board" style="--cols:3">' + ranked.map(function (c, i) { return company(c, i + 1).replace('<article class="tc-card ph-co"', '<article class="tc-card ph-co' + (i >= 3 ? ' is-extra' : '') + '"'); }).join('') + '</div>' +
          (ranked.length > 3 ? '<div class="ph-more"><button type="button" class="btn btn-sm" data-cos-more>+' + (ranked.length - 3) + ' công ty khác · Xem thêm →</button></div>' : '') + '</section>' +
        footer();
    },
    mount: function (root) {
      root.querySelector('[data-cos]').addEventListener('click', function (e) {
        const b = e.target.closest('[data-cos-more]'); if (!b) return;
        this.classList.remove('is-collapsed'); b.parentNode.remove();
      });
      const form = root.querySelector('[data-home-search]');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const people = form.mode.value === 'people';
        window.open(people ? TH.pageHref('employer', 'e-search') : TH.pageHref('candidate', 'c-jobs'), '_blank', 'noopener');
      });
    }
  });
})();
