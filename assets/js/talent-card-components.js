/* Shared card components used on every page (home, employer, candidate) so they look the same everywhere:
   - TH.trustRing(person, size): 3-arc ring around the avatar, one arc per trust signal
     (one green family: deep = employer rating, brand green = verification %, light = order completion %), score pill below.
   - TH.playerCard(person, opts): candidate card (ring, name, role, meta, tags, signal dots, actions).
   - TH.jobCard(job, opts): job card in the same card shell (logo, title, salary, 2-line summary, meta, optional stat).
   person needs: name, role, rate (/5), ratings, verify (%), done (%); optional city, level, years, skills.
   Styles: assets/css/talent-card-components.css. Needs TH.photo / TH.brandLogo from public-visual-helpers.js. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const SIG = [['Đánh giá NTD', '#0B6B38'], ['Xác thực', '#00B14F'], ['Hoàn thành đơn', '#8BDDB0']];
  const R = 46, C = 2 * Math.PI * R, GAP = 7, SEG = C / 3 - GAP;
  const num = function (n) { return n.toFixed(1).replace('.', ','); };
  TH.SIGNALS = SIG;

  /* Trust score 0–100: plain average of the three signals. */
  TH.trustScore = function (c) { return Math.round((c.rate / 5 * 100 + c.verify + c.done) / 3); };

  /* size: 'sm' (56) | 'md' (96) | 'lg' (116, default) | 'xl' (168) */
  TH.trustRing = function (c, size) {
    const arcs = [c.rate / 5 * 100, c.verify, c.done].map(function (p, i) {
      const rot = 'rotate(' + (-90 + i * 120 + (GAP / C) * 180) + ' 50 50)';
      return '<circle class="tc-ring-track" cx="50" cy="50" r="' + R + '" stroke-dasharray="' + SEG.toFixed(1) + ' ' + C.toFixed(1) + '" transform="' + rot + '"/>' +
        '<circle class="tc-ring-fill" cx="50" cy="50" r="' + R + '" style="stroke:' + SIG[i][1] + '" stroke-dasharray="' + (SEG * p / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="' + rot + '"/>';
    }).join('');
    const s = TH.trustScore(c);
    return '<span class="tc-ring tc-ring-' + (size || 'lg') + '" title="Điểm uy tín ' + s + ' = trung bình của đánh giá NTD, mức xác thực, tỉ lệ hoàn thành đơn">' +
      '<svg viewBox="0 0 100 100" aria-hidden="true">' + arcs + '</svg>' + TH.photo(c.name, 'lg') +
      '<span class="tc-ring-s' + (s >= 90 ? ' is-high' : '') + '"><b>' + s + '</b><span>uy tín</span></span></span>';
  };

  /* Three labelled bars, same colours as the ring. */
  TH.trustBreakdown = function (c) {
    const rows = [[num(c.rate) + '/5 · ' + c.ratings, c.rate / 5 * 100], [c.verify + '%', c.verify], [c.done + '%' + (c.orders ? ' · ' + c.orders + ' đơn' : ''), c.done]];
    return '<div class="tc-break">' + rows.map(function (r, i) {
      return '<div class="tc-break-r"><span class="k">' + SIG[i][0] + '</span><span class="tc-bar"><span style="width:' + r[1] + '%;background:' + SIG[i][1] + '"></span></span><span class="v">' + r[0] + '</span></div>';
    }).join('') + '</div>';
  };
  TH.signalDots = function (c) {
    const v = [num(c.rate) + '★', c.verify + '%', c.done + '%'];
    return '<div class="tc-dots">' + v.map(function (x, i) { return '<span title="' + SIG[i][0] + '"><i style="background:' + SIG[i][1] + '"></i>' + x + '</span>'; }).join('') + '</div>';
  };
  TH.trustLegend = function () {
    return '<div class="tc-legend">' + SIG.map(function (s) { return '<span><i style="background:' + s[1] + '"></i>' + s[0] + '</span>'; }).join('') + '</div>';
  };

  /* o: { display (name shown), lock, ring, foot (html under the dots), actions (html) } */
  TH.playerCard = function (c, o) {
    const opt = o || {};
    const meta = [c.city, c.level, c.years ? c.years + ' năm' : ''].filter(Boolean);
    return '<article class="tc-card tc-player">' +
      '<div class="tc-vis">' + TH.trustRing(c, opt.ring || 'lg') + '</div>' +
      '<div class="tc-body"><div class="tc-name"><b>' + esc(opt.display || c.name) + '</b>' + (opt.lock ? '<span class="tc-lock" title="Ẩn họ tên đầy đủ, số điện thoại, email, CV">' + I('lock', 13) + '</span>' : '') + '</div>' +
        '<div class="tc-role">' + esc(c.role) + '</div>' +
        (meta.length ? '<div class="tc-meta">' + meta.map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') + '</div>' : '') +
        (c.skills ? TH.tags(c.skills.slice(0, 2)) : '') + TH.signalDots(c) + (opt.foot || '') + '</div>' +
      (opt.actions ? '<div class="tc-actions">' + opt.actions + '</div>' : '') + '</article>';
  };

  /* o: { stat (html, bottom-right), href (link to another page) } — otherwise data-job opens the job modal. */
  TH.jobCard = function (j, o) {
    const opt = o || {};
    const open = opt.href ? '<a class="tc-card tc-job' : '<button class="tc-card tc-job';
    const attrs = opt.href ? '" target="_blank" rel="noopener" href="' + opt.href + '">' : '" data-job="' + j.id + '">';
    return open + attrs +
      '<span class="tc-job-h">' + TH.brandLogo(j.company, 'lg') + '<span class="grow"><span class="t">' + esc(j.title) + '</span><span class="d">' + esc(j.company) + '</span></span>' +
        '</span>' +
      '<span class="tc-job-s">' + esc(j.salary) + '</span>' +
      (j.summary ? '<span class="tc-job-sum">' + esc(j.summary) + '</span>' : '') +
      '<span class="tc-job-f"><span class="tc-meta"><span>' + esc(j.dept) + '</span><span>' + esc(j.location) + '</span><span>' + esc(j.term.split(' · ')[0]) + '</span></span>' +
        (opt.stat ? '<span class="tc-job-stat">' + opt.stat + '</span>' : '') + '</span>' + (opt.href ? '</a>' : '</button>');
  };
})();
