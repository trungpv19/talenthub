/* Job board sample data (fictional). Only fixed-term work (≤ 6 months, has an end date) or hourly freelance.
   form: 'Ngắn hạn' | 'Theo giờ'; dur: duration bucket; min/max: estimated million VND per month (for filter/sort);
   deadline: application deadline; slots: number of hires. */
(function () {
  const TH = (window.TH = window.TH || {});
  TH.data = TH.data || {};
  TH.data.jobs = [
    { id: 'jb-cs', title: 'Nhân viên CSKH ca tối mùa Tết', company: 'Minh Phát Retail', dept: 'CSKH', level: 'Mới đi làm', work: 'Tại văn phòng', form: 'Ngắn hạn', dur: '1–3 tháng', term: '2 tháng · 15/12 – 15/02', shift: '18:00–22:00', salary: '30.000–35.000 ₫/giờ', min: 5, max: 7, location: 'Cầu Giấy, Hà Nội', city: 'hn', days: 0, quick: true, deadline: '10/12/2026', slots: 12,
      summary: 'Trả lời khách hàng qua hotline và chat cho chuỗi 120 cửa hàng trong mùa cao điểm Tết. Ca tối cố định, kết thúc 15/02.',
      resp: ['Tiếp nhận cuộc gọi và tin nhắn của khách trong ca 18:00–22:00', 'Ghi nhận khiếu nại lên hệ thống và chuyển đúng bộ phận', 'Gọi lại khách đã đặt hàng để xác nhận đơn'],
      reqs: ['Giọng nói rõ ràng, không nói ngọng', 'Làm tối thiểu 4 ca/tuần đến hết hợp đồng', 'Dùng được máy tính cơ bản'],
      perks: ['Đào tạo 3 buổi có lương', 'Phụ cấp gửi xe và ăn tối', 'Ưu tiên gọi lại cho mùa cao điểm sau'] },
    { id: 'jb-sales', title: 'Sales B2B – hợp đồng 6 tháng', company: 'TechPro Distribution', dept: 'Kinh doanh', level: 'Middle', work: 'Hybrid', form: 'Ngắn hạn', dur: '3–6 tháng', term: '6 tháng · 01/12 – 31/05', shift: 'Giờ hành chính', salary: '12–18 tr/tháng + hoa hồng', min: 12, max: 18, location: 'Quận 7, TP.HCM', city: 'hcm', days: 1, quick: true, deadline: '05/12/2026', slots: 3,
      summary: 'Mở rộng kênh đại lý thiết bị văn phòng khu vực phía Nam cho mùa cao điểm cuối năm.',
      resp: ['Tìm và chăm sóc 40 đại lý mới', 'Lên báo giá, theo dõi công nợ', 'Báo cáo doanh số hằng tuần'],
      reqs: ['2+ năm sales B2B', 'Có xe máy, đi thị trường được', 'Kỹ năng đàm phán tốt'],
      perks: ['Hoa hồng 3–5% doanh số', 'Thưởng đạt chỉ tiêu quý', 'Có thể gia hạn thêm 3 tháng'] },
    { id: 'jb-wh', title: 'Nhân viên vận hành kho thời vụ Tết', company: 'Minh Phát Retail', dept: 'Vận hành', level: 'Mới đi làm', work: 'Tại văn phòng', form: 'Ngắn hạn', dur: '1–3 tháng', term: '3 tháng · 01/12 – 28/02', shift: 'Xoay ca', salary: '9–11 tr/tháng', min: 9, max: 11, location: 'Long Biên, Hà Nội', city: 'hn', days: 2, quick: true, deadline: '28/11/2026', slots: 25,
      summary: 'Soạn hàng, kiểm đếm và đóng gói tại kho tổng mùa Tết 2027.',
      resp: ['Soạn hàng theo phiếu xuất', 'Kiểm đếm hàng nhập', 'Sắp xếp kệ theo khu vực'],
      reqs: ['Sức khoẻ tốt', 'Làm được ca đêm', 'Cẩn thận, trung thực'],
      perks: ['Thưởng chuyên cần 1 tr/tháng', 'Bao ăn ca', 'Đóng BHXH theo quy định'] },
    { id: 'jb-mkt', title: 'Marketing Executive – thay nghỉ thai sản 4 tháng', company: 'Lotus Spa Chain', dept: 'Marketing', level: 'Junior', work: 'Hybrid', form: 'Ngắn hạn', dur: '3–6 tháng', term: '4 tháng · 02/01 – 30/04', shift: 'Giờ hành chính', salary: '15–20 tr/tháng', min: 15, max: 20, location: 'Quận 1, TP.HCM', city: 'hcm', days: 3, quick: false, deadline: '15/12/2026', slots: 1,
      summary: 'Chạy quảng cáo và nội dung cho chuỗi 18 spa trong thời gian trưởng nhóm marketing nghỉ thai sản.',
      resp: ['Lên kế hoạch nội dung tháng', 'Quản lý ngân sách quảng cáo Meta, Google', 'Đo hiệu quả theo lượt đặt lịch'],
      reqs: ['1–3 năm digital marketing', 'Đọc hiểu số liệu quảng cáo', 'Có portfolio chiến dịch'],
      perks: ['Thưởng hoàn thành hợp đồng', 'Liệu trình spa miễn phí hằng tháng', 'Làm từ xa 2 ngày/tuần'] },
    { id: 'jb-admin', title: 'Hỗ trợ kiểm kê hồ sơ cuối năm (3 tuần)', company: 'An Khang Land', dept: 'Văn phòng', level: 'Mới đi làm', work: 'Tại văn phòng', form: 'Ngắn hạn', dur: 'Dưới 1 tháng', term: '3 tuần · 09/12 – 27/12', shift: '08:00–12:00', salary: '250.000 ₫/buổi', min: 6, max: 7, location: 'Đống Đa, Hà Nội', city: 'hn', days: 0, quick: true, deadline: '05/12/2026', slots: 4,
      summary: 'Rà soát, sắp xếp và số hoá hồ sơ hợp đồng năm 2026 trước kỳ kiểm toán.',
      resp: ['Đối chiếu hồ sơ hợp đồng với danh sách', 'Scan và đặt tên file theo quy ước', 'Báo cáo hồ sơ thiếu cuối mỗi ngày'],
      reqs: ['Dùng tốt Excel', 'Cẩn thận, tỉ mỉ', 'Làm đủ 15 buổi sáng trong 3 tuần'],
      perks: ['Trả lương theo tuần', 'Phụ cấp gửi xe', 'Xác nhận kinh nghiệm khi kết thúc'] },
    { id: 'jb-tele', title: 'Telesales từ xa theo ca', company: 'EduNext', dept: 'Kinh doanh', level: 'Junior', work: 'Remote', form: 'Theo giờ', dur: 'Theo giờ', term: 'Tối thiểu 12 giờ/tuần', shift: 'Tự chọn ca', salary: '40.000 ₫/giờ + thưởng', min: 6, max: 12, location: 'Làm từ xa', city: 'remote', days: 4, quick: true, deadline: '20/12/2026', slots: 10,
      summary: 'Gọi tư vấn khoá học tiếng Anh cho phụ huynh đã đăng ký thông tin.',
      resp: ['Gọi 60–80 cuộc/ca', 'Đặt lịch học thử', 'Cập nhật CRM sau mỗi cuộc gọi'],
      reqs: ['Có tai nghe và mạng ổn định', 'Làm tối thiểu 12 giờ/tuần', 'Giao tiếp tự tin'],
      perks: ['Tự chọn ca', 'Thưởng theo lượt học thử', 'Đào tạo online'] },
    { id: 'jb-fe', title: 'Frontend Developer (React) – hợp đồng 4 tháng', company: 'FinNova', dept: 'Công nghệ', level: 'Senior', work: 'Remote', form: 'Ngắn hạn', dur: '3–6 tháng', term: '4 tháng · 06/01 – 06/05', shift: 'Linh hoạt', salary: '35–45 tr/tháng', min: 35, max: 45, location: 'Làm từ xa', city: 'remote', days: 1, quick: false, deadline: '20/12/2026', slots: 2,
      summary: 'Xây lại giao diện cổng thanh toán cho doanh nghiệp, làm việc cùng team 6 người.',
      resp: ['Phát triển màn hình theo thiết kế Figma', 'Viết test cho component', 'Review code cho 2 bạn junior'],
      reqs: ['4+ năm React, TypeScript', 'Kinh nghiệm design system', 'Giao tiếp tiếng Anh đọc hiểu tốt'],
      perks: ['Làm từ xa hoàn toàn', 'Gia hạn nếu đạt mốc', 'Thiết bị làm việc được cấp'] },
    { id: 'jb-acc', title: 'Kế toán tổng hợp (thay thế nghỉ thai sản 6 tháng)', company: 'Hoà Bình Packaging', dept: 'Văn phòng', level: 'Middle', work: 'Tại văn phòng', form: 'Ngắn hạn', dur: '3–6 tháng', term: '6 tháng · 15/12 – 15/06', shift: 'Giờ hành chính', salary: '14–17 tr/tháng', min: 14, max: 17, location: 'Bắc Ninh', city: 'hn', days: 5, quick: false, deadline: '08/12/2026', slots: 1,
      summary: 'Đảm nhiệm sổ sách và báo cáo thuế trong thời gian kế toán chính nghỉ thai sản.',
      resp: ['Hạch toán và đối chiếu công nợ', 'Lập tờ khai thuế tháng, quý', 'Chuẩn bị số liệu kiểm toán giữa kỳ'],
      reqs: ['3+ năm kế toán sản xuất', 'Thành thạo MISA', 'Có thể bắt đầu trước 15/12'],
      perks: ['Xe đưa đón từ Hà Nội', 'Ăn trưa tại công ty', 'Thưởng hoàn thành hợp đồng'] },
    { id: 'jb-design', title: 'Graphic Designer theo giờ – ấn phẩm Tết', company: 'Minh Phát Retail', dept: 'Marketing', level: 'Middle', work: 'Remote', form: 'Theo giờ', dur: 'Theo giờ', term: '≈ 70 giờ trong 6 tuần', shift: 'Linh hoạt', salary: '250.000–300.000 ₫/giờ', min: 12, max: 15, location: 'Làm từ xa', city: 'remote', days: 2, quick: true, deadline: '03/12/2026', slots: 2,
      summary: 'Thiết kế bộ POSM và ấn phẩm mạng xã hội cho chiến dịch Tết.',
      resp: ['Thiết kế 25 ấn phẩm theo yêu cầu', 'Ghi giờ làm vào timesheet mỗi ngày', 'Bàn giao file in ấn'],
      reqs: ['Portfolio bán lẻ hoặc FMCG', 'Thành thạo Illustrator, Photoshop', 'Giao đúng mốc'],
      perks: ['Thanh toán theo tuần trên số giờ được duyệt', 'Có thể nhận đợt tiếp theo', 'Mô tả yêu cầu rõ ràng'] },
    { id: 'jb-lead', title: 'Trưởng ca CSKH mùa cao điểm (3 tháng)', company: 'TechPro Distribution', dept: 'CSKH', level: 'Trưởng nhóm', work: 'Tại văn phòng', form: 'Ngắn hạn', dur: '1–3 tháng', term: '3 tháng · 01/12 – 28/02', shift: 'Xoay ca', salary: '20–26 tr/tháng', min: 20, max: 26, location: 'Quận 7, TP.HCM', city: 'hcm', days: 6, quick: false, deadline: '30/11/2026', slots: 2,
      summary: 'Điều phối đội 12 người trực tổng đài trong 3 tháng cao điểm bảo hành cuối năm.',
      resp: ['Phân ca và kèm cặp đội', 'Theo dõi chỉ số thời gian phản hồi', 'Báo cáo hằng tuần cho giám đốc vận hành'],
      reqs: ['2+ năm quản lý đội CSKH', 'Kinh nghiệm dùng phần mềm ticket', 'Bình tĩnh khi xử lý khiếu nại'],
      perks: ['Thưởng hoàn thành KPI cao điểm', 'Phụ cấp ca đêm', 'Xác nhận kinh nghiệm quản lý'] },
    { id: 'jb-data', title: 'Data Analyst theo giờ (~20 giờ/tuần)', company: 'Lotus Spa Chain', dept: 'Công nghệ', level: 'Junior', work: 'Remote', form: 'Theo giờ', dur: 'Theo giờ', term: '≈ 20 giờ/tuần trong 3 tháng', shift: 'Tự chọn giờ', salary: '150.000–200.000 ₫/giờ', min: 10, max: 14, location: 'Làm từ xa', city: 'remote', days: 3, quick: true, deadline: '15/12/2026', slots: 1,
      summary: 'Làm báo cáo doanh thu và tỷ lệ quay lại của khách theo từng chi nhánh.',
      resp: ['Cập nhật dashboard hằng tuần', 'Làm sạch dữ liệu đặt lịch', 'Trả lời câu hỏi số liệu của quản lý'],
      reqs: ['SQL cơ bản', 'Biết Power BI hoặc Looker Studio', '20 giờ/tuần'],
      perks: ['Giờ làm linh hoạt', 'Làm từ xa', 'Có người hướng dẫn'] },
    { id: 'jb-ops', title: 'Điều phối vận hành cửa hàng (6 tháng)', company: 'Minh Phát Retail', dept: 'Vận hành', level: 'Senior', work: 'Hybrid', form: 'Ngắn hạn', dur: '3–6 tháng', term: '6 tháng · 02/01 – 30/06', shift: 'Giờ hành chính', salary: '22–28 tr/tháng', min: 22, max: 28, location: 'Hai Bà Trưng, Hà Nội', city: 'hn', days: 1, quick: false, deadline: '12/12/2026', slots: 1,
      summary: 'Chuẩn hoá quy trình mở và đóng ca cho 30 cửa hàng mới khai trương.',
      resp: ['Viết quy trình vận hành chuẩn', 'Đào tạo cửa hàng trưởng', 'Kiểm tra định kỳ tại cửa hàng'],
      reqs: ['4+ năm vận hành bán lẻ', 'Đi công tác trong Hà Nội', 'Kỹ năng đào tạo'],
      perks: ['Phụ cấp đi lại', 'Thưởng hoàn thành dự án', 'Gia hạn nếu mở thêm cửa hàng'] }
  ];

  /* More jobs for variety. j([id, title, company, dept, level, work, form, dur, term, shift, salary, min, max, location, city, days, slots,
     deadline, summary, 'resp|…', 'req|…', 'perk|…']) — quick apply when posted within 2 days. */
  function j(a) {
    return { id: a[0], title: a[1], company: a[2], dept: a[3], level: a[4], work: a[5], form: a[6], dur: a[7], term: a[8], shift: a[9], salary: a[10],
      min: a[11], max: a[12], location: a[13], city: a[14], days: a[15], quick: a[15] <= 2, slots: a[16], deadline: a[17], summary: a[18],
      resp: a[19].split('|'), reqs: a[20].split('|'), perks: a[21].split('|') };
  }
  TH.data.jobs = TH.data.jobs.concat([
    ['jb-social', 'Social Media Executive – chiến dịch Tết (3 tháng)', 'Sen Vàng F&B', 'Marketing', 'Junior', 'Hybrid', 'Ngắn hạn', '1–3 tháng', '3 tháng · 01/12 – 28/02', 'Giờ hành chính', '12–15 tr/tháng', 12, 15, 'Hai Bà Trưng, Hà Nội', 'hn', 0, 1, '08/12/2026',
      'Lên lịch và sản xuất nội dung Facebook, TikTok cho 12 nhà hàng trong mùa Tết.', 'Lên lịch đăng bài 2 kênh mỗi tuần|Phối hợp quay chụp món mới|Trả lời bình luận và tin nhắn giờ hành chính', '1+ năm social media ngành F&B|Dùng được Canva, CapCut|Viết caption tốt', 'Ăn trưa tại nhà hàng|Thưởng theo lượt tương tác|Có thể gia hạn'],
    ['jb-seo', 'SEO Content Writer theo bài', 'An Khang Land', 'Marketing', 'Junior', 'Remote', 'Theo giờ', 'Theo giờ', '20 bài trong 6 tuần', 'Linh hoạt', '400.000 ₫/bài', 6, 9, 'Làm từ xa', 'remote', 1, 3, '18/12/2026',
      'Viết bài chuẩn SEO về thị trường căn hộ cho blog của dự án.', 'Nghiên cứu từ khoá theo dàn ý có sẵn|Viết 1.200–1.500 chữ mỗi bài|Sửa bài theo góp ý trong 48 giờ', 'Có bài mẫu đã lên top Google|Hiểu cơ bản về bất động sản|Giao đúng hạn', 'Trả tiền theo tuần|Brief rõ ràng|Nhận thêm đợt sau nếu đạt'],
    ['jb-kol', 'Điều phối KOL/KOC mùa sale cuối năm', 'Lotus Spa Chain', 'Marketing', 'Junior', 'Hybrid', 'Ngắn hạn', 'Dưới 1 tháng', '4 tuần · 01/12 – 31/12', 'Giờ hành chính', '10–12 tr/tháng', 10, 12, 'Quận 3, TP.HCM', 'hcm', 2, 2, '01/12/2026',
      'Tìm và quản lý 30 KOC review dịch vụ spa trong đợt sale cuối năm.', 'Lọc danh sách KOC theo ngân sách|Gửi brief và theo dõi lịch đăng|Tổng hợp lượt xem và lượt đặt lịch', 'Đã từng booking KOL/KOC|Giao tiếp khéo léo|Theo dõi số liệu bằng Excel', 'Liệu trình spa miễn phí|Thưởng theo hiệu quả|Làm từ xa 2 ngày/tuần'],
    ['jb-live', 'Host livestream TikTok Shop theo ca', 'Bếp Nhà Organic', 'Marketing', 'Mới đi làm', 'Tại văn phòng', 'Theo giờ', 'Theo giờ', '3 ca/tuần trong 2 tháng', '19:00–22:00', '150.000 ₫/giờ + hoa hồng', 7, 10, 'Thủ Đức, TP.HCM', 'hcm', 0, 2, '06/12/2026',
      'Livestream giới thiệu thực phẩm sạch trên TikTok Shop, có kịch bản và ekip hỗ trợ.', 'Dẫn 3 phiên live mỗi tuần|Giới thiệu sản phẩm theo kịch bản|Trả lời bình luận trong phiên', 'Tự tin trước máy quay|Giọng nói rõ ràng|Làm được buổi tối', 'Hoa hồng theo doanh số phiên|Được đào tạo kỹ năng live|Ăn tối tại studio'],
    ['jb-ads', 'Performance Marketing – chạy Meta Ads 2 tháng', 'Minh Phát Retail', 'Marketing', 'Middle', 'Remote', 'Ngắn hạn', '1–3 tháng', '2 tháng · 05/12 – 05/02', 'Linh hoạt', '18–22 tr/tháng', 18, 22, 'Làm từ xa', 'remote', 1, 1, '04/12/2026',
      'Tối ưu quảng cáo Meta cho đợt khuyến mại Tết của chuỗi 120 cửa hàng.', 'Lên cấu trúc chiến dịch và tệp đối tượng|Theo dõi chi phí mỗi đơn hằng ngày|Báo cáo hiệu quả hằng tuần', '3+ năm chạy Meta Ads ngành bán lẻ|Quản lý ngân sách trên 500 tr/tháng|Đọc hiểu GA4', 'Làm từ xa hoàn toàn|Thưởng đạt chỉ tiêu ROAS|Có thể gia hạn sau Tết'],
    ['jb-event', 'Event Executive – chuỗi sự kiện khai trương', 'Sen Vàng F&B', 'Marketing', 'Middle', 'Tại văn phòng', 'Ngắn hạn', '1–3 tháng', '2 tháng · 15/12 – 15/02', 'Theo lịch sự kiện', '14–16 tr/tháng', 14, 16, 'Hải Châu, Đà Nẵng', 'dn', 3, 1, '10/12/2026',
      'Tổ chức 4 sự kiện khai trương nhà hàng mới tại Đà Nẵng.', 'Làm việc với nhà cung cấp âm thanh, ánh sáng|Lên kịch bản và timeline sự kiện|Điều phối nhân sự trong ngày sự kiện', '2+ năm tổ chức sự kiện|Chịu được áp lực cuối tuần|Có xe máy', 'Phụ cấp cuối tuần|Thưởng hoàn thành|Ăn uống tại sự kiện'],
    ['jb-mkt-data', 'Marketing Analyst theo giờ', 'EduNext', 'Marketing', 'Junior', 'Remote', 'Theo giờ', 'Theo giờ', '≈ 15 giờ/tuần trong 2 tháng', 'Tự chọn giờ', '120.000–160.000 ₫/giờ', 7, 10, 'Làm từ xa', 'remote', 4, 1, '20/12/2026',
      'Đo hiệu quả kênh quảng cáo và làm dashboard tuyển sinh.', 'Gom số liệu quảng cáo về một bảng|Dựng dashboard Looker Studio|Đề xuất phân bổ ngân sách', 'Biết GA4 và Looker Studio|SQL cơ bản|15 giờ/tuần', 'Giờ làm linh hoạt|Làm từ xa|Có người hướng dẫn'],
    ['jb-pg', 'Tư vấn bán hàng tại siêu thị mùa Tết', 'Bếp Nhà Organic', 'Kinh doanh', 'Mới đi làm', 'Tại văn phòng', 'Ngắn hạn', '1–3 tháng', '6 tuần · 20/12 – 31/01', 'Ca 8 tiếng xoay', '28.000 ₫/giờ + thưởng', 6, 8, 'Hải Châu, Đà Nẵng', 'dn', 1, 15, '15/12/2026',
      'Giới thiệu giỏ quà Tết hữu cơ tại 5 siêu thị ở Đà Nẵng.', 'Mời khách dùng thử sản phẩm|Tư vấn giỏ quà theo ngân sách|Báo cáo số lượng bán cuối ca', 'Nhanh nhẹn, vui vẻ|Làm được cuối tuần|Đứng ca 8 tiếng', 'Thưởng theo số giỏ quà bán được|Đồng phục được cấp|Trả lương 2 lần/tháng'],
    ['jb-bd', 'Business Development – mở thị trường miền Trung', 'TechPro Distribution', 'Kinh doanh', 'Senior', 'Hybrid', 'Ngắn hạn', '3–6 tháng', '5 tháng · 05/01 – 05/06', 'Giờ hành chính', '25–30 tr/tháng + thưởng', 25, 30, 'Đà Nẵng', 'dn', 5, 1, '20/12/2026',
      'Tìm đại lý và đối tác phân phối thiết bị văn phòng tại miền Trung.', 'Lập danh sách 60 đại lý tiềm năng|Đàm phán điều khoản phân phối|Báo cáo tiến độ hằng tuần', '5+ năm phát triển kinh doanh B2B|Có mạng lưới ở miền Trung|Đi công tác được', 'Thưởng theo đại lý ký mới|Phụ cấp công tác|Có thể chuyển hợp đồng dài hạn'],
    ['jb-cs-en', 'CSKH tiếng Anh qua email (từ xa)', 'Vietlink Travel', 'CSKH', 'Junior', 'Remote', 'Theo giờ', 'Theo giờ', 'Tối thiểu 20 giờ/tuần', 'Ca sáng hoặc chiều', '70.000 ₫/giờ', 9, 12, 'Làm từ xa', 'remote', 2, 4, '12/12/2026',
      'Trả lời email của khách nước ngoài đặt tour mùa lễ hội cuối năm.', 'Trả lời email trong vòng 2 giờ|Đổi lịch và hoàn tiền theo quy định|Ghi chú yêu cầu vào hệ thống', 'Tiếng Anh viết tốt|Có máy tính và mạng ổn định|20 giờ/tuần trở lên', 'Tự chọn ca|Làm từ xa|Thưởng theo đánh giá của khách'],
    ['jb-ecom-cs', 'CSKH sàn TMĐT mùa sale (3 tuần)', 'Bếp Nhà Organic', 'CSKH', 'Mới đi làm', 'Tại văn phòng', 'Ngắn hạn', 'Dưới 1 tháng', '3 tuần · 01/12 – 21/12', '08:00–17:00', '7–8 tr/tháng', 7, 8, 'Thủ Đức, TP.HCM', 'hcm', 0, 6, '30/11/2026',
      'Trả lời tin nhắn khách trên Shopee và TikTok Shop trong đợt sale 12.12.', 'Trả lời tin nhắn trong 5 phút|Xử lý đổi trả theo quy trình|Ghi nhận đánh giá xấu để báo quản lý', 'Gõ phím nhanh|Kiên nhẫn với khách|Làm đủ 3 tuần', 'Ăn trưa miễn phí|Thưởng chuyên cần|Có thể làm tiếp mùa Tết'],
    ['jb-be', 'Backend Developer (Java) – hợp đồng 5 tháng', 'FinNova', 'Công nghệ', 'Senior', 'Remote', 'Ngắn hạn', '3–6 tháng', '5 tháng · 06/01 – 06/06', 'Linh hoạt', '40–50 tr/tháng', 40, 50, 'Làm từ xa', 'remote', 2, 2, '22/12/2026',
      'Xây dịch vụ đối soát giao dịch cho cổng thanh toán doanh nghiệp.', 'Thiết kế API đối soát|Viết test tích hợp|Tối ưu truy vấn PostgreSQL', '5+ năm Java, Spring Boot|Kinh nghiệm hệ thống thanh toán|Đọc hiểu tiếng Anh tốt', 'Làm từ xa hoàn toàn|Thiết bị được cấp|Gia hạn nếu đạt mốc'],
    ['jb-qa', 'QA Tester kiểm thử app đặt tour', 'Vietlink Travel', 'Công nghệ', 'Junior', 'Hybrid', 'Ngắn hạn', '1–3 tháng', '2 tháng · 15/12 – 15/02', 'Giờ hành chính', '12–15 tr/tháng', 12, 15, 'Sơn Trà, Đà Nẵng', 'dn', 3, 2, '10/12/2026',
      'Kiểm thử bản app mới trước mùa du lịch Tết.', 'Viết test case theo tài liệu|Báo lỗi trên Jira|Kiểm thử lại sau khi sửa', '1+ năm kiểm thử thủ công|Dùng được Postman|Cẩn thận, tỉ mỉ', 'Làm từ xa 2 ngày/tuần|Có người hướng dẫn|Ưu đãi tour cho nhân viên'],
    ['jb-wp', 'Sửa website WordPress theo giờ', 'Hoà Bình Packaging', 'Công nghệ', 'Middle', 'Remote', 'Theo giờ', 'Theo giờ', '≈ 40 giờ trong 1 tháng', 'Linh hoạt', '200.000 ₫/giờ', 8, 8, 'Làm từ xa', 'remote', 6, 1, '15/12/2026',
      'Làm lại trang sản phẩm và tăng tốc website giới thiệu công ty.', 'Sửa giao diện trang sản phẩm|Tối ưu tốc độ tải trang|Bàn giao hướng dẫn cập nhật nội dung', '3+ năm WordPress|Biết PHP cơ bản|Có portfolio website doanh nghiệp', 'Trả tiền theo tuần|Làm từ xa|Nhận bảo trì dài hạn nếu đạt'],
    ['jb-tax', 'Kế toán quyết toán thuế cuối năm', 'Sen Vàng F&B', 'Tài chính', 'Middle', 'Tại văn phòng', 'Ngắn hạn', '1–3 tháng', '3 tháng · 02/01 – 31/03', 'Giờ hành chính', '15–18 tr/tháng', 15, 18, 'Hai Bà Trưng, Hà Nội', 'hn', 2, 1, '20/12/2026',
      'Hoàn thiện sổ sách và quyết toán thuế năm 2026 cho chuỗi 12 nhà hàng.', 'Rà soát chứng từ cả năm|Lập tờ khai quyết toán|Làm việc với kiểm toán độc lập', '3+ năm kế toán thuế|Thành thạo MISA|Có thể bắt đầu đầu tháng 1', 'Ăn trưa tại nhà hàng|Thưởng hoàn thành|Xác nhận kinh nghiệm'],
    ['jb-ship', 'Điều phối giao hàng ca tối mùa cao điểm', 'GoShip Logistics', 'Vận hành', 'Junior', 'Tại văn phòng', 'Ngắn hạn', '1–3 tháng', '2 tháng · 05/12 – 05/02', '17:00–23:00', '10–12 tr/tháng', 10, 12, 'Tân Bình, TP.HCM', 'hcm', 1, 4, '04/12/2026',
      'Phân tuyến và theo dõi 300 đơn giao mỗi tối trong mùa Tết.', 'Phân đơn cho tài xế theo khu vực|Xử lý đơn giao trễ|Báo cáo cuối ca', 'Dùng tốt Excel|Bình tĩnh khi xử lý sự cố|Làm ca tối', 'Phụ cấp ca tối|Thưởng chuyên cần|Bao ăn ca'],
    ['jb-motion', 'Motion Designer video quảng cáo Tết', 'Lotus Spa Chain', 'Thiết kế', 'Middle', 'Remote', 'Theo giờ', 'Theo giờ', '8 video trong 4 tuần', 'Linh hoạt', '1,5 tr/video', 12, 14, 'Làm từ xa', 'remote', 2, 1, '06/12/2026',
      'Làm 8 video ngắn 15–30 giây cho quảng cáo Tết trên Facebook và TikTok.', 'Dựng video từ kịch bản có sẵn|Làm hiệu ứng chữ và chuyển cảnh|Xuất 3 tỉ lệ khung hình', 'Thành thạo After Effects|Có showreel quảng cáo|Giao đúng hạn', 'Trả tiền theo video|Brief rõ ràng|Nhận thêm dự án nếu đạt'],
    ['jb-ui', 'UI Designer – thiết kế lại app khách hàng', 'GoShip Logistics', 'Thiết kế', 'Middle', 'Hybrid', 'Ngắn hạn', '3–6 tháng', '3 tháng · 02/01 – 02/04', 'Giờ hành chính', '20–25 tr/tháng', 20, 25, 'Tân Bình, TP.HCM', 'hcm', 4, 1, '18/12/2026',
      'Thiết kế lại luồng đặt giao hàng trên app cho khách cá nhân.', 'Phỏng vấn 10 khách hàng|Thiết kế luồng đặt đơn mới trên Figma|Bàn giao design system cho dev', '3+ năm thiết kế app|Thành thạo Figma|Có portfolio mobile', 'Làm từ xa 2 ngày/tuần|Thưởng hoàn thành|Thiết bị được cấp'],
    ['jb-recep', 'Lễ tân sự kiện cuối năm (theo buổi)', 'Vietlink Travel', 'Văn phòng', 'Mới đi làm', 'Tại văn phòng', 'Theo giờ', 'Theo giờ', '6 buổi trong tháng 12', 'Theo lịch sự kiện', '500.000 ₫/buổi', 3, 3, 'Hải Châu, Đà Nẵng', 'dn', 1, 6, '05/12/2026',
      'Đón khách và hướng dẫn chỗ ngồi tại 6 sự kiện cuối năm của đối tác.', 'Đón khách và kiểm tra danh sách|Hướng dẫn chỗ ngồi|Hỗ trợ ban tổ chức khi cần', 'Giao tiếp tiếng Anh cơ bản|Ngoại hình gọn gàng|Đúng giờ', 'Trả tiền sau mỗi buổi|Đồng phục được cấp|Ăn uống tại sự kiện'],
    ['jb-entry', 'Nhập liệu hồ sơ khách hàng (2 tuần)', 'GoShip Logistics', 'Văn phòng', 'Mới đi làm', 'Remote', 'Ngắn hạn', 'Dưới 1 tháng', '2 tuần · 07/12 – 20/12', 'Linh hoạt', '5–6 tr/tháng', 5, 6, 'Làm từ xa', 'remote', 0, 5, '05/12/2026',
      'Nhập 4.000 hồ sơ khách hàng doanh nghiệp từ file scan vào hệ thống mới.', 'Nhập liệu theo mẫu có sẵn|Kiểm tra trùng lặp|Báo cáo tiến độ cuối ngày', 'Gõ phím nhanh, chính xác|Có máy tính riêng|Làm đủ 2 tuần', 'Làm từ xa|Trả tiền khi hoàn thành|Ưu tiên cho đợt sau'],
    ['jb-cfo', 'Fractional CFO – chuẩn bị gọi vốn vòng A (3 tháng)', 'FinNova', 'Tài chính', 'Senior', 'Remote', 'Ngắn hạn', '1–3 tháng', '3 tháng · 05/01 – 05/04', 'Linh hoạt', '45–60 tr/tháng', 45, 60, 'Làm từ xa', 'remote', 1, 1, '22/12/2026',
      'Dựng mô hình tài chính, chuẩn bị data room và cùng CEO làm việc với quỹ trong vòng gọi vốn A.', 'Dựng mô hình tài chính 3 năm|Chuẩn bị data room cho quỹ|Tham gia buổi gặp nhà đầu tư cùng CEO', '8+ năm tài chính doanh nghiệp|Từng làm CFO hoặc tham gia gọi vốn|Đọc hiểu term sheet', 'Làm từ xa hoàn toàn|Thưởng khi đóng vòng|Có thể gia hạn sau gọi vốn']
  ].map(j));
  /* What the job card shows (home review 2026-12-04): kind of work, the working time that fits that kind, and the level of the person.
     kind: 'Bán thời gian' → time is the shift; 'Thời vụ' → number of weeks/months; 'Theo dự án' → hours per week; 'Theo sản phẩm' → deliverables.
     tier: from level ('Mới đi làm' → Chưa kinh nghiệm, Senior → Chuyên gia, others → Có kinh nghiệm) unless set here. */
  const PT = 'Bán thời gian', SEA = 'Thời vụ', PRJ = 'Theo dự án', OUT = 'Theo sản phẩm';
  /* Shared lists (job search filters, e-post form). kindTime: what "thời gian làm việc" means for each kind + an example. */
  TH.data.jobKinds = [PT, SEA, PRJ, OUT];
  TH.data.jobTiers = ['Chưa kinh nghiệm', 'Có kinh nghiệm', 'Chuyên gia', 'C-level'];
  TH.data.kindTime = {};
  TH.data.kindTime[PT] = ['Ca làm việc', 'Ca 18:00–22:00'];
  TH.data.kindTime[SEA] = ['Thời gian (tuần/tháng)', '2 tháng'];
  TH.data.kindTime[PRJ] = ['Số giờ mỗi tuần', '20 giờ/tuần'];
  TH.data.kindTime[OUT] = ['Khối lượng sản phẩm', '20 bài trong 6 tuần'];
  const WORK = {
    'jb-cs': [PT, 'Ca 18:00–22:00'], 'jb-sales': [SEA, '6 tháng'], 'jb-wh': [SEA, '3 tháng'], 'jb-mkt': [SEA, '4 tháng'], 'jb-admin': [PT, 'Ca 08:00–12:00'],
    'jb-tele': [PT, 'Tự chọn ca'], 'jb-fe': [PRJ, '40 giờ/tuần'], 'jb-acc': [SEA, '6 tháng'], 'jb-design': [PRJ, '≈ 12 giờ/tuần'], 'jb-lead': [SEA, '3 tháng'],
    'jb-data': [PRJ, '≈ 20 giờ/tuần'], 'jb-ops': [PRJ, '40 giờ/tuần'], 'jb-social': [SEA, '3 tháng'], 'jb-seo': [OUT, '20 bài trong 6 tuần'], 'jb-kol': [SEA, '4 tuần'],
    'jb-live': [PT, 'Ca 19:00–22:00'], 'jb-ads': [PRJ, '≈ 20 giờ/tuần'], 'jb-event': [SEA, '2 tháng'], 'jb-mkt-data': [PRJ, '≈ 15 giờ/tuần'], 'jb-pg': [SEA, '6 tuần'],
    'jb-bd': [SEA, '5 tháng'], 'jb-cs-en': [PT, 'Ca sáng hoặc chiều'], 'jb-ecom-cs': [SEA, '3 tuần'], 'jb-be': [PRJ, '40 giờ/tuần'], 'jb-qa': [PRJ, '40 giờ/tuần'],
    'jb-wp': [PRJ, '≈ 10 giờ/tuần'], 'jb-tax': [SEA, '3 tháng'], 'jb-ship': [PT, 'Ca 17:00–23:00'], 'jb-motion': [OUT, '8 video trong 4 tuần'], 'jb-ui': [PRJ, '40 giờ/tuần'],
    'jb-recep': [PT, '6 buổi trong tháng 12'], 'jb-entry': [SEA, '2 tuần'], 'jb-cfo': [PRJ, '≈ 16 giờ/tuần', 'C-level']
  };
  const TIER = { 'Mới đi làm': 'Chưa kinh nghiệm', Senior: 'Chuyên gia' };
  TH.data.jobs.forEach(function (job) {
    const w = WORK[job.id] || [job.form === 'Theo giờ' ? PRJ : SEA, job.term.split(' · ')[0]];
    job.kind = w[0]; job.hours = w[1]; job.tier = w[2] || TIER[job.level] || 'Có kinh nghiệm';
  });
})();
