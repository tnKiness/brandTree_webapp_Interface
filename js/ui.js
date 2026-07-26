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
