# ✅ PROGRESS — Đã làm được gì

> Cập nhật: **2026-07-24**. Nhật ký thi công của `build-modular/`.
> Kế hoạch tiếp theo: xem `BUILD-PLAN.md`. Ngôn ngữ thiết kế: `DESIGN-DIRECTION.md`.

---

## 0. Bối cảnh
Chuyển 2 prototype `.dc.html` (Desktop bản 1 / Mobile bản 9) — vốn là **SPA state-driven**, hardcode hex, không dùng CSS variable — thành bộ **HTML/CSS modular, responsive gom chung** (1 file/màn hình, breakpoint 1024px).

Phân tích đầy đủ (mapping màn hình, bóc component, audit lệch): `REPORT-analysis.md`.

---

## 1. FOUNDATION — xong ✅

| Hạng mục | File | Ghi chú |
|---|---|---|
| Design tokens | `css/tokens.css` | Gộp Màu + Typography + Spacing + Radius + Effects + Motion. Hoà giải drift giữa 2 bản. Thêm **§5b Modern Soft UI** (elevation mềm, ring brand, scrim blur). |
| Base | `css/base.css` | Reset, `@font-face` self-host, `.icon` utility |
| Layout | `css/layout.css` | 3 pattern: `rail↔bottomnav`, `modal↔sheet`, `drawer↔page` + layout feed 2 cột |
| Components | `css/components.css` | 11 nhóm (button, form, card, badge, avatar, tabs, chat, toast, nav, page-head, feed) |
| Runtime | `js/ui.js` | Toggle overlay/sheet/drawer/sidebar/tab + `toast()`. Không framework. |
| Style guide | `index.html` | Trang nghiệm thu token/icon/pattern |

**Assets đã hợp nhất:** 11 icon PNG (union Desktop 8 + Mobile 9), 7 ảnh, 4 font TTF.

### Chuẩn hoá icon
- Thay **toàn bộ ~90 emoji** ở bản Mobile bằng **Lucide SVG sprite** (`components/icon-sprite.html`) — đúng Design System ("không emoji").
- Bản đồ chuyển đổi + danh sách PNG: `ICON-MAP.md`.

### Đổi hướng thẩm mỹ (quan trọng)
Từ *soft-neobrutalism* của prototype (viền đen 2px + bóng đổ gắt `4px 4px 0`) → **Modern Soft / Clean (SaaS)**: viền hairline, elevation mềm nhiều lớp, focus ring brand, scrim blur.
> ⚠️ Hướng này **lệch với DS readme gốc**. Lý do + bảng nguyên tắc ghi tại `DESIGN-DIRECTION.md`. Token neobrutalism cũ vẫn giữ nhưng chỉ để so khớp prototype.

---

## 2. GLOBAL COMPONENTS — xong ✅

**18 partial** trong `components/` (fragment markup + comment doc):

`button` · `form-input` · `card` (base + post/video/article/template) · `badge` · `avatar` · `tabs` · `chat-bubble` · `chat-composer` · `toast` · `nav-rail` · `nav-bottom` · `sidebar-drawer` · `brand-switcher` · `account-menu` · `icon-sprite` · **`room-card`** · **`studio-dock`** · **`media-result`**

**Gallery nghiệm thu:** `components/preview.html` — **fetch trực tiếp từng file partial** rồi render (chứng minh partial chạy thật, không phải bản copy). 15 nhóm mount OK, 0 lỗi console.

---

## 3. PAGE: `pages/community-feed.html` (CT-A2) — xong ✅

Trang mẫu lập chuẩn scaffold cho các page sau.

### 3.1 Scaffold chung
App Shell: `.app` › nav rail (desktop) + `.app__main` (page-head + page-body) + bottom nav (mobile) + sidebar drawer + overlays + toast region. Icon sprite inline.

### 3.2 Thiết kế lại NAV (theo phản hồi)
**Rail desktop** — `components/nav-rail.html`:
- Account: `name`/`role` **xếp chồng 2 dòng** (trước bị dính 1 hàng).
- Nav items: **nền phủ full-width**, nhãn nhóm "Khám phá", item active có **nền tint + thanh accent trái** → rõ đây là menu chuyển màn hình.
- **Thẻ `.brand-info`**: tên thương hiệu + "Thành lập 2021 · Nông sản" + đường ngăn + **"Sổ tay thương hiệu"**.
- Phân nhóm bằng `.nav__divider` + wrapper (`nav__top / nav__menu / nav__spacer / nav__footer`).

**Mobile (làm tương ứng)**:
- **Bottom nav**: tab active = màu brand + đậm + **thanh chỉ báo phía trên**.
- **Sidebar drawer**: cùng cấu trúc nhóm với rail (brand-info card, account stack, 3 divider, footer đẩy đáy), **nới rộng 320px**.

### 3.3 Thiết kế lại PAGE (theo phản hồi)
- **Page-head cho cả desktop** (trước chỉ mobile): desktop = tiêu đề + **ô tìm kiếm**; mobile = ☰ + tiêu đề + 🔔.
- **Layout 2 cột kiểu Facebook**: trái **602px** (feed hỏi đáp, canh giữa) | phải **320px sticky** (bản tin ngành). Mobile gộp 1 cột.
- **Card đẹp/trực quan hơn**:
  - `compose` — avatar + pill "Bạn muốn hỏi gì bà con?" + hàng hành động (Kèm ảnh · Chọn ngành · Gửi câu hỏi).
  - `post` — header (avatar/tên/giờ/badge/⋯) → nội dung → **tag ngành** → **thanh hành động** (Trả lời · Ghi vào sổ · Chia sẻ).
  - `side-widget` — "Bản tin ngành" + "Chủ đề nổi bật" (chips).

### 3.4 Bản tin ngành trên MOBILE — **Hướng A** (đã chốt)
Bản tin là nguyên liệu để **lưu** và **viết content**, nên không giấu sau tab/sheet:
- **Khối bản tin chèn thẳng vào feed**, ngay dưới ô hỏi — badge "4 tin mới", 1 tin nổi bật + 1 tin rút gọn.
- **Mỗi tin nổi bật có 2 hành động**: **Lưu vào sổ** · **Viết content**.
- **"Xem tất cả bản tin"** → **trang con** dùng pattern `drawer↔page` (mobile full-screen / desktop drawer phải 440px), 4 tin, mỗi tin đủ 2 hành động. Desktop dùng chung trang này từ cột phải.

---

## 4. PAGE: `pages/studio-chat.html` (CT-A1) — xong ✅

Trang thứ 2. Chọn làm trước vì **đóng được vòng lặp "Viết content"** treo từ community-feed.

### 4.1 Hai trạng thái trong 1 file
- **Chọn phòng** (`#view-picker`): tiêu đề "Hôm nay làm gì cho tiệm?" + lưới 4 phòng — Câu chuyện của Tiệm · Bài đăng mạng xã hội · Sáng tạo hình ảnh · Sáng tạo video. Desktop 4 cột 190px, mobile 2 cột.
- **Trong phòng** (`#view-room`): đầu phòng (Đổi phòng · icon+tên phòng · Trò chuyện mới) → khung tin nhắn cuộn → **dock ghim đáy**.

Chuyển trạng thái bằng script nhỏ trong page (`data-room` / `data-room-back`). JS **chỉ đổi nhãn + toggle** — toàn bộ hội thoại nằm sẵn trong HTML (đúng quy ước self-contained).

### 4.2 Khung chat không cuộn cả trang
Trang khoá trong 1 màn, chỉ `.chat-scroll` cuộn bên trong → composer luôn thấy.
Class mới: `.app--fixed` (mobile), `.app__main--fixed`, `.page-body--flush` (layout.css §STUDIO).

### 4.3 Dock đáy
`warn-bar` (nhắc đăng nhập) + composer dạng stack (ô nhập trên / hàng nút dưới: **đính kèm · chip phòng · gửi**) + dòng **hạn mức** (chỉ phòng video, tự ẩn/hiện theo phòng).

### 4.4 Overlay & trang phụ
- **Lịch sử trò chuyện** → `drawer↔page` (desktop drawer phải 440px + scrim / mobile trang con full-screen), gồm "Trò chuyện mới", ô tìm, 3 mục Gần đây.
- **Gửi kèm** + **Chuyển phòng** → **popover** (xem §4.8), *không* dùng modal↔sheet.
- **Lightbox** xem ảnh/video cỡ lớn (xem §4.9).

### 4.8 Nội dung riêng cho từng phòng (2026-07-24, vòng 2)
Trước đây 4 phòng dùng chung 1 hội thoại. Nay **mỗi phòng 1 `.thread`** viết sẵn trong HTML, `setRoom()` chỉ bỏ/thêm `[hidden]` — vẫn đúng quy ước self-contained.

| Phòng | Màn đầu | Kết quả |
|---|---|---|
| Câu chuyện của Tiệm | chip gợi ý mở chuyện | 3 ý → nối sang cây thương hiệu |
| Bài đăng MXH | chip chọn món | bản nháp bài đăng + Copy/Ghi sổ/Viết lại |
| **Sáng tạo hình ảnh** | **lưới 6 phong cách kèm ảnh mẫu** (kiểu ChatGPT image): Ảnh thật · Nền studio · Mâm Tết · Mộc mạc hoài cổ · Poster KM · Cận cảnh | **2 khung ảnh** + **Tải về · Tạo lại · Ghi vào sổ**; bấm ảnh → lightbox |
| **Sáng tạo video** | **lưới 4 dạng video** thumb 9:16 (Giới thiệu tiệm 15s · Quy trình · Khách nói gì · Bắt trend) + **hàng chip tỉ lệ khung** 9:16 / 1:1 / 16:9 | **1 khung video** (nút play, badge `0:15` + `9:16`) + **Tải về · Tạo lại · Ghi vào sổ**; bấm → lightbox |

> **Đề xuất cho phòng Video** (mục 2 yêu cầu "tự nghiên cứu"): chọn **dạng video** trước rồi **tỉ lệ khung**, vì đó là 2 quyết định chi phối toàn bộ bản dựng và người bán hàng nghĩ theo *nơi sẽ đăng* (TikTok/Reels dọc, Facebook vuông) chứ không theo thông số. Hạn mức "còn 3 video" đã có sẵn ở dock nên không lặp lại trong hội thoại.

Phong cách hiện **mô phỏng bằng filter CSS** trên 5 ảnh có sẵn (`.style-card--studio/tet/vintage/poster/macro`) — placeholder chờ ảnh mẫu thật.

### 4.9 Popover thay overlay + lightbox
- **Popover**: menu *Gửi kèm* và *Chuyển phòng* nay là `.popover` neo **ngay trên nút** trong `.composer__row` (`position:relative`), **bỏ hẳn lớp mờ**. Mở cái này tự đóng cái kia; đóng khi bấm ra ngoài hoặc `Esc`; mục phòng đang mở có `.is-active`. Trên mobile rộng 260px, nằm trọn trong màn.
- **Lightbox** `#lightbox`: nền tối + blur, ảnh `max-height:74vh`, thanh dưới có tiêu đề + **Tải về** + Đóng. Đóng bằng nút, bấm nền, hoặc `Esc`. Chế độ video hiện thêm dòng "Bản xem trước — video thật sẽ phát ở đây".

### 4.10 Nút quay lại
Nút trong `room-head` bỏ chữ "Đổi phòng", còn **icon mũi tên trái** (38px, `aria-label="Về trang chọn phòng"`), điều hướng về màn chọn phòng.

### 4.5 Nối luồng "Viết content" (trả nợ §6.2 cũ)
Nút **Viết content** ở Bản tin ngành (community-feed) không còn bắn toast — nay điều hướng thật:
`studio-chat.html?room=post&ctx=<tiêu đề tin>` → vào thẳng phòng *Bài đăng mạng xã hội*, hiện **thẻ ngữ cảnh** "Viết từ bản tin ngành" ở đầu hội thoại. Đã verify end-to-end cả 5 nút.

### 4.6 Điều hướng giữa 2 tab đã dựng
Nav item *Cộng đồng* / *Chat AI* đổi từ `<button>` sang `<a href>` ở **cả rail, bottom nav và sidebar**, 2 chiều. *Kinh nghiệm* / *Cá nhân* vẫn để `<button>` trơ — tránh dead link tới trang chưa dựng.

### 4.7 Back-port partial (trả nợ §7.1 một phần)
Thêm `components/room-card.html` · `studio-dock.html` · `media-result.html`, đăng ký vào `preview.html` (nay **15 nhóm**, render OK, 0 lỗi, 0 ảnh hỏng).

---

## 4b. PAGE: `pages/knowledge-base.html` (CT-A3) — xong ✅

Trang thứ 3, tab Kinh nghiệm. Đơn giản hơn studio nên nhanh.

> **Cập nhật (2026-07-25, theo phản hồi):** bỏ tab, **gộp cả 3 mục vào 1 trang cuộn**. Mỗi mục có **header nổi bật** (icon trong ô bo góc + tiêu đề display + phụ đề + badge đếm) trên **nền tint bo góc**, cách nhau `space-10` (40px) để phân tách trực quan rõ. CSS `.kb-section*`. Đã gỡ `.kb__tabs/.kb__panel/.kb__intro`.

