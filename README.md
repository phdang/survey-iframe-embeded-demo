# ☀️ Morning Habits Survey Hub

Dự án là một nền tảng Web tĩnh (Static Web) cho phép quản trị viên nhúng nhanh các biểu mẫu khảo sát (Google Forms, Typeform,...) và tạo liên kết rút gọn để chia sẻ nhanh chóng. Trang web được thiết kế tối ưu cho thiết bị di động và hoạt động hoàn hảo trên cả trình duyệt ẩn danh.

## ✨ Tính năng nổi bật
* **URL nén siêu gọn:** Sử dụng thư viện `LZ-String` để nén URL khảo sát vào tham số truy vấn `?q=`, giúp link chia sẻ ngắn gọn mà không cần cơ sở dữ liệu.
* **Chế độ ẩn danh:** Không sử dụng Cookie hay LocalStorage, đảm bảo quyền riêng tư và hoạt động mọi nơi.
* **Giao diện quản trị thông minh:** Tự động ẩn bảng điều khiển khi người dùng truy cập qua link chia sẻ để tập trung vào khảo sát.
* **Mobile First:** Giao diện Responsive cực tốt, hỗ trợ các thao tác chạm và chống lỗi phóng to (zoom) trên smartphone.
* **Tương tác nhanh:** Nút Copy tích hợp icon trạng thái giúp quản trị viên thao tác chuyên nghiệp.

## 🚀 Hướng dẫn sử dụng & Trải nghiệm

### 1. Dành cho Quản trị viên (Tạo link)
1. Truy cập vào trang web của bạn trên GitHub Pages.
2. Dán đường dẫn biểu mẫu khảo sát (ví dụ Google Forms) vào ô nhập liệu.
3. Nhấn nút **Tải**.
   - Khung khảo sát sẽ hiện ra bên dưới để bạn xem trước.
   - Một **Link chia sẻ** sẽ tự động xuất hiện.
4. Nhấn vào **biểu tượng Copy** để lấy link gửi cho người dùng hoặc tạo mã QR.

### 2. Dành cho Người dùng (Trải nghiệm)
- Khi người dùng click vào link có dạng `...github.io/?q=...`:
  - Hệ thống tự động giải nén và nạp khảo sát.
  - Bảng điều khiển Admin sẽ bị ẩn đi để tránh gây xao nhãng.
  - Người dùng thực hiện khảo sát ngay trên giao diện chuyên nghiệp và nhận thông báo quà tặng.

## 🛠️ Công nghệ sử dụng
* **Frontend:** HTML5, CSS3 (Flexbox/Grid), JavaScript (ES6+).
* **Library:** [LZ-String](https://pieroxy.net/blog/pages/lz-string/index.html) (Nén dữ liệu mức cao).
* **Icons:** Font Awesome 6.
* **Hosting:** GitHub Pages.

## 📝 Lưu ý quan trọng
- **X-Frame-Options:** Một số trang web chặn nhúng vào Iframe. Hãy đảm bảo bạn sử dụng link công khai (Public link) của các công cụ khảo sát.
- **Tính bảo mật:** Vì đây là trang web tĩnh, tham số `q` chứa URL gốc ở dạng mã hóa nén. Bất kỳ ai có kiến thức kỹ thuật đều có thể giải mã ngược lại để xem URL gốc.

---
*Phát triển bởi **phdang** - 2026*