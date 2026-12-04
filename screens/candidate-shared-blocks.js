/* Candidate blocks shared by c-profile and c-jobs: "Tin đăng nổi bật" from employers who paid (TH.data.home.featured,
   cards from talent-card-components.js)
   and the job detail modal. Any element with data-job="<jobId>" opens the modal. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const job = function (id) { return TH.byId(TH.data.jobs, id); };

  /* Full-width tonal band (Stitch c-profile design). n = how many featured jobs show first; the rest open in place from a
     "+N tin từ M nhà tuyển dụng khác" button, so the reader sees how many more employers are hiring urgently. */
  TH.featuredJobs = function (n) {
    const ids = TH.data.home.featured, first = n || ids.length;
    const shown = ids.slice(0, first).map(function (id) { return job(id).company; });
    const more = ids.slice(first), moreCos = more.map(function (id) { return job(id).company; })
      .filter(function (c, i, a) { return a.indexOf(c) === i && shown.indexOf(c) === -1; });
    return '<section class="mk-featured' + (more.length ? ' is-collapsed' : '') + '" data-featured><div class="mk-featured-in"><div class="ph-section-h"><div><div class="ph-kicker">Tin đăng nổi bật</div><h2>Nhà tuyển dụng đang cần gấp</h2></div><span class="small muted">Cập nhật hằng ngày</span></div>' +
      '<div class="tc-board" style="--cols:3">' + ids.map(function (id, i) { return TH.jobCard(job(id)).replace('<article class="tc-card tc-job"', '<article class="tc-card tc-job' + (i >= first ? ' is-extra' : '') + '"'); }).join('') + '</div>' +
      (more.length ? '<div class="ph-more"><button type="button" class="btn btn-sm" data-featured-more>+' + more.length + ' tin' +
        (moreCos.length ? ' từ ' + moreCos.length + ' nhà tuyển dụng khác' : ' nổi bật khác') + ' · Xem thêm →</button></div>' : '') + '</div></section>';
  };

  TH.jobModal = function () {
    return '<div class="modal-backdrop" id="job-modal" hidden><div class="modal mk-modal" role="dialog" aria-modal="true" aria-labelledby="job-modal-t"></div></div>';
  };

  function list(title, items) {
    return '<div><h3 class="mk-modal-sub">' + title + '</h3><ul class="mk-ul">' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }

  TH.openJob = function (id) {
    const j = job(id), m = document.getElementById('job-modal');
    if (!j || !m) return;
    m.querySelector('.modal').innerHTML =
      '<div class="mk-modal-h">' + TH.brandLogo(j.company, 'lg') + '<div class="grow"><h2 id="job-modal-t">' + esc(j.title) + '</h2><div class="soft small">' + esc(j.company) + ' · ' + esc(j.location) + '</div></div>' +
        '<button class="icon-btn" data-close aria-label="Đóng">' + I('x', 18) + '</button></div>' +
      '<div class="mk-modal-b stack" style="--gap:16px"><div class="mk-facts">' + [
          ['Loại công việc', j.kind], ['Thời gian làm việc', j.hours], ['Trình độ', j.tier], ['Mức lương', j.salary],
          ['Thời hạn', j.term], ['Ca làm', j.shift], ['Hạn nộp', j.deadline], ['Số lượng tuyển', j.slots + ' người']
        ].map(function (f) { return '<div><span class="hint">' + f[0] + '</span><b>' + esc(f[1]) + '</b></div>'; }).join('') + '</div>' +
        '<p class="soft">' + esc(j.summary) + '</p>' + list('Công việc', j.resp) + list('Yêu cầu', j.reqs) + list('Quyền lợi', j.perks) + '</div>' +
      '<div class="card-f"><button class="btn" data-toast="Đã lưu việc">Lưu</button><button class="btn btn-primary" data-close data-toast="Đã ứng tuyển bằng hồ sơ TopCV Flex của bạn">Ứng tuyển bằng hồ sơ</button></div>';
    m.hidden = false;
    m.querySelector('[data-close]').focus();
  };

  document.addEventListener('click', function (e) {
    const more = e.target.closest && e.target.closest('[data-featured-more]');
    if (more) { more.closest('[data-featured]').classList.remove('is-collapsed'); more.parentNode.remove(); return; }
    const t = e.target.closest && e.target.closest('[data-job]');
    if (t) { e.preventDefault(); TH.openJob(t.dataset.job); }
  });
})();
