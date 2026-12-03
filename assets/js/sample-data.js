/* Sample data for the prototype. All people, companies and numbers are fictional examples. */
(function () {
  const TH = (window.TH = window.TH || {});
  TH.data = {
    employer: { company: 'Công ty CP Minh Phát Retail', short: 'Minh Phát Retail', industry: 'Bán lẻ', size: '500–1.000 nhân sự', plan: 'Freelance Pro', unlocksLeft: 7, unlocksTotal: 10, renewAt: '31/12/2026' },

    experts: [
      { id: 'ex-long', name: 'Nguyễn Hoàng Long', headline: 'Ex-Head of Supply Chain · Bán lẻ chuỗi', jobFamily: 'Chuỗi cung ứng & Logistics', industry: 'Bán lẻ / FMCG', years: 14, rate: 3500000, availableFrom: '05/01/2027', load: '2–3 ngày/tuần', location: 'Hà Nội · Kết hợp', verify: 3, match: 94, rating: 4.9, projects: 11, references: 3, response: '< 4 giờ',
        formats: ['Theo dự án', '3–6 tháng', 'Theo ngày'], skills: ['Tối ưu tồn kho', 'S&OP', 'Thiết kế mạng lưới kho', 'WMS', 'Đàm phán 3PL'],
        highlights: ['Giảm 18% tồn kho bình quân cho chuỗi 120 cửa hàng trong 9 tháng', 'Dẫn dắt chuyển đổi WMS cho 3 kho tổng, 0 ngày gián đoạn'],
        roles: [{ title: 'Head of Supply Chain', org: 'Chuỗi bán lẻ nội địa top 10', period: '2019–2025' }, { title: 'Logistics Manager', org: 'Tập đoàn FMCG đa quốc gia', period: '2013–2019' }] },
      { id: 'ex-trang', name: 'Phạm Thu Trang', headline: 'Fractional CFO · Sản xuất & gọi vốn', jobFamily: 'Tài chính – Kế toán', industry: 'Sản xuất', years: 16, rate: 4000000, availableFrom: '15/12/2026', load: '2 ngày/tuần', location: 'TP.HCM · Từ xa', verify: 3, match: 89, rating: 4.8, projects: 9, references: 2, response: '< 1 ngày',
        formats: ['3–6 tháng', 'Theo tháng'], skills: ['Mô hình tài chính', 'Gọi vốn', 'Kiểm soát dòng tiền', 'IFRS', 'Due diligence'],
        highlights: ['Chuẩn bị hồ sơ gọi vốn Series A thành công cho 2 doanh nghiệp sản xuất', 'Rút ngắn chu kỳ đóng sổ từ 12 xuống 5 ngày'],
        roles: [{ title: 'CFO', org: 'Doanh nghiệp sản xuất xuất khẩu', period: '2018–2024' }, { title: 'Senior Manager', org: 'Big4 – Tư vấn giao dịch', period: '2010–2018' }] },
      { id: 'ex-vinh', name: 'Lê Quang Vinh', headline: 'BI & Data Lead · Bán lẻ đa kênh', jobFamily: 'Dữ liệu & Phân tích', industry: 'Bán lẻ / TMĐT', years: 11, rate: 2800000, availableFrom: 'Ngay', load: '5 ngày/tuần · 3 tháng', location: 'Hà Nội · Tại văn phòng', verify: 2, match: 86, rating: 4.7, projects: 14, references: 2, response: '< 2 giờ',
        formats: ['Theo dự án', '3–6 tháng', 'Theo giờ'], skills: ['Power BI', 'dbt', 'Demand forecasting', 'SQL', 'Data governance'],
        highlights: ['Xây hệ thống dashboard doanh thu đa kênh cho 300+ người dùng nội bộ', 'Mô hình dự báo nhu cầu giảm 11% hết hàng'],
        roles: [{ title: 'Head of BI', org: 'Sàn TMĐT nội địa', period: '2020–2025' }, { title: 'Data Analyst Lead', org: 'Chuỗi điện máy', period: '2015–2020' }] },
      { id: 'ex-chau', name: 'Đỗ Minh Châu', headline: 'Growth Marketing Director · FMCG', jobFamily: 'Marketing', industry: 'FMCG', years: 12, rate: 3200000, availableFrom: '01/02/2027', load: '1–2 ngày/tuần', location: 'TP.HCM · Từ xa', verify: 2, match: 81, rating: 4.6, projects: 7, references: 1, response: '< 1 ngày',
        formats: ['Theo dự án', 'Theo ngày'], skills: ['Go-to-market', 'Trade marketing', 'CRM / Loyalty', 'Performance'],
        highlights: ['Ra mắt 4 dòng sản phẩm mới, 2 dòng đạt top 3 thị phần kênh MT'],
        roles: [{ title: 'Marketing Director', org: 'Công ty FMCG nội địa', period: '2019–2025' }] },
      { id: 'ex-anh', name: 'Vũ Đức Anh', headline: 'ERP Implementation Lead · SAP S/4HANA', jobFamily: 'CNTT / ERP', industry: 'Sản xuất', years: 13, rate: 3000000, availableFrom: '10/01/2027', load: '5 ngày/tuần · 6 tháng', location: 'Bắc Ninh · Tại văn phòng', verify: 1, match: 78, rating: 4.5, projects: 8, references: 0, response: '< 1 ngày',
        formats: ['3–6 tháng', 'Theo dự án'], skills: ['SAP MM/PP', 'Quản trị dự án', 'Change management'],
        highlights: ['Go-live SAP cho 2 nhà máy, 1.200 người dùng'],
        roles: [{ title: 'ERP Program Manager', org: 'Tập đoàn sản xuất linh kiện', period: '2017–2025' }] },
      { id: 'ex-ngoc', name: 'Trịnh Bảo Ngọc', headline: 'HR Transformation Consultant · C&B, OD', jobFamily: 'Nhân sự', industry: 'Đa ngành', years: 15, rate: 2600000, availableFrom: '20/12/2026', load: '2 ngày/tuần', location: 'Hà Nội · Kết hợp', verify: 3, match: 74, rating: 4.8, projects: 16, references: 3, response: '< 4 giờ',
        formats: ['Theo dự án', 'Theo ngày', '3–6 tháng'], skills: ['Khung năng lực', 'Thang lương 3P', 'OKR', 'Tái cấu trúc tổ chức'],
        highlights: ['Xây thang lương 3P cho doanh nghiệp 2.000 nhân sự'],
        roles: [{ title: 'HR Director', org: 'Tập đoàn bán lẻ', period: '2016–2023' }] }
    ],

    freelancers: [
      { id: 'fl-mai', name: 'Hồ Ngọc Mai', headline: 'UI/UX Designer · App & SaaS', category: 'Thiết kế', rate: 450000, unit: 'giờ', rating: 4.9, jobs: 37, onTime: 97, skills: ['Figma', 'Design system', 'Mobile app', 'Usability test'] },
      { id: 'fl-kiet', name: 'Bùi Tuấn Kiệt', headline: 'Full-stack Developer · React / Node', category: 'Lập trình', rate: 550000, unit: 'giờ', rating: 4.8, jobs: 52, onTime: 94, skills: ['React', 'Node.js', 'PostgreSQL', 'Tích hợp CRM'] },
      { id: 'fl-huong', name: 'Lý Thanh Hương', headline: 'Content & SEO Writer · B2B', category: 'Nội dung', rate: 200000, unit: 'giờ', rating: 4.7, jobs: 120, onTime: 99, skills: ['SEO on-page', 'Content B2B', 'Bất động sản', 'Tài chính'] },
      { id: 'fl-bao', name: 'Ngô Gia Bảo', headline: 'Video Editor · Motion graphic', category: 'Video', rate: 300000, unit: 'giờ', rating: 4.6, jobs: 64, onTime: 92, skills: ['Premiere', 'After Effects', 'TikTok/Reels'] }
    ],

    projects: [
      { id: 'pj-scm', title: 'Tái cấu trúc mạng lưới 3 kho miền Bắc', company: 'Minh Phát Retail', type: 'expert', duration: '4 tháng', load: '2–3 ngày/tuần', mode: 'Kết hợp · Hà Nội', budget: [130e6, 170e6], minVerify: 3, jobFamily: 'Chuỗi cung ứng & Logistics', posted: '2 ngày trước', proposals: 6, status: 'Đã có đề cử' },
      { id: 'pj-cfo', title: 'Fractional CFO chuẩn bị gọi vốn Series A', company: 'Công ty sản xuất bao bì (ẩn tên)', type: 'expert', duration: '6 tháng', load: '2 ngày/tuần', mode: 'Từ xa', budget: [400e6, 480e6], minVerify: 3, jobFamily: 'Tài chính – Kế toán', posted: '5 giờ trước', proposals: 3, status: 'Đang ghép' },
      { id: 'pj-bi', title: 'Xây dashboard BI doanh thu đa kênh', company: 'Minh Phát Retail', type: 'expert', duration: '10 tuần', load: '5 ngày/tuần', mode: 'Tại văn phòng · Hà Nội', budget: [150e6, 190e6], minVerify: 2, jobFamily: 'Dữ liệu & Phân tích', posted: '1 ngày trước', proposals: 9, status: 'Phỏng vấn' },
      { id: 'pj-app', title: 'Thiết kế lại app đặt lịch spa (12 màn)', company: 'Lotus Spa Chain', type: 'freelance', duration: '6 tuần', load: 'Linh hoạt', mode: 'Từ xa', rate: [350e3, 450e3], hours: '≈ 100 giờ', jobFamily: 'Thiết kế', posted: '3 giờ trước', proposals: 14, status: 'Đang nhận đề xuất' },
      { id: 'pj-seo', title: '20 bài SEO chủ đề bất động sản nghỉ dưỡng', company: 'An Khang Land', type: 'freelance', duration: '4 tuần', load: 'Linh hoạt', mode: 'Từ xa', rate: [150e3, 200e3], hours: '≈ 80 giờ', jobFamily: 'Nội dung', posted: '1 ngày trước', proposals: 22, status: 'Đang nhận đề xuất' },
      { id: 'pj-crm', title: 'Landing page + tích hợp CRM HubSpot', company: 'EduNext', type: 'freelance', duration: '3 tuần', load: 'Linh hoạt', mode: 'Từ xa', rate: [400e3, 500e3], hours: '≈ 55 giờ', jobFamily: 'Lập trình', posted: '6 giờ trước', proposals: 8, status: 'Đang nhận đề xuất' }
    ]
  };
})();
