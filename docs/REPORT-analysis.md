# 📋 BÁO CÁO PHÂN TÍCH & CHUẨN BỊ CẮT MODULE — "CÂY THƯƠNG HIỆU"

> Nguồn: 2 bản prototype High-Fidelity
> - **Desktop (1):** `Cay Thuong Hieu Web Hi-Fi v1.dc.html`
> - **Mobile (9):** `CayThuongHieuApp.dc.html`
>
> File này là tài liệu tham chiếu chính cho việc cắt sang HTML/CSS modular. Đọc trước khi làm bất kỳ component nào.

---

## 0. Tổng quan kỹ thuật

| Hạng mục | Desktop (1) | Mobile (9) |
|---|---|---|
| File chính | `Cay Thuong Hieu Web Hi-Fi v1.dc.html` (~229KB) | `CayThuongHieuApp.dc.html` (~213KB) |
| Kiểu file | Export `.dc.html` (DomCanvas): template `{{var}}` + `<sc-if>` + `support.js` runtime | Giống hệt |
| Kiến trúc | **Single-Page App**: mọi "màn hình" là *state toggle* (`isFeed/isStudio/isKinh/isProfile`) + overlay | Giống hệt |
| Design System | Link 5 file token (`colors/typography/spacing/effects/fonts.css`) + `_ds_bundle.js` | **KHÔNG link token nào** — nhúng `@font-face` inline |
| Dùng CSS Variables? | ❌ 0 lần (hardcode hex) | ❌ 0 lần (hardcode hex) |
| Icon | **107 `<svg>` (Lucide)** + PNG minh họa | **0 `<svg>`** — dùng **90 emoji** + PNG minh họa |

**Chiến lược cắt:** SPA state-driven → tách các state-view và overlay thành partial component/page riêng. Bộ token DS có sẵn nhưng chưa bản nào wire — chuẩn hóa bằng CSS Variables ngay khi cắt.

---

## PHẦN 1: MAPPING MÀN HÌNH

### A. 4 Tab điều hướng chính (khớp 1:1)

| Screen ID | Tên (Desktop) | Mobile tương ứng | Khác biệt Layout |
|---|---|---|---|
| **CT-A1** | Tab **Chat AI / Studio** (`isStudio`) | Tab Chat AI (`isStudio`) | DT: khung chat giữa, rail trái cố định. MB: full-width, composer ghim đáy |
| **CT-A2** | Tab **Cộng đồng** (`isFeed`) | Tab Cộng đồng (`isFeed`) | Nội dung y hệt ("Bạn muốn hỏi gì bà con?", feed post) |
| **CT-A3** | Tab **Kinh nghiệm** (`isKinh`) | Tab Kinh nghiệm (`isKinh`) | Y hệt: 3 block Video / Ví dụ thực tiễn / Template. DT nhiều cột hơn |
| **CT-A4** | Tab **Cá nhân — Cây Thương Hiệu** (`isProfile`) | Tab Cá nhân (`isProfile`) | DT: cây + "Cài đặt thương hiệu". MB: có nút **"Sửa"** cây → mở CT-B9 |

### B. Trang & Overlay chức năng chính

