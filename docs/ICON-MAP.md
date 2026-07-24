# 🎨 ICON STANDARDIZATION MAP

Chuẩn hoá theo Design System: **UI glyph = Lucide SVG (stroke 2px, currentColor)**, **KHÔNG emoji**.
Icon **minh họa brand** (bình tưới, lá, quả ngọt…) = PNG, giữ nguyên.

---

## 1. Emoji (bản Mobile) → Lucide SVG symbol

| Emoji cũ | Ngữ cảnh dùng | Symbol mới (`#id`) |
|---|---|---|
| 🔔 | Thông báo | `#i-bell` |
| 🔍 | Tìm kiếm | `#i-search` |
| 📷 | Chụp ảnh | `#i-camera` |
| 🖼 | Ảnh trong máy | `#i-image` |
| 📄 | Tệp khác / bài viết | `#i-file-text` |
| 📌 | Ghim / note trong Sổ tay | `#i-pin` |
| 📖 | Đọc bài / ví dụ | `#i-book-open` |
| 🏷 | Nhãn / template / giá | `#i-tag` |
| 🛡 | Uy tín / bảo chứng | `#i-shield` |
| 💬 | Phòng chat / bình luận | `#i-message-circle` |
| ⬇ | Tải mẫu về | `#i-download` |
| 📱 | Điện thoại / OTP | `#i-smartphone` |
| ✉ | Email OTP | `#i-mail` |
| 🕘 | Lịch sử / chờ duyệt | `#i-clock` |
| ✏ | Sửa (Sổ tay, thương hiệu) | `#i-pencil` |
| ✍ | Viết / soạn | `#i-pen-line` |
| ➤ 👉 | Gửi / tiếp | `#i-send` |
| ✓ | Xác nhận / active | `#i-check` |
| ✕ | Đóng | `#i-x` |
| → ← | Điều hướng | `#i-arrow-right` / `#i-arrow-left` |

> **🍊 (và các emoji trái cây):** KHÔNG map sang Lucide — đây là *minh họa*, thay bằng **PNG brand** `assets/icons/qua-ngot.png` (hoặc icon phù hợp).

## 2. Glyph phổ biến (chuẩn hoá chung 2 bản)

`#i-chevron-right` `#i-chevron-left` `#i-chevron-down` `#i-plus` `#i-more-horizontal`
`#i-copy` `#i-bookmark` (Ghi vào sổ) `#i-settings` `#i-log-out` `#i-user` `#i-trash`

## 3. Cách dùng

```html
<!-- 1) paste components/icon-sprite.html một lần ở đầu <body> -->
<!-- 2) gọi icon: -->
<svg class="icon icon--md"><use href="#i-bell"></use></svg>
<button class="icon-btn"><svg class="icon icon--sm"><use href="#i-x"></use></svg></button>
```
Màu tự theo `color` của phần tử cha (currentColor). Size qua class `.icon--sm|md|lg`.

---

## 4. Hợp nhất bộ PNG minh họa (11 icon — union)

| File | Desktop(1) | Mobile(9) | Ẩn dụ |
|---|:--:|:--:|---|
| `binh-tuoi.png` | ✅ | ✅ | bình tưới — nuôi dưỡng / Studio nav |
| `la.png` | ✅ | ✅ | lá — kinh nghiệm / Kinh nghiệm nav |
| `qua-ngot.png` | ✅ | ✅ | quả ngọt — kết quả / Cá nhân nav |
| `re.png` | ✅ | ✅ | rễ — nền tảng / Cộng đồng nav |
| `gio.png` | ✅ | ✅ | gió |
| `hoa-thom.png` | ✅ | ✅ | hoa thơm |
| `chien-luoc.png` | ✅ | ❌ | cờ/chiến lược *(chỉ Desktop)* |
| `di-san.png` | ✅ | ❌ | di sản *(chỉ Desktop)* |
| `canh.png` | ❌ | ✅ | cành *(chỉ Mobile)* |
| `dat.png` | ❌ | ✅ | đất *(chỉ Mobile)* |
| `nang.png` | ❌ | ✅ | nắng *(chỉ Mobile)* |

➡️ Đã copy tất cả **11 file** vào `assets/icons/` (union). Không còn thiếu icon giữa 2 bản.

**Bottom nav / Rail dùng PNG:** Cộng đồng=`re`, Chat AI/Studio=`binh-tuoi`, Kinh nghiệm=`la`, Cá nhân=`qua-ngot`.

> ⚠️ **Còn thiếu (flag bổ sung):** DS chưa có bản vẽ đồng bộ cho `chien-luoc`/`di-san` ở Mobile và `canh`/`dat`/`nang` ở Desktop — cần designer xuất cùng style để dùng chéo thiết bị.
