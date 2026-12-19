/* 03 — Kirim ucapan/pesan ke WhatsApp via wa.me (tanpa backend) */
(function () {
  var cfg = window.MOTHERS_CONFIG;
  var form = document.getElementById("waForm");
  if (!form || !cfg) return;
  var nameEl = document.getElementById("waName");
  var catEl = document.getElementById("waCategory");
  var msgEl = document.getElementById("waMessage");
  var statusEl = document.getElementById("waStatus");

  function setStatus(text, ok) {
    if (!statusEl) return;
    statusEl.className = "small mt-2 " + (ok ? "text-success" : "text-danger");
    statusEl.textContent = text;
  }
  window.sendWhatsApp = function (nama, kategori, pesan) {
    var text =
      "Halo Admin PKK Bojong Lio RW.028,\n\n" +
      "Saya *" + nama + "*.\n" +
      "Kategori: " + kategori + "\n\n" +
      pesan + "\n\n" +
      "— Dikirim dari website Happy Mother's Day PKK Bojong Lio RW.028 " +
      "(19 Desember 2026) —";
    window.open(cfg.waLink(text), "_blank", "noopener");
  };
  window.askPhotoWhatsApp = function (item) {
    var pesan = "Halo Admin, saya ingin meminta file " +
      (item.type === "video" ? "video" : "foto") + " berikut:\n" +
      "• " + item.title + "\n" +
      "• Diambil: " + item.date + " pukul " + item.time + " WIB\n" +
      "• File: " + item.file + "\n\nTerima kasih.";
    window.sendWhatsApp("Warga Bojong Lio", "Minta Foto/Video", pesan);
  };

  document.querySelectorAll("[data-template]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      msgEl.value = btn.getAttribute("data-template");
      catEl.value = btn.getAttribute("data-category") || catEl.value;
      msgEl.focus();
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nama = nameEl.value.trim();
    var pesan = msgEl.value.trim();
    if (nama.length < 2) return setStatus("Mohon isi nama Anda terlebih dahulu.", false);
    if (pesan.length < 5) return setStatus("Mohon tulis pesan minimal 5 karakter.", false);
    setStatus("Membuka WhatsApp… pesan siap dikirim ke " + cfg.waDisplay + ".", true);
    window.sendWhatsApp(nama, catEl.value, pesan);
  });

  var copyBtn = document.getElementById("waCopyBtn");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    if (!msgEl.value.trim()) return setStatus("Tulis pesan dulu sebelum menyalin.", false);
    navigator.clipboard && navigator.clipboard.writeText(msgEl.value);
    setStatus("Pesan disalin. Tempel di WhatsApp mana pun.", true);
  });
})();
