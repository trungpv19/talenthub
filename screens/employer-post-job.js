/* NTD – Đăng tin (e-post): job post form with extra candidate requirements (add/remove), optional paid
   "Tin nổi bật" placement, paid top candidates on the right, ticker of candidates who just closed an order. */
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
      return TH.pageHead({ eyebrow: 'Minh Phát Retail', title: 'Đăng tin tuyển dụng', sub: 'Điền thông tin việc cần người. Tin đăng hiện ở trang Tìm việc của ứng viên ngay sau khi đăng.' }) +
        '<div class="grid g-main mk-post">' +
          '<form class="stack" data-post-form>' +
            '<div class="card"><div class="card-h"><h2>Thông tin công việc</h2></div><div class="card-b stack" style="--gap:16px">' +
              field('Tiêu đề tin', '<input class="input" value="Nhân viên CSKH ca tối mùa Tết">') +
              '<div class="grid g-2" style="--gap:14px">' +
                field('Nhóm ngành', '<select class="select">' + opts(D.fields, 'CSKH') + '</select>') +
                field('Địa điểm', '<select class="select">' + opts(D.cities, 'Hà Nội') + '</select>') +
                field('Trình độ', '<select class="select">' + opts(D.jobTiers, 'Chưa kinh nghiệm') + '</select>') +
                field('Số lượng cần tuyển', '<input class="input" type="number" min="1" value="12">') +
              '</div>' +
              /* Same kinds and "thời gian làm việc" meaning as the job card (TH.data.kindTime); the time field relabels per kind. */
              '<div class="field"><span class="label">Loại công việc</span><div class="seg" data-kind>' + D.jobKinds.map(function (k, i) {
                return '<button type="button" data-v="' + esc(k) + '"' + (i ? '' : ' class="is-active"') + '>' + k + '</button>'; }).join('') + '</div></div>' +
              '<div class="grid g-3" style="--gap:14px">' +
                '<label class="field"><span class="label" data-time-label>' + D.kindTime[D.jobKinds[0]][0] + '</span><input class="input" data-time value="' + D.kindTime[D.jobKinds[0]][1] + '"></label>' +
                field('Thời hạn', '<input class="input" value="15/12/2026 – 15/02/2027">') +
                field('Mức lương', '<input class="input" value="30.000–35.000 ₫/giờ">') +
              '</div>' +
              field('Mô tả công việc', '<textarea class="textarea">Trả lời khách hàng qua hotline và chat cho chuỗi 120 cửa hàng trong mùa cao điểm Tết. Ca 18:00–22:00.</textarea>') +
            '</div></div>' +

            '<div class="card"><div class="card-h"><h2>Yêu cầu ứng viên</h2><span class="small muted">Bổ sung, có thể bỏ bất kỳ lúc nào</span></div><div class="card-b stack" style="--gap:14px">' +
              '<div class="mk-reqs" data-reqs>' + reqs.map(reqChip).join('') + '</div>' +
              '<div class="row mk-req-add"><input class="input" data-req-input placeholder="Thêm yêu cầu, ví dụ: Có xe máy"><button type="button" class="btn" data-req-add>Thêm</button></div>' +
              '<div><div class="hint" style="margin-bottom:8px">Gợi ý thường dùng</div><div class="chips">' + D.requirementIdeas.filter(function (x) { return reqs.indexOf(x) === -1; }).map(function (x) {
                return '<button type="button" class="chip" data-req-idea="' + esc(x) + '">+ ' + esc(x) + '</button>';
              }).join('') + '</div></div>' +
            '</div></div>' +

            '<div class="card mk-feature"><label class="check"><input type="checkbox" data-feature><span><b>Đẩy lên Tin đăng nổi bật</b> (trả phí)<br><span class="hint">Tin hiện ở mục "Tin đăng nổi bật" trên trang chủ và cuối trang Tìm việc.</span></span></label></div>' +
            '<div class="row mk-post-a"><button type="button" class="btn" data-toast="Đã lưu nháp">Lưu nháp</button><button type="button" class="btn btn-primary" data-post-submit>Đăng tin</button></div>' +
          '</form>' +

          '<aside class="stack mk-side">' +
            '<div class="card"><div class="card-h"><h2>Top ứng viên nổi bật</h2></div>' +
              '<p class="small muted mk-side-note">Thông tin cá nhân được ẩn đến khi ứng viên đồng ý lời mời.</p>' +
              TH.boostedCandidates().map(TH.boostCard).join('') +
              '<div class="card-f"><button class="btn btn-sm" data-go="e-search">Xem tất cả ứng viên</button></div></div>' +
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
      form.querySelector('[data-kind]').addEventListener('click', function (e) {
        const b = e.target.closest('button');
        if (!b) return;
        const t = D.kindTime[b.dataset.v];
        form.querySelector('[data-time-label]').textContent = t[0];
        form.querySelector('[data-time]').value = t[1];
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); add(input.value); input.value = ''; } });
    }
  });
})();
