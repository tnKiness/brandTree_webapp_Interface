# 🛠️ TIẾN ĐỘ CHỈNH SỬA THEO FEEDBACK

> Bắt đầu: **2026-08-03**. Nguồn: 5 nhóm feedback (mobile + desktop).
> Quy ước: page tự chứa markup → sửa lặp ở mọi trang; CSS dùng `var(--token)`; nghiệm thu 2 viewport 390 + 1280.

Ký hiệu: ☐ chưa làm · ⏳ đang làm · ✅ xong

---

## Tổng quan 5 nhóm

| # | Nhóm | Trạng thái |
|---|---|---|
| 1 | Sidebar (tô xanh brand đang chọn · gộp tạo/quản lý vào dropdown) | ✅ |
| 2 | Cộng đồng (bản tin 2 tin + nút · post hỏi-admin duyệt · fit 3 cột) | ✅ |
| 3 | Kinh nghiệm (video lướt ngang mobile · template nút Dùng mẫu + gate) | ✅ |
| 4 | Thương hiệu (cây 0/10 nhánh 3-5-2 · hình cây 3 dải mờ-rõ) | ✅ |
| 5 | Chat (nút Lịch sử vào room-head · lịch sử theo phòng · giãn spacing) | ✅ |

---

## Nhật ký chi tiết

### Nhóm 1 — Sidebar ✅ (2026-08-03)
- ✅ 1a. Tô xanh nền brand đang chọn: thêm `.menu__item--active` (nền tint + badge xanh) vào item brand đang dùng ở **cả rail + sidebar**, 5 trang app-shell.
- ✅ 1b. Gộp "Tạo / Quản lý thương hiệu" vào dropdown brand-switcher mobile (`#brand-menu-side`), **bỏ** khối `nav__menu` "Thương hiệu" độc lập → đồng bộ desktop. brand-manage dùng `#create-brand` overlay + `aria-current`.
- CSS: `components.css §18` `.menu__item--active`.

### Nhóm 2 — Cộng đồng ✅ (2026-08-03)
- ✅ 2a. Bản tin ngành (mobile widget + desktop cột phải): rút còn **2 tin mới nhất**, mỗi tin đều có **"Dùng tin viết bài →"** (đổi từ "Viết content") + **"Lưu ▾"** popover 2 lựa chọn (Lưu để đọc · Lưu làm thông tin cho tiệm). Panel "Xem tất cả" cũng đồng bộ nút mới.
- ✅ 2b. Feed hỏi-đáp: **bỏ nút Trả lời/N trả lời/Chia sẻ** (hết chat qua lại). Chỉ còn **"Lưu ▾"**. Mô hình: người dùng gửi câu hỏi → admin duyệt → hiển thị. 4 trạng thái minh hoạ: chờ duyệt (của mình) · admin đã trả lời (nền tint `.post--answered` + khối `.post__answer`) ×2 · đã duyệt chờ trả lời.
- ✅ 2c. Desktop: `feed-layout` cột trái co giãn `minmax(0,1fr)`, max-width 1100px (1240px ở ≥1440px), giảm khoảng trắng → fit như Facebook.
- JS: `ui.js` thêm handler `[data-save-toggle]`/`[data-save-opt]` (đóng ngoài/Esc). CSS: `.save-wrap/.save-menu`, `.post--answered/.post__answer*`.

### Nhóm 3 — Kinh nghiệm ✅ (2026-08-03)
- ✅ 3a. Video: thêm `.kb-grid--scroll` → mobile (<600px) chuyển thành hàng lướt ngang scroll-snap (card 82%); desktop giữ lưới 3 cột.
- ✅ 3b. Template: mỗi thẻ tách `kb-tpl__open` (bấm xem thử slide) + hàng `kb-tpl__foot` có nút **"Dùng mẫu"** hiện sẵn ngoài. Bấm "Dùng mẫu" → `gateOpen()` yêu cầu đăng nhập (chưa đăng nhập). Handler `[data-tpl-use]` thêm vào script trang.
- CSS: `.kb-grid--scroll`, `.kb-tpl__open/.kb-tpl__foot/.kb-tpl__use`.

### Nhóm 4 — Thương hiệu ✅ (2026-08-03)
- ✅ 4a. Tiêu đề "CÂY THƯƠNG HIỆU (0/10 nhánh)"; thay 3 tầng cũ bằng 3 phần từ bản mẫu: **Cái gốc của tiệm (0/3)** · **Chất riêng của tiệm (0/5)** · **Chuyện của tiệm (0/2)**. 10 nhánh đều trạng thái rỗng, sub = câu gợi ý (opener) từ bản mẫu. Đồng bộ lại text insight + 1 thông báo (bỏ "Sản phẩm & cách làm").
- ✅ 4b. Hình cây: `tree-figure__stack` cắt 1 ảnh thành **3 dải ngang** (background-position top/center/bottom); mỗi dải `--fill` opacity = 0.22 + 0.78·(nhánh đã bồi/tổng). Script cuối trang tính từ `.branch--filled`, cập nhật caption động. Hiện 0/10 → cả 3 dải mờ (đúng trạng thái mới ươm).
- CSS: `.tree-figure__stack`, `.tree-band*`.
- ⚠️ Vì chỉ có 1 ảnh JPG (không tách lớp), ranh giới 3 dải là chia đều ảnh — chưa khớp chính xác gốc/thân/quả trên ảnh thật (theo phương án đã chọn). Nâng cấp: ảnh tách lớp từ designer.