- **3 mục** Video / Ví dụ thực tiễn / Template mẫu — xếp dọc, tất cả hiện cùng lúc (không còn `data-tab`/`data-panel`).
- **Video**: lưới `1 → 2 → 3` cột (breakpoint 600/1024), thẻ `.kb-video` thumbnail 16:9 + nút play + badge thời lượng; bấm mở **lightbox** (tái dùng `.lightbox` §13 từ studio).
- **Ví dụ thực tiễn**: lưới `1 → 2` cột, thẻ `.kb-article` ảnh-trái + tiêu đề + "Đọc N phút · Chuyện thật" + badge; bấm mở **blog reader** (§14b).
- **Template**: **hàng slider ngang** (`.kb-carousel`, scroll-snap, nút cuộn desktop); bấm thẻ mở **popup xem thử slide** (§14c).

### 4b-1 · Blog reader (2026-07-25) — mục Ví dụ
Popup đọc bài như blog. Desktop = modal giữa 768px, bo góc, `max-height:90vh` cuộn trong; mobile = trang full-screen trượt phải. Cấu trúc: header dính (‹ back · nhãn mục · chia sẻ) → ảnh bìa 16:9 → cột đọc 660px (kicker, tiêu đề display, byline avatar+thời gian, prose cỡ `text-lg` line-height 1.72, blockquote viền brand) → chân bài (Ghi vào sổ · Đọc bài khác). **2 bài viết đủ nội dung nằm trong HTML** (`#reader-caba`, `#reader-tam`), mở bằng `data-open` — đúng quy ước self-contained, không JS inj nội dung. Bài thứ 3 vẫn `data-locked` → gate.

### 4b-2 · Slider + popup xem thử template (2026-07-25) — mục Template
- Mục Template đổi từ lưới sang **hàng cuộn ngang** (card 230px, scroll-snap; desktop có nút ‹ › cuộn 250px).
- Bấm thẻ → **slide viewer** `#tpl-viewer`: header (tên mẫu · "Trang X / N" · đóng), sân khấu có trang mô phỏng (mock document dựng bằng CSS: band/line/img skeleton) + nút ‹ › hai bên, chân có nút *Dùng mẫu này*.
- **Xem thử 3 trang đầu** (`TPL_FREE=3`), sang trang 4 = **trang khoá** (icon khoá + "mở khoá N trang còn lại" + Đăng nhập); nút *next* disable tại trang khoá, *prev* vẫn về được. Số trang còn lại **tính động** theo `data-pages` mỗi mẫu (8/6/5/10). Điều hướng thêm bằng phím ←/→, đóng bằng Esc/nền/nút.
- **Gate đăng nhập** (giữ logic prototype "miễn phí 2, cái thứ 3 khoá"): item thứ 3 mỗi mục gắn `data-locked` — thumbnail blur + nhãn khoá; bấm mở overlay `#gate` (modal↔sheet) thay vì mở nội dung. Dải nhắc `.kb-gate-note` cuối trang.
- **Bổ sung `js/ui.js`**: đồng bộ `aria-selected` cho nút `role="tab"` khi `data-tab` (dùng chung, an toàn) — vẫn giữ vì trang khác có thể dùng, dù knowledge-base nay không còn tab.
- CSS mới: `components.css §14` (`.kb`, `.kb-section*`, `.kb-grid`, `.kb-video`, `.kb-article`, `.kb-tpl`, `.kb-lock`, `.kb-gate-note`), **§14b `.reader*`** (blog), **§14c `.kb-carousel*` · `.slidev*` · `.tpl-page*`** (slider + slide viewer).

Nghiệm thu: console 0 lỗi, network 200, desktop 1280 (3 mục xếp dọc, header nền tint, video 3 cột / tpl-article 2 cột, cách nhau 40px), mobile 390 (tất cả 1 cột, không tràn ngang, gate = bottom sheet, lightbox vừa màn), nav 3 trang liên thông 2 chiều.

---

## 4c. PAGE: `pages/profile-brand-tree.html` (CT-A4) — xong ✅

Trang thứ 4, tab Cá nhân — **hoàn tất Phase 2 (4/4 tab chính)**.

- **Card thương hiệu**: badge chữ cái + tên + "Thành lập 2021 · Nông sản · Bến Tre" + nút *Cài đặt thương hiệu* (→ toast, chờ CT-B6). Mobile: nút xuống full-width.
- **Insight card** (`.insight`): gợi ý bồi đắp cây theo xu hướng ("kể chuyện lò sấy để bồi tầng Sản phẩm") + nút **Viết ngay** → `studio-chat.html?room=story&ctx=…` (nối hệ sinh thái, dùng lại luồng ctx như "Viết content").
- **Cây Thương Hiệu**: header (tiêu đề + "Càng kể nhiều, cây càng xanh" + nút *Sửa cây* → toast, chờ chat-branch CT-B9). Lưới 2 cột (mobile 1): **trái** = hình `tree-model.jpg` bo góc + caption "2/3 tầng đã xanh"; **phải** = **3 tầng accordion** dùng `<details>` (không cần JS): Gốc rễ 2/2 · Sản phẩm 1/2 · Khách hàng 0/2. Mỗi tầng có nhánh con `.branch--filled` (dấu check) / `.branch--empty` (viền đứt, dấu +, "Chưa kể — bấm để bồi đắp"). Chevron xoay 90° khi mở.
- **2 danh sách**: *Bài viết đã lưu (3)* + *Bài viết đã đăng* (2 cột desktop / 1 cột mobile), có mục "Admin đã đăng & trả lời" nền tint và mục "chờ admin duyệt".
- CSS mới: `components.css §15` (`.profile`, `.brand-head`, `.insight`, `.tree*`, `.tier*`, `.branch*`, `.post-cols`, `.post-item*`).
- **Accordion dùng `<details>/<summary>`** — self-contained, không JS, a11y sẵn. Chevron `list-style:none` + ẩn marker.
- Nav *Cá nhân* đã đấu `href` ở rail + bottom của **cả 4 page**. **4 tab nay liên thông 2 chiều hoàn chỉnh.**

Nghiệm thu: console 0 lỗi, network 200, 0 ảnh hỏng. Desktop 1280 (tree 2 cột 374/506, post 2 cột, accordion mở/đóng + chevron xoay). Mobile 390 (tất cả 1 cột, brand-head wrap nút full-width, không tràn ngang). Nav 4 trang xác nhận đủ.

---

## 4d. PHASE 3 — Overlays & trang phụ (đang làm)

### Sổ tay thương hiệu (CT-B4) — **drawer↔page overlay** ✅
Việc phụ đầu tiên của Phase 3. **Chọn làm trước vì kết nối nhất**: link "Sổ tay thương hiệu" có ở rail + sidebar của cả 4 tab (trước đây chết), và mọi nút "Ghi vào sổ" khắp app trỏ về đây.

**Lịch sử 2 vòng:**
1. Vòng 1 dựng **trang độc lập** `notebook.html` + href.
2. **Vòng 2 (theo phản hồi 2026-07-26):** chuyển sang **drawer↔page overlay** (desktop = **drawer phải 480px** + scrim `.panel--wide`; mobile = **trang full-screen** trượt phải) và **bỏ ghim** — chỉ còn ghi chú. Đã **xoá `pages/notebook.html`** (thay bằng panel), nguồn khuôn giữ ở `components/notebook.html`.

- **Panel `#notebook`** nhúng vào **cả 4 tab** (trước `.toast-region`). Mở bằng `.brand-info__link` (rail + sidebar) → `data-open="#notebook"` (ui.js tự hiện `#notebook-scrim`).
- **Nội dung:** header (Sổ tay + đóng) → intro → ô soạn (textarea + *Lưu vào sổ*) → 1 danh sách ghi chú (không nhóm, không ghim). Mỗi note: text + nguồn (Chat AI / Cộng đồng / Bản tin ngành / Mình tự ghi) + thời gian + ⋯ → **Sửa** (inline) · **Bỏ**. **Thêm note** prepend. **Empty state** "Sổ còn trống".
- **JS chuyển vào `js/ui.js` dùng chung** (`data-note-add/menu/edit/save/del` + `NOTE_TPL` + empty refresh) — không lặp script 4×, guard an toàn khi trang không có `#notebook`.
- **Sprite:** thêm icon thiếu từng trang (i-more-horizontal/pencil/trash/newspaper/sparkles) — chỉ phần thiếu, tránh trùng id.

**Bug đã sửa (vòng 1, vẫn giữ cách sửa):** `addNote()` từng `cloneNode` note có sẵn → crash khi sổ trống. Dựng note từ `NOTE_TPL` string, không phụ thuộc DOM. Verify cả 4 trang: drawer phải (desktop 480px, flush mép phải) / full-screen (mobile), menu·sửa·thêm·xoá→empty, đóng bằng scrim/nút; console 0 lỗi, icon resolve đủ, 0 ảnh hỏng.

### Cụm Brand Switcher (CT-B5 · CT-B6 · CT-B7 · CT-C4) — **xong ✅** (2026-07-26)
Nối trọn vòng "quản lý thương hiệu" — trước đây nút brand-switcher trơ, "Cài đặt thương hiệu" chỉ bắn toast.

**Trang mới:** `pages/brand-manage.html` (CT-B5) — app shell đầy đủ, danh sách 2 thương hiệu (thẻ badge + tên + meta; thẻ đang dùng có badge *Đang dùng* + nút **Cài đặt**; thẻ khác có **Dùng** + **Cài đặt**), nút **Tạo thương hiệu** (page-head desktop + nút full-width mobile), nhúng cả 3 overlay + sổ tay. Vào bằng `?new=1` tự mở overlay Tạo (script nhỏ trong page). Không đấu nav 4-tab active (trang thuộc ngữ cảnh brand switcher, không phải tab chính).

**3 overlay nguồn** (`overlays/`, pattern **modal↔sheet**: desktop popup giữa / mobile bottom sheet):
- `create-brand.html` (CT-B7) — form Tạo (tên · ngành select · năm · nơi bán · giới thiệu).
- `brand-settings.html` (CT-B6/CT-B8) — form Cài đặt/Sửa (prefilled) + đổi ảnh + **vùng nguy hiểm** Xoá. Dùng chung cho "Cài đặt thương hiệu" (profile) và "Sửa" (brand-manage).
- `confirm-switch-brand.html` (CT-C4) — xác nhận đổi sang thương hiệu khác.

**Dropdown brand-switcher (mới):** nút `.brand-switcher` ở **rail + sidebar** của cả 4 tab nay mở `.menu.menu--pop` (`data-toggle`). Rail = danh sách brand (active có ✓) + *Tạo* + *Quản lý* (link `brand-manage.html`). Sidebar = chỉ danh sách brand (Tạo/Quản lý đã có ở `nav__menu` bên dưới, đã đổi `<button>`→`<a href>`). Item brand khác → mở `#confirm-switch`.

**JS (`js/ui.js`):** thêm xử lý `.menu--pop` — đóng khi bấm ra ngoài (trigger + menu) / `Esc`; chọn item có `data-open` tự đóng dropdown chứa nó. Guard an toàn, không ảnh hưởng trang cũ.

**Nhúng vào 4 tab:** `#confirm-switch` (cả 4) + `#brand-settings` (riêng profile — nút *Cài đặt thương hiệu* nay `data-open` thật). "Tạo thương hiệu mới" ở 4 tab dẫn `brand-manage.html?new=1` (không nhúng overlay tạo ở tab).

**Trả nợ kỹ thuật §7.5 (một phần):** `.brand-switcher` nay có `aria-label="Đổi thương hiệu"` ở cả 8 chỗ (`.account` vẫn còn nợ).

**Nghiệm thu (http localhost, cả 5 trang):** console **0 lỗi**, mọi asset **200**, 0 ảnh hỏng, `i-arrow-left-right` resolve. Desktop 1280: dropdown mở/đóng ngoài/Esc, overlay = **modal căn giữa** (`justify-content:center`, sheet 520/540/420px). Mobile 375: overlay = **bottom sheet** (`align-items:flex-end`, grab hiện, radius top 20/left 0, max-h 90vh), `?new=1` auto-mở, sidebar + side-dropdown + confirm nổi trên sidebar (z60>z40), **không tràn ngang** (375=375). Studio `.app--fixed` nguyên vẹn.

### Cụm Đăng nhập / Onboarding (CT-B1 · CT-B2 · CT-B3) — **xong ✅** (2026-07-27)
Gỡ dead-link đăng nhập rải khắp app (trước đây các nút *Đăng nhập* đều bắn `toast('Mở màn đăng nhập…')`).

**Trang mới:** `pages/onboarding.html` — **trang auth độc lập, 3 bước trong 1 file** (gộp CT-B1/B2/B3): 
1. **Chọn cách** — segmented **Zalo | Email** (dùng `data-tab` của ui.js, đổi panel + `aria-selected`) + ô nhập → *Gửi mã xác nhận*.
2. **Nhập OTP** — ô mã 6 số (`.otp-input` letter-spacing) + *Xác nhận* + *Gửi lại* + nút *Đổi cách khác* (quay lại).
3. **Đặt tên** — Tên của bạn + Tên thương hiệu đầu tiên + Sản phẩm chính (tùy chọn) → *Bắt đầu dùng* (link `community-feed.html`).

**Chuyển bước KHÔNG cần thêm JS:** mỗi nút mang đồng thời `data-close="#buoc-hiện"` + `data-open="#buoc-kế"` — ui.js xử lý 2 attr độc lập nên tự ẩn bước này/hiện bước kia. Đúng quy ước self-contained.

**Style riêng** (`<style>` scoped trong trang, tránh phình `components.css`): `.auth*` (nền `--surface-subtle`, card 440px giữa màn + `--shadow-lg`), `.seg*` (segmented control), `.otp-input`. Desktop = card nổi giữa; **mobile = full-screen phẳng** (bỏ viền/bóng/nền card, ≤600px).

