# 🏗️ BUILD & TEST PLAN — Dựng và kiểm tra từng trang

> Nền tảng đã xong: `tokens.css · base.css · layout.css · components.css` + 15 partial + gallery.
> Kế hoạch này dựng các **page** (ghép component) và **kiểm thử từng trang** theo cổng cố định.
> Hướng: responsive gom chung (1 file/màn hình), hệ Modern Soft. Ref: `REPORT-analysis.md`, `DESIGN-DIRECTION.md`.

---

## A. SCAFFOLD CHUNG (mọi page dùng lại)

Mỗi full-page = **App Shell**:
```html
<head> link tokens/base/layout/components.css </head>
<body>
  <!-- icon sprite inline (1 lần) -->
  <div class="app">
    <!-- NAV RAIL (desktop, .nav--rail) -->
    <main class="app__main">
      <header class="page-head">…tiêu đề màn / brand switcher (mobile)…</header>
      <section class="page-body">…NỘI DUNG TAB…</section>
    </main>
    <!-- NAV BOTTOM (mobile, .nav--bottom) -->
  </div>
  <!-- SIDEBAR DRAWER (mobile overlay) -->
  <!-- OVERLAYS / SHEETS -->
  <!-- TOAST REGION -->
</body>
```

**Cần bổ sung nhỏ vào foundation (Phase 0):**
1. Tiện ích hiển thị theo breakpoint: `.show-desktop` / `.show-mobile` (để cùng lúc có rail + bottom nav trong 1 file, tự ẩn/hiện ở 1024px).
2. `.page-head` (thanh tiêu đề trên cùng — mobile hiện hamburger + tên màn; desktop có thể ẩn).
3. `page-head` toggle mở `sidebar` (mobile) / `notebook` drawer.
4. `js/ui.js` nhỏ: mở/đóng overlay, sheet, sidebar, chuyển tab (chỉ toggle class/hidden — không framework).

---

## B. DANH SÁCH PAGE & THÀNH PHẦN GHÉP

| Thứ tự | Page (file) | Screen ID | Ghép từ component | Block đặc thù cần dựng |
|---|---|---|---|---|
| 1 | `pages/studio-chat.html` | CT-A1 | shell, nav, chat-bubble, chat-composer | **Room Picker** (4 phòng), warn-bar onboarding, state: picker ↔ chat |
| 2 | `pages/community-feed.html` | CT-A2 | shell, nav, card(post), composer, badge, avatar | Ô "hỏi bà con", feed post (pending/answered/rejected) |
| 3 | `pages/knowledge-base.html` | CT-A3 | shell, nav, tabs, card(video/article/template) | 3 danh sách theo tab |
| 4 | `pages/profile-brand-tree.html` | CT-A4 | shell, nav, card, badge | **Tree Model** (`tree-model.jpg`), insight card, "Bài đã đăng", nút Sửa→chat-branch (mobile) |
| 5 | `pages/notebook.html` | CT-B4 | drawer↔page (layout), note-item | Empty state "Sổ còn trống", pin, Sửa/Bỏ/Lưu |
| 6 | `pages/brand-manage.html` | CT-B5 | shell, card, brand-switcher | Danh sách thương hiệu |
| 7 | `pages/brand-settings.html` | CT-B6 | form-input, button | Popup(desktop)/page(mobile) |
| 8 | `pages/content-viewer.html` | CT-B13 | modal↔sheet | Video/bài mock + reader (gộp CT-B12) |
| 9 | `pages/onboarding.html` | CT-B1 | chat, warn-bar | Luồng OTP; **KHÔNG** thanh Demo S1–S10 |
| 10 | `pages/chat-branch.html` | CT-B9 | chat-bubble, composer | **Mobile-only**: bồi đắp nhánh cây |

**Overlays** (`overlays/*.html`, nạp vào page qua include/copy): `otp-verify`, `post-otp-naming` (CT-B3), `create-brand`, `edit-brand`(mobile), `template-preview`, `ask-admin`, `remember-ai`, `save-to-notebook`, `confirm-switch-brand`.

---

## C. QUY TRÌNH KIỂM THỬ 1 TRANG (cổng cố định — lặp cho mọi page)

1. **Serve & load** trang qua http.
2. **Console:** `read_console_messages(onlyErrors)` → **phải = 0 lỗi**.
3. **Network:** `read_network_requests` → mọi asset **200**, không 404 (font/icon/ảnh).
4. **Desktop 1280×800:** `resize_window(desktop)` → screenshot. Kiểm: **nav rail** hiện, layout đúng cột.
5. **Mobile 390×812:** `resize_window(mobile)` → screenshot. Kiểm: **bottom nav + hamburger** hiện, rail ẩn.
6. **Responsive pattern:** mở overlay → desktop = **modal giữa**, mobile = **bottom sheet**; mở notebook → desktop = **drawer phải**, mobile = **sub-page**.
   *Ngoại lệ:* menu ngắn neo theo nút dùng `.popover` (không scrim, giống nhau ở 2 breakpoint) và media dùng `.lightbox` — xem bảng chọn hình thái ở `DESIGN-DIRECTION.md`.
