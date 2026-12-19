/* 05 — Flipbook: balik lembar dengan animasi, gambar utuh (contain), swipe & keyboard */
(function () {
  var sheetEl = document.getElementById("flipSheet");
  var mediaEl = document.getElementById("flipMedia");
  var titleEl = document.getElementById("flipTitle");
  var stampEl = document.getElementById("flipStamp");
  var pageEl = document.getElementById("flipPage");
  var counterEl = document.getElementById("flipCounter");
  var progressEl = document.getElementById("flipProgressBar");
  var thumbsEl = document.getElementById("flipThumbs");
  var prevBtn = document.getElementById("flipPrev");
  var nextBtn = document.getElementById("flipNext");
  if (!sheetEl) return;
  var photos = (window.GALLERY_DATA || []).filter(function (i) { return i.type === "photo"; });
  if (!photos.length) return;
  /* Urutkan momen ikonik lebih dulu, lalu kronologis */
  var featuredIds = [103300, 100312, 104442, 112205];
  photos.sort(function (a, b) {
    function score(x) { var t = parseInt(x.file.slice(17, 23), 10); var i = featuredIds.indexOf(parseInt(x.file.match(/_(\d{6})_/)[1].slice(0, 6), 10)); return i === -1 ? 99 : i; }
    return score(a) - score(b) || a.iso.localeCompare(b.iso);
  });
  var idx = 0, turning = false;

  photos.forEach(function (item, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "flip-thumb" + (i === 0 ? " active" : "");
    b.setAttribute("aria-label", "Ke halaman foto pukul " + item.time);
    b.innerHTML = '<img src="' + item.src + '" alt="" loading="lazy">';
    b.addEventListener("click", function () { goTo(i, 1); });
    thumbsEl && thumbsEl.appendChild(b);
  });

  function render() {
    var item = photos[idx];
    mediaEl.innerHTML =
      '<img class="media-bg" src="' + item.src + '" alt="" aria-hidden="true">' +
      '<img class="media-fg" src="' + item.src + '" alt="' + item.title + '">';
    titleEl.textContent = item.title;
    stampEl.innerHTML = '<i class="bi bi-alarm me-1"></i> ' + item.date + " • " + item.time +
      " WIB &nbsp;•&nbsp; " + item.categoryLabel;
    pageEl.textContent = "Hal. " + (idx + 1) + " / " + photos.length;
    if (counterEl) counterEl.textContent = (idx + 1) + " dari " + photos.length + " foto";
    if (progressEl) progressEl.style.width = ((idx + 1) / photos.length * 100) + "%";
    thumbsEl && thumbsEl.querySelectorAll(".flip-thumb").forEach(function (t, i) {
      t.classList.toggle("active", i === idx);
    });
    var activeThumb = thumbsEl && thumbsEl.children[idx];
    if (activeThumb) activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
  function goTo(n, dir) {
    if (turning || n === idx) return;
    turning = true;
    sheetEl.classList.add(dir >= 0 ? "turning-next" : "turning-prev");
    setTimeout(function () {
      idx = (n + photos.length) % photos.length;
      render();
      sheetEl.classList.remove("turning-next", "turning-prev");
      turning = false;
    }, 300);
  }
  function step(dir) { goTo(idx + dir, dir); }
  prevBtn && prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn && nextBtn.addEventListener("click", function () { step(1); });
  var scene = document.getElementById("flipbookScene");
  if (scene) {
    var startX = null;
    scene.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    scene.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
      startX = null;
    }, { passive: true });
    scene.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
  }
  render();
})();
