/* =====================================================================
   DỮ LIỆU "NHẬT PHONG AI"  ·  Thầy chỉ sửa file NÀY mỗi ngày.
   - Thêm trang mới: chép 1 dòng trong APPS, đổi chữ. Ảnh thẻ: chạy
       python cong-cu/chup-anh-the.py <ten-vercel>   → anh/the/<ten-vercel>.jpg
   - Trang chưa làm xong: để link "" → thẻ tự hiện "ĐANG CẬP NHẬT".
   - Chỗ [CHỜ ANH] là em chưa có thông tin thật.
   ===================================================================== */

const SITE = {
  ten: "NHẬT PHONG AI",
  phuDe: "Cổng ứng dụng AI cho giáo dục và kinh doanh",
  nhanHero: "Hơn 15 ứng dụng AI đang chạy thật",
  tieuDe: ["Ứng dụng AI", "cho lớp học", "và công việc của bạn"],
  loiHua: "Ôn tập 3D, quiz lớp học, studio ảnh, thiệp mời, mẫu web bán hàng… Mở là dùng – thầy cô và bạn bè không cần biết lập trình.",
  soLieu: [
    { so: "auto", chu: "Ứng dụng đang chạy" },
    { so: "autoGD", chu: "App giáo dục" },
    { so: "[CHỜ ANH]", chu: "Người đã dùng" },
    { so: "0đ", chu: "Dùng thử" }
  ],
  // 3 ảnh nổi trong phần đầu trang (lấy từ anh/the)
  anhHero: ["anh/the/ontap3d.jpg", "anh/the/ca-phe-hoang-gia.jpg", "anh/the/studio-thiep-moi.jpg"],
  zalo: { ten: "Nhóm Zalo Studio AI", link: "https://zalo.me/g/bpdaphoeyvvg4xaaafax",
          moTa: "Cập nhật app mới, hỏi đáp cách dùng và chia sẻ kinh nghiệm dùng AI." },
  facebookNhom: "https://www.facebook.com/groups/1703456918225381",
  facebook: "https://www.facebook.com/truongng.nhatphong",
  youtube: "https://www.youtube.com/channel/UClFNpnhKqdDVaJ-xwKxAbTA",
  soZalo: "0793576831",  // Zalo nhận đăng ký (anh dặn 28/11)
  tacGia: {
    ten: "Nhật Phong AI",                 // tên thương hiệu (thanh đầu trang, thẻ nổi)
    tieuDeMuc: "Về tác giả",
    hoTen: "Trương Nguyễn Nhật Phong",    // tên thật – chỉ hiện ở mục Về tác giả (anh dặn 28/11)
    // Mỗi đoạn: chữ trong **…** sẽ in đậm
    doan: [
      "Tôi là **Trương Nguyễn Nhật Phong**, giáo viên Tin học – Công nghệ tại Trường Tiểu học Gò Công Tây, với niềm đam mê ứng dụng AI vào dạy học và công việc.",
      "Với mong muốn **\"Cùng quý thầy cô đưa AI vào từng tiết dạy\"**, tôi tự dựng các ứng dụng: ôn tập 3D, trắc nghiệm trên lớp, studio ảnh, thiệp mời, mẫu web bán hàng…",
      "Mỗi ứng dụng đều được thử trên lớp học và công việc thật, thiết kế để người không rành công nghệ cũng mở là dùng được."
    ],
    anh: "anh/thay-phong.jpg",                 // ảnh nhỏ: thanh đầu trang, thẻ nổi
    anhChanDung: "anh/nhat-phong-tron.jpg"  // ảnh tròn lớn ở mục Về tác giả (cắt nửa người từ nhat-phong-chan-dung.jpg)
  }
};

/* 2 KHU VỰC lớn + các nhóm trong từng khu vực */
const KHU_VUC = [
  { id: "giao-duc", ten: "Giáo dục", bieuTuong: "🎓", moTa: "Học liệu 3D, lớp học, học AI cho giáo viên",
    nhom: ["Học liệu 3D", "Lớp học", "Học AI cho giáo viên"] },
  { id: "khac", ten: "Lĩnh vực khác", bieuTuong: "🚀", moTa: "Thiết kế, mẫu web bán hàng, kinh doanh, trợ lý AI",
    nhom: ["Studio thiết kế", "Mẫu web bán hàng", "Kinh doanh", "Trợ lý AI"] }
];

/* DANH SÁCH ỨNG DỤNG – mỗi dòng 1 ứng dụng.
   khuVuc: "giao-duc" | "khac" · nhom: 1 tên trong KHU_VUC · nhan: chữ ở góc (MIỄN PHÍ, MỚI, HOT, MẪU…)
   anh: ảnh thẻ · link: "" = ĐANG CẬP NHẬT · noiBat: true = hiện ở hàng "Nổi bật" */
