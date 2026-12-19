/* 07 — Inisialisasi utama: nav aktif, tahun, tombol WA cepat, tombol ke atas */
(function () {
  var cfg = window.MOTHERS_CONFIG;
  var yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Tandai link navbar sesuai posisi scroll */
  var links = document.querySelectorAll(".md-nav .nav-link");
  var sections = Array.prototype.map.call(links, function (l) {
    return document.querySelector(l.getAttribute("href"));
  }).filter(Boolean);
  function onScroll() {
    var pos = window.scrollY + 140, current = sections[0];
    sections.forEach(function (s) { if (s.offsetTop <= pos) current = s; });
    links.forEach(function (l) {
      var on = current && l.getAttribute("href") === "#" + current.id;
      l.classList.toggle("active", !!on);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Tutup menu mobile setelah klik (Bootstrap) */
  var collapseEl = document.getElementById("mainNav");
  links.forEach(function (l) {
    l.addEventListener("click", function () {
      if (collapseEl && collapseEl.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
      }
    });
  });

  /* Semua tombol [data-wa-default] memakai sapaan standar */
  if (cfg) document.querySelectorAll("[data-wa-default]").forEach(function (el) {
    el.href = cfg.waLink("Halo Admin PKK Bojong Lio RW.028, saya ingin menginformasikan / bertanya tentang peringatan Happy Mother's Day (19 Desember 2026). Terima kasih.");
    el.target = "_blank"; el.rel = "noopener";
  });
  document.querySelectorAll("[data-donate]").forEach(function (el) {
    if (cfg) el.href = cfg.donateUrl;
    el.target = "_blank"; el.rel = "noopener";
  });
})();