**Nối 3 CTA thật** (toast → `location.href='onboarding.html'`): studio-chat *"Đăng nhập & Lưu"* (warn-bar), knowledge-base *gate* + *"Đăng nhập để xem tiếp"*.

**Nghiệm thu:** console 0 lỗi, không tràn ngang. Chuyển bước 2 chiều (method↔otp↔name) đúng; segmented đổi panel; link *Bắt đầu*→feed; card 440px giữa viewport (desktop 1280), full-screen phẳng (mobile 375). Đã soát **bằng ảnh render** cả 2 breakpoint.
> **Chưa nối:** nút `.account` "Chưa đăng nhập" (rail + sidebar, 8 chỗ) chưa trỏ onboarding — để đợt sau (kèm trả nợ §7.5 accessible name cho `.account`).

### Thông báo + Menu tài khoản — **xong ✅** (2026-07-27)
Bổ sung 2 tương tác cho nav-footer, nhúng đủ **5 trang** (4 tab + brand-manage).

**1 · Panel Thông báo** (`#notifications`) — **drawer↔page giống Sổ tay**: desktop = drawer phải **480px** (`.panel--wide`) + scrim; mobile = **full-screen**. Nguồn khuôn `components/notifications.html`; CSS `components.css §17` (`.notif*`). Danh sách nhóm **Mới / Trước đó**, mỗi tin có icon (ô tint bo góc) + nội dung + thời gian; 2 tin "Mới" có **chấm chưa đọc**. Mỗi tin là link tới trang liên quan (Cộng đồng/Cá nhân/Studio). Nút **"Đánh dấu đã đọc"** (`data-notif-read`, ui.js) bỏ `.notif--unread` + chấm + **xoá badge số ở cả 3 chuông** (rail/page-head/sidebar). Mở bằng chuông ở: rail (desktop), page-head (mobile, 4 tab), sidebar (mobile).
- CSS thêm `.has-dot:not([data-count])::after{display:none}` để badge ẩn hẳn khi đã đọc.

**2 · Menu tài khoản** — bấm hàng `.account` (rail + sidebar) mở `.menu.menu--pop` **bật LÊN TRÊN** (`bottom:calc(100%+6px)`) gồm đúng 4 mục: **Cài đặt hồ sơ · Gói thành viên · Trợ giúp & góp ý · Đăng xuất** (Đăng xuất màu danger). Dùng chung cơ chế `menu--pop` (đóng khi bấm ngoài/Esc) từ cụm brand-switcher. Trên sidebar mobile đã **gỡ nút "Đăng xuất" đứng lẻ** (gộp vào menu, hết trùng).

**Trả nợ §7.5:** `.account` nay có `aria-label="Tài khoản"` + `aria-haspopup` ở cả 8 chỗ → **hết nợ accessible-name cho brand-switcher + account**.

**Nghiệm thu (desktop 1280 + mobile 375, đo computed + fresh asset):** console 0 lỗi, 0 ảnh hỏng. Panel = drawer phải 480px (desktop) / full-screen inset:0 (mobile), scrim + đóng bằng scrim; mark-read đưa unread/chấm/badge về 0 và ẩn badge. Account menu bật lên trên đúng 4 mục, đóng khi bấm ngoài; sidebar footer chỉ còn 1 nút lẻ (chuông). Không tràn ngang.
> ⚠️ **Cache asset khi test:** đổi ui.js/CSS xong phải cache-bust cả `?v=` cho `ui.js` + `link` CSS (không chỉ HTML) — lần đầu quên nên tưởng mark-read hỏng.

---

## 5. Bug đã sửa trong quá trình làm

