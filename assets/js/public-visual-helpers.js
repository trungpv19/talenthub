/* Visual helpers for the public pages: illustrated avatars, coloured company logos, star bars and the follow toggle. Avatars are pre-generated SVGs (tools/generate-candidate-avatar-svgs.mjs). */
(function () {
  const TH = window.TH;

  /* Same slug rule as the generator: strip Vietnamese diacritics, kebab-case. */
  TH.avatarSlug = function (name) {
    return String(name).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  };

  /* Photos and logos come from the team's Stitch projects (2026-12-04): every candidate has a photo in assets/img/photos/
     (the illustrated SVG in assets/img/avatars/ is only a fallback if a photo fails to load). Logos: assets/img/logos/. */
  const LOGOS = ['minh-phat-retail', 'finnova', 'lotus-spa-chain', 'edunext', 'techpro-distribution', 'an-khang-land', 'hoa-binh-packaging',
    'sen-vang-f-b', 'bep-nha-organic', 'vietlink-travel', 'goship-logistics']; /* every company in the sample data */

  /* Avatar: Stitch photo when there is one, otherwise the illustrated SVG; keeps the verification ring + corner mark of TH.avatar. */
  TH.photo = function (name, size, level) {
    const v = TH.VERIFY[level], big = size === 'lg' || size === 'xl';
    const slug = TH.avatarSlug(name);
    return '<span class="avatar avatar-' + (size || 'md') + ' ph-photo' + (v ? ' has-v ' + v.cls : '') + '">' +
      '<img src="assets/img/photos/' + slug + '.webp" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'assets/img/avatars/' + slug + '.svg\'">' +
      (v && big ? '<span class="av-v">' + TH.icon(v.icon, size === 'xl' ? 14 : 12) + '</span>' : '') + '</span>';
  };

  function hue(name) {
    let h = 0;
    for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h % 360;
  }
  TH.brandHue = hue;
  /* Company logo tile tinted by a hue derived from the name (stable per company). */
  /* Candidates have photos; signed-in employer / staff accounts (not in the candidate data) keep their initials. */
  TH.HAS_PHOTO = function (name) {
    const d = TH.data || {}, n = String(name);
    return !!((d.me && d.me.name === n) || (d.marketCandidates || []).some(function (c) { return c.name === n; }) || (d.profiles && d.profiles[n]));
  };
  /* Signed-in user in the header / profile switcher: photo when there is one, initials otherwise. */
  TH.userAvatar = function (name, size, level) {
    return TH.HAS_PHOTO(name) ? TH.photo(name, size) : TH.avatar(name, size, level);
  };

  TH.brandLogo = function (name, size) {
    const slug = TH.avatarSlug(name);
    if (LOGOS.indexOf(slug) !== -1) return '<span class="org org-' + (size || 'md') + ' ph-brand has-img" aria-hidden="true"><img src="assets/img/logos/' + slug + '.webp" alt="" loading="lazy"></span>';
    return TH.orgLogo(name, size).replace('class="org', 'style="--h:' + hue(name) + '" class="ph-brand org');
  };

  /* Five-star bar filled to the rating, plus the number. */
  TH.starBar = function (rating) {
    return '<span class="ph-starbar" style="--p:' + (rating / 5 * 100).toFixed(0) + '%" aria-label="' + rating + ' trên 5 sao">★★★★★</span>' +
      '<b class="num">' + rating.toFixed(1).replace('.', ',') + '</b>';
  };

  /* Follow toggle (data-chip adds .is-on); label swaps in CSS. */
  TH.followBtn = function (size) {
    return '<button class="btn ' + (size || 'btn-sm') + ' ph-follow" data-chip><span class="off">+ Theo dõi</span><span class="on">Đang theo dõi</span></button>';
  };
})();
