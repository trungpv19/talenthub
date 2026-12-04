/* UV – Tạo hồ sơ (c-profile): 1) basic intro (Free, required) 2) CV (Free, optional: link a TopCV online CV
   or upload) 3) personal landing page "Chuyên trang" (Premium). Paid featured jobs from employers below. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const D = TH.data;
  const ME = TH.data.me;

  function opts(list, sel) { return list.map(function (x) { return '<option' + (x === sel ? ' selected' : '') + '>' + x + '</option>'; }).join(''); }
  function field(label, control, wide) { return '<label class="field' + (wide ? ' mk-wide' : '') + '"><span class="label">' + label + '</span>' + control + '</label>'; }
  function step(n, title, plan, need, body, cls) {
    return '<section class="card mk-step ' + (cls || '') + '"><div class="card-h"><div class="row" style="--gap:10px"><span class="ph-rank">' + n + '</span><h2>' + title + '</h2></div>' +
      '<div class="row" style="--gap:6px"><span class="mk-plan ' + plan.toLowerCase() + '">' + plan + '</span><span class="badge">' + need + '</span></div></div>' + body + '</section>';
  }

  function landing() {
    return '<div class="mk-lp" aria-hidden="true"><div class="mk-lp-cover"></div><div class="mk-lp-id">' + TH.photo(ME.name, 'xl') +
      '<div><b>' + ME.name + '</b><div class="small soft">' + ME.role + ' · ' + ME.city + '</div></div></div>' +
      '<div class="mk-lp-grid"><div class="mk-lp-block"><span class="hint">Dự án tiêu biểu</span><i></i><i></i></div><div class="mk-lp-block"><span class="hint">Đánh giá từ NTD</span><i></i><i></i></div>' +
      '<div class="mk-lp-block"><span class="hint">Kỹ năng</span><i></i><i></i></div><div class="mk-lp-block"><span class="hint">Liên hệ qua TopCV Flex</span><i></i></div></div></div>';
  }

  TH.register('c-profile', {
    portal: 'candidate',
    title: 'Tạo hồ sơ',
    desc: 'Giới thiệu cơ bản và CV (Free), chuyên trang cá nhân như landing page (Premium), tin nổi bật của NTD trả phí.',
    render: function () {
      return TH.pageHead({ eyebrow: 'Hồ sơ ứng viên', title: 'Tạo hồ sơ của bạn', sub: 'Chỉ phần 1 là bắt buộc. NTD tìm thấy bạn theo ngành, địa điểm, cấp bậc và điểm uy tín.' }) +
        '<div class="grid g-main mk-profile">' +
          '<div class="stack">' +
            step(1, 'Giới thiệu cơ bản', 'Free', 'Bắt buộc', '<div class="card-b mk-form">' +
              '<div class="mk-avatar-row">' + TH.photo(ME.name, 'lg') + '<button class="btn btn-sm" data-toast="Bản mẫu chưa tải ảnh lên">Đổi ảnh</button></div>' +
              field('Họ và tên', '<input class="input" value="' + ME.name + '">') + field('Vị trí mong muốn', '<input class="input" value="' + ME.role + '">') +
              field('Nhóm ngành', '<select class="select">' + opts(D.fields, ME.field) + '</select>') + field('Địa điểm', '<select class="select">' + opts(D.cities, ME.city) + '</select>') +
              field('Cấp bậc', '<select class="select">' + opts(D.levels, ME.level) + '</select>') + field('Hình thức mong muốn', '<select class="select"><option>Thời vụ / ngắn hạn</option><option>Theo giờ</option><option>Theo dự án</option></select>') +
              field('Giới thiệu ngắn', '<textarea class="textarea">3 năm chạy quảng cáo và nội dung cho chuỗi bán lẻ. Muốn nhận dự án ngắn hạn 1–3 tháng.</textarea>', true) +
              field('Kỹ năng', '<input class="input" value="Meta Ads, Content, Canva">', true) + '</div>') +

            step(2, 'CV', 'Free', 'Không bắt buộc', '<div class="card-b stack" style="--gap:12px" data-pick-group>' +
              '<button class="card mk-cv is-selected" data-pick><span class="icon-box sm">' + I('link', 16) + '</span><span class="grow"><b>Liên kết CV online trên TopCV</b><span class="small soft">CV Marketing 2026 · cập nhật 12/11/2026</span></span></button>' +
              '<button class="card mk-cv" data-pick><span class="icon-box sm">' + I('upload', 16) + '</span><span class="grow"><b>Tải CV lên</b><span class="small soft">PDF hoặc DOCX, tối đa 5 MB</span></span></button>' +
              '<button class="card mk-cv" data-pick><span class="icon-box sm">' + I('x', 16) + '</span><span class="grow"><b>Chưa cần CV</b><span class="small soft">Vẫn ứng tuyển được bằng phần giới thiệu</span></span></button></div>') +

            step(3, 'Chuyên trang cá nhân', TH.candPremium ? 'Premium · Đang dùng' : 'Premium', TH.candPremium ? 'Đã kích hoạt' : 'Khi nâng cấp', '<div class="card-b stack" style="--gap:14px">' +
              '<p class="soft">Trang riêng giống landing page: ảnh bìa, dự án tiêu biểu, đánh giá từ NTD, nút liên hệ. Có đường dẫn riêng để gửi cho NTD.</p>' +
              '<div class="mk-lp-wrap">' + landing() + '<div class="mk-lp-lock">' + I('lock', 18) + '<b>Mở khoá với gói Premium</b><div class="row" style="--gap:8px"><button class="btn" data-go="c-landing">Xem trước</button><button class="btn btn-primary" data-upgrade>Nâng cấp Premium</button></div></div></div>' +
              '<div class="row mk-lp-bar"><div class="input-group mk-lp-url">' + I('globe', 16) + '<input value="talenthub.vn/le-thi-thu" disabled><span class="suffix" data-lp-state>' + (TH.candPremium ? 'Đang hoạt động' : 'Chưa kích hoạt') + '</span></div>' +
              '<button class="btn" data-go="c-landing">' + I('eye', 16) + 'Xem trước chuyên trang</button></div></div>', 'is-premium' + (TH.candPremium ? ' is-unlocked' : '')) +

            '<div class="row mk-post-a"><button class="btn" data-toast="Đã lưu nháp">Lưu nháp</button><button class="btn btn-primary" data-toast="Đã lưu hồ sơ. NTD có thể tìm thấy bạn.">Lưu hồ sơ</button></div>' +
          '</div>' +

          '<aside class="stack mk-side">' +
            '<div class="card mk-mytrust"><div class="card-h"><h2>Điểm uy tín của bạn</h2></div><div class="card-b">' + TH.trustRing(ME, 'md') +
              '<p class="small soft">NTD thấy điểm này khi tìm ứng viên. Xác thực thêm kinh nghiệm và tham chiếu để tăng phần Xác thực.</p>' + TH.trustBreakdown(ME) + '</div></div>' +
            '<div class="card" data-boostme><div class="card-h"><h2>Đẩy top hồ sơ</h2>' + (TH.candBoost ? TH.badge('Đang chạy · còn 7 ngày', 'ok') : TH.badge('Chưa bật')) + '</div>' +
              '<div class="card-b stack" style="--gap:10px"><p class="small soft">Hồ sơ lên mục "Top ứng viên nổi bật" khi NTD tìm và đăng tin. Chỉ bạn thấy trạng thái này, NTD không thấy là bạn trả phí.</p>' +
              (TH.candBoost ? '' : '<button class="btn btn-primary" data-boost>Đẩy top 7 ngày</button>') + '</div></div>' +
            '<div class="card card-b stack" style="--gap:10px"><div class="row" style="justify-content:space-between"><b>Hồ sơ hoàn thiện</b><b class="num">70%</b></div>' + TH.progress(70) +
              '<ul class="mk-ul small"><li>Đã có giới thiệu cơ bản</li><li>Đã liên kết CV online</li><li class="muted">Chưa xác thực danh tính (+33% mức xác thực)</li></ul></div>' +
            '<div class="card"><div class="card-h"><h2>So sánh gói</h2></div><div class="card-b"><table class="mk-plans"><tr><th></th><th>Free</th><th>Premium</th></tr>' +
              '<tr><td>Giới thiệu cơ bản</td><td>' + I('check', 16) + '</td><td>' + I('check', 16) + '</td></tr><tr><td>CV</td><td>' + I('check', 16) + '</td><td>' + I('check', 16) + '</td></tr>' +
              '<tr><td>Chuyên trang cá nhân</td><td>–</td><td>' + I('check', 16) + '</td></tr><tr><td>Đẩy top khi NTD tìm</td><td>–</td><td>Mua thêm</td></tr></table>' +
              '<p class="hint" style="margin-top:10px">Giá Premium là minh hoạ, chưa chốt.</p></div></div>' +
          '</aside>' +
        '</div>' + TH.featuredJobs() + TH.jobModal();
    },
    mount: function (root) {
      const boost = root.querySelector('[data-boostme]');
      boost.addEventListener('click', function (e) {
        const b = e.target.closest('[data-boost]'); if (!b) return;
        TH.candBoost = true; /* session-only demo state */
        boost.querySelector('.badge').outerHTML = TH.badge('Đang chạy · còn 7 ngày', 'ok');
        b.remove();
        TH.toast('Đã đẩy top hồ sơ 7 ngày (bản mẫu)');
      });
      const box = root.querySelector('.is-premium');
      box.addEventListener('click', function (e) {
        if (!e.target.closest('[data-upgrade]')) return;
        TH.candPremium = true; /* session-only demo state, read by c-profile and c-landing */
        box.classList.add('is-unlocked');
        box.querySelector('.mk-plan').textContent = 'Premium · Đang dùng';
        box.querySelector('.mk-step .badge, .card-h .badge').textContent = 'Đã kích hoạt';
        box.querySelector('[data-lp-state]').textContent = 'Đang hoạt động';
        TH.toast('Đã nâng cấp Premium (bản mẫu). Chuyên trang đã mở.');
      });
    }
  });
})();
