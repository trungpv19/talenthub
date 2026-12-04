/* Company career site (p-company/<companyId>): public profile, open jobs and follow, reached from the home ranking. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const nf = new Intl.NumberFormat('vi-VN');

  function kv(k, v) { return '<div class="ph-kv"><span class="muted">' + k + '</span><span>' + v + '</span></div>'; }

  TH.register('p-company', {
    portal: 'public',
    navParent: 'p-home',
    title: 'Trang tuyển dụng công ty',
    desc: 'Giới thiệu công ty, việc đang tuyển và nút theo dõi.',
    render: function () {
      const all = TH.data.companies;
      const c = TH.byId(all, TH.routeArg) || all[0];
      const rank = all.slice().sort(function (a, b) { return b.open - a.open; }).indexOf(c) + 1;
      const jobs = TH.data.jobs.filter(function (j) { return j.company === c.name; });

      return '<section class="card ph-site-h" style="--h:' + TH.brandHue(c.name) + '"><div class="ph-cover"></div><div class="ph-site-id">' + TH.brandLogo(c.name, 'lg') +
          '<div class="grow"><h1>' + esc(c.name) + '</h1><div class="soft">' + esc(c.industry) + ' · ' + esc(c.size) + ' · ' + esc(c.hq) + '</div>' +
          '<div class="ph-co-stats"><span><b>' + c.open + '</b> việc đang tuyển</span><span><b>' + nf.format(c.followers) + '</b> theo dõi</span><span><b>' + nf.format(c.completed) + '</b> việc đã hoàn thành</span><span>Hạng <b>#' + rank + '</b> tuần này</span></div></div>' +
          '<div class="row ph-site-a">' + TH.followBtn('') + '<button class="btn" data-toast="Đã sao chép liên kết trang tuyển dụng">Chia sẻ</button></div></div></section>' +

        '<div class="grid g-main ph-site">' +
          '<div class="stack">' +
            '<div class="card"><div class="card-h"><h2>Việc đang tuyển</h2><span class="small muted">' + c.open + ' việc</span></div>' +
              (jobs.length ? '<div class="card-b"><div class="tc-board" style="--cols:2">' + jobs.map(function (j) { return TH.jobCard(j, { href: TH.pageHref('candidate', 'c-jobs/' + j.id) }); }).join('') + '</div></div>' : '<div class="card-b small muted">Công ty chưa có tin đăng nào trong bản mẫu.</div>') +
              '<div class="card-f"><a class="btn btn-sm" target="_blank" rel="noopener" href="' + TH.pageHref('candidate', 'c-jobs') + '">Xem tất cả ' + c.open + ' việc</a></div></div>' +
          '</div>' +
          '<div class="stack">' +
            '<div class="card"><div class="card-h"><h2>Giới thiệu</h2></div><div class="card-b stack" style="--gap:14px"><p class="soft">' + esc(c.about) + '</p>' +
              kv('Lĩnh vực', esc(c.industry)) + kv('Quy mô', esc(c.size)) + kv('Trụ sở', esc(c.hq)) + kv('Website', '<a href="#" data-toast="Bản mẫu không mở website ngoài">' + esc(c.web) + '</a>') +
              kv('Đã thuê qua TopCV Flex', nf.format(c.hires) + ' người') + '</div></div>' +
            '<div class="card"><div class="card-h"><h2>Khi làm việc tại đây</h2></div><div class="card-b">' + TH.tags(c.perks) + '</div></div>' +
            '<div class="note">' + I('bell', 16) + '<div>Theo dõi để nhận thông báo khi công ty đăng việc mới, nhất là các đợt tuyển thời vụ theo mùa.</div></div>' +
          '</div>' +
        '</div>';
    }
  });
})();
