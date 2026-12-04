/* UV – Tạo hồ sơ (c-profile), laid out after the team's Google Stitch screen "Ứng viên — Tạo hồ sơ" (2026-12-04):
   compact green banner; left: 1) basic intro (Free, required) 2) CV (Free, optional: TopCV online CV, upload, or none)
   3) personal landing page "Chuyên trang" (Premium) + save actions; right: own trust score, boost, completion, plan table;
   paid featured jobs from employers in a band below. Premium and boost are session-only demo state. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const D = TH.data;
  const ME = TH.data.me;
  const SLUG = 'topcvflex.vn/le-thi-thu';

  function opts(list, sel) { return list.map(function (x) { return '<option' + (x === sel ? ' selected' : '') + '>' + x + '</option>'; }).join(''); }
  function field(label, control, wide) { return '<label class="field' + (wide ? ' mk-wide' : '') + '"><span class="label">' + label + '</span>' + control + '</label>'; }
  function chip(text, tone, attr) { return '<span class="mk-chip ' + (tone || '') + '"' + (attr || '') + '>' + text + '</span>'; }
  function step(n, title, chips, body, cls) {
    return '<section class="card mk-step ' + (cls || '') + '"><div class="card-h"><div class="row" style="--gap:12px"><span class="mk-num' + (n === 1 ? ' is-first' : '') + '">' + n + '</span><h2>' + title + '</h2></div>' +
      '<div class="row" style="--gap:4px">' + chips + '</div></div><div class="card-b">' + body + '</div></section>';
  }
  function cv(title, sub, icon, on) {
    return '<button type="button" class="mk-cv' + (on ? ' is-selected' : '') + '" data-pick><span class="mk-radio" aria-hidden="true"></span>' +
      '<span class="grow"><b>' + title + '</b><span>' + sub + '</span></span>' + (icon ? '<span class="mk-cv-ic">' + I(icon, 20) + '</span>' : '') +
      '<span class="mk-cv-on">' + I('check', 18) + '</span></button>';
  }
  function todo(done, text) { return '<li class="' + (done ? 'is-done' : '') + '"><span class="mk-tick" aria-hidden="true">' + (done ? I('check', 12) : '') + '</span>' + text + '</li>'; }

  TH.register('c-profile', {
    portal: 'candidate',
    title: 'Tạo hồ sơ',
    desc: 'Giới thiệu cơ bản và CV (Free), chuyên trang cá nhân như landing page (Premium), tin nổi bật của NTD trả phí.',
    render: function () {
      const yes = I('check', 16);
      return '<section class="mk-banner"><div class="mk-banner-in"><div><span class="mk-banner-k">Hồ sơ ứng viên</span><h1>Tạo hồ sơ của bạn</h1>' +
          '<p>Chỉ phần 1 là bắt buộc. NTD tìm thấy bạn theo ngành, địa điểm, cấp bậc và điểm uy tín.</p></div>' +
          '<button class="btn mk-banner-btn" data-go="c-landing">Xem trước chuyên trang</button></div></section>' +
        '<div class="grid g-main mk-profile">' +
          '<div class="stack" style="--gap:24px">' +
            step(1, 'Giới thiệu cơ bản', chip('Free', 'is-free') + chip('Bắt buộc'),
              '<div class="mk-form"><div class="mk-avatar-row">' + TH.photo(ME.name, 'lg') + '<div class="stack" style="--gap:4px">' +
                '<button class="btn btn-sm" data-toast="Bản mẫu chưa tải ảnh lên">Đổi ảnh đại diện</button><span class="small soft">Ảnh rõ mặt giúp tăng 35% tỷ lệ NTD mở hồ sơ.</span></div></div>' +
              field('Họ và tên', '<input class="input" value="' + ME.name + '">') + field('Vị trí mong muốn', '<input class="input" value="' + ME.role + '">') +
              field('Nhóm ngành', '<select class="select">' + opts(D.fields, ME.field) + '</select>') + field('Địa điểm', '<select class="select">' + opts(D.cities, ME.city) + '</select>') +
              field('Cấp bậc', '<select class="select">' + opts(D.levels, ME.level) + '</select>') + field('Loại công việc mong muốn', '<select class="select">' + opts(D.jobKinds, 'Thời vụ') + '</select>') +
              field('Giới thiệu ngắn', '<textarea class="textarea" rows="3">3 năm chạy quảng cáo và nội dung cho chuỗi bán lẻ. Muốn nhận dự án ngắn hạn 1–3 tháng, quen làm việc theo mục tiêu đo được.</textarea>', true) +
              field('Kỹ năng nổi bật', '<input class="input" value="Meta Ads, Content, Canva, TikTok Ads">', true) + '</div>') +

            step(2, 'CV đính kèm', chip('Free', 'is-free') + chip('Không bắt buộc'),
              '<div class="stack" style="--gap:12px" data-pick-group>' +
                cv('Liên kết CV online trên TopCV', 'CV Marketing 2026 · cập nhật 12/11/2026', '', true) +
                cv('Tải CV lên', 'PDF hoặc DOCX, tối đa 5 MB', 'upload') +
                cv('Chưa cần CV', 'Vẫn ứng tuyển được bằng phần giới thiệu cơ bản', '') + '</div>') +

            step(3, 'Chuyên trang cá nhân', chip(TH.candPremium ? 'Premium · Đang dùng' : 'Premium', 'is-premium', ' data-lp-plan') + chip(TH.candPremium ? 'Đang hoạt động' : 'Chưa kích hoạt', '', ' data-lp-state'),
              '<p class="soft">Trang riêng giống landing page: ảnh bìa, dự án tiêu biểu, đánh giá từ NTD và nút mời làm việc. Có đường dẫn riêng (<span class="mk-url">' + SLUG + '</span>) để gửi cho NTD.</p>' +
              '<div class="mk-lp-box"><div class="stack" style="--gap:8px"><b>' + esc(ME.name) + ' · ' + esc(ME.role) + ' · ' + esc(ME.city) + '</b>' +
                '<div class="row wrap" style="--gap:4px">' + chip('Dự án tiêu biểu', 'is-white') + chip('Đánh giá từ NTD', 'is-white') + chip('Liên hệ qua TopCV Flex', 'is-white') + '</div></div>' +
                '<div class="row" style="--gap:8px"><button class="btn btn-sm" data-go="c-landing">Xem trước</button>' +
                (TH.candPremium ? '' : '<button class="btn btn-sm btn-primary" data-upgrade>Nâng cấp Premium</button>') + '</div></div>', 'is-premium' + (TH.candPremium ? ' is-unlocked' : '')) +

            '<div class="row mk-post-a"><button class="btn" data-toast="Đã lưu nháp">Lưu nháp</button><button class="btn btn-primary" data-toast="Đã lưu hồ sơ. NTD có thể tìm thấy bạn.">Lưu hồ sơ</button></div>' +
          '</div>' +

          '<aside class="stack mk-side" style="--gap:24px">' +
            '<div class="card mk-mytrust"><div class="card-b"><h2>Điểm uy tín của bạn</h2>' + TH.trustRing(ME, 'md') +
              '<p class="small soft">NTD thấy điểm này khi tìm ứng viên. Xác thực thêm kinh nghiệm để tăng phần Xác thực.</p>' + TH.trustBreakdown(ME) + '</div></div>' +
            '<div class="card" data-boostme><div class="card-b stack" style="--gap:12px"><div class="row" style="justify-content:space-between"><h2 class="mk-side-h">Đẩy top hồ sơ</h2>' +
                (TH.candBoost ? chip('Đang chạy · còn 7 ngày', 'is-free') : chip('Chưa bật')) + '</div>' +
              '<p class="small soft">Hồ sơ lên mục "Top ứng viên nổi bật" khi NTD tìm và đăng tin. NTD không thấy là bạn trả phí.</p>' +
              (TH.candBoost ? '' : '<button class="btn btn-primary btn-block" data-boost>Đẩy top 7 ngày</button>') + '</div></div>' +
            '<div class="card"><div class="card-b stack" style="--gap:12px"><div class="row" style="justify-content:space-between"><h2 class="mk-side-h">Hồ sơ hoàn thiện</h2><b class="mk-pct">70%</b></div>' +
              '<div class="progress mk-grad"><span style="width:70%"></span></div>' +
              '<ul class="mk-todo">' + todo(true, 'Đã có giới thiệu cơ bản') + todo(true, 'Đã liên kết CV online') + todo(false, 'Chưa xác thực danh tính (+33% mức xác thực)') + '</ul></div></div>' +
            '<div class="card"><div class="card-b stack" style="--gap:12px"><h2 class="mk-side-h">So sánh gói</h2><table class="mk-plans"><tr><th>Tính năng</th><th>Free</th><th class="is-pro">Premium</th></tr>' +
              '<tr><td>Giới thiệu cơ bản</td><td>' + yes + '</td><td>' + yes + '</td></tr><tr><td>CV đính kèm</td><td>' + yes + '</td><td>' + yes + '</td></tr>' +
              '<tr><td>Chuyên trang cá nhân</td><td>–</td><td>' + yes + '</td></tr><tr><td>Đẩy top khi NTD tìm</td><td>–</td><td>Mua thêm</td></tr></table>' +
              '<p class="small soft">Giá Premium là minh hoạ, chưa chốt.</p></div></div>' +
          '</aside>' +
        '</div>' + TH.featuredJobs(3) + TH.jobModal();
    },
    mount: function (root) {
      const boost = root.querySelector('[data-boostme]');
      boost.addEventListener('click', function (e) {
        const b = e.target.closest('[data-boost]'); if (!b) return;
        TH.candBoost = true; /* session-only demo state */
        boost.querySelector('.mk-chip').outerHTML = chip('Đang chạy · còn 7 ngày', 'is-free');
        b.remove();
        TH.toast('Đã đẩy top hồ sơ 7 ngày (bản mẫu)');
      });
      const box = root.querySelector('.is-premium');
      box.addEventListener('click', function (e) {
        const up = e.target.closest('[data-upgrade]'); if (!up) return;
        TH.candPremium = true; /* session-only demo state, read by c-profile and c-landing */
        box.classList.add('is-unlocked');
        box.querySelector('[data-lp-plan]').textContent = 'Premium · Đang dùng';
        box.querySelector('[data-lp-state]').textContent = 'Đang hoạt động';
        up.remove();
        TH.toast('Đã nâng cấp Premium (bản mẫu). Chuyên trang đã mở.');
      });
    }
  });
})();
