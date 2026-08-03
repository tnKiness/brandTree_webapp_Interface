/* ============================================================================
   Cây Thương Hiệu — UI runtime tối giản (không framework)
   Chỉ toggle class/hidden cho: sidebar, overlay/sheet, drawer, tab, menu, toast.
   Dùng data-attribute để khai báo hành vi ngay trong HTML.
     data-open="#id"    → hiện phần tử (bỏ [hidden])
     data-close="#id"   → ẩn phần tử (thêm [hidden]); bỏ trống = đóng overlay cha
     data-toggle="#id"  → đảo trạng thái
     data-tab="feed"    → chuyển tab (thêm .is-active cho nút + panel [data-panel="feed"])
   ============================================================================ */
(function () {
  "use strict";

  function show(el) { if (el) el.hidden = false; }
  function hide(el) { if (el) el.hidden = true; }
  function $(sel) { return sel ? document.querySelector(sel) : null; }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-open],[data-close],[data-toggle],[data-tab]");
    if (!t) return;

    if (t.hasAttribute("data-open"))  {
      var openSel = t.getAttribute("data-open");
      show($(openSel));
      show($(openSel + "-scrim"));   // hiện luôn scrim đi kèm (id + "-scrim")
      var pop = t.closest(".menu--pop"); if (pop) pop.hidden = true;   // đóng dropdown chứa item vừa bấm
    }
    if (t.hasAttribute("data-toggle")){ var el = $(t.getAttribute("data-toggle")); if (el) el.hidden = !el.hidden; }

    if (t.hasAttribute("data-close")) {
      var sel = t.getAttribute("data-close");
      if (sel) hide($(sel));
      else { var ov = t.closest(".overlay,.panel,.sidebar,.menu,[data-dismiss-root]"); hide(ov); }
      // đóng luôn scrim đi kèm (id + "-scrim")
      if (sel) { var sc = $(sel + "-scrim"); hide(sc); }
    }

    if (t.hasAttribute("data-tab")) {
      var name = t.getAttribute("data-tab");
      document.querySelectorAll("[data-tab]").forEach(function (b) {
        var on = b.getAttribute("data-tab") === name;
        b.classList.toggle("is-active", on);
        if (b.getAttribute("role") === "tab") b.setAttribute("aria-selected", on ? "true" : "false");
      });
      document.querySelectorAll("[data-panel]").forEach(function (p) { p.hidden = (p.getAttribute("data-panel") !== name); });
    }
  });

  // Đóng overlay khi bấm scrim
  document.addEventListener("click", function (e) {
    if (e.target.classList && e.target.classList.contains("overlay__scrim")) {
      var ov = e.target.closest(".overlay"); hide(ov);
    }
  });

  // Dropdown .menu--pop: đóng khi bấm ra ngoài (trigger + menu)
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".menu--pop:not([hidden])").forEach(function (m) {
      var trig = document.querySelector('[data-toggle="#' + m.id + '"]');
      if (m.contains(e.target) || (trig && trig.contains(e.target))) return;
      m.hidden = true;
    });
  });
  // Esc đóng mọi dropdown đang mở
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll(".menu--pop:not([hidden])").forEach(function (m) { m.hidden = true; });
  });

  // ---- SỔ TAY: thao tác ghi chú (chỉ chạy khi trang có #notebook) ----
  var NOTE_TPL =
    '<div class="note__top">' +
      '<div class="note__text"></div>' +
      '<button class="btn btn--ghost btn--icon btn--sm note__menu-btn" data-note-menu aria-label="Tùy chọn"><svg class="icon icon--sm"><use href="#i-more-horizontal"></use></svg></button>' +
    '</div>' +
    '<div class="note__meta"><span class="note__src"><svg class="icon icon--sm"><use href="#i-pencil"></use></svg> Mình tự ghi</span> · Vừa xong</div>' +
    '<div class="note__actions" hidden>' +
      '<button class="btn btn--ghost btn--sm" data-note-edit><svg class="icon icon--sm"><use href="#i-pencil"></use></svg> Sửa</button>' +
      '<button class="btn btn--ghost btn--sm" style="color:var(--danger)" data-note-del><svg class="icon icon--sm"><use href="#i-trash"></use></svg> Bỏ</button>' +
    '</div>' +
    '<div class="note__edit" hidden><textarea class="input"></textarea>' +
      '<button class="btn btn--sm" style="align-self:flex-end" data-note-save><svg class="icon icon--sm"><use href="#i-check"></use></svg> Lưu</button></div>';

  function noteEmptyRefresh() {
    var e = document.getElementById("note-empty");
    if (e) e.hidden = document.querySelectorAll("#note-list .note").length > 0;
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-note-add]")) {
      var input = document.getElementById("note-input");
      var val = (input && input.value || "").trim();
      if (!val) { if (input) input.focus(); return; }
      var el = document.createElement("article");
      el.className = "card note";
      el.innerHTML = NOTE_TPL;
      el.querySelector(".note__text").textContent = val;
      var list = document.getElementById("note-list");
      list.insertBefore(el, list.firstChild);
      input.value = "";
      noteEmptyRefresh();
      if (window.toast) window.toast("Đã ghi vào sổ");
      return;
    }
    var note = e.target.closest(".note");
    if (!note) return;
    if (e.target.closest("[data-note-menu]")) {
      var act = note.querySelector(".note__actions"); act.hidden = !act.hidden; return;
    }
    if (e.target.closest("[data-note-edit]")) {
      var ed = note.querySelector(".note__edit");
      ed.querySelector("textarea").value = note.querySelector(".note__text").textContent.trim();
      ed.hidden = false; note.querySelector(".note__actions").hidden = true;
      ed.querySelector("textarea").focus(); return;
    }
    if (e.target.closest("[data-note-save]")) {
      var edt = note.querySelector(".note__edit");
      note.querySelector(".note__text").textContent = edt.querySelector("textarea").value;
      edt.hidden = true; if (window.toast) window.toast("Đã lưu ghi chú"); return;
    }
    if (e.target.closest("[data-note-del]")) {
      note.remove(); noteEmptyRefresh(); if (window.toast) window.toast("Đã bỏ ghi chú khỏi sổ"); return;
    }
  });

  // ---- THÔNG BÁO: đánh dấu tất cả đã đọc (chỉ chạy khi trang có #notifications) ----
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-notif-read]")) return;
    document.querySelectorAll("#notifications .notif--unread").forEach(function (n) { n.classList.remove("notif--unread"); });
    document.querySelectorAll("#notifications .notif__dot").forEach(function (d) { d.remove(); });
    document.querySelectorAll(".has-dot[data-count]").forEach(function (b) { b.removeAttribute("data-count"); });
    if (window.toast) window.toast("Đã đánh dấu tất cả đã đọc");
  });

  // ---- MENU "Lưu ▾" (bản tin + post): 2 lựa chọn, không cần id riêng ----
  function closeSaveMenus(except) {
    document.querySelectorAll(".save-menu:not([hidden])").forEach(function (m) { if (m !== except) m.hidden = true; });
  }
  document.addEventListener("click", function (e) {
    var tgl = e.target.closest("[data-save-toggle]");
    if (tgl) {
      var menu = tgl.parentNode.querySelector(".save-menu");
      var willOpen = menu && menu.hidden;
      closeSaveMenus(menu);
      if (menu) menu.hidden = !willOpen;
      tgl.setAttribute("aria-expanded", String(!!willOpen));
      return;
    }
    var opt = e.target.closest("[data-save-opt]");
    if (opt) {
      var kind = opt.getAttribute("data-save-opt");
      if (window.toast) window.toast(kind === "shop" ? "Đã lưu làm thông tin cho tiệm" : "Đã lưu để đọc");
      var m2 = opt.closest(".save-menu"); if (m2) m2.hidden = true;
      return;
    }
    if (!e.target.closest(".save-menu")) closeSaveMenus();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSaveMenus(); });

  // Toast tiện ích: window.toast("Đã lưu")
  window.toast = function (msg) {
    var region = document.querySelector(".toast-region");
    if (!region) { region = document.createElement("div"); region.className = "toast-region"; document.body.appendChild(region); }
    var el = document.createElement("div");
    el.className = "toast toast--enter";
    el.innerHTML = '<svg class="icon icon--sm"><use href="#i-check"></use></svg>' + msg;
    region.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  };
})();
