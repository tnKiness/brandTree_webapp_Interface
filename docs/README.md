# 📚 DOCS — Cây Thương Hiệu (build-modular)

Mục lục tài liệu. Cập nhật: **2026-07-24**.

| Đọc khi cần | File | Nội dung |
|---|---|---|
| **Bắt đầu / nắm nhanh** | [PROGRESS.md](PROGRESS.md) | Đã làm được gì: foundation, components, trang community-feed, bug đã sửa, nợ kỹ thuật |
| **Làm tiếp** | [BUILD-PLAN.md](BUILD-PLAN.md) | Kế hoạch dựng & kiểm thử từng trang, lộ trình phase, **việc tiếp theo**, bảng theo dõi |
| **Trước khi code UI** | [DESIGN-DIRECTION.md](DESIGN-DIRECTION.md) | Ngôn ngữ thiết kế Modern Soft: token nào dùng, cái gì đã bỏ |
| **Khi cần icon** | [ICON-MAP.md](ICON-MAP.md) | Bản đồ emoji → Lucide, cách dùng sprite, danh sách 11 PNG minh hoạ |
| **Tra gốc thiết kế** | [REPORT-analysis.md](REPORT-analysis.md) | Phân tích 2 prototype: mapping màn hình (CT-A/B/C), bóc component, audit lệch Desktop↔Mobile |

---

## Trạng thái hiện tại (tóm tắt 1 phút)

- ✅ **Foundation**: `css/tokens.css · base.css · layout.css · components.css` + `js/ui.js` + `index.html` (style guide)
- ✅ **Components**: 18 partial trong `components/` + `preview.html` (gallery fetch partial thật, 15 nhóm)
- ✅ **Pages (4/10)** — **hết Phase 2, 4 tab chính**: `community-feed` · `studio-chat` · `knowledge-base` · `profile-brand-tree` — đều qua đủ 8 cổng nghiệm thu
- 🔗 **Đã nối**: *Viết content* & *insight → Viết ngay* mở phòng chat kèm ngữ cảnh; **4 tab liên thông 2 chiều đầy đủ**
- 🔄 **Phase 3 (đang làm)**: ✅ **Sổ tay** (drawer↔page overlay `#notebook` nhúng cả 4 tab; desktop drawer phải, mobile full-screen; chỉ ghi chú, không ghim) → còn brand-manage/settings, content-viewer, otp…

## Quy ước quan trọng

1. **Không hardcode màu/size** — luôn dùng `var(--token)` từ `tokens.css`.
2. **Không dùng emoji trong UI** — dùng Lucide sprite (`components/icon-sprite.html`).
3. **Không dùng viền đen 2px / bóng offset** (di sản prototype) — dùng hệ soft, xem `DESIGN-DIRECTION.md`.
4. **Page tự chứa markup** (self-contained); partial trong `components/` là *khuôn mẫu để copy*, không phải dependency runtime.
5. **Icon sprite phải inline** trong mỗi page.
6. **Không dựa vào JS để hiện nội dung** — JS chỉ toggle trạng thái và đổi nhãn.

## Chạy thử

```bash
cd "build-modular" && python -m http.server 8800
```
Rồi mở `http://localhost:8800/index.html` (style guide), `/components/preview.html` (gallery),
4 trang thật trong `/pages/`: `community-feed` · `studio-chat` · `knowledge-base` · `profile-brand-tree` (thử cả cửa sổ ≥1024px và <1024px).

Thử nhanh luồng đã nối: ở community-feed bấm **Viết content** trong "Bản tin ngành" → phải nhảy sang studio-chat, vào phòng *Bài đăng mạng xã hội* với thẻ ngữ cảnh mang tiêu đề tin.
