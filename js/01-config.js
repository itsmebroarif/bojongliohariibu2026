/* 01 — Konfigurasi pusat. Ganti nomor/link donasi di sini saja. */
window.MOTHERS_CONFIG = {
  // 085817048266 -> format internasional WhatsApp (62)
  waNumberIntl: "6285817048266",
  waDisplay: "0858-1704-8266",
  donateUrl: "https://trakteer.id/itsmebroarif/tip?open=true",
  eventName: "Happy Mother's Day",
  org: "PKK Bojong Lio RW.028",
  eventDateLabel: "Sabtu, 19 Desember 2026",
  waLink: function (text) {
    return "https://wa.me/" + this.waNumberIntl + "?text=" + encodeURIComponent(text);
  }
};