7. **Parity nội dung:** đối chiếu vài chuỗi khóa với prototype gốc (tránh lệch text).
8. **A11y sanity:** `read_page` → heading/landmark/nút có label.

**Acceptance của 1 page = qua cả 8 mục.** Ghi kết quả vào bảng §E.

---

## D. LỘ TRÌNH THEO PHASE (có cổng)

- **Phase 0 — Scaffold** ✅ *XONG*: util responsive, `page-head`, `js/ui.js`, app shell.
- **Phase 1 — Trang mẫu** ✅ *XONG*: `community-feed` (đã đổi trang mẫu từ studio-chat → community-feed vì đơn giản hơn để lập chuẩn). Kèm redesign nav rail + mobile nav, layout feed 2 cột, bản tin ngành.
- **Phase 2 — 3 tab còn lại** ✅ *XONG (3/3)*: ✅ `studio-chat` · ✅ `knowledge-base` · ✅ `profile-brand-tree`. 4 tab chính liên thông đủ.
- **Phase 3 — Overlays & trang phụ:** 🔄 *ĐANG LÀM* — ✅ **Sổ tay** (drawer↔page overlay, nhúng cả 4 tab, không ghim) → còn `brand-manage/settings`, `content-viewer` + nhóm overlay. *Test: mở từ page cha, modal↔sheet, drawer↔page.*
- **Phase 4 — Mobile-only + điều hướng:** chat-branch; nối nav chuyển 4 tab (js). *Test: chuyển tab giữ trạng thái, chat-branch chỉ mobile.*
- **Phase 5 — Audit tổng:** responsive sweep 360/390/768/1024/1280, parity vs prototype, dọn CSS thừa, **soát bằng mắt trên ảnh render**. *Test: full checklist.*

---

## D2. VIỆC TIẾP THEO — thứ tự ưu tiên

### ✅ Đã xong: `pages/studio-chat.html` (CT-A1)
Room Picker 4 phòng · state `picker ↔ chat` · **4 thread riêng cho 4 phòng** (ảnh: lưới 6 phong cách + kết quả 2 ảnh; video: lưới 4 dạng + tỉ lệ khung + kết quả 1 video) ·
dock đáy (warn-bar + composer + chip phòng + hạn mức) · **popover** *Gửi kèm* / *Chuyển phòng* (không scrim) · **lightbox** ảnh–video ·
panel *Lịch sử* · **luồng "Viết content" đã nối thật**.
KHÔNG port thanh Demo S1–S10. Chi tiết: `PROGRESS.md` §4.

### ✅ Đã xong: `pages/knowledge-base.html` (CT-A3)
**Gộp 3 mục vào 1 trang cuộn** (không tab, theo phản hồi 2026-07-25): **Video / Ví dụ thực tiễn / Template mẫu**, mỗi mục có header nền tint (icon + tiêu đề + badge đếm), cách nhau 40px.
Video = lưới 1→2→3 cột, thumbnail 16:9 + play + thời lượng, bấm mở **lightbox**.
Ví dụ = card ảnh-trái 1→2 cột, bấm mở **blog reader** (2 bài đủ nội dung trong HTML). Template = **slider ngang**, bấm mở **slide viewer** xem thử 3 trang → khoá.
**Gate đăng nhập**: mỗi mục item thứ 3 gắn `data-locked` (thumbnail blur + nhãn khoá) → mở overlay `#gate` (modal↔sheet); template gate sau 3 trang xem thử.
Nav *Kinh nghiệm* đã đấu `href` ở rail + bottom nav của cả 3 page. Sidebar 3 page chưa có mục điều hướng 4-tab (chỉ có menu Thương hiệu) — để nguyên.
**Bonus:** thêm đồng bộ `aria-selected` cho `role="tab"` vào `js/ui.js` (dùng chung).

### ✅ Đã xong: `pages/profile-brand-tree.html` (CT-A4)
Card thương hiệu · **insight card** (nút Viết ngay → studio-chat với ctx) · **Cây 3 tầng** (hình + 3 `<details>` accordion, nhánh filled/empty) · 2 danh sách *đã lưu / đã đăng*. Nút *Sửa cây* + *Cài đặt* tạm toast (chờ chat-branch CT-B9 / brand-settings CT-B6). Nav *Cá nhân* đã đấu href ở cả 4 page.

### 🔜 Ngay kế tiếp: Phase 3 — Overlays & trang phụ
Theo §D: `notebook` (CT-B4), `brand-manage` (CT-B5), `brand-settings` (CT-B6), `content-viewer` (CT-B13) + nhóm overlay (`otp-verify`, `create-brand`…). Nhiều nút ở 4 tab hiện bắn toast — Phase 3 nối chúng vào trang/overlay thật.

