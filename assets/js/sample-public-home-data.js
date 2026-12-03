/* Public home + company career site sample data (fictional). Job ids refer to TH.data.jobs.
   featured: paid placements ("Tin đăng nổi bật", sold to employers).
   mostApplied: [jobId, real application count] — ranked by the real count, never paid.
   industries / topRated: candidates with the 3 trust signals (rating, verification %, completion %).
   Candidates appear only if their profile is public. */
(function () {
  const TH = (window.TH = window.TH || {});
  TH.data = TH.data || {};

  TH.data.companies = [
    { id: 'minh-phat', name: 'Minh Phát Retail', industry: 'Bán lẻ', size: '500–1.000 nhân sự', hq: 'Cầu Giấy, Hà Nội', web: 'minhphat.vn', open: 24, followers: 3480, hires: 186,
      about: 'Chuỗi 120 cửa hàng tiện lợi tại miền Bắc. Mỗi mùa cao điểm cần thêm nhân sự CSKH, kho vận và thiết kế ấn phẩm theo đợt.',
      perks: ['Ưu tiên gọi lại cho mùa sau', 'Đào tạo có lương', 'Phụ cấp ăn ca', 'Xác nhận kinh nghiệm'] },
    { id: 'techpro', name: 'TechPro Distribution', industry: 'Phân phối thiết bị', size: '200–500 nhân sự', hq: 'Quận 7, TP.HCM', web: 'techpro.com.vn', open: 17, followers: 1920, hires: 94,
      about: 'Nhà phân phối thiết bị văn phòng cho hơn 600 đại lý phía Nam. Tuyển sales và CSKH theo hợp đồng mùa cao điểm.',
      perks: ['Hoa hồng theo doanh số', 'Có thể gia hạn hợp đồng', 'Phụ cấp ca đêm'] },
    { id: 'lotus-spa', name: 'Lotus Spa Chain', industry: 'Làm đẹp & spa', size: '18 chi nhánh', hq: 'Quận 1, TP.HCM', web: 'lotusspa.vn', open: 12, followers: 2150, hires: 61,
      about: 'Chuỗi 18 spa tại TP.HCM và Hà Nội. Thuê freelancer dữ liệu, thiết kế và nhân sự thay thế nghỉ thai sản.',
      perks: ['Làm từ xa 2 ngày/tuần', 'Liệu trình spa miễn phí', 'Giờ làm linh hoạt'] },
    { id: 'edunext', name: 'EduNext', industry: 'Giáo dục', size: '100–200 nhân sự', hq: 'Thanh Xuân, Hà Nội', web: 'edunext.edu.vn', open: 11, followers: 860, hires: 140,
      about: 'Trung tâm tiếng Anh trực tuyến cho học sinh. Tuyển telesales từ xa theo ca và freelancer làm landing page.',
      perks: ['Tự chọn ca', 'Đào tạo online', 'Thưởng theo kết quả'] },
    { id: 'an-khang', name: 'An Khang Land', industry: 'Bất động sản', size: '200–500 nhân sự', hq: 'Đống Đa, Hà Nội', web: 'ankhangland.vn', open: 9, followers: 640, hires: 37,
      about: 'Chủ đầu tư dự án nghỉ dưỡng. Thuê nhân sự văn phòng theo đợt và freelancer viết nội dung SEO.',
      perks: ['Trả lương theo tuần', 'Phụ cấp gửi xe'] },
    { id: 'finnova', name: 'FinNova', industry: 'Công nghệ tài chính', size: '50–100 nhân sự', hq: 'Làm từ xa', web: 'finnova.io', open: 8, followers: 1310, hires: 22,
      about: 'Cổng thanh toán cho doanh nghiệp vừa và nhỏ. Thuê kỹ sư theo hợp đồng dự án, làm từ xa hoàn toàn.',
      perks: ['Làm từ xa hoàn toàn', 'Cấp thiết bị', 'Gia hạn theo mốc'] },
    { id: 'hoa-binh', name: 'Hoà Bình Packaging', industry: 'Sản xuất bao bì', size: '1.000+ nhân sự', hq: 'Bắc Ninh', web: 'hoabinhpack.vn', open: 6, followers: 410, hires: 48,
      about: 'Nhà máy bao bì xuất khẩu. Tuyển kế toán và nhân sự văn phòng thay thế nghỉ thai sản.',
      perks: ['Xe đưa đón từ Hà Nội', 'Ăn trưa tại công ty'] }
  ];

  function p(name, role, rate, ratings, verify, done, orders) { return { name: name, role: role, rate: rate, ratings: ratings, verify: verify, done: done, orders: orders }; }

  TH.data.home = {
    featured: ['jb-ops', 'jb-fe', 'jb-mkt', 'jb-sales', 'jb-lead', 'jb-acc'],
    mostApplied: [['jb-wh', 412], ['jb-cs', 318], ['jb-tele', 264], ['jb-admin', 197], ['jb-design', 153], ['jb-data', 121]],
    /* Public profiles only. p(name, role, rate, ratings, verify %, done %, orders) → person for TH.playerCard. */
    industries: [
      { name: 'Bán lẻ', more: 86, people: [p('Nguyễn Hoàng Long', 'Chuỗi cung ứng', 4.9, 38, 100, 100, 11), p('Lê Quang Vinh', 'BI & Data', 4.7, 14, 67, 95, 14), p('Trần Thị Hạnh', 'CSKH', 4.8, 14, 67, 100, 9), p('Phan Văn Đạt', 'Vận hành kho', 4.6, 7, 33, 86, 7), p('Hồ Ngọc Mai', 'UI/UX', 4.9, 37, 67, 97, 37)] },
      { name: 'Tài chính', more: 54, people: [p('Phạm Thu Trang', 'Fractional CFO', 4.8, 9, 100, 100, 9), p('Cao Minh Đức', 'Kế toán trưởng', 4.7, 6, 67, 100, 6), p('Đinh Thị Lan', 'Kế toán tổng hợp', 4.6, 5, 33, 100, 5), p('Võ Thanh Tùng', 'Phân tích tài chính', 4.5, 8, 67, 88, 8)] },
      { name: 'Công nghệ', more: 112, people: [p('Vũ Đức Anh', 'ERP / SAP', 4.5, 8, 33, 90, 8), p('Bùi Tuấn Kiệt', 'Full-stack', 4.8, 52, 100, 94, 52), p('Lâm Quốc Huy', 'Mobile', 4.7, 21, 67, 95, 21), p('Mạc Thu Hà', 'QA', 4.6, 18, 67, 94, 18), p('Tạ Văn Nam', 'DevOps', 4.7, 15, 33, 93, 15)] },
      { name: 'Marketing', more: 73, people: [p('Đỗ Minh Châu', 'Growth', 4.6, 9, 100, 90, 7), p('Lý Thanh Hương', 'Content & SEO', 4.7, 118, 67, 99, 120), p('Ngô Gia Bảo', 'Video', 4.6, 61, 33, 92, 64), p('Kiều Anh Thư', 'Performance', 4.8, 26, 100, 96, 26)] },
      { name: 'Nhân sự', more: 41, people: [p('Trịnh Bảo Ngọc', 'C&B, OD', 4.8, 64, 100, 100, 16), p('Hà Minh Tâm', 'Tuyển dụng', 4.6, 12, 67, 92, 12), p('Lưu Thị Yến', 'Hành chính', 4.7, 10, 33, 100, 10)] }
    ],
    /* Ranked by the real number of employer ratings (ratings), never paid. */
    topRated: [
      p('Lý Thanh Hương', 'Content & SEO Writer', 4.7, 118, 67, 99, 120),
      p('Trịnh Bảo Ngọc', 'HR Transformation', 4.8, 64, 100, 100, 16),
      p('Ngô Gia Bảo', 'Video Editor', 4.6, 61, 33, 92, 64),
      p('Bùi Tuấn Kiệt', 'Full-stack Developer', 4.8, 52, 100, 94, 52),
      p('Nguyễn Hoàng Long', 'Chuỗi cung ứng', 4.9, 38, 100, 100, 11)
    ]
  };
})();
