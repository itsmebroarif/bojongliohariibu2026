/* 04 — Galeri bento berpaginasi + filter kategori beranimasi + video + lightbox.
   Hanya 12 kartu yang dirender per halaman (ringan di ponsel).
   Gambar selalu utuh / contain di setiap kartu. */
(function () {
  var data = window.GALLERY_DATA || [];
  var grid = document.getElementById("galleryGrid");
  var videoGrid = document.getElementById("videoGrid");
  var emptyEl = document.getElementById("galleryEmpty");
  var paginationEl = document.getElementById("galleryPagination");
  var infoEl = document.getElementById("galleryPageInfo");
  if (!grid) return;

  var PAGE_SIZE = 12;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = { filter: "all", page: 1 };

  function filtered() {
    return data.filter(function (item) {
      return state.filter === "all" || item.type === state.filter || item.category === state.filter;
    });
  }

  function mediaHTML(item) {
    var poster = item.type === "video" ? item.poster : item.src;
    return '<span class="media-fit d-block w-100 h-100" style="position:absolute;inset:0">' +
      '<img class="media-bg" src="' + poster + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' +
      '<img class="media-fg" src="' + poster + '" alt="' + item.title + '" loading="lazy" decoding="async"></span>';
  }
  function stampHTML(item) {
    return "<small><i class='bi bi-camera me-1'></i>" + item.date + " • " + item.time +
      " WIB</small><strong>" + item.categoryLabel + "</strong>";
  }

  function createCard(item) {
    var el = document.createElement("article");
    el.className = "bento-item";
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", "Buka " + item.title);
    el.dataset.type = item.type;
    el.dataset.category = item.category;
    el.dataset.id = item.id;
    el.innerHTML = mediaHTML(item) +
      '<span class="bento-type">' + (item.type === "video"
        ? '<i class="bi bi-play-circle-fill me-1"></i>Video'
        : '<i class="bi bi-image me-1"></i>Foto') + "</span>" +
      (item.type === "video" ? '<span class="play-badge"><i class="bi bi-play-fill"></i></span>' : "") +
      '<div class="bento-cap">' + stampHTML(item) + "</div>";
    function open() { window.openLightbox && window.openLightbox(item); }
    el.addEventListener("click", open);
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
    return el;
  }

  /* Animasi masuk berjenjang (stagger) untuk kartu halaman/kategori baru */
  function animateIn(cards) {
    if (reduced) return;
    Array.prototype.forEach.call(cards, function (el, i) {
      el.classList.add("page-enter");
      el.style.transitionDelay = Math.min(i * 55, 440) + "ms";
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        Array.prototype.forEach.call(cards, function (el) { el.classList.add("in"); });
      });
    });
  }

  function pageButton(label, page, opts) {
    opts = opts || {};
    var li = document.createElement("li");
    li.className = "page-item" + (opts.active ? " active" : "") + (opts.disabled ? " disabled" : "");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "page-link";
    b.innerHTML = label;
    if (opts.active) b.setAttribute("aria-current", "page");
    if (opts.disabled) b.disabled = true;
    if (opts.goto !== undefined && !opts.disabled) b.dataset.page = opts.goto;
    b.setAttribute("aria-label", opts.aria || ("Ke halaman " + page));
    li.appendChild(b);
    return li;
  }

  function renderPagination(totalPages) {
    if (!paginationEl) return;
    paginationEl.innerHTML = "";
    paginationEl.appendChild(pageButton('<i class="bi bi-chevron-left me-1"></i>Kembali', state.page - 1,
      { disabled: state.page <= 1, goto: "prev", aria: "Halaman sebelumnya" }));
    /* Jendela nomor halaman: semua jika <=7, selain itu 1 ... x-1 x x+1 ... terakhir */
    var pages = [];
    if (totalPages <= 7) {
      for (var i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages = [1];
      var lo = Math.max(2, state.page - 1), hi = Math.min(totalPages - 1, state.page + 1);
      if (lo > 2) pages.push("…");
      for (var j = lo; j <= hi; j++) pages.push(j);
      if (hi < totalPages - 1) pages.push("…");
      pages.push(totalPages);
    }
    pages.forEach(function (p) {
      if (p === "…") {
        var li = document.createElement("li");
        li.className = "page-item";
        li.innerHTML = '<span class="page-ellipsis">…</span>';
        paginationEl.appendChild(li);
      } else {
        paginationEl.appendChild(pageButton(String(p), p,
          { active: p === state.page, goto: p, aria: "Ke halaman " + p }));
      }
    });
    paginationEl.appendChild(pageButton('Lanjut<i class="bi bi-chevron-right ms-1"></i>', state.page + 1,
      { disabled: state.page >= totalPages, goto: "next", aria: "Halaman berikutnya" }));
    paginationEl.style.display = totalPages > 1 ? "" : "none";
  }

  function renderPage(animate) {
    var list = filtered();
    var totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;
    var start = (state.page - 1) * PAGE_SIZE;
    var pageItems = list.slice(start, start + PAGE_SIZE);

    grid.innerHTML = "";
    pageItems.forEach(function (item) { grid.appendChild(createCard(item)); });

    if (emptyEl) emptyEl.style.display = pageItems.length ? "none" : "block";
    if (infoEl) {
      infoEl.textContent = pageItems.length
        ? "Menampilkan " + (start + 1) + "–" + (start + pageItems.length) + " dari " + list.length +
          " dokumentasi • Halaman " + state.page + " dari " + totalPages
        : "Tidak ada dokumentasi pada kategori ini";
    }
    renderPagination(totalPages);
    if (animate) animateIn(grid.children);
  }

  function scrollToGallery() {
    var sec = document.getElementById("galeri");
    if (!sec) return;
    var top = sec.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
  }

  /* Filter kategori: grid lama memudar keluar, lalu halaman 1 masuk beranimasi */
  var switchToken = 0;
  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      if (f === state.filter) return;
      document.querySelectorAll("[data-filter]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      state.filter = f;
      state.page = 1;
      var token = ++switchToken;
      if (reduced || !grid.children.length) { renderPage(true); return; }
      grid.classList.add("leaving");
      setTimeout(function () {
        if (token !== switchToken) return; /* klik terbaru menang */
        grid.classList.remove("leaving");
        renderPage(true);
      }, 180);
    });
  });

  /* Paginasi (delegasi klik) */
  if (paginationEl) paginationEl.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-page]") : null;
    if (!btn || btn.disabled) return;
    var val = btn.getAttribute("data-page");
    if (val === "prev") state.page--;
    else if (val === "next") state.page++;
    else state.page = parseInt(val, 10) || 1;
    renderPage(true);
    scrollToGallery();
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

  /* Lightbox Bootstrap — navigasi prev/next mengikuti hasil filter aktif */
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
    if (!modalEl || !window.bootstrap) { window.open(item.src, "_blank"); return; }
    show(item);
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  };
  function step(dir) {
    if (!current) return;
    var list = filtered();
    var idx = list.findIndex(function (i) { return i.id === current.id; });
    if (idx === -1) {
      list = data;
      idx = list.findIndex(function (i) { return i.id === current.id; });
    }
    if (idx === -1 || !list.length) return;
    show(list[(idx + dir + list.length) % list.length]);
  }
  var prevB = document.getElementById("lightboxPrev"), nextB = document.getElementById("lightboxNext");
  if (prevB) prevB.addEventListener("click", function () { step(-1); });
  if (nextB) nextB.addEventListener("click", function () { step(1); });
  if (modalEl) modalEl.addEventListener("hidden.bs.modal", function () { lbMedia.innerHTML = ""; current = null; });

  /* Render awal: halaman 1 saja */
  renderPage(true);
})();
