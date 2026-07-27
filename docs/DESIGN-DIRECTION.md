# 🎨 DESIGN DIRECTION — Modern Soft / Clean (SaaS)

> **Quyết định (2026-07-23):** Chuyển hướng thẩm mỹ từ *soft-neobrutalism* của prototype `.dc.html`
> sang **Modern Soft / Clean**. Áp dụng cho toàn bộ component & layout khi cắt modular.
> Lý do: bản foundation ban đầu bám sát prototype (viền đen 2px + bóng offset `4px 4px 0`) nên trông
> giống mockup/wireframe. User muốn giao diện production-grade, nhẹ nhàng như dashboard SaaS.

## Nguyên tắc
| Yếu tố | ❌ Prototype (cũ) | ✅ Modern Soft (mới) |
|---|---|---|
| Viền | đen 2–3px (`--border-ink`) | hairline 1px trung tính (`--border-hairline` / `--border-default`) |
| Bóng đổ | offset gắt `4px 4px 0 #191919` | elevation mềm nhiều lớp (`--shadow-sm/md/lg/xl`) |
| Focus | hard-shadow | ring brand mềm (`--ring-brand` = green 20%) |
| Button | fill vàng phẳng, viền đen | phân cấp: brand fill / accent / soft-tint / ghost; hover đậm màu + nâng 1px |
| Input | viền đen dày | nền `--surface-subtle`, viền 1px, focus đổi trắng + ring brand |
| Card | viền đen + hard-shadow | hairline + `--shadow-sm`, hover nâng 2px |
| Scrim | đen đặc 40% | `--scrim-soft` + `backdrop-filter` blur |
| Radius | 8–24px | button 10 / input 10 / card 14 / sheet 20 |

## Token liên quan (xem `css/tokens.css` §5b MODERN SOFT UI)
`--surface-subtle/muted/sunken` · `--border-hairline/default/strong` ·
`--shadow-xs…xl` · `--ring-brand/danger` · `--radius-btn/input/card/sheet` · `--scrim-soft/blur`

> Token neobrutalism cũ (`--shadow-hard*`, `--border-w`) **vẫn giữ** nhưng chỉ dùng cho việc so khớp
> prototype gốc — KHÔNG dùng cho giao diện production mới.

## Button system (chuẩn)
`.btn` (primary brand) · `.btn--accent` (vàng) · `.btn--soft` (tint) · `.btn--ghost` (viền mảnh) ·
`.btn--icon` · `.btn--sm` · `.btn--loading` · `[disabled]`.
States: hover (đậm màu + `translateY(-1px)` + shadow-sm) · active (về 0 + shadow-xs) · focus-visible (ring brand).

## Chọn hình thái cho lớp nổi (bổ sung 2026-07-24)
| Loại nội dung | Dùng | Ví dụ |
|---|---|---|
| Menu ngắn 3–4 mục, neo theo 1 nút | **`.popover`** — mở ngay trên nút, **KHÔNG scrim** | *Gửi kèm*, *Chuyển phòng* (Studio) |
| Tác vụ có nội dung / cần tập trung | `modal↔sheet` (`.overlay` + `.sheet`) | *Gửi câu hỏi cho bà con* |
| Luồng phụ dài, cần cuộn riêng | `drawer↔page` (`.panel`) | *Lịch sử trò chuyện*, *Bản tin ngành* |
| Xem media cỡ lớn | **`.lightbox`** — nền tối + blur, có thanh *Tải về* / Đóng | ảnh & video của Studio |
| Đọc bài dài (blog) | **`.reader`** — desktop modal 768px `max-height:90vh`; mobile trang full-screen | Ví dụ thực tiễn (Kinh nghiệm) |
| Xem thử tài liệu nhiều trang | **`.slidev`** — slide ‹ › + gate sau N trang free | Template mẫu (Kinh nghiệm) |
| Sổ tay / ghi chú theo ngữ cảnh | **`.panel` (drawer↔page)** — desktop drawer phải 480px, mobile full-screen | Sổ tay thương hiệu (mọi tab) |

> Lý do bỏ scrim ở popover: menu mở/đóng liên tục **ngay trong lúc soạn tin**; lớp mờ toàn màn làm ngắt mạch thao tác và che mất chính đoạn chat người dùng đang tham chiếu.

## Đã áp dụng & nghiệm thu
- `css/tokens.css`, `css/layout.css` (3 pattern), `index.html` (Buttons / Inputs & Card / Layout patterns).
- Render OK, 0 lỗi console. Bottom-sheet + scrim blur hoạt động ở viewport < 1024px.
- **TODO khi cắt components/pages:** dùng đúng hệ token soft này, không tái sử dụng viền đen/bóng offset.
