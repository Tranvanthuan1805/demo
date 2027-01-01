/* ============================================================
   NỘI DUNG TRANG: sửa file này là trang tự cập nhật, không cần đụng index.html
   ============================================================ */
window.NOI_DUNG = {
  lienHe: {
    zalo: '0335111783',
    zaloHienThi: '0335 111 783',
    email: 'tranvanthuan.forwork@gmail.com',
  },

  /* Chữ lớn ở mục Học phí. Muốn công khai giá thì thay bằng số, ví dụ '5.000.000đ' */
  hocPhi: 'Liên hệ để được tư vấn',

  /* SẢN PHẨM hiện ở hero. anh: ảnh dài thì tự cuộn. anhDT: ảnh bản điện thoại, bỏ trống nếu không có */
  hero: [
    { ten: 'Bất động sản', diaChi: 'Web bất động sản', anh: 'assets/img/bds.webp', anhDT: 'assets/img/bds-dt.webp', ghiChu: 'Mẫu: tìm nhà và đặt lịch xem' },
    { ten: 'CRM và LMS', diaChi: 'CRM và LMS trung tâm ngoại ngữ', anh: 'assets/img/crm-lms.webp', anhDT: 'assets/img/crm-lms-dt.webp', ghiChu: 'Mẫu: quản lý tuyển sinh và lớp học' },
    { ten: 'Du lịch', diaChi: 'Web tour du lịch', anh: 'assets/img/du-lich.webp', anhDT: 'assets/img/du-lich-dt.webp', ghiChu: 'Mẫu: chọn tour và lịch trình' },
    { ten: 'Tự động hóa', diaChi: 'Workflow tự động hóa công việc', anh: 'assets/img/tu-dong-hoa.webp', anhDT: 'assets/img/tu-dong-hoa-dt.webp', ghiChu: 'Mẫu: từ đăng ký đến nhắc lịch' },
    { ten: 'Đặt lịch spa', diaChi: 'Web đặt lịch spa', anh: 'assets/img/spa.webp', anhDT: 'assets/img/spa-dt.webp', ghiChu: 'Mẫu: chọn dịch vụ, chọn giờ' },
  ],

  /* CÔNG NGHỆ chạy ngang dưới hero */
  congNghe: [
    ['Claude', 'assets/tech/claude.svg'], ['OpenAI', 'assets/tech/openai.svg'], ['Gemini', 'assets/tech/googlegemini.svg'],
    ['Next.js', 'assets/tech/nextjs.svg'], ['React', 'assets/tech/react.svg'], ['TypeScript', 'assets/tech/typescript.svg'],
    ['Tailwind CSS', 'assets/tech/tailwindcss.svg'], ['Supabase', 'assets/tech/supabase.svg'], ['PostgreSQL', 'assets/tech/postgresql.svg'],
    ['GitHub Actions', 'assets/tech/githubactions.svg'], ['Vercel', 'assets/tech/vercel.svg'],
  ],

  /* LỘ TRÌNH 8 TUẦN */
  loTrinh: [
    {
      ten: 'Tư duy và Context Engineering',
      sanPham: 'Bộ Project Context Template dùng lại được cho mọi dự án',
      hoc: [
        'Ranh giới giữa bản thử nhanh và sản phẩm chạy thật',
        'Cung cấp ngữ cảnh cho AI: codebase, yêu cầu, ràng buộc, ví dụ',
        'Viết prompt theo đặc tả, theo test và theo ví dụ',
        'File quy tắc cho dự án: AGENTS.md, .cursorrules, system prompt',
      ],
      lam: 'Viết bộ quy tắc và ngữ cảnh cho một dự án mẫu, rồi so chất lượng code AI trước và sau.',
    },
    {
      ten: 'Làm chủ AI coding agent',
      sanPham: 'Một mini-app xây trọn bằng agent',
      hoc: [
        'Chọn công cụ theo việc: Cursor, Claude Code, Windsurf, v0, Bolt, Lovable',
        'Giao mục tiêu để AI lập kế hoạch, code, test, sửa theo vòng lặp',
        'Sửa nhiều file cùng lúc mà vẫn kiểm soát được',
        'MCP: nối AI với database, API và công cụ ngoài',
      ],
      lam: 'Dùng agent làm trọn một tính năng, từ mô tả yêu cầu đến code chạy được.',
    },
    {
      ten: 'Kiến trúc và thiết kế hệ thống',
      sanPham: 'Tài liệu thiết kế và schema database sẵn sàng để code',
      hoc: [
        'Dùng AI để chọn stack, vẽ sơ đồ, phân tích đánh đổi',
        'Next.js, Supabase/PostgreSQL, TailwindCSS, shadcn/ui',
        'Thiết kế bảng, quan hệ, migration và dữ liệu mẫu',
        'Khi nào tin AI, khi nào bắt buộc tự kiểm tra',
      ],
      lam: 'Thiết kế đầy đủ kiến trúc và cơ sở dữ liệu cho một sản phẩm SaaS.',
    },
    {
      ten: 'Xây web app full-stack và deploy',
      moc: 'Dự án lớn 1',
      sanPham: 'Web app đang chạy, có đường link công khai',
      hoc: [
        'Giao diện Next.js/React chỉn chu',
        'API, kết nối và thao tác cơ sở dữ liệu',
        'Đăng ký, đăng nhập, phân quyền',
        'Deploy Vercel: biến môi trường, tên miền, CI/CD cơ bản',
      ],
      lam: 'Xây trọn một ứng dụng thật, ví dụ nền tảng quản lý công việc hoặc marketplace mini.',
    },
    {
      ten: 'Đưa AI vào sản phẩm',
      sanPham: 'Tính năng AI chạy thật trong app của tuần 4',
      hoc: [
        'Gọi API của OpenAI, Claude, Gemini',
        'RAG: cho AI trả lời dựa trên tài liệu riêng',
        'Embeddings và vector database để tìm theo nghĩa',
        'Streaming, function calling, structured output',
      ],
      lam: 'Thêm chatbot hoặc RAG vào ứng dụng đã xây.',
    },
    {
      ten: 'Kiểm thử, bảo mật, hiệu năng',
      sanPham: 'App đã kiểm thử, kèm checklist bảo mật',
      hoc: [
        'Unit test, integration test, end-to-end với Playwright',
        'Lỗi hay gặp khi vibe code: lộ API key, SQL injection, phân quyền sai',
        'Lazy load, cache, tối ưu truy vấn',
        'Xử lý lỗi, log, theo dõi sản phẩm sau khi lên mạng',
      ],
      lam: 'Tự rà soát bảo mật và viết bộ test cho sản phẩm của mình.',
    },
    {
      ten: 'Nhận dự án freelance',
      sanPham: 'Một case study và bảng báo giá mẫu',
      hoc: [
        'Nhận brief, chốt phạm vi, báo giá, xây, bàn giao',
        'Định giá theo giờ, theo dự án, theo giá trị',
        'Trao đổi với khách và giữ kỳ vọng đúng mức',
        'Nơi tìm việc và cách làm portfolio thuyết phục',
      ],
      lam: 'Nhận một brief mô phỏng, báo giá và xây MVP trong thời gian giới hạn.',
    },
    {
      ten: 'Capstone và Demo Day',
      moc: 'Tốt nghiệp',
      sanPham: 'Sản phẩm riêng của bạn, kèm landing page ra mắt',
      hoc: [
        'Đi trọn đường: ý tưởng, MVP, deploy, landing page',
        'Hoàn thiện sản phẩm cá nhân tích lũy qua các tuần',
        'Lên kế hoạch ra mắt',
        'Trình bày và bảo vệ sản phẩm trước lớp',
      ],
      lam: 'Đưa capstone của mình lên mạng và trình bày ở Demo Day.',
    },
  ],

  /* DỰ ÁN
     nhom: 'mau' (giao diện mẫu) | 'mentor' | 'hoc-vien' | 'lam-chung'
     Khi có từ 2 nhóm trở lên, trang tự hiện nút lọc. Mẫu để thêm dự án học viên:
     { ten: 'Tên app', nhom: 'hoc-vien', nguoiLam: 'Tên học viên', anh: 'assets/img/ten-anh.webp',
       moTa: 'Một câu nói app làm gì.' },
  */
  duAn: [
    {
      ten: 'Tour du lịch', nhom: 'mau', nguoiLam: 'Bạn luyện: trang nội dung, đặt chỗ, SEO',
      anh: 'assets/img/du-lich.webp',
      moTa: 'Giới thiệu tour, xem lịch trình từng ngày và đặt chỗ.',
    },
    {
      ten: 'CRM và LMS cho trung tâm ngoại ngữ', nhom: 'mau', nguoiLam: 'Bạn luyện: phân quyền, database, AI chấm bài',
      anh: 'assets/img/crm-lms.webp',
      moTa: 'Theo dõi khách từ lúc hỏi đến khi ghi danh, rồi quản lý lớp, bài tập và tiến độ học viên.',
    },
    {
      ten: 'Web bất động sản', nhom: 'mau', nguoiLam: 'Bạn luyện: tìm kiếm, bộ lọc, tải ảnh',
      anh: 'assets/img/bds.webp',
      moTa: 'Tìm nhà theo khu vực, khoảng giá và đặt lịch xem.',
    },
    {
      ten: 'Đặt lịch spa', nhom: 'mau', nguoiLam: 'Bạn luyện: lịch hẹn, email tự động',
      anh: 'assets/img/spa.webp',
      moTa: 'Khách chọn dịch vụ, chọn giờ trống và nhận nhắc lịch.',
    },
    {
      ten: 'Gọi món nhà hàng', nhom: 'mau', nguoiLam: 'Bạn luyện: giỏ hàng, cập nhật realtime',
      anh: 'assets/img/nha-hang.webp',
      moTa: 'Xem thực đơn, gọi món và theo dõi bếp đang làm tới đâu.',
    },
    {
      ten: 'Cửa hàng nội thất', nhom: 'mau', nguoiLam: 'Bạn luyện: biến thể sản phẩm, thanh toán',
      anh: 'assets/img/noi-that.webp',
      moTa: 'Bán hàng online, chọn màu, chọn chất liệu cho từng món.',
    },
    {
      ten: 'Tự động hóa công việc', nhom: 'mau', nguoiLam: 'Bạn luyện: workflow, webhook, AI phân loại',
      anh: 'assets/img/tu-dong-hoa.webp',
      moTa: 'Khách điền form, hệ thống tự phân loại, nhắn tin và báo cáo.',
    },
  ],

  /* GIẢNG VIÊN: người đầu tiên hiện lớn, từ người thứ hai xếp thành hàng bên dưới. Mẫu:
     { ten: 'Họ tên', vaiTro: 'Mentor frontend', anh: 'assets/img/ten-anh.webp',
       gioiThieu: '...', thanhTich: ['...', '...'], lienKet: [['GitHub', 'https://...']] },
  */
  giangVien: [
    {
      ten: 'Trần Văn Thuần',
      vaiTro: 'Người thiết kế và trực tiếp giảng dạy khóa học',
      anh: 'assets/img/thuan.webp',
      gioiThieu: 'Thuần làm phần mềm cho khách hàng trong và ngoài nước, chủ yếu là sản phẩm giáo dục và ứng dụng AI. Trong lớp, anh dạy đúng quy trình anh dùng khi làm dự án thật: phân tích yêu cầu, giao việc cho AI, kiểm tra lại rồi mới bàn giao.',
      thanhTich: [
        'Giải Nhất Web Design Innovation 2026, vượt hơn 80 đội tại Đà Nẵng',
        'Hơn 30 dự án phần mềm đã bàn giao',
        'Lập trình chính một nền tảng học tiếng Anh có gần 10.000 học sinh đang dùng',
        'BA và PM của một nền tảng luyện thi IELTS có hơn 200.000 người dùng',
        'Sáng lập cộng đồng Thuần Lại Lập Trình với hơn 1.000 thành viên',
        'Chủ kênh YouTube AIX về AI, coding và công nghệ',
      ],
      anhPhu: [
        ['assets/img/award.webp', 'Giải Nhất Web Design Innovation 2026'],
        ['assets/img/thuyet-trinh.webp', 'Thuần thuyết trình sản phẩm trên sân khấu'],
      ],
      lienKet: [
        ['GitHub', 'https://github.com/Tranvanthuan1805'],
        ['YouTube AIX', 'https://www.youtube.com/@AIX_V1_2026'],
      ],
    },
  ],
};