| Screen ID | Tên (Desktop) | Mobile tương ứng | Khác biệt Layout (QUAN TRỌNG) |
|---|---|---|---|
| **CT-B1** | Luồng Onboarding (trong Studio) | Luồng Onboarding | DT có **THANH DEMO S1–S10** để preview; MB không có (flow thật) |
| **CT-B2** | Popup **Zalo/Email OTP** | Popup Zalo OTP | Cả 2 có `isZaloV`+`isEmailV`. DT = popup giữa; MB = overlay z cao |
| **CT-B3** | Popup **sau OTP** (tên user + tên thương hiệu) | *(gộp trong flow)* | DT tách popup riêng; MB xử lý trong sheet |
| **CT-B4** | **Ngăn kéo Sổ tay** (drawer phải) | **Trang Sổ tay** (trang con full-screen) | 🔴 DT = side-drawer; MB = **sub-page riêng** |
| **CT-B5** | Trang **Quản lý thương hiệu** | Trang Quản lý thương hiệu | Khớp |
| **CT-B6** | Popup **Cài đặt thương hiệu** | Trang **Cài đặt thương hiệu** | DT = popup; MB = **trang con** |
| **CT-B7** | Popup **Tạo thương hiệu mới** | **Bottom sheet** Tạo thương hiệu mới | DT = modal giữa; MB = sheet trượt đáy |
| **CT-B8** | *(không có)* | **Bottom sheet Sửa thông tin thương hiệu** | 🟡 Chỉ Mobile |
| **CT-B9** | *(không có)* | **Phòng chat nhánh Cây** (từ Cá nhân) | 🔴 **Unique Mobile** — chat bồi đắp nhánh cây |
| **CT-B10** | *(không có)* | **Phòng chat khác** (mở mới) | 🟡 Chỉ Mobile |
| **CT-B11** | Popup **Xem trước mẫu** (Template) | Popup Xem trước mẫu | Khớp |
| **CT-B12** | Popup **Đọc bài ví dụ thực tiễn** | *(dùng chung Trình xem)* | 🟡 DT có reader riêng |
| **CT-B13** | **Trình xem Video/Bài** (mock) | Trình xem Video/Bài | Khớp |
| **CT-B14** | Popup **Gửi câu hỏi cho Admin** | Popup Gửi câu hỏi cho Admin | DT popup / MB sheet |

### C. Overlay nhỏ / State phụ

| Screen ID | Desktop | Mobile | Ghi chú |
|---|---|---|---|
| **CT-C1** | Popup **"Dặn AI nhớ"** | **Bottom sheet** "Dặn AI nhớ" | Modal vs Sheet |
| **CT-C2** | **Toast "Đã ghi vô sổ"** | Toast "Đã ghi vô sổ" | Khớp |
| **CT-C3** | *(menu lưu inline)* | **Sheet Ghi vô sổ tay** (chip lưu bài) | MB tách sheet riêng |
| **CT-C4** | *(không có)* | **Sheet Xác nhận đổi thương hiệu** | Chỉ Mobile |
| **CT-C5** | *(không có)* | **Sheet Xác nhận tên "Bài của nhà mình xong rồi!"** | Chỉ Mobile |
| **CT-C6** | *(không có)* | ~~Màn Bình luận~~ (**đã bỏ ở v2.4**) | Dead code — bỏ khi cắt |

---

## PHẦN 2: BÓC TÁCH COMPONENT

### 2.1 — GLOBAL COMPONENTS (dùng chung)

| Component | Desktop | Mobile | State / Responsive |
|---|---|---|---|
| **Nav / Điều hướng** | `LEFT RAIL` 280px cố định, viền phải 3px | `BOTTOM NAV` 4 nút (grid `1fr 1.2fr 1fr 1fr`) + `SIDEBAR` overlay | 🔴 rail dọc ↔ tab đáy. Active = `#068043`; Studio là nút nổi (shadow `3px 3px 0`) |
| **Brand Switcher** | Nút trong rail, dropdown | Nút trong Sidebar, dropdown | mở/đóng menu; item active có ✓ |
| **Account/Notification menu** | Trong rail (icon SVG) | Trong Sidebar (**emoji 🔔**) | Badge số "2"; mở/đóng |
| **Button (Primary/CTA)** | viền đen 2px, radius 12px, hard-shadow `4px 4px 0 #191919` | Giống | **Hover:** nâng shadow/-1px · **Press:** `(2px,2px)`, mất shadow · **Disabled:** giảm đậm |
| **Icon Button** | SVG Lucide stroke 2px | PNG/emoji | Xem audit B1 |
| **Form Input / Textarea** | viền đen, radius, placeholder `#8aa093` | viền đen, placeholder `#7a8680` | Focus, filled; ⚠️ placeholder khác màu |
| **Card** (feature/post/article) | trắng, viền đen 2px, hard-shadow | Giống | Hover nâng shadow |
| **Chat Bubble** | AI trái / user phải + action row | Giống | Copy, Ghi vào sổ... |
| **Chat Composer** | thanh nhập ghim | ghim đáy phone | + attach, gửi |
| **Badge / Chip** | pending/answered/rejected, đếm số | Giống | |
| **Modal / Popup** | modal căn giữa + scrim đen 40% | 🔴 **Bottom Sheet** trượt đáy | Cùng nội dung, khác cơ chế |
| **Toast** | trượt, auto-dismiss (`fadeHl`) | Giống | |
| **Tabs (nội bộ Kinh nghiệm)** | Video / Ví dụ / Template | Giống | active màu/underline |
| **Avatar** | profile-*.jpg | Giống | |

