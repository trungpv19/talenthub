/* UV – Xem trước chuyên trang (c-landing): the Premium personal landing page as an employer would see it at
   talenthub.vn/<slug>. Opened from the "Xem trước" buttons on c-profile. Before upgrading, a banner says it is
   only a preview. Contact goes through TopCV Flex (no phone/email on the page). */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const ME = Object.assign({}, TH.data.me, {
    slug: 'le-thi-thu',
    pitch: 'Chạy quảng cáo và làm nội dung cho chuỗi bán lẻ. Nhận dự án ngắn hạn 1–3 tháng, quen làm việc theo mục tiêu đo được.',
    skills: ['Meta Ads', 'Google Ads', 'Content', 'Canva', 'GA4', 'Báo cáo hiệu quả'],
    projects: [
      ['Chiến dịch Tết cho chuỗi 120 cửa hàng', 'Minh Phát Retail · 2 tháng', 'Giảm 22% chi phí mỗi đơn, 4.100 đơn từ quảng cáo'],
      ['Ra mắt dịch vụ spa mới', 'Lotus Spa Chain · 6 tuần', '1.250 lượt đặt lịch, 38% khách mới'],
      ['Nội dung fanpage 3 tháng', 'EduNext · 3 tháng', '90 bài, tương tác tăng 2,4 lần']
    ],
    reviews: [
      ['Trần M. H.', 'HR Manager · Minh Phát Retail', 5, 'Bàn giao đúng hạn, báo cáo rõ ràng từng tuần. Sẽ thuê lại mùa sau.'],
      ['Phạm Q. A.', 'Marketing Lead · Lotus Spa Chain', 4.8, 'Chủ động đề xuất ý tưởng, hiểu khách hàng ngành spa nhanh.']
    ],
    history: [['2026', 'Marketing Executive (hợp đồng 2 tháng)', 'Minh Phát Retail'], ['2025', 'Performance Marketing (theo dự án)', 'Lotus Spa Chain'], ['2023 – 2025', 'Digital Marketing', 'Công ty TNHH Bán lẻ An Phú']]
  });

  function stat(n, label) { return '<div class="lp-stat"><b>' + n + '</b><span>' + label + '</span></div>'; }

  TH.register('c-landing', {
    portal: 'candidate',
    navParent: 'c-profile',
    title: 'Xem trước chuyên trang',
    desc: 'Chuyên trang cá nhân (Premium) như NTD nhìn thấy: giới thiệu, dự án tiêu biểu, đánh giá, kỹ năng, liên hệ qua TopCV Flex.',
    render: function () {
      const live = !!TH.candPremium, trust = TH.trustScore(ME);
      return '<div class="lp-bar' + (live ? ' is-live' : '') + '"><span>' + I(live ? 'globe' : 'eye', 16) + (live ? 'Chuyên trang đang hoạt động' : 'Bản xem trước. Chuyên trang chỉ hiển thị công khai khi bạn dùng gói Premium.') + '</span>' +
          '<span class="lp-url">talenthub.vn/' + ME.slug + '</span>' +
          (live ? '<button class="btn btn-sm" data-toast="Đã sao chép đường dẫn chuyên trang">Sao chép link</button>' : '<button class="btn btn-sm btn-primary" data-go="c-profile">Nâng cấp ở màn Tạo hồ sơ</button>') + '</div>' +

        '<article class="lp">' +
          '<header class="lp-hero"><div class="lp-cover"></div><div class="lp-hero-in">' + TH.trustRing(ME, 'xl', { verifiedTag: true }) +
            '<div class="lp-id"><h1>' + ME.name + TH.onlineDot(ME) + '</h1><p class="lp-role">' + ME.role + ' · ' + ME.city + ' · ' + ME.years + ' năm kinh nghiệm</p><p class="lp-pitch">' + ME.pitch + '</p></div>' +
            '<div class="lp-cta"><button class="btn btn-primary btn-lg" data-toast="NTD gửi lời mời qua TopCV Flex, bạn nhận thông báo ngay">Mời làm việc qua TopCV Flex</button><button class="btn btn-lg" data-toast="Đã lưu ứng viên">Lưu hồ sơ</button></div>' +
          '</div>' +
          '<div class="lp-stats">' + stat(trust, 'điểm uy tín') + stat(ME.rate.toFixed(1).replace('.', ',') + '/5', ME.ratings + ' đánh giá từ NTD') + stat(ME.done + '%', 'hoàn thành đơn') + stat(ME.orders, 'đơn đã chốt') + '</div></header>' +

          '<div class="lp-body">' +
            '<section class="lp-sec lp-wide"><h2>Dự án tiêu biểu</h2><div class="grid g-3">' + ME.projects.map(function (p) {
              return '<div class="tc-card lp-proj"><span class="lp-proj-k">' + esc(p[1]) + '</span><b>' + esc(p[0]) + '</b><span class="lp-proj-r">' + esc(p[2]) + '</span></div>';
            }).join('') + '</div></section>' +

            '<section class="lp-sec"><h2>Đánh giá từ nhà tuyển dụng</h2><div class="stack" style="--gap:12px">' + ME.reviews.map(function (r) {
              return '<figure class="tc-card lp-review"><span class="ph-rating">' + TH.starBar(r[2]) + '</span><blockquote>' + esc(r[3]) + '</blockquote><figcaption><b>' + esc(r[0]) + '</b> · ' + esc(r[1]) + '</figcaption></figure>';
            }).join('') + '</div></section>' +

            '<section class="lp-sec"><h2>Kỹ năng</h2>' + TH.tags(ME.skills) +
              '<h2 style="margin-top:24px">Kinh nghiệm</h2><ol class="lp-timeline">' + ME.history.map(function (h) {
                return '<li><span class="lp-when">' + h[0] + '</span><b>' + esc(h[1]) + '</b><span class="soft">' + esc(h[2]) + '</span></li>';
              }).join('') + '</ol>' +
              '<div class="lp-verify">' + I('shield-check', 18) + '<div><b>Đã xác thực ' + ME.verify + '%</b><div class="small soft">' + TH.verifyLabel(ME.verify) + '</div></div></div></section>' +

            '<section class="lp-sec lp-wide lp-contact"><div><h2>Liên hệ qua TopCV Flex</h2><p class="soft">Số điện thoại và email được ẩn. Gửi lời mời, Thu sẽ phản hồi trong ứng dụng.</p></div>' +
              '<button class="btn btn-primary btn-lg" data-toast="NTD gửi lời mời qua TopCV Flex, bạn nhận thông báo ngay">Gửi lời mời</button></section>' +
          '</div></article>';
    }
  });
})();