const APPS = [
  // ---------- GIÁO DỤC ----------
  { ten: "Ôn tập 3D khuôn viên", khuVuc: "giao-duc", nhom: "Học liệu 3D", nhan: "HOT", noiBat: true,
    moTa: "Khuôn viên 3D, mỗi ngôi nhà là một phần bài; trả lời đúng mới qua nhà – ôn tập như chơi game.",
    anh: "anh/the/ontap3d.jpg", link: "https://ontap3d.vercel.app" },
  { ten: "Xe chạy bằng pin 3D", khuVuc: "giao-duc", nhom: "Học liệu 3D", nhan: "MỚI", noiBat: true,
    moTa: "Học sinh tự tháo lắp mô hình xe 3D: lắp đúng mới chạy, thi đua nhóm, có phiếu học tập.",
    anh: "anh/the/xe-chay-pin-3d.jpg", link: "https://xe-chay-pin-3d.vercel.app" },
  { ten: "Vườn ươm Công nghệ 4", khuVuc: "giao-duc", nhom: "Học liệu 3D", nhan: "MỚI",
    moTa: "Vườn ươm 3D tương tác cho Công nghệ 4: chọn cây, gieo hạt, chăm sóc theo từng bài.",
    anh: "anh/the/vuon-uom-cong-nghe-4.jpg", link: "https://vuon-uom-cong-nghe-4.vercel.app" },
  { ten: "Trắc nghiệm trực tiếp – Lớp học vui", khuVuc: "giao-duc", nhom: "Lớp học", nhan: "MIỄN PHÍ", noiBat: true,
    moTa: "Giáo viên tạo câu hỏi, học sinh trả lời ngay trên lớp, có tỷ luyện và khám phá 3D.",
    anh: "anh/the/quiz-lop-hoc.jpg", link: "https://quiz-lop-hoc.vercel.app" },
  { ten: "Thầy Phong Học AI", khuVuc: "giao-duc", nhom: "Học AI cho giáo viên", nhan: "2.590K", noiBat: true,
    moTa: "Các khóa học AI 2.590.000đ, học trọn đời, cập nhật thường xuyên: video, ghi chú và bản đồ kiến thức.",
    anh: "anh/the/thay-phong-hoc-ai.jpg", link: "https://thay-phong-hoc-ai.vercel.app" },
  { ten: "Workshop Đội Trợ Lý AI SubAgent", khuVuc: "giao-duc", nhom: "Học AI cho giáo viên", nhan: "WORKSHOP", noiBat: true,
    moTa: "Một buổi tối, mang về bộ khung xây đội trợ lý AI SubAgent đúng DNA của bạn.",
    anh: "anh/the/workshop-subagent.jpg", link: "https://workshop-subagent.vercel.app" },
  { ten: "Học tài liệu, chia việc cho Agent", khuVuc: "giao-duc", nhom: "Học AI cho giáo viên", nhan: "",
    moTa: "Đưa tài liệu cho AI học xong, tự chia việc cho đội Agent – trang giới thiệu Skill.",
    anh: "anh/the/nhat-phong-ai-subagent-skill-page.jpg", link: "https://nhat-phong-ai-subagent-skill-page.vercel.app" },
  { ten: "Bộ lệnh AI soạn KHBD", khuVuc: "giao-duc", nhom: "Học AI cho giáo viên", nhan: "",
    moTa: "Câu lệnh soạn sẵn ra khung kế hoạch bài dạy có tích hợp năng lực số.", anh: "", link: "" },
  { ten: "Đề ôn hằng tuần từ KHBD", khuVuc: "giao-duc", nhom: "Lớp học", nhan: "",
    moTa: "Từ kế hoạch bài dạy tự ra đề ôn ngắn cho học sinh mỗi tuần.", anh: "", link: "" },

  // ---------- LĨNH VỰC KHÁC ----------
  { ten: "Studio Ảnh Thương Hiệu", khuVuc: "khac", nhom: "Studio thiết kế", nhan: "MIỄN PHÍ", noiBat: true,
    moTa: "Tải ảnh, dán nội dung – ra ảnh có tiêu đề, huy hiệu thương hiệu, khổ 4:5 / 1:1 / 9:16.",
    anh: "anh/the/studio-anh-thuong-hieu.jpg", link: "https://studio-anh-thuong-hieu.vercel.app" },
  { ten: "Studio Thiệp Mời", khuVuc: "khac", nhom: "Studio thiết kế", nhan: "MIỄN PHÍ",
    moTa: "Thiệp mời sự kiện có ảnh diễn giả, khách mời, mã QR; tải PNG hoặc PDF trong vài giây.",
    anh: "anh/the/studio-thiep-moi.jpg", link: "https://studio-thiep-moi.vercel.app" },
  { ten: "App Tạo Ảnh Thương Hiệu Cá Nhân", khuVuc: "khac", nhom: "Studio thiết kế", nhan: "",
    moTa: "Trợ lý AI viết câu theo ảnh, ghép thành ảnh thương hiệu cá nhân.",
    anh: "anh/the/app-tao-anh-thuong-hieu-ca-nhan.jpg", link: "https://app-tao-anh-thuong-hieu-ca-nhan.vercel.app" },
  { ten: "Cà Phê Hoàng Gia", khuVuc: "khac", nhom: "Mẫu web bán hàng", nhan: "MẪU", noiBat: true,
    moTa: "Web quán cà phê: video ly vàng chạy theo thanh cuộn, thực đơn, giỏ hàng, đặt bàn.",
    anh: "anh/the/ca-phe-hoang-gia.jpg", link: "https://ca-phe-hoang-gia.vercel.app" },
  { ten: "Nhà Hàng Hương Việt", khuVuc: "khac", nhom: "Mẫu web bán hàng", nhan: "MẪU",
    moTa: "Web nhà hàng món Việt: hero video món ăn theo thanh cuộn, thực đơn, đặt bàn.",
    anh: "anh/the/nha-hang-huong-viet-sigma.jpg", link: "https://nha-hang-huong-viet-sigma.vercel.app" },
  { ten: "Sen Spa", khuVuc: "khac", nhom: "Mẫu web bán hàng", nhan: "MẪU",
    moTa: "Web spa: hoa sen nở theo thanh cuộn, dịch vụ, combo, đặt lịch hẹn.",
    anh: "anh/the/sen-spa-mau.jpg", link: "https://sen-spa-mau.vercel.app" },
  { ten: "KOL AI Skill World", khuVuc: "khac", nhom: "Kinh doanh", nhan: "HOT",
    moTa: "Sàn Skill câu lệnh soạn sẵn cho ChatGPT & Gemini: ảnh thương hiệu, poster, caption chốt đơn.",
    anh: "anh/the/kynangaichatgpt.jpg", link: "https://kynangaichatgpt.vercel.app" },
  { ten: "Nghiên cứu cơ hội khởi nghiệp", khuVuc: "khac", nhom: "Kinh doanh", nhan: "",
    moTa: "Tổng hợp ngành nghề, cơ hội và rủi ro để chọn hướng kinh doanh online.",
    anh: "anh/the/startup-research-beta.jpg", link: "https://startup-research-beta.vercel.app" },
  { ten: "Yến Sào Gia Tường", khuVuc: "khac", nhom: "Kinh doanh", nhan: "",
    moTa: "Yến sào thiên nhiên, làm sạch thủ công, đóng gói quà biếu tại Đồng Tháp.", anh: "", link: "" },
  { ten: "Công Xưởng 3D", khuVuc: "khac", nhom: "Trợ lý AI", nhan: "",
    moTa: "Văn phòng 3D của đội trợ lý AI: mỗi Agent một nhân vật, xem ai đang làm việc gì.",
    anh: "anh/the/cong-xuong-3d.jpg", link: "https://cong-xuong-3d.vercel.app" },
  { ten: "Uyển Nhi – Trợ lý nhắc việc", khuVuc: "khac", nhom: "Trợ lý AI", nhan: "",
    moTa: "Ghi việc cần làm, đặt giờ nhắc – trợ lý nhỏ gọn cho mỗi ngày.",
    anh: "anh/the/uyen-nhi-troly-nhac-viec.jpg", link: "https://uyen-nhi-troly-nhac-viec.vercel.app" }
];