| # | Vấn đề | Cách sửa |
|---|---|---|
| 1 | `.show-desktop` bị `.input-group{display:flex}` (components.css load sau) đè → ô tìm kiếm lọt ra mobile; hamburger lọt ra desktop | Viết lại util theo media query + `!important` trong `layout.css` |
| 2 | `data-open` không hiện scrim đi kèm → sidebar mobile mở ra thiếu lớp nền mờ | `ui.js`: `data-open="#x"` tự hiện `#x-scrim`, đối xứng với `data-close` |
| 3 | `account__name`/`account__role` nằm cùng hàng, chật | `.account__meta` → `flex-direction: column` |
| 4 | Nav item chỉ có nền bọc quanh chữ | `.nav--rail .nav__item { width: 100% }` |
| 5 | **`[hidden]` không có tác dụng** khi component tự đặt `display` (`.room-picker{display:flex}`) — style tác giả luôn thắng UA style → panel "đã ẩn" vẫn chiếm chỗ, bóp khung chat còn 51px | `base.css`: thêm `[hidden] { display: none !important; }` — chặn cả lớp lỗi này cho mọi page sau |
| 6 | Mobile: `.app__main{height:100vh}` + bottom nav (trong luồng) = 100vh + 96px → cả trang cuộn, composer tụt khỏi màn | `.app--fixed` khoá `.app{height:100vh}`, main `flex:1;min-height:0` → dock dừng đúng mép bottom nav |
| 7 | Lưới phòng lệch trái trên desktop (`.room-grid{width:100%}` từ rule mobile không được gỡ) | Desktop: `width: auto` → lưới 820px canh giữa |
| 8 | Nút chỉ-có-icon trên mobile (Lịch sử / Đổi phòng / Trò chuyện mới) mất tên do nhãn nằm trong `.show-desktop`; thẻ phòng có `<br>` nên đọc dính chữ | Thêm `aria-label` cho 4 thẻ phòng + 3 nút |
| 9 | Typo nội dung bản tin: "miễn phí phí đăng ký" | Sửa thành "miễn phí đăng ký" (2 chỗ) |
| 10 | Popup **Cài đặt thương hiệu** (form dài) tràn khỏi khung: `.sheet` có `max-height` (85vh desktop / 90vh mobile) nhưng `overflow-y:visible` → nội dung cao hơn hộp thì lòi ra ngoài khung bo góc | `layout.css §PATTERN 2`: thêm `overflow-y:auto` + `overscroll-behavior:contain` cho `.sheet` → cuộn trong popup. Fix chung cho mọi overlay modal↔sheet; overlay ngắn không bị ảnh hưởng. Verify desktop (hộp kẹp 612px, nội dung 721px cuộn trong, nút Lưu tới được) + mobile (bottom sheet dán đáy, cuộn nội bộ) |

---

## 6. Cách nghiệm thu đang dùng
Mọi thay đổi đều verify bằng: **console 0 lỗi** + **network toàn 200** + **đo DOM/computed style qua JS** (kích thước, grid, flex-direction, vị trí, màu, trạng thái ẩn/hiện) ở 2 viewport 390 và 1280, + `read_page` cho a11y.

> ⚠️ **Hạn chế vẫn còn (2 phiên liên tiếp):** Browser pane không compositing ("pane is not displayed") →
> 1. **Không chụp được screenshot** — chưa có kiểm tra bằng mắt trên ảnh render.
> 2. **CSS animation đứng yên ở frame 0.** Đo `getBoundingClientRect()` của drawer/sheet ngay sau khi mở sẽ ra vị trí *trước* khi trượt vào (drawer báo `left:1280` trên viewport 1280). Phải đọc **computed `left/right/width`** thay vì rect — computed cho `left:840px, width:440px` mới là vị trí thật.
> 3. **CSS bị cache** giữa các lần sửa; ép nạp lại bằng cách gắn `?v=Date.now()` vào `link[rel=stylesheet]` rồi mới đo.

---

## 7. Nợ kỹ thuật cần trả

1. **Back-port component còn lại** — `compose`, `post` (bản có thanh hành động + tag), `news-widget` vẫn chỉ nằm trong `community-feed.html`. *(Phần Studio đã back-port: `room-card`, `studio-dock`.)*
2. ~~Nút "Viết content" mới chỉ bắn toast~~ → **đã nối** (§4.5).
3. **Nội dung bản tin / hội thoại mẫu đang hardcode** — chờ nguồn dữ liệu thật.
3b. **Media của phòng ảnh/video đều là mock:** phong cách mô phỏng bằng filter CSS trên 5 ảnh có sẵn; lightbox video hiện ảnh poster + dòng ghi chú thay vì `<video>` (chưa có file video mẫu). Cần designer xuất **6 ảnh mẫu phong cách** + **1 video mẫu ngắn** để thay.
4. **Chưa soát bằng mắt** trên ảnh render (xem §6).
5. ~~**`.brand-switcher` và `.account` chưa có accessible name**~~ → **đã xong** (2026-07-27): `.brand-switcher` có `aria-label="Đổi thương hiệu"` (cụm brand-switcher), `.account` có `aria-label="Tài khoản"` + `aria-haspopup` (cụm Thông báo + Menu tài khoản), đủ 8 chỗ mỗi loại.
6. **Nav *Kinh nghiệm* / *Cá nhân* còn trơ** — đấu `href` khi 2 trang đó dựng xong.
