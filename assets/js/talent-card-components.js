/* Shared card components used on every page (home, employer, candidate) so they look the same everywhere:
   - TH.trustRing(person, size): 3-arc ring around the avatar, one arc per trust signal
     (one green family: deep = employer rating, brand green = verification %, light = order completion %), score pill below.
   - TH.playerCard(person, opts): candidate card (trust ring, name + active dot, role, 2-line bio, meta, tags, signal dots, actions).
     Signal dots explain themselves in a tooltip on hover/focus, so pages need no colour legend.
   - TH.jobCard(job, opts): job card in the layout of the team's Stitch design (Trang chủ — TopCV Flex, 2026-12-04).
   person needs: name, role, rate (/5), ratings, verify (%), done (%); optional city, level, years, skills, bio, active.
   job needs the sample-job-board-data.js fields plus kind, hours, tier.
   Styles: assets/css/talent-card-components.css. Needs TH.photo / TH.brandLogo from public-visual-helpers.js. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const SIG = [['Đánh giá NTD', '#0B6B38'], ['Xác thực', '#00B14F'], ['Hoàn thành đơn', '#8BDDB0']];
  const R = 46, C = 2 * Math.PI * R, GAP = 7, SEG = C / 3 - GAP;
  const num = function (n) { return n.toFixed(1).replace('.', ','); };
  TH.SIGNALS = SIG;

  /* Trust score 0–100: plain average of the three signals. */
  TH.trustScore = function (c) { return Math.round((c.rate / 5 * 100 + c.verify + c.done) / 3); };

  /* size: 'sm' (56) | 'md' (96) | 'lg' (116, default) | 'xl' (168).
     o.verifiedTag: cards shown to others put "Đã xác minh" under the avatar at 100% verification, otherwise "NN% xác thực"
     (Stitch design, 2026-12-04); the small ring gets only a shield badge when verified. Replaces the score pill. The score stays in the ring's tooltip and in the sort.
     Without it (the candidate's own "Điểm uy tín của bạn"), the score pill shows. */
  TH.trustRing = function (c, size, o) {
    const arcs = [c.rate / 5 * 100, c.verify, c.done].map(function (p, i) {
      const rot = 'rotate(' + (-90 + i * 120 + (GAP / C) * 180) + ' 50 50)';
      return '<circle class="tc-ring-track" cx="50" cy="50" r="' + R + '" stroke-dasharray="' + SEG.toFixed(1) + ' ' + C.toFixed(1) + '" transform="' + rot + '"/>' +
        '<circle class="tc-ring-fill" cx="50" cy="50" r="' + R + '" style="stroke:' + SIG[i][1] + '" stroke-dasharray="' + (SEG * p / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="' + rot + '"/>';
    }).join('');
    const s = TH.trustScore(c);
    const verified = c.verify >= 100;
    const under = o && o.plain ? '' : o && o.verifiedTag
      ? (size === 'sm' ? (verified ? '<span class="tc-ring-vb" aria-label="Đã xác minh">' + I('shield-check', 11) + '</span>' : '')
        : verified ? '<span class="tc-ring-v">' + I('shield-check', 13) + 'Đã xác minh</span>' : '<span class="tc-ring-v is-part">' + c.verify + '% xác thực</span>')
      : '<span class="tc-ring-s' + (s >= 90 ? ' is-high' : '') + '"><b>' + s + '</b><span>uy tín</span></span>';
    return '<span class="tc-ring tc-ring-' + (size || 'lg') + '" title="' + (o && o.verifiedTag && verified ? 'Đã xác minh. ' : '') + 'Điểm uy tín ' + s + ' = trung bình của đánh giá NTD, mức xác thực, tỉ lệ hoàn thành đơn">' +
      '<svg viewBox="0 0 100 100" aria-hidden="true">' + arcs + '</svg>' + TH.photo(c.name, 'lg') + under + '</span>';
  };

  /* Three labelled bars, same colours as the ring. */
  TH.trustBreakdown = function (c) {
    const rows = [[num(c.rate) + '/5 · ' + c.ratings, c.rate / 5 * 100], [c.verify + '%', c.verify], [c.done + '%' + (c.orders ? ' · ' + c.orders + ' đơn' : ''), c.done]];
    return '<div class="tc-break">' + rows.map(function (r, i) {
      return '<div class="tc-break-r"><span class="k">' + SIG[i][0] + '</span><span class="tc-bar"><span style="width:' + r[1] + '%;background:' + SIG[i][1] + '"></span></span><span class="v">' + r[0] + '</span></div>';
    }).join('') + '</div>';
  };
  /* Each value carries its own explanation (tooltip on hover or keyboard focus) instead of a legend above the cards. */
  TH.signalDots = function (c) {
    const v = [num(c.rate) + '★', c.verify + '%', c.done + '%'];
    const tip = [
      SIG[0][0] + ': ' + num(c.rate) + '/5 từ ' + c.ratings + ' đánh giá',
      SIG[1][0] + ': ' + c.verify + '% thông tin đã xác minh (danh tính, liên hệ, bằng cấp)',
      SIG[2][0] + ': ' + c.done + '% đơn hoàn thành' + (c.orders ? ' trên ' + c.orders + ' đơn' : '')
    ];
    return '<div class="tc-dots">' + v.map(function (x, i) {
      return '<span class="tc-tip" tabindex="0" data-tip="' + esc(tip[i]) + '" aria-label="' + esc(tip[i]) + '"><i style="background:' + SIG[i][1] + '"></i>' + x + '</span>';
    }).join('') + '</div>';
  };

  /* Green "đang hoạt động" dot placed after a candidate's name (nothing when inactive). */
  TH.onlineDot = function (c) { return c.active ? '<span class="tc-online" title="Đang hoạt động" aria-label="Đang hoạt động"></span>' : ''; };

  /* Candidate card: trust ring around the avatar ("Đã xác minh" under it at 100%), name + active dot, role, 2-line intro,
     meta, skills, the three signal dots (explained on hover) and the actions. Owner asked to keep the ring and dots (2026-12-04).
     o: { display (name shown), lock, ring, foot (html under the dots), actions (html) } */
  TH.playerCard = function (c, o) {
    const opt = o || {};
    const meta = [c.city, c.level, c.years ? c.years + ' năm' : ''].filter(Boolean);
    return '<article class="tc-card tc-player">' +
      '<div class="tc-vis">' + TH.trustRing(c, opt.ring || 'md', { verifiedTag: true }) + '</div>' +
      '<div class="tc-body"><div class="tc-name"><b>' + esc(opt.display || c.name) + '</b>' + TH.onlineDot(c) +
        (opt.lock ? '<span class="tc-lock" title="Ẩn họ tên đầy đủ, số điện thoại, email, CV">' + I('lock', 13) + '</span>' : '') + '</div>' +
        '<div class="tc-role">' + esc(c.role) + '</div>' +
        (c.bio ? '<p class="tc-bio" title="' + esc(c.bio) + '">' + esc(c.bio) + '</p>' : '') +
        (meta.length ? '<div class="tc-meta">' + meta.map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') + '</div>' : '') +
        (c.skills ? TH.tags(c.skills.slice(0, 2)) : '') + TH.signalDots(c) + (opt.foot || '') + '</div>' +
      (opt.actions ? '<div class="tc-actions">' + opt.actions + '</div>' : '') + '</article>';
  };

  /* Job card (Stitch layout): logo, title (the link to the job, stretched over the card), company, save button,
     salary, chips (kind · working time · level; expert and C-level stand out), 2-line summary, field · place and "Ứng tuyển".
     o: { href (open on another page) } — otherwise data-job opens the job modal. Applicant counts are never shown. */
  TH.jobCard = function (j, o) {
    const opt = o || {};
    const go = opt.href ? 'target="_blank" rel="noopener" href="' + opt.href + '"' : 'type="button" data-job="' + j.id + '"';
    const el = opt.href ? 'a' : 'button';
    const strong = j.tier === 'Chuyên gia' || j.tier === 'C-level';
    return '<article class="tc-card tc-job">' +
      '<header class="tc-job-h">' + TH.brandLogo(j.company, 'lg') +
        '<span class="grow"><' + el + ' class="tc-job-t" ' + go + '>' + esc(j.title) + '</' + el + '><span class="d">' + esc(j.company) + '</span></span>' +
        '<button type="button" class="tc-save" data-toast="Đã lưu việc" aria-label="Lưu tin">' + I('bookmark', 16) + '</button></header>' +
      '<span class="tc-job-s">' + esc(j.salary) + '</span>' +
      (j.kind ? '<span class="tc-job-k"><span title="Loại công việc">' + esc(j.kind) + '</span><span title="Thời gian làm việc">' + esc(j.hours) + '</span>' +
        '<span title="Trình độ"' + (strong ? ' class="is-strong"' : '') + '>' + esc(j.tier) + '</span></span>' : '') +
      (j.summary ? '<p class="tc-job-sum">' + esc(j.summary) + '</p>' : '') +
      '<footer class="tc-job-f"><span class="tc-job-m">' + esc(j.dept) + ' · ' + esc(j.location) + '</span>' +
        '<' + el + ' class="btn btn-sm btn-soft tc-job-go" ' + go + ' tabindex="-1">Ứng tuyển</' + el + '></footer></article>';
  };
})();
