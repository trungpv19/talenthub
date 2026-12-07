/* Portal definitions: top navigation, identity and pages for each user segment. */
(function () {
  const TH = (window.TH = window.TH || {});
  TH.portalOrder = ['public', 'employer', 'candidate', 'admin'];

  /* Four standalone apps, one portal each. */
  TH.pages = {
    home: { label: 'Trang chủ', file: 'home.html', portals: ['public'] },
    candidate: { label: 'Ứng viên', file: 'candidate.html', portals: ['candidate'] },
    employer: { label: 'Nhà tuyển dụng', file: 'employer.html', portals: ['employer'] },
    admin: { label: 'VHDV', file: 'admin.html', portals: ['admin'] } /* Vận hành dịch vụ */
  };
  TH.pageOf = function (portal) {
    for (const k in TH.pages) if (TH.pages[k].portals.indexOf(portal) !== -1) return k;
    return 'hub';
  };
  /* Absolute link to a screen on its own page. TH.pageLinks (set by index.html) may override page URLs. */
  TH.href = function (screenId) {
    const s = TH.screens[screenId];
    const page = s ? TH.pageOf(s.portal) : 'hub';
    const base = (TH.pageLinks && TH.pageLinks[page]) || (TH.pages[page] ? TH.pages[page].file : 'tong-quan.html');
    return base + '#' + screenId;
  };
  /* Link to a screen (optionally "id/arg") on a named page, without needing that page's screens loaded. */
  TH.pageHref = function (page, screenId) {
    return ((TH.pageLinks && TH.pageLinks[page]) || TH.pages[page].file) + '#' + screenId;
  };

  TH.portals = {
    /* Public site for visitors (not signed in). Nav entries with a 5th field link to another page. */
    public: {
      label: 'Trang chủ', tag: 'Trang chủ', home: 'p-home', guest: true,
      nav: [
        ['p-home', 'Trang chủ', 'home'],
        ['c-jobs', 'Việc làm', 'search', 0, 'candidate'],
        ['e-search', 'Tìm ứng viên', 'users', 0, 'employer']
      ]
    },
    employer: {
      label: 'Nhà tuyển dụng', tag: 'Nhà tuyển dụng', home: 'e-post',
      org: { name: 'Minh Phát Retail', sub: 'Đang có 3 tin' }, user: { name: 'Trần Minh Hà', role: 'HR Manager' },
      nav: [
        ['e-post', 'Đăng tin', 'plus'],
        ['e-search', 'Tìm ứng viên', 'search']
      ]
    },
    candidate: {
      label: 'Ứng viên', tag: 'Ứng viên', home: 'c-profile',
      org: { name: 'Gói Free', sub: 'Hồ sơ hoàn thiện 70%' }, user: { name: 'Lê Thị Thu', role: 'Marketing Executive' },
      nav: [
        ['c-profile', 'Tạo hồ sơ', 'user'],
        ['c-jobs', 'Tìm việc', 'search']
      ]
    },
    admin: {
      label: 'Vận hành dịch vụ (VHDV)', tag: 'Vận hành dịch vụ', home: 'a-queue', search: 'Mã hồ sơ, tên, email…',
      org: { name: 'Đội xác minh', sub: 'Ca sáng · 4 thẩm định viên' }, user: { name: 'Đặng Quốc Huy', role: 'Trưởng nhóm xác minh' },
      nav: [
        ['a-queue', 'Hàng chờ xác minh', 'list', 18],
        ['a-review', 'Thẩm định hồ sơ', 'shield-check']
      ]
    }
  };
})();