**Quy luật Responsive cần code:** `Modal (DT) → Bottom Sheet (MB)`, `Drawer phải (DT) → Sub-page (MB)`, `Left Rail (DT) → Bottom Nav + Sidebar (MB)`.

### 2.2 — SPECIFIC / UNIQUE COMPONENTS

| Xuất hiện ở | Component đặc thù |
|---|---|
| **CT-A1 Studio** | Room Picker (4 phòng: Câu chuyện của Tiệm / Bài đăng MXH / Sáng tạo hình ảnh / Sáng tạo video); Message action bar |
| **CT-A3 Kinh nghiệm** | Video card; Article/Case card ("Đọc 3 phút · Chuyện thật"); Template card ("Dùng mẫu này") |
| **CT-A4 Cá nhân** | 🌳 **Tree Model** (`tree-model.jpg` — "Cây 3 tầng"); Insight/trend card; "Bài viết đã đăng" list (pending/answered) |
| **CT-B1 Onboarding** | Demo Stepper S1–S10 (chỉ Desktop); warn-bar `obWarnBarTop` |
| **CT-B4 Sổ tay** | Note item + pin, Sửa/Bỏ/Lưu, empty "Sổ còn trống" |
| **CT-B9 (Mobile)** | Tree-branch chat: "Đang bổ sung nhánh…", "Lưu vô nhánh cây", "Về lại Cây Thương Hiệu" |
| **CT-B2 OTP** | OTP input group Zalo/Email |

---

## PHẦN 3: CẤU TRÚC FILE HTML (hướng Responsive gom chung)

```
build-modular/
├── assets/  (icons/ 11 PNG union · images/ · fonts/)
├── css/
│   ├── tokens/  colors.css typography.css spacing.css effects.css  (+ tokens.css gộp)
│   ├── base.css        # reset + font-face + body
│   ├── layout.css      # 3 pattern responsive
│   └── components.css
├── components/  nav-rail · nav-bottom · sidebar-drawer · brand-switcher · account-menu ·
│                button · icon-button · form-input · card-* · product-tree · chat-bubble ·
│                chat-composer · room-picker · badge · chip-save · tabs · avatar · modal ·
│                toast · note-item · icon-sprite.svg
├── pages/  studio-chat · community-feed · knowledge-base · profile-brand-tree · onboarding ·
│           brand-manage · brand-settings · notebook · content-viewer · chat-branch
└── overlays/  otp-verify · template-preview · ask-admin · remember-ai · save-to-notebook ·
              create-brand · edit-brand · confirm-switch-brand
```

**Naming:** 1 file/màn hình, phân biệt hình thái bằng class `.is-desktop`/`.is-mobile` hoặc `@media (min-width:1024px)`. Chỉ tách hẳn: `nav-rail` vs `nav-bottom`+`sidebar`, và `chat-branch` (mobile-only).

---