/* BẢNG GIÁ – gia "" = "Liên hệ" · noiBat: true = gói được tô nổi */
const GOI = [
  { ten: "Dùng thử", gia: "0đ", moTa: "Dùng ngay các ứng dụng miễn phí.",
    quyenLoi: ["Ứng dụng có nhãn MIỄN PHÍ", "Vào nhóm Zalo hỏi đáp", "Cập nhật app mới"], nut: "Vào kho ứng dụng", link: "#kho", noiBat: false },
  { ten: "Trọn bộ khóa học AI", gia: "2.590.000đ", moTa: "Học trọn đời – đúc kết từ chính quá trình Nhật Phong tự học và làm AI thật.",
    quyenLoi: ["Học trọn đời, một lần đăng ký", "Cập nhật bài mới thường xuyên", "Video, ghi chú, bài thực hành từng bước", "Hỏi đáp trong nhóm Zalo"], nut: "Đăng ký học", link: "#dang-ky", noiBat: true, nhanNoiBat: "KHÓA HỌC" },
  { ten: "Bộ lệnh AI soạn KHBD", gia: "39.000đ", moTa: "Câu lệnh soạn KHBD tích hợp năng lực số.",
    quyenLoi: ["Câu lệnh cho Tin học, Công nghệ", "Hướng dẫn dán và chỉnh", "Cập nhật khi có mẫu mới"], nut: "Đăng ký", link: "#dang-ky", noiBat: false },
  { ten: "Làm app / web riêng", gia: "", moTa: "Nhật Phong AI dựng app, web bán hàng theo nhu cầu.",
    quyenLoi: ["Mẫu web bán hàng như Cà Phê, Spa", "App riêng cho tổ, trường", "Hỗ trợ qua Zalo"], nut: "Để lại liên hệ", link: "#dang-ky", noiBat: false }
];