### Nhóm 5 — Chat ✅ (2026-08-03)
- ✅ 5a. Gỡ nút Lịch sử khỏi `page-head`; đặt vào `room-head__inner` ngay **sau nút back, trước tên phòng**.
- ✅ 5b. Lịch sử riêng từng phòng: 4 nhóm `ul.history-list[data-hist]` (story/post/image/video); `setRoom()` chỉ hiện nhóm của phòng đang mở (giống `data-thread`). Tiêu đề phụ panel đã mang tên phòng.
- ✅ 5c. Giãn spacing: `.chat-thread` gap space-3→space-5, `.thread` gap space-3→space-5, `.msg` gap 6px→space-2, `.media-grid` gap space-3, media-grid/style-grid margin-top space-3.

---

## Nghiệm thu (2026-08-03)
Chạy `python -m http.server` + đo DOM/computed style ở **390 (mobile)** và **1280 (desktop)**. Không chụp được ảnh (Browser pane không compositing — giới hạn cũ), nên soát bằng đo computed + a11y tree.

- **Console 0 lỗi**, mọi trang HTTP **200**, **không tràn ngang** ở cả 2 viewport.
- **Nhóm 1:** 5 trang đều có 2 item brand active tô nền `rgb(212,250,231)`; dropdown sidebar có Tạo+Quản lý (4 item); 0 khối "Thương hiệu" độc lập.
- **Nhóm 2:** 2 widget bản tin, 8 nút "Dùng tin viết bài", 11 `.save-wrap`, 2 `.post--answered` + 2 `.post__answer`, 0 nút chat cũ. Menu Lưu ▾ mở/đóng đúng. Desktop `.feed-side` = flex 340px (≥1024), cột trái co giãn.
- **Nhóm 3:** video `.kb-grid--scroll` mobile = flex/overflow-x auto (scroll ngang); 4 nút "Dùng mẫu" → mở gate đăng nhập; nút xem thử vẫn mở slide viewer.
- **Nhóm 4:** 3 tầng 3-5-2, tiêu đề "0/10 nhánh", 10 nhánh rỗng; 3 dải ảnh vuông chia đều (105px mỗi dải), opacity 0.22. **Test bồi đủ tầng Gốc → dải dưới opacity = 1.0** (mờ→rõ hoạt động).
- **Nhóm 5:** thứ tự room-head = back → history → badge → name; history 4 nhóm theo phòng, chỉ nhóm phòng đang mở hiện; chat-thread gap 20px.

> ⚠️ **CSS bị cache khi test:** phải gắn `?v=` cho `link[rel=stylesheet]` rồi mới đo (lỗi tưởng `.feed-side` ẩn ở 1280 là do cache — sau cache-bust ra `flex` đúng).

## Tinh chỉnh vòng 2 (2026-08-03) — bảng tin admin trả lời
- Khối `.post__answer` đổi từ layout icon-tròn + viền trên → **callout viền trái xanh 3px, nền trắng, tiêu đề "✓ Admin trả lời"** (giống ảnh phản hồi). Gỡ `.post__answer-ic/.post__answer-body`.
- **Giữ nút "Lưu ▾"** trên mọi post đã trả lời (3/3 có save-wrap).
- **Chỉ còn 1 `badge--pending`** = "Chờ admin duyệt" cho câu hỏi của bạn. Bài "Anh Tám" đổi từ "Đã duyệt · chờ admin trả lời" → **admin đã trả lời** (thêm callout).
- Nghiệm thu: pendingCount=1, answered=3, callout border-left 3px `rgb(6,128,67)`, console 0 lỗi.

## Tinh chỉnh vòng 3 (2026-08-03) — màu nền post đã trả lời
- `.post--answered` nền **#eafcf4** + **viền 1.5px xanh đậm** (`var(--brand)`) bao card.
- `.post__answer` nền **`--surface-tint` (#d4fae7)**, **bo tròn toàn bộ** (`--radius-card` 14px, bỏ bo 1 bên), giữ viền trái xanh 3px.
- Nút "Lưu" trong post đã trả lời: nền **#d4fae7** (viền trong suốt), hover #c2f2da.
- Nghiệm thu (đo computed): cardBg rgb(234,252,244), border xanh rgb(6,128,67), answerBg/saveBtnBg rgb(212,250,231), radius 14px.

## Tinh chỉnh vòng 4 (2026-08-03) — hình cây & style-grid
- **Hình cây (`tree-figure__stack`) hết méo:** ảnh nguồn tree-model.jpg là **16:9 (3840×2160)**, cách cũ `background-size:100% 300%` ép thành vuông → méo. Đổi sang **`<img>` object-fit:cover** (ảnh tự nhiên, cắt đúng khung vuông), 3 dải `.tree-band` giờ là **lớp phủ mờ** `#f4fbf6` với `opacity = 1 − --fill` (chưa bồi → phủ đậm/mờ; bồi đủ → trong suốt/rõ). JS `--fill` giữ nguyên. Divider đổi sang xanh nhạt.
- **style-grid ở chat:** từ lưới 3–6 cột → **1 hàng flex lướt ngang** (`overflow-x:auto`, scroll-snap), card **nhỏ lại 92px** (video 104px), gap `space-3`. Đỡ rối, cuộn ngang được. Nghiệm thu: 2 grid đều display:flex, 1 hàng, scrollable; mobile không tràn ngang; console 0 lỗi.

## Ghi chú kỹ thuật
- Bug đã sửa trong lúc làm: khi thêm block `@media(min-width:1440px)` cho feed-layout, ban đầu đặt nhầm rule `.feed-side{display:flex}` vào trong block 1440 → cột phải mất ở 1024–1439px. Đã chuyển lại vào block 1024.
- Nợ nhỏ: mảng `#news-page` (Xem tất cả) menu Lưu ▾ mở hướng lên có thể sát mép trên panel với item đầu — chấp nhận được, chưa chỉnh.
