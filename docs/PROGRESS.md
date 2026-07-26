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
5. **`.brand-switcher` và `.account` chưa có accessible name** — lỗi này có ở *cả* community-feed, studio-chat và partial gốc; sửa 1 lần trong `components/brand-switcher.html` + `account-menu.html` rồi đồng bộ sang các page.
6. **Nav *Kinh nghiệm* / *Cá nhân* còn trơ** — đấu `href` khi 2 trang đó dựng xong.