## PHẦN 4: DESIGN AUDIT — ĐIỂM CHƯA ĐỒNG BỘ

### 🔴 A. Thiếu màn hình / Component
- **A1 — Mobile có, Desktop thiếu:** CT-B9 (chat nhánh cây), CT-B10 (chat khác), CT-B8 (sửa thương hiệu), CT-C4/C5.
- **A2 — Desktop có, Mobile thiếu:** CT-B3 (popup đặt tên sau OTP tách riêng); THANH DEMO S1–S10.
- **A3 — Dead screen:** Mobile còn "Màn Bình luận — đã bỏ ở v2.4" → xóa.
- **A4 — Sổ tay khác kiến trúc:** DT drawer / MB sub-page.

### 🟡 B. Sai lệch Design System
- **B1 🔴 Icon:** Desktop 107 `<svg>` Lucide · Mobile 0 SVG, dùng **90 emoji** (📌📖📷🖼🍊🏷🛡🔍💬🔔👉…). DS ghi rõ "dùng Lucide, không emoji" → Mobile vi phạm.
- **B2 Bộ PNG lệch:** DT `{binh-tuoi, chien-luoc, di-san, gio, hoa-thom, la, qua-ngot, re}` (8) · MB `{binh-tuoi, canh, dat, gio, hoa-thom, la, nang, qua-ngot, re}` (9). Union = 11.
- **B3 Màu drift:** placeholder DT `#8aa093` ↔ MB `#7a8680`; muted DT `#a9c4b2/#c8d8cd` ↔ MB `#98a89e/#a8bfb0`; canvas DT `#f6faf7` ↔ MB `#f6faf6`.
- **B4 Token mồ côi:** cả 2 hardcode hex, 0 `var(--)`. DT link token nhưng không xài; MB không link.
- **B5 Typography lệch scale:** dùng size ngoài token (13/15/17/19px); MB hero 40px, DT max 28px.
- **B6 Font loading khác:** DT link `tokens/fonts.css`; MB `@font-face` inline `assets/fonts/`.

### 🟠 C. Đứt gãy UX Desktop → Mobile
- **C1 Sổ tay:** DT drawer (không rời trang) ↔ MB rời sang trang con.
- **C2 Cài đặt thương hiệu:** DT popup ↔ MB full page.
- **C3 Nhánh cây:** MB có chat bồi đắp nhánh (CT-B9); DT chưa có.
- **C4 Onboarding:** DT lộ thanh Demo S1–S10 (công cụ nội bộ) — không để lọt production.
- **C5 Modal→Sheet:** CT-B3 (đặt tên sau OTP) không có sheet MB tương ứng.

---

## ✅ KHUYẾN NGHỊ (thứ tự thực hiện)
1. **Wire DS bằng CSS Variables** — 1 nguồn `css/tokens/`, xử lý B3/B4/B5. *(→ đang làm)*
2. **Thống nhất icon:** Lucide SVG cho UI glyph, bỏ emoji mobile (B1); hợp nhất PNG (B2). *(→ đang làm)*
3. **Layout base:** util `Modal↔Sheet`, `Drawer↔Subpage`, `Rail↔BottomNav`. *(→ đang làm)*
4. **Bổ sung Desktop:** Chat nhánh cây (A1/C3).
5. **Xóa rác:** Màn Bình luận v2.4, Thanh Demo (A3/C4).
6. Cắt 4 tab chính → overlay → mobile-only.

## GIÁ TRỊ CHỐT (single source of truth khi có drift)
- Placeholder: **`#7a8680`** (chọn bản đậm hơn, dễ đọc — mobile).
- Muted text: **`#4d5a53`** (theo token DS gốc); muted border/line: **`#a8bfb0`**.
- Canvas ngoài: **`#f6faf7`**; nền tint: **`#d4fae7`**.
- Type scale: bổ sung 13/15/17 vào token chính thức (thực tế dùng nhiều).
