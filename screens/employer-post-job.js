/* NTD – Đăng tin (e-post): job post form with extra candidate requirements (add/remove), optional paid
   "Tin nổi bật" placement, paid top candidates on the right, ticker of candidates who just closed an order.
   Laid out after the team's Google Stitch screen "Nhà tuyển dụng — Đăng tin" (2026-12-04): green banner, one form card,
   field-group and work-kind pickers, requirement chips with suggestions, compact top-candidate cards. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const D = TH.data;

  function opts(list, sel) { return list.map(function (x) { return '<option' + (x === sel ? ' selected' : '') + '>' + x + '</option>'; }).join(''); }
  function field(label, control, hint) {
    return '<label class="field"><span class="label">' + label + '</span>' + control + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</label>';
  }
  function reqChip(text) {
    return '<span class="mk-req">' + esc(text) + '<button type="button" class="mk-req-x" data-req-remove aria-label="Bỏ yêu cầu ' + esc(text) + '">' + I('x', 14) + '</button></span>';
  }

  TH.register('e-post', {
    portal: 'employer',
    title: 'Đăng tin',
    desc: 'Đăng tin tuyển, thêm yêu cầu ứng viên, xem top ứng viên nổi bật (trả phí) và ứng viên vừa chốt đơn.',
    render: function () {
      const reqs = ['Có kinh nghiệm bán lẻ', 'Làm được ca tối'];
      const pick = function (list, sel, cls) {
        return '<div class="' + cls + '" data-pick-group>' + list.map(function (x) {
          return '<button type="button" data-pick data-v="' + esc(x) + '"' + (x === sel ? ' class="is-selected"' : '') + '>' + x + '</button>'; }).join('') + '</div>';
      };
      const k0 = D.jobKinds[0];
      return '<section class="mk-banner"><div class="mk-banner-in"><div><span class="mk-banner-k">Minh Phát Retail · Tài khoản doanh nghiệp</span><h1>Đăng tin tuyển dụng</h1>' +
          '<p>Điền thông tin việc cần người. Tin đăng hiện ở trang Tìm việc của ứng viên ngay sau khi đăng.</p></div><span class="mk-banner-chip">Hiển thị tức thì</span></div></section>' +
        '<div class="grid g-main mk-post">' +
          /* One form card (Stitch): fields, requirements, featured toggle and actions */
          '<form class="card mk-postform" data-post-form>' +
            '<div class="mk-postform-h"><h2>Thông tin công việc</h2><span class="small soft">Bắt buộc điền các mục có dấu *</span></div>' +
            field('Tiêu đề tin *', '<input class="input" value="Nhân viên CSKH ca tối mùa Tết" placeholder="VD: Nhân viên CSKH ca tối, Kế toán thời vụ...">') +
            '<div class="field"><span class="label">Nhóm ngành *</span>' + pick(D.fields, 'CSKH', 'mk-opts') + '</div>' +
            '<div class="grid g-3" style="--gap:16px">' +
              field('Địa điểm *', '<select class="select">' + opts(D.cities, 'Hà Nội') + '</select>') +
              field('Trình độ *', '<select class="select">' + opts(D.jobTiers, 'Chưa kinh nghiệm') + '</select>') +
              field('Số lượng cần tuyển', '<input class="input" type="number" min="1" value="4">') + '</div>' +
            /* Same kinds and "thời gian làm việc" meaning as the job card (TH.data.kindTime); the time field relabels per kind. */
            '<div class="field"><span class="label">Loại công việc *</span>' + pick(D.jobKinds, k0, 'mk-kinds') + '</div>' +
            '<div class="grid g-3" style="--gap:16px">' +
              '<label class="field"><span class="label" data-time-label>' + D.kindTime[k0][0] + ' *</span><input class="input" data-time value="' + D.kindTime[k0][1] + '"></label>' +
              field('Thời hạn *', '<input class="input" value="Đến 15/02/2027" placeholder="VD: 3 tháng, 4 tuần...">') +
              field('Mức lương *', '<input class="input" value="30.000–35.000 ₫/giờ" placeholder="VD: 35.000 ₫/giờ">') + '</div>' +
            field('Mô tả công việc *', '<textarea class="textarea" rows="3">Trả lời khách hàng qua hotline và chat cho chuỗi 120 cửa hàng mùa cao điểm Tết. Hỗ trợ tra cứu đơn hàng, đổi trả và ghi nhận phản hồi trên hệ thống.</textarea>') +
            '<div class="mk-reqbox"><div class="row wrap" style="justify-content:space-between;--gap:8px"><span class="label">Yêu cầu ứng viên</span><span class="small soft">Bổ sung, có thể bỏ bất kỳ lúc nào</span></div>' +
              '<div class="mk-reqs" data-reqs>' + reqs.map(reqChip).join('') + '</div>' +
              '<div class="row mk-req-add"><input class="input" data-req-input placeholder="Nhập yêu cầu mới..."><button type="button" class="btn" data-req-add>Thêm</button></div>' +
              '<div class="row wrap mk-ideas"><span class="small soft">Gợi ý thường dùng:</span>' + D.requirementIdeas.filter(function (x) { return reqs.indexOf(x) === -1; }).map(function (x) {
                return '<button type="button" class="mk-idea" data-req-idea="' + esc(x) + '">+ ' + esc(x) + '</button>';
              }).join('') + '</div></div>' +
            '<label class="mk-feature"><input type="checkbox" data-feature><span><b>Đẩy lên Tin đăng nổi bật (trả phí)</b><span class="small soft">Tin hiện ở mục "Tin đăng nổi bật" trên trang chủ và cuối trang Tìm việc.</span></span></label>' +
            '<div class="row mk-post-a"><button type="button" class="btn" data-toast="Đã lưu nháp">Lưu nháp</button><button type="button" class="btn btn-primary" data-post-submit>Đăng tin</button></div>' +
          '</form>' +

          '<aside class="stack mk-side">' +
            '<div class="card mk-topc"><div class="mk-topc-h"><div class="row" style="justify-content:space-between"><h2>Top ứng viên nổi bật</h2><button class="text-btn small" data-go="e-search">Xem tất cả</button></div>' +
              '<p class="small soft">Thông tin cá nhân được ẩn đến khi ứng viên đồng ý lời mời.</p></div>' +
              '<div class="stack" style="--gap:12px">' + TH.boostedCandidates().slice(0, 4).map(TH.boostCard).join('') + '</div>' +
              '<button class="btn btn-block" data-go="e-search">Xem tất cả ứng viên</button></div>' +
          '</aside>' +
        '</div>' + TH.orderTicker();
    },
    mount: function (root) {
      const form = root.querySelector('[data-post-form]'); /* re-rendered each visit, so listeners never pile up */
      const box = form.querySelector('[data-reqs]'), input = form.querySelector('[data-req-input]');
      function add(text) {
        text = String(text || '').trim();
        if (!text) return;
        const exists = Array.prototype.some.call(box.querySelectorAll('.mk-req'), function (n) { return n.textContent === text; });
        if (!exists) box.insertAdjacentHTML('beforeend', reqChip(text));
      }
      form.addEventListener('click', function (e) {
        const rm = e.target.closest('[data-req-remove]');
        if (rm) rm.closest('.mk-req').remove();
        if (e.target.closest('[data-req-add]')) { add(input.value); input.value = ''; input.focus(); }
        const idea = e.target.closest('[data-req-idea]');
        if (idea) { add(idea.dataset.reqIdea); idea.remove(); }
        if (e.target.closest('[data-post-submit]')) {
          TH.toast(form.querySelector('[data-feature]').checked ? 'Đã đăng tin và đẩy lên Tin đăng nổi bật' : 'Đã đăng tin');
        }
      });
      form.querySelector('.mk-kinds').addEventListener('click', function (e) {
        const b = e.target.closest('button');
        if (!b) return;
        const t = D.kindTime[b.dataset.v];
        form.querySelector('[data-time-label]').textContent = t[0] + ' *';
        form.querySelector('[data-time]').value = t[1];
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); add(input.value); input.value = ''; } });
    }
  });
})();
