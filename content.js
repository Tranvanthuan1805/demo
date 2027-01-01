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

  /* BA LỚP. Người xem bấm để đổi */
  lop: [
    {
      ten: 'Học sinh', anh: 'Học AI đúng cách, làm ra thứ của mình',
      hop: 'Bạn đang đi học và muốn dùng AI để sáng tạo, không chỉ để hỏi bài.',
      lam: ['Trang giới thiệu bản thân hoặc câu lạc bộ', 'Trò chơi nhỏ ôn từ vựng, ôn công thức', 'Web cho dự án ở trường'],
      duoc: 'Biết chia một ý tưởng lớn thành từng bước, biết kiểm tra lại điều AI nói.',
    },
    {
      ten: 'Sinh viên', anh: 'Có sản phẩm thật để mang đi xin việc',
      hop: 'Bạn học ngành nào cũng được, muốn có sản phẩm cho đồ án, CV hoặc ý tưởng khởi nghiệp.',
      lam: ['Web đồ án có đăng nhập và lưu dữ liệu', 'Trang cá nhân để gửi nhà tuyển dụng', 'Bản thử đầu tiên cho ý tưởng khởi nghiệp'],
      duoc: 'Đi trọn từ ý tưởng đến đường link, tự tin kể lại mình đã làm thế nào.',
    },
    {
      ten: 'Người đi làm', anh: 'Bớt việc tay chân, tự làm công cụ mình cần',
      hop: 'Bạn bận, không rành kỹ thuật và muốn áp dụng ngay vào công việc hoặc cửa hàng.',
      lam: ['Trang bán hàng hoặc đặt lịch', 'Công cụ quản lý khách, đơn, công việc', 'Quy trình tự gửi nhắc nhở và báo cáo'],
      duoc: 'Nhìn một việc lặp lại là biết cách giao cho AI làm.',
    },
  ],

  /* LỘ TRÌNH: mỗi tuần 2 buổi. Lớp 1 tháng học tuần 1 đến 4, lớp 2 tháng học đủ 8 tuần */
  loTrinh: [
    {
      ten: 'Làm quen và ra lệnh cho AI',
      sanPham: 'Bộ câu lệnh mẫu của riêng bạn và trang giới thiệu bản thân',
      buoi: [
        { ten: 'AI làm được gì cho bạn', hoc: ['Chọn công cụ hợp việc: ChatGPT, Claude, Gemini', 'Xem mentor làm một trang web ngay tại lớp', 'Tạo tài khoản, sắp xếp chỗ làm việc'] },
        { ten: 'Ra lệnh sao cho AI hiểu', hoc: ['Công thức: bối cảnh, yêu cầu, giới hạn, ví dụ', 'So sánh câu lệnh mơ hồ và câu lệnh rõ', 'Nhờ AI hỏi ngược lại khi mình nói thiếu'] },
      ],
      lam: 'Dùng AI làm trang giới thiệu bản thân, gửi kèm câu lệnh đã dùng.',
    },
    {
      ten: 'Biến ý tưởng thành giao diện',
      sanPham: 'Một trang web có giao diện hoàn chỉnh',
      buoi: [
        { ten: 'Nghĩ rõ trước khi làm', hoc: ['Ai dùng, họ cần làm gì trên trang', 'Vẽ nhanh từng màn hình ra giấy', 'Viết bản mô tả để đưa cho AI'] },
        { ten: 'Cho AI dựng giao diện', hoc: ['Đưa ảnh tham khảo và mô tả phong cách', 'Sửa màu, chữ, bố cục bằng lời nói', 'Chỉnh để xem đẹp trên điện thoại'] },
      ],
      lam: 'Dựng trang cho một cửa hàng hoặc câu lạc bộ bạn biết.',
    },
    {
      ten: 'Làm trang web hoạt động',
      sanPham: 'Một công cụ nhỏ bấm được, dùng được',
      buoi: [
        { ten: 'Thêm nút bấm và biểu mẫu', hoc: ['Giao việc cho AI theo từng bước nhỏ', 'Làm form, bộ lọc, phép tính', 'Tự bấm thử từng chức năng'] },
        { ten: 'Khi AI làm sai', hoc: ['Mô tả lỗi để AI sửa đúng chỗ', 'Quay lại bản chạy được gần nhất', 'Kiểm tra lại thay vì tin ngay'] },
      ],
      lam: 'Làm một công cụ giải quyết việc thật của bạn, ví dụ chia tiền nhóm.',
    },
    {
      ten: 'Đưa sản phẩm lên mạng', moc: 'Lớp 1 tháng về đích',
      sanPham: 'Sản phẩm có đường link gửi được cho mọi người',
      buoi: [
        { ten: 'Từ máy mình ra internet', hoc: ['Lưu các phiên bản bằng GitHub', 'Đưa web lên Vercel', 'Cập nhật mà không làm hỏng bản cũ'] },
        { ten: 'Cho người khác dùng thử', hoc: ['Nhờ 3 người dùng và ghi lại góp ý', 'Sửa theo góp ý cùng AI', 'Trình bày sản phẩm trước lớp'] },
      ],
      lam: 'Gửi link sản phẩm cho người quen và sửa ít nhất 2 góp ý.',
    },
    {
      ten: 'Lưu dữ liệu và đăng nhập',
      sanPham: 'Web có tài khoản và nhớ dữ liệu của từng người',
      buoi: [
        { ten: 'Nơi cất dữ liệu', hoc: ['Hiểu bảng dữ liệu như một file Excel', 'Nhờ AI tạo bảng trên Supabase', 'Thêm, sửa, xóa, tìm kiếm'] },
        { ten: 'Ai được xem gì', hoc: ['Đăng ký, đăng nhập', 'Phân quyền người dùng và quản trị', 'Thử vào nhầm tài khoản để kiểm tra'] },
      ],
      lam: 'Thêm đăng nhập và lưu dữ liệu cho sản phẩm của bạn.',
    },
    {
      ten: 'Gắn AI vào sản phẩm',
      sanPham: 'Một trợ lý AI chạy ngay trong web của bạn',
      buoi: [
        { ten: 'Làm chatbot của riêng bạn', hoc: ['Cho AI trả lời theo tài liệu bạn đưa', 'Đặt giọng điệu và giới hạn trả lời', 'Xử lý khi AI không biết'] },
        { ten: 'Dùng AI an toàn', hoc: ['Giữ kín khóa API', 'Đặt mức chi tối đa mỗi tháng', 'Không đưa thông tin riêng tư cho AI'] },
      ],
      lam: 'Thêm một tính năng AI hữu ích, không chỉ để cho vui.',
    },
    {
      ten: 'Tự động hóa và kiểm tra',
      sanPham: 'Một quy trình tự chạy và danh sách kiểm tra trước khi ra mắt',
      buoi: [
        { ten: 'Để việc tự chạy', hoc: ['Nối form, bảng tính và tin nhắn', 'Hẹn giờ gửi nhắc nhở, báo cáo', 'Nhận thông báo khi quy trình bị lỗi'] },
        { ten: 'Kiểm tra trước khi ra mắt', hoc: ['Nhờ AI đóng vai người dùng khó tính', 'Kiểm tra bảo mật cơ bản', 'Tăng tốc độ tải trang'] },
      ],
      lam: 'Tự động hóa một việc bạn đang làm tay mỗi tuần.',
    },
    {
      ten: 'Hoàn thiện và trình bày', moc: 'Lớp 2 tháng về đích',
      sanPham: 'Sản phẩm hoàn chỉnh của riêng bạn, kèm phần giới thiệu',
      buoi: [
        { ten: 'Hoàn thiện sản phẩm', hoc: ['Chọn điều quan trọng nhất để làm nốt', 'Viết trang giới thiệu sản phẩm', 'Mentor góp ý riêng cho từng bạn'] },
        { ten: 'Ngày trình bày', hoc: ['Kể vấn đề, cách làm và kết quả', 'Chạy thử trực tiếp trước lớp', 'Lên kế hoạch 30 ngày tiếp theo'] },
      ],
      lam: 'Trình bày sản phẩm trong 5 phút và trả lời câu hỏi.',
    },
  ],

  /* DỰ ÁN
     nhom: 'mau' (giao diện mẫu) | 'mentor' | 'hoc-vien' | 'lam-chung'
     Khi có từ 2 nhóm trở lên, trang tự hiện nút lọc. Mẫu để thêm dự án học viên:
     { ten: 'Tên app', nhom: 'hoc-vien', nguoiLam: 'Tên học viên', anh: 'assets/img/ten-anh.webp',
       moTa: 'Một câu nói app làm gì.', mau: '#0D3B4A' },  (mau: màu nền của thẻ)
  */
  duAn: [
    {
      ten: 'Tour du lịch', nhom: 'mau', nguoiLam: 'Bạn luyện: kể chuyện bằng ảnh, trang nhiều mục',
      anh: 'assets/img/du-lich.webp', anhDT: 'assets/img/du-lich-dt.webp', mau: '#0D3B4A',
      moTa: 'Giới thiệu tour, xem lịch trình từng ngày và giữ chỗ.',
    },
    {
      ten: 'Web bất động sản', nhom: 'mau', nguoiLam: 'Bạn luyện: tìm kiếm, bộ lọc, tải ảnh lên',
      anh: 'assets/img/bds.webp', anhDT: 'assets/img/bds-dt.webp', mau: '#1D3F8F',
      moTa: 'Tìm nhà theo khu vực, khoảng giá và đặt lịch xem.',
    },
    {
      ten: 'CRM và LMS trung tâm ngoại ngữ', nhom: 'mau', nguoiLam: 'Bạn luyện: lưu dữ liệu, phân quyền, AI chấm bài',
      anh: 'assets/img/crm-lms.webp', anhDT: 'assets/img/crm-lms-dt.webp', mau: '#3A2A78',
      moTa: 'Theo dõi khách từ lúc hỏi đến khi ghi danh, rồi quản lý lớp và bài tập.',
    },
    {
      ten: 'Đặt lịch spa', nhom: 'mau', nguoiLam: 'Bạn luyện: lịch hẹn, tin nhắn tự động',
      anh: 'assets/img/spa.webp', anhDT: 'assets/img/spa-dt.webp', mau: '#6B332A',
      moTa: 'Khách chọn dịch vụ, chọn giờ trống và nhận nhắc lịch.',
    },
    {
      ten: 'Gọi món nhà hàng', nhom: 'mau', nguoiLam: 'Bạn luyện: giỏ hàng, cập nhật tức thì',
      anh: 'assets/img/nha-hang.webp', mau: '#A3290F',
      moTa: 'Xem thực đơn, gọi món và theo dõi bếp đang làm tới đâu.',
    },
    {
      ten: 'Cửa hàng nội thất', nhom: 'mau', nguoiLam: 'Bạn luyện: trang sản phẩm, đơn hàng',
      anh: 'assets/img/noi-that.webp', mau: '#37503F',
      moTa: 'Bán hàng trên mạng, chọn màu và chất liệu cho từng món.',
    },
    {
      ten: 'Tự động hóa công việc', nhom: 'mau', nguoiLam: 'Bạn luyện: nối công cụ, hẹn giờ, AI phân loại',
      anh: 'assets/img/tu-dong-hoa.webp', anhDT: 'assets/img/tu-dong-hoa-dt.webp', mau: '#22252E',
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
