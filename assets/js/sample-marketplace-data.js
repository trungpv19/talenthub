/* Marketplace sample data (fictional) for the employer + candidate pages.
   candidates: shown to employers with personal data hidden (masked name, no phone/email/CV file).
     rate: average employer rating /5 · ratings: how many · verify: % of identity/experience/reference checks passed
     done: % of orders completed · orders: orders closed on TopCV Flex · boosted: candidate paid to be pushed to the top (never labelled to others; only the candidate sees it on their own profile).
   Trust score (điểm uy tín) = average of rate/5·100, verify and done — see TH.trustScore in talent-card-components.js.
   searchHistory: seed of this employer's recent searches; the most frequent field/city/level is the trend the list leans to.
   closedOrders: footer ticker "ứng viên vừa chốt đơn" (names already masked).
   bio / active (2-line intro and green "đang hoạt động" dot on the card): taken from TH.data.profiles (home data) when the
   person is there, otherwise written from their role, years and skills below. */
(function () {
  const TH = (window.TH = window.TH || {});
  TH.data = TH.data || {};

  TH.data.fields = ['Marketing', 'Kinh doanh', 'CSKH', 'Công nghệ', 'Tài chính', 'Vận hành', 'Thiết kế', 'Văn phòng'];
  TH.data.cities = ['Hà Nội', 'TP.HCM', 'Đà Nẵng', 'Làm từ xa'];
  TH.data.levels = ['Mới đi làm', 'Junior', 'Middle', 'Senior', 'Trưởng nhóm'];

  TH.data.marketCandidates = [
    { id: 'uv-01', name: 'Kiều Anh Thư', role: 'Performance Marketing', field: 'Marketing', city: 'Hà Nội', level: 'Middle', years: 4, rate: 4.8, ratings: 26, verify: 100, done: 96, orders: 26, skills: ['Meta Ads', 'Google Ads', 'GA4'], boosted: true },
    { id: 'uv-02', name: 'Lý Thanh Hương', role: 'Content & SEO Writer', field: 'Marketing', city: 'TP.HCM', level: 'Junior', years: 3, rate: 4.7, ratings: 118, verify: 67, done: 99, orders: 120, skills: ['SEO', 'Content B2B', 'Copywriting'] },
    { id: 'uv-03', name: 'Đỗ Minh Châu', role: 'Growth Marketing Lead', field: 'Marketing', city: 'Hà Nội', level: 'Senior', years: 12, rate: 4.6, ratings: 9, verify: 100, done: 90, orders: 7, skills: ['Go-to-market', 'CRM', 'Trade marketing'] },
    { id: 'uv-04', name: 'Ngô Gia Bảo', role: 'Video Editor', field: 'Marketing', city: 'Hà Nội', level: 'Middle', years: 5, rate: 4.6, ratings: 61, verify: 33, done: 92, orders: 64, skills: ['Premiere', 'TikTok/Reels', 'Motion'] },
    { id: 'uv-05', name: 'Trần Thị Hạnh', role: 'Nhân viên CSKH', field: 'CSKH', city: 'Hà Nội', level: 'Junior', years: 2, rate: 4.8, ratings: 14, verify: 67, done: 100, orders: 9, skills: ['Tổng đài', 'Chat', 'CRM'], boosted: true },
    { id: 'uv-06', name: 'Bùi Tuấn Kiệt', role: 'Full-stack Developer', field: 'Công nghệ', city: 'Làm từ xa', level: 'Senior', years: 7, rate: 4.8, ratings: 52, verify: 100, done: 94, orders: 52, skills: ['React', 'Node.js', 'PostgreSQL'], boosted: true },
    { id: 'uv-07', name: 'Lâm Quốc Huy', role: 'Mobile Developer', field: 'Công nghệ', city: 'TP.HCM', level: 'Middle', years: 4, rate: 4.7, ratings: 21, verify: 67, done: 95, orders: 21, skills: ['Flutter', 'Kotlin'] },
    { id: 'uv-08', name: 'Phạm Thu Trang', role: 'Kế toán trưởng (thời vụ)', field: 'Tài chính', city: 'Hà Nội', level: 'Senior', years: 16, rate: 4.8, ratings: 9, verify: 100, done: 100, orders: 9, skills: ['Báo cáo thuế', 'MISA', 'IFRS'] },
    { id: 'uv-09', name: 'Phan Văn Đạt', role: 'Nhân viên vận hành kho', field: 'Vận hành', city: 'Hà Nội', level: 'Mới đi làm', years: 1, rate: 4.6, ratings: 7, verify: 33, done: 86, orders: 7, skills: ['Soạn hàng', 'Kiểm kê'] },
    { id: 'uv-10', name: 'Hồ Ngọc Mai', role: 'UI/UX Designer', field: 'Thiết kế', city: 'TP.HCM', level: 'Middle', years: 5, rate: 4.9, ratings: 37, verify: 67, done: 97, orders: 37, skills: ['Figma', 'Design system'], boosted: true },
    { id: 'uv-11', name: 'Võ Thanh Tùng', role: 'Sales B2B', field: 'Kinh doanh', city: 'TP.HCM', level: 'Middle', years: 4, rate: 4.5, ratings: 8, verify: 67, done: 88, orders: 8, skills: ['Đại lý', 'Đàm phán'] },
    { id: 'uv-12', name: 'Lưu Thị Yến', role: 'Hành chính văn phòng', field: 'Văn phòng', city: 'Hà Nội', level: 'Junior', years: 3, rate: 4.7, ratings: 10, verify: 33, done: 100, orders: 10, skills: ['Excel', 'Số hoá hồ sơ'] }
  ];

  /* More candidates for variety (Marketing weighted so a "marketing" search returns a full list).
     r(name, role, field, city, level, years, rate, ratings, verify %, done %, 'skill|skill', boosted?) — orders = ratings. */
  function r(name, role, field, city, level, years, rate, ratings, verify, done, skills, boosted) {
    return { name: name, role: role, field: field, city: city, level: level, years: years, rate: rate, ratings: ratings, verify: verify, done: done, orders: ratings, skills: skills.split('|'), boosted: !!boosted };
  }
  TH.data.marketCandidates = TH.data.marketCandidates.concat([
    r('Nguyễn Thảo Vy', 'Social Media Executive', 'Marketing', 'Hà Nội', 'Junior', 2, 4.7, 19, 67, 95, 'Facebook|TikTok|Canva'),
    r('Trần Minh Khoa', 'Digital Marketing Executive', 'Marketing', 'TP.HCM', 'Middle', 4, 4.6, 33, 67, 91, 'Meta Ads|Google Ads|Landing page'),
    r('Phạm Ngọc Quỳnh', 'Content Creator TikTok', 'Marketing', 'TP.HCM', 'Junior', 2, 4.8, 47, 33, 97, 'TikTok|Kịch bản video|CapCut'),
    r('Đặng Hoàng Nam', 'SEO Specialist', 'Marketing', 'Hà Nội', 'Senior', 7, 4.7, 28, 100, 93, 'SEO|Technical SEO|Ahrefs'),
    r('Hoàng Thị Ngân', 'Trade Marketing Executive', 'Marketing', 'Hà Nội', 'Middle', 5, 4.5, 12, 67, 88, 'Trade marketing|POSM|Khuyến mại'),
    r('Vũ Thị Phương', 'Email & CRM Marketing', 'Marketing', 'Làm từ xa', 'Middle', 4, 4.6, 15, 67, 94, 'Email marketing|CRM|HubSpot'),
    r('Lê Hải Đăng', 'Event Marketing', 'Marketing', 'Đà Nẵng', 'Middle', 6, 4.4, 11, 33, 89, 'Sự kiện|Activation|Booking KOL'),
    r('Bùi Thị Trâm', 'KOL/KOC Coordinator', 'Marketing', 'TP.HCM', 'Junior', 2, 4.6, 22, 33, 92, 'Booking KOL|TikTok|Đàm phán'),
    r('Trương Đức Minh', 'Copywriter', 'Marketing', 'Làm từ xa', 'Middle', 5, 4.8, 64, 67, 98, 'Copywriting|Content B2C|Facebook'),
    r('Đinh Thị Hằng', 'Marketing Analyst', 'Marketing', 'Hà Nội', 'Middle', 4, 4.7, 17, 100, 96, 'GA4|Looker Studio|SQL'),
    r('Mai Quốc Bảo', 'PR Executive', 'Marketing', 'Hà Nội', 'Senior', 8, 4.5, 9, 67, 90, 'PR báo chí|Thông cáo|Xử lý khủng hoảng'),
    r('Tô Thị Nhi', 'E-commerce Marketing', 'Marketing', 'TP.HCM', 'Junior', 3, 4.6, 31, 67, 93, 'Shopee|Lazada|TikTok Shop'),
    r('Châu Gia Huy', 'Livestream Host', 'Marketing', 'TP.HCM', 'Mới đi làm', 1, 4.3, 26, 33, 85, 'Livestream|TikTok Shop|Bán hàng'),
    r('Quách Thị Uyên', 'Brand Executive', 'Marketing', 'Hà Nội', 'Middle', 5, 4.6, 8, 100, 92, 'Brand|Nghiên cứu thị trường|Campaign'),
    r('Dương Minh Tuấn', 'Marketing Manager (fractional)', 'Marketing', 'Làm từ xa', 'Trưởng nhóm', 11, 4.8, 14, 100, 100, 'Kế hoạch marketing|Ngân sách|Quản lý agency', true),
    r('Lạc Thị Diệp', 'Social Media Designer', 'Marketing', 'Đà Nẵng', 'Junior', 2, 4.5, 20, 33, 90, 'Canva|Photoshop|Facebook'),
    r('Nguyễn Văn Hùng', 'Sales B2B thiết bị', 'Kinh doanh', 'Hà Nội', 'Senior', 9, 4.6, 13, 67, 90, 'B2B|Đại lý|CRM'),
    r('Trịnh Thị Loan', 'Telesales', 'Kinh doanh', 'Làm từ xa', 'Junior', 2, 4.5, 44, 33, 91, 'Telesales|CRM|Chốt đơn'),
    r('Phan Gia Khánh', 'Account Manager', 'Kinh doanh', 'TP.HCM', 'Middle', 5, 4.7, 16, 67, 94, 'Key account|Đàm phán|Upsell'),
    r('Hà Thị Hoa', 'Sales bất động sản', 'Kinh doanh', 'TP.HCM', 'Middle', 4, 4.4, 10, 33, 86, 'Bất động sản|Tư vấn|Chốt đơn'),
    r('Lò Văn Sơn', 'Sales thị trường FMCG', 'Kinh doanh', 'Đà Nẵng', 'Junior', 3, 4.5, 9, 33, 89, 'FMCG|Đi tuyến|Trưng bày'),
    r('Kim Thị My', 'Business Development', 'Kinh doanh', 'Hà Nội', 'Senior', 8, 4.8, 12, 100, 96, 'Mở rộng thị trường|Đối tác|Tiếng Anh'),
    r('Vương Thị Thảo', 'CSKH tổng đài', 'CSKH', 'TP.HCM', 'Mới đi làm', 1, 4.6, 18, 33, 98, 'Tổng đài|Chat|Khiếu nại'),
    r('Đoàn Minh Phúc', 'CSKH tiếng Anh', 'CSKH', 'Làm từ xa', 'Junior', 3, 4.7, 23, 67, 96, 'Tiếng Anh|Email|Zendesk'),
    r('Nghiêm Thị Nhung', 'Trưởng ca CSKH', 'CSKH', 'Hà Nội', 'Trưởng nhóm', 7, 4.8, 11, 100, 100, 'Quản lý ca|KPI|Đào tạo'),
    r('Lê Thị Bích', 'CSKH sàn TMĐT', 'CSKH', 'TP.HCM', 'Junior', 2, 4.5, 27, 33, 93, 'Shopee|Chat|Đổi trả'),
    r('Tạ Quang Hiếu', 'IT Helpdesk', 'CSKH', 'Đà Nẵng', 'Junior', 2, 4.6, 14, 67, 95, 'Helpdesk|Windows|Ticket'),
    r('Huỳnh Tấn Phát', 'Backend Developer', 'Công nghệ', 'TP.HCM', 'Senior', 8, 4.7, 19, 100, 95, 'Java|Spring|Microservices'),
    r('Nguyễn Thị Hoài', 'QA Tester', 'Công nghệ', 'Hà Nội', 'Junior', 3, 4.6, 16, 67, 97, 'Manual test|Postman|Jira'),
    r('Phùng Đức Thắng', 'DevOps Engineer', 'Công nghệ', 'Làm từ xa', 'Senior', 9, 4.8, 22, 100, 94, 'AWS|Kubernetes|CI/CD'),
    r('Lý Gia Hân', 'Data Analyst', 'Công nghệ', 'Hà Nội', 'Junior', 2, 4.5, 11, 33, 91, 'SQL|Power BI|Excel'),
    r('Cù Minh Trí', 'Frontend Developer', 'Công nghệ', 'Đà Nẵng', 'Middle', 4, 4.7, 25, 67, 96, 'React|TypeScript|Tailwind'),
    r('Âu Thị Kim', 'WordPress Developer', 'Công nghệ', 'Làm từ xa', 'Middle', 5, 4.6, 38, 33, 92, 'WordPress|PHP|SEO'),
    r('Đàm Thu Giang', 'Kế toán thuế', 'Tài chính', 'Hà Nội', 'Middle', 6, 4.7, 13, 100, 100, 'Báo cáo thuế|MISA|Quyết toán'),
    r('Ông Văn Lộc', 'Kiểm toán nội bộ (dự án)', 'Tài chính', 'TP.HCM', 'Senior', 10, 4.6, 7, 100, 93, 'Kiểm toán|Quy trình|IFRS'),
    r('Lương Thị Vân', 'Kế toán công nợ', 'Tài chính', 'Hà Nội', 'Junior', 2, 4.5, 9, 33, 96, 'Công nợ|Excel|MISA'),
    r('Thân Quốc Việt', 'Phân tích tài chính', 'Tài chính', 'Làm từ xa', 'Middle', 5, 4.6, 6, 67, 90, 'Mô hình tài chính|Excel|Power BI'),
    r('Đỗ Văn Hậu', 'Nhân viên kho', 'Vận hành', 'Hà Nội', 'Mới đi làm', 1, 4.4, 8, 33, 88, 'Soạn hàng|Xe nâng|Kiểm kê'),
    r('Kha Thị Liên', 'Điều phối giao vận', 'Vận hành', 'TP.HCM', 'Middle', 4, 4.6, 12, 67, 94, 'Điều phối|Giao vận|Excel'),
    r('Hồ Văn Thịnh', 'Quản lý cửa hàng (thời vụ)', 'Vận hành', 'Đà Nẵng', 'Middle', 6, 4.7, 10, 67, 97, 'Vận hành cửa hàng|Ca kíp|Tồn kho'),
    r('Mạc Văn Quân', 'Thu mua (dự án)', 'Vận hành', 'Hà Nội', 'Senior', 9, 4.5, 6, 100, 92, 'Thu mua|Nhà cung cấp|Đàm phán'),
    r('Văn Thị Ánh', 'Graphic Designer', 'Thiết kế', 'TP.HCM', 'Middle', 4, 4.8, 41, 67, 98, 'Illustrator|Photoshop|POSM'),
    r('Lục Hoàng Phong', 'Motion Designer', 'Thiết kế', 'Làm từ xa', 'Middle', 5, 4.7, 29, 33, 95, 'After Effects|Motion|Premiere'),
    r('Nông Thị Huyền', 'UI Designer', 'Thiết kế', 'Hà Nội', 'Junior', 2, 4.6, 13, 33, 94, 'Figma|Mobile UI|Prototype'),
    r('Giáp Văn Toàn', '3D Designer', 'Thiết kế', 'TP.HCM', 'Senior', 7, 4.5, 9, 67, 90, 'Blender|3D sản phẩm|Render'),
    r('Triệu Thị Oanh', 'Nhập liệu & số hoá', 'Văn phòng', 'Hà Nội', 'Mới đi làm', 1, 4.6, 15, 33, 100, 'Nhập liệu|Excel|Scan'),
    r('Bạch Thị Trà', 'Trợ lý hành chính', 'Văn phòng', 'TP.HCM', 'Junior', 3, 4.7, 8, 67, 100, 'Hành chính|Lịch họp|Word'),
    r('Sầm Văn Lâm', 'Lễ tân sự kiện', 'Văn phòng', 'Đà Nẵng', 'Mới đi làm', 1, 4.4, 6, 33, 95, 'Lễ tân|Tiếng Anh|Đón khách')
  ].map(function (c, i) { c.id = 'uv-' + (13 + i); return c; }));

  /* Seed search history of the signed-in employer (days = how long ago). Real searches are saved in the browser
     (TH.searchStore in search-history-suggestions.js) and merged on top of this seed. */
  TH.data.searchHistory = [
    { q: 'marketing', field: 'Marketing', city: 'Hà Nội', level: 'Middle', days: 1 },
    { q: 'chạy quảng cáo', field: 'Marketing', city: 'Hà Nội', level: 'Middle', days: 3 },
    { q: 'content', field: 'Marketing', city: 'TP.HCM', level: 'Junior', days: 7 },
    { q: 'kế toán thời vụ', field: 'Tài chính', city: 'Hà Nội', level: 'Senior', days: 14 }
  ];

  TH.data.closedOrders = [
    ['Trần T. H.', 'CSKH ca tối mùa Tết', 'Minh Phát Retail', '2 phút'],
    ['Kiều A. T.', 'chạy quảng cáo Meta 1 tháng', 'Lotus Spa Chain', '9 phút'],
    ['Bùi T. K.', 'tích hợp CRM HubSpot', 'EduNext', '15 phút'],
    ['Phan V. Đ.', 'vận hành kho thời vụ', 'Minh Phát Retail', '22 phút'],
    ['Hồ N. M.', 'thiết kế lại app đặt lịch', 'Lotus Spa Chain', '38 phút'],
    ['Phạm T. T.', 'kế toán quyết toán cuối năm', 'Hoà Bình Packaging', '1 giờ'],
    ['Lý T. H.', '20 bài SEO bất động sản', 'An Khang Land', '1 giờ']
  ];

  /* Signed-in candidate (candidate page): used by c-profile and c-landing. */
  /* Intro + active flag for every marketplace candidate (same text as the home page for people listed there). */
  const AVAIL = ['Nhận việc theo dự án, làm từ xa được.', 'Sẵn sàng nhận việc thời vụ 1–3 tháng.', 'Nhận ca tối và cuối tuần.', 'Ưu tiên hợp đồng theo mốc bàn giao.', 'Có thể bắt đầu ngay trong tuần.'];
  function joinVi(list) { return list.length > 1 ? list.slice(0, -1).join(', ') + ' và ' + list[list.length - 1] : list[0]; }
  TH.data.marketCandidates.forEach(function (c, i) {
    const known = (TH.data.profiles || {})[c.name];
    c.bio = known ? known[0] : c.years + ' năm làm ' + (/[^\x00-\x7F]/.test(c.role.split(' ')[0]) ? c.role.charAt(0).toLowerCase() + c.role.slice(1) : c.role) + '. Thành thạo ' + joinVi(c.skills) + '. ' + AVAIL[i % AVAIL.length];
    c.active = known ? !!known[1] : (i * 7) % 10 < 6;
  });

  TH.data.me = { name: 'Lê Thị Thu', role: 'Marketing Executive', field: 'Marketing', city: 'Hà Nội', level: 'Junior', years: 3, rate: 4.8, ratings: 12, verify: 67, done: 100, orders: 12, active: true };

  TH.data.requirementIdeas = ['Có kinh nghiệm bán lẻ', 'Làm được ca tối', 'Có xe máy', 'Bắt đầu trước 15/12', 'Tiếng Anh giao tiếp', 'Đã xác thực danh tính'];

  TH.verifyLabel = function (pct) {
    return pct >= 100 ? 'Danh tính + kinh nghiệm + tham chiếu' : pct >= 67 ? 'Danh tính + kinh nghiệm' : pct >= 33 ? 'Danh tính' : 'Chưa xác thực';
  };
  /* "Nguyễn Hoàng Long" → "Nguyễn H. L." — full name shows only after the candidate accepts an invite. */
  TH.maskName = function (name) {
    const w = String(name).trim().split(/\s+/);
    return w[0] + ' ' + w.slice(1).map(function (x) { return x[0] + '.'; }).join(' ');
  };
})();
