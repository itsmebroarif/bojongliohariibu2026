# Happy Mother's Day — PKK Bojong Lio RW.028

Landing page galeri **single page** peringatan Hari Ibu oleh PKK Bojong Lio
RW.028, Sabtu **19 Desember 2026**. Dibuat oleh Tim IT & Kreatif Karang
Taruna Bojong Lio RW.028.

## Fitur

- **Bootstrap 5 + Material Design** (bento grid, elevation, tonal button, chip)
- **GSAP + ScrollTrigger** — animasi hero, kelopak bunga, reveal saat scroll,
  parallax, counter statistik
- **Galeri Bento berpaginasi** — 68 foto + 19 video, 12 per halaman,
  filter kategori dengan animasi masuk berjenjang (ringan di ponsel), lightbox
  yang menavigasi sesuai filter aktif.
  Gambar selalu **utuh (contain, tidak terpotong)** di setiap kartu,
  dilengkapi tanggal & jam pengambilan: "19 Desember 2026 • 10:02:28 WIB"
- **Flipbook** — album yang bisa dibalik (klik / geser / tombol panah /
  thumbnail), tiap lembar berisi foto utuh + tanggal & jam potret
- **Video** — 19 dokumentasi, dimuat on-demand (hemat kuota), poster otomatis
- **Kirim ucapan ke WhatsApp** — form + template cepat menuju
  `wa.me/6285817048266` (0858-1704-8266). Dari lightbox, pengunjung bisa
  meminta file foto/video asli; nama file + jam otomatis terlampir
- **Donasi Trakteer** — tombol di navbar, hero, seksi donasi, footer,
  dan tombol melayang:
  https://trakteer.id/itsmebroarif/tip?open=true (support Tim IT & Kreatif)
- **Mobile-first responsive**, FAB WhatsApp + donasi

## Struktur (CSS & JS modular)

```
index.html                  <- single page
css/01-tokens.css           <- token warna Material Design
css/02-base.css             <- base, button, chip Material
css/03-navbar-hero.css      <- navbar & hero
css/04-bento-gallery.css    <- bento grid galeri
css/05-flipbook-video.css   <- flipbook & kartu video
css/06-forms-donate-footer.css
js/01-config.js             <- nomor WA & link donasi (pusat)
js/02-data.js               <- data 68 foto + 19 video + timestamp
js/03-whatsapp.js           <- logika kirim WA
js/04-gallery.js            <- render galeri, video, lightbox
js/05-flipbook.js           <- logika flipbook
js/06-animations.js         <- GSAP + fallback
js/07-main.js               <- navbar, FAB, inisialisasi
img/                        <- 68 foto asli
vid/                        <- 19 video asli (lokal, lihat catatan)
```

Ganti nomor WA / link donasi hanya di `js/01-config.js`.

## Menjalankan lokal

```
# cukup buka index.html, atau serve statis:
npx serve .
```

Butuh koneksi internet untuk CDN (Bootstrap, GSAP, Google Fonts).

## Catatan video & GitHub Release

GitHub memblokir push file >100 MB/file, jadi 19 video (total asli 3,7 GB)
disimpan sebagai **aset GitHub Release `video-v1`**:
https://github.com/itsmebroarif/bojongliohariibu2026/releases/tag/video-v1

- 18 video asli diunggah tanpa kompres.
- `VID_20261219_125231.mp4` asli (2.447 MB, 1440p) melebihi batas aset
  Release 2 GiB, sehingga versi 1080p (±188 MB, durasi sama) yang diunggah
  dengan nama file yang sama; file asli tetap aman di komputer tim.
- Website memutar video langsung dari URL aset Release (butuh internet
  untuk video; foto tetap lokal dari folder `img/`).
- Folder `vid/` lokal diabaikan git (`.gitignore`) agar tidak ter-push
  sebagai file git biasa.
