/* 04 — Render bento galeri + video + lightbox (gambar selalu utuh / contain) */
(function () {
  var data = window.GALLERY_DATA || [];
  var grid = document.getElementById("galleryGrid");
  var videoGrid = document.getElementById("videoGrid");
  var emptyEl = document.getElementById("galleryEmpty");
  if (!grid) return;

  function mediaHTML(item, eager) {
    var poster = item.type === "video" ? item.poster : item.src;
    return '<span class="media-fit d-block w-100 h-100" style="position:absolute;inset:0">' +
      '<img class="media-bg" src="' + poster + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' +
      '<img class="media-fg" src="' + poster + '" alt="' + item.title + '"' +
      (eager ? "" : ' loading="lazy" decoding="async"') + "></span>";
  }
  function stampHTML(item) {
    return "<small><i class='bi bi-camera me-1'></i>" + item.date + " • " + item.time +
      " WIB</small><strong>" + item.categoryLabel + "</strong>";
  }

  data.forEach(function (item) {
    var el = document.createElement("article");
    el.className = "bento-item reveal";
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", "Buka " + item.title);
    el.dataset.type = item.type;
    el.dataset.category = item.category;
    el.dataset.id = item.id;
    el.innerHTML = mediaHTML(item, item.id <= 2) +
      '<span class="bento-type">' + (item.type === "video"
        ? '<i class="bi bi-play-circle-fill me-1"></i>Video'
        : '<i class="bi bi-image me-1"></i>Foto') + "</span>" +
      (item.type === "video" ? '<span class="play-badge"><i class="bi bi-play-fill"></i></span>' : "") +
      '<div class="bento-cap">' + stampHTML(item) + "</div>";
    function open() { window.openLightbox && window.openLightbox(item); }
    el.addEventListener("click", open);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    grid.appendChild(el);
  });

  if (videoGrid) data.filter(function (i) { return i.type === "video"; }).forEach(function (item) {
    var col = document.createElement("div");
    col.className = "col-12 col-md-6 col-xl-4 reveal";
    col.innerHTML =
      '<article class="video-card h-100 position-relative">' +
      '<div class="media-fit"><img class="media-bg" src="' + item.poster + '" alt="" loading="lazy">' +
      '<img class="media-fg video-poster" src="' + item.poster + '" alt="Poster video ' + item.title + '" loading="lazy"></div>' +
      '<button type="button" class="video-play" aria-label="Putar video ' + item.title + '">' +
      '<span class="play-badge"><i class="bi bi-play-fill"></i></span></button>' +
      '<div class="p-3"><div class="d-flex justify-content-between flex-wrap gap-2">' +
      '<strong>' + item.categoryLabel + "</strong>" +
      '<span class="chip chip-amber"><i class="bi bi-clock"></i> ' + item.time + " WIB</span></div>" +
      '<p class="mb-1 mt-1 small" style="color:#f5d7e6">' + item.date + " • PKK Bojong Lio RW.028</p></div></article>";
    var btn = col.querySelector(".video-play");
    btn.addEventListener("click", function () {
      var wrap = col.querySelector(".media-fit");
      wrap.innerHTML = '<video src="' + item.src + '" poster="' + item.poster +
        '" controls autoplay playsinline preload="metadata"></video>';
      btn.remove();
    });
    videoGrid.appendChild(col);
  });

  /* Filter galeri */
  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-filter]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      var f = btn.getAttribute("data-filter");
      var visible = 0;
      grid.querySelectorAll(".bento-item").forEach(function (el) {
        var show = f === "all" || el.dataset.type === f || el.dataset.category === f;
        el.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (emptyEl) emptyEl.style.display = visible ? "none" : "block";
    });
  });

  /* Lightbox Bootstrap */
  var modalEl = document.getElementById("lightboxModal");
  var lbMedia = document.getElementById("lightboxMedia");
  var lbTitle = document.getElementById("lightboxTitle");
  var lbMeta = document.getElementById("lightboxMeta");
  var lbOpen = document.getElementById("lightboxOpen");
  var lbAsk = document.getElementById("lightboxAsk");
  var current = null;
  function show(item) {
    current = item;
    lbMedia.innerHTML = item.type === "video"
      ? '<video src="' + item.src + '" poster="' + (item.poster || "") + '" controls autoplay playsinline></video>'
      : '<img src="' + item.src + '" alt="' + item.title + '">';
    lbTitle.textContent = item.title;
    lbMeta.innerHTML = '<i class="bi bi-camera-fill me-1"></i>Diambil ' + item.date +
      " pukul " + item.time + " WIB • " + item.file;
    lbOpen.href = item.src;
    lbAsk.onclick = function () { window.askPhotoWhatsApp && window.askPhotoWhatsApp(item); };
  }
  window.openLightbox = function (item) {
    if (!modalEl || !window.bootstrap) { window.open(item.type === "video" ? item.src : item.src, "_blank"); return; }
    show(item);
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  };
  function step(dir) {
    if (!current) return;
    var list = data.filter(function (i) { return i.type === (current.type === "video" && false ? "photo" : current.type); });
    /* navigasi mengikuti jenis media yang sedang dibuka */
    var idx = list.findIndex(function (i) { return i.id === current.id; });
    var next = list[(idx + dir + list.length) % list.length];
    show(next);
  }
  var prevB = document.getElementById("lightboxPrev"), nextB = document.getElementById("lightboxNext");
  if (prevB) prevB.addEventListener("click", function () { step(-1); });
  if (nextB) nextB.addEventListener("click", function () { step(1); });
  if (modalEl) modalEl.addEventListener("hidden.bs.modal", function () { lbMedia.innerHTML = ""; current = null; });
})();