### Xen kẽ / nợ kỹ thuật
1. Tách `compose` / `post` / `news-widget` ra `components/` (PROGRESS §7.1); đặt accessible name cho `brand-switcher` + `account` (§7.5).
2. Back-port partial mới của Phase 2 (reader, slidev, tree/tier) nếu muốn thư viện đầy đủ.
3. Phase 4 (chat-branch, nav tab đã xong) → Phase 5 audit.

### Việc nhỏ nên làm xen kẽ
- Cập nhật `components/preview.html` khi có partial mới *(đã làm cho room-card / studio-dock)*.
- Mở file bằng trình duyệt thật để **soát thẩm mỹ bằng mắt** — vẫn chưa làm được sau 2 phiên.

### ⚠️ Bẫy đã gặp — đọc trước khi dựng page mới
1. Muốn ẩn một khối bằng `hidden` mà khối đó có class đặt `display` → **phải có `[hidden]{display:none!important}`** (đã thêm vào `base.css`, đừng gỡ).
2. Trang khoá 1 màn trên mobile: dùng `.app--fixed` + `.app__main--fixed` + `.page-body--flush`, đừng để `.app__main{height:100vh}` cộng thêm bottom nav.
3. Rule mobile `width:100%` của grid **không tự mất** ở desktop — nhớ `width:auto` nếu muốn canh giữa.
4. Nhãn nút bọc trong `.show-desktop` → mobile mất tên: thêm `aria-label`.

---

## E. BẢNG THEO DÕI (cập nhật khi build)

| Page | Dựng | Console 0 | Desktop | Mobile | Overlay↔Sheet | Parity | Trạng thái |
|---|:--:|:--:|:--:|:--:|:--:|:--:|---|
| community-feed | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (trang mẫu Phase 1) |
| studio-chat | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (+ a11y, + nối luồng Viết content) |
| knowledge-base | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (1 trang gộp 3 mục có header, gate, lightbox) |
| profile-brand-tree | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (cây 3 tầng `<details>`, insight, 2 danh sách) |
| notebook (Sổ tay) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (drawer↔page, nhúng 4 tab; sửa/bỏ/thêm; không ghim) |
| brand-manage | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (CT-B5 · danh sách brand · dropdown switcher 4 tab · ?new=1) |
| brand-settings | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (CT-B6 overlay modal↔sheet · nhúng profile + brand-manage) |
| create-brand (overlay) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (CT-B7) |
| confirm-switch (overlay) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (CT-C4 · nhúng 4 tab) |
| content-viewer | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | chưa |
| onboarding | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **XONG** (CT-B1/B2/B3 gộp 3 bước 1 trang · nối 3 CTA đăng nhập · KHÔNG port Demo S1–S10) |
| chat-branch (MB) | ⬜ | ⬜ | — | ⬜ | ⬜ | ⬜ | chưa |

> **Lưu ý về cột "Desktop/Mobile":** trong phiên 2026-07-24 các mục này được xác nhận bằng **đo DOM/computed style qua JS**, chưa phải bằng ảnh screenshot (Browser pane không compositing).

---

## ✔️ QUYẾT ĐỊNH ĐÃ CHỐT
- **Cách ghép:** *Self-contained* — page copy sẵn markup component (partial = khuôn mẫu). Không phụ thuộc JS để hiện nội dung.
- **Trang mẫu Phase 1:** `community-feed` (đơn giản nhất, lập chuẩn scaffold).
- **Ngôn ngữ thiết kế:** **Modern Soft / Clean (SaaS)** thay cho soft-neobrutalism của prototype → `DESIGN-DIRECTION.md`.
- **Bản tin ngành trên mobile:** **Hướng A** — khối chèn thẳng trong feed (dưới ô hỏi), mỗi tin có *Lưu vào sổ* + *Viết content*, "Xem tất cả" mở trang con `drawer↔page`.
- **Layout tab Cộng đồng:** 2 cột kiểu Facebook (trái 602px feed / phải 320px sticky bản tin); mobile gộp 1 cột.
- **Page-head:** hiển thị ở **cả desktop lẫn mobile** (desktop có ô tìm kiếm).

## F. RỦI RO & GHI CHÚ
- **Include HTML tĩnh:** không có engine include → page tự chứa markup (copy từ partial) HOẶC dùng `fetch()` như gallery. Chọn **self-contained** cho production (không phụ thuộc JS để hiện nội dung); partial là "nguồn khuôn".
- **Icon sprite:** phải inline trong mỗi page (hoặc load qua js sớm).
- **Ảnh:** dùng `assets/images/*` đã gộp; tránh dead link.
- **Lệch DS:** hệ Modern Soft lệch readme gốc — đã ghi ở DESIGN-DIRECTION.md.
