# 🏄 SURF! — Ocean Conservation Endless Surfer

Game lướt sóng phong cách **Microsoft Edge Surf** kết hợp hệ thống **Quiz giáo dục bảo vệ môi trường biển**, được xây dựng hoàn toàn bằng **HTML5 Canvas, CSS3 và Vanilla JavaScript (ES6+)** — không cần framework hay bước build, mở là chơi được ngay.

🌐 **Live Demo:** [hikarot.github.io/game-surf](https://hikarot.github.io/game-surf/)

---

## ✨ Tính năng nổi bật

- **Lối chơi lướt sóng mượt mà (Canvas 2D):**
  - Điều khiển tự do bằng **chuột**, bàn phím (`←` `→` hoặc `A` `D`), hoặc cảm ứng trên thiết bị di động.
  - **Tăng tốc Nitro Boost:** Giữ **Chuột Trái** hoặc phím **`Shift`** để bứt tốc (có thanh năng lượng hồi phục).
  - **Đổi nhân vật nhanh** ngay trong lúc chơi bằng phím **`Space`** hoặc nút trên HUD.
  - Tạm dừng nhanh bằng phím **`P`**.
- **3 chế độ chơi (Độ khó tăng dần):**
  - 🌊 **Dễ:** 3 mạng (`❤️`) · 5 câu hỏi
  - 🏄 **Trung Bình:** 2 mạng (`❤️`) · 8 câu hỏi
  - ⚡ **Khó:** 1 mạng (`❤️`) · 10 câu hỏi
- **Hệ thống Power-up & Combo:**
  - Thu thập vật phẩm tăng điểm, tích chuỗi **Combo**, kích hoạt **Khiên bảo vệ (Shield)**, **Nam châm hút vật phẩm (Magnet)** và **Làm chậm (Slow)**.
- **Quiz Bảo Vệ Môi Trường Biển:**
  - Ngân hàng câu hỏi thực tế về rác thải nhựa, vi nhựa, rạn san hô và hệ sinh thái đại dương (đồng hồ đếm ngược 15 giây mỗi câu).
  - Hiển thị giải thích kiến thức (**Fact**) sau mỗi câu trả lời và bảng báo cáo tỉ lệ đúng/sai khi kết thúc ván.
  - Mở khóa **Huy Hiệu Bảo Vệ Đại Dương ("Hiệp Sĩ Biển Xanh")** kèm thưởng **+5,000 điểm** khi hoàn thành xuất sắc.
- **Bảng Xếp Hạng (Top 10):**
  - Tự động lưu điểm cao và kỷ lục cá nhân bằng `localStorage`.

---

## 🛠️ Công nghệ sử dụng

- **HTML5 & Canvas 2D API** — Vẽ nhân vật, chướng ngại vật, hiệu ứng sóng nước và hạt (particles) trực tiếp bằng code.
- **CSS3** — Giao diện hiện đại, hiệu ứng chuyển động mượt mà và responsive.
- **Vanilla JavaScript (ES6+)** — Game loop, xử lý va chạm, hệ thống Quiz và lưu trữ `localStorage`.

---

## 📁 Cấu trúc thư mục

```text
game-surf/
├── index.html          # Giao diện chính (Menu, HUD, Quiz Modal, Game Over, Leaderboard)
├── style.css           # Giao diện & hiệu ứng CSS
├── app.js              # Bản gộp chạy trực tiếp (không cần server)
├── db.json             # Dữ liệu chủ đề & bộ câu hỏi môi trường biển
└── src/                # Mã nguồn tách module
    ├── assets.js       # Sprite vẽ bằng Canvas 2D
    ├── entities.js     # Thực thể (người chơi, chướng ngại vật, vật phẩm)
    ├── game.js         # Game engine & vòng lặp chính
    ├── questions.js    # Ngân hàng câu hỏi Quiz
    ├── quiz.js         # Logic hiển thị & chấm điểm Quiz
    ├── renderer.js     # Render bối cảnh sóng biển & hiệu ứng
    └── ui.js           # Điều khiển HUD, màn hình menu & bảng xếp hạng
```

---

## 🚀 Cách chạy dự án

Không cần cài đặt thư viện:

1. Clone repository:
   ```bash
   git clone https://github.com/Hikarot/game-surf.git
   ```
2. Mở trực tiếp file `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc chạy qua **Live Server** trong VS Code.

---

## 👤 Tác giả

- **Lý Tuấn Tài** — [github.com/Hikarot](https://github.com/Hikarot)
