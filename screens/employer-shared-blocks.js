/* Employer blocks shared by e-post and e-search: paid "top" candidates (compact rows with a small trust ring,
   same signals as the candidate card: verified badge, active dot, one-line intro, values explained on hover),
   and the footer ticker of candidates who just closed an order. Uses TH.photo from public-visual-helpers.js. */
(function () {
  const TH = window.TH, I = TH.icon, esc = TH.esc;
  const INVITE = 'Đã gửi lời mời. Họ tên và liên hệ hiện khi ứng viên đồng ý.';


  /* Compact card for paid "top" candidates. */
  TH.boostCard = function (c) {
    return '<button class="mk-boost" data-toast="' + INVITE + '"><span class="mk-boost-h">' + TH.trustRing(c, 'sm', { verifiedTag: true }) +
      '<span class="grow"><span class="t">' + esc(TH.maskName(c.name)) + TH.onlineDot(c) + '</span><span class="d">' + esc(c.role) + ' · ' + c.city + '</span></span></span>' +
      (c.bio ? '<span class="mk-boost-bio">' + esc(c.bio) + '</span>' : '') + TH.signalDots(c) + '</button>';
  };
  TH.boostedCandidates = function () {
    return TH.data.marketCandidates.filter(function (c) { return c.boosted; }).sort(function (a, b) { return TH.trustScore(b) - TH.trustScore(a); });
  };

  /* Footer ticker; items are doubled so the CSS loop has no gap. */
  TH.orderTicker = function () {
    const items = TH.data.closedOrders.map(function (o) {
      return '<span class="mk-tick-i"><b>' + esc(o[0]) + '</b> vừa chốt đơn <b>' + esc(o[1]) + '</b> với ' + esc(o[2]) + '<span class="muted"> · ' + o[3] + ' trước</span></span>';
    }).join('');
    return '<div class="mk-ticker" aria-label="Ứng viên vừa chốt đơn"><span class="mk-ticker-h"><span class="mk-live"></span>Vừa chốt đơn</span>' +
      '<div class="mk-ticker-vp"><div class="mk-ticker-track">' + items + '<span aria-hidden="true" class="mk-dup">' + items + '</span></div></div></div>';
  };
})();
