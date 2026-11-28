# DESIGN-PUBLIC.md — Situs publik ElProof (12 halaman sebelum masuk)

> Status: arah **"Surat undangan"** sejak 28 Nov 2026 (ADR-0052, mempersempit ADR-0045). Aplikasi setelah login mengikuti
> `DESIGN.md`; dokumen ini hanya untuk Beranda, Tentang kami, FAQ, Kontak, empat halaman hukum, Masuk, Daftar, Siapkan
> workspace, dan Undangan. Riset dan brief tugas T-20261128-1; sumber di §12.

## 1. Kasus dan arah

- **Audiens:** pemilik dan tim wedding organizer (WO) Indonesia yang menilai ElProof sebelum mendaftar, kebanyakan dari tautan
  WhatsApp atau Instagram di HP Android. Pertanyaan yang harus terjawab dalam beberapa detik: "Ini untuk WO seperti saya?
  Apa bedanya dengan WhatsApp + spreadsheet? Berapa harganya? Bagaimana mulai?"
- **Arah:** campuran tepercaya + hangat. Kertas undangan hangat (`--paper`) sebagai latar, navy logo sebagai warna kerja dan
  pita gelap, emas logo hanya untuk segel dan garis. Judul pakai **Lora** (serif, semibold), isi **Plus Jakarta Sans**.
  Foto pernikahan Indonesia berlisensi bebas membawa kehangatan; layar produk dan slip bukti membawa kepercayaan.
- **Elemen khas:** slip bukti (`ProofSlip`) yang menempel di foto: satu bukti nyata dari pernikahan contoh, dengan tepi emas dan
  segel "Terverifikasi". Teksnya membawa seluruh arti; segel dan kemiringan hanya hiasan.
- **Logo:** `BrandMark` (logo navy-emas + nama), sama di header, footer, dan layar masuk.
- **Bukti sosial hanya satu:** jumlah WO ("20+"), dibaca dari API, tersembunyi bila kurang dari 20 (§10). Tanpa testimoni, tanpa
  logo pelanggan, tanpa angka lain tentang pengguna.

## 2. Temuan → keputusan (ringkas)

| Temuan | Keputusan |
|---|---|
| Landing B2B yang dinilai profesional menaruh UI produk nyata dan judul spesifik di atas lipatan [linear][attio][stripe] | Hero = judul tentang hasil untuk WO + foto + slip bukti; layar produk langsung di bawahnya |
| Pesaing lokal sering tanpa harga publik atau dengan klaim yang tidak cocok hitungannya [gatera][yourdae][aksana] | Harga dari data paket aktif, tanpa superlatif dan tanpa testimoni |
| Foto nyata orang dan tempat meningkatkan rasa percaya jika bukan stok yang jelas-jelas generik | Foto pernikahan adat Indonesia berlisensi Pexels/Unsplash, bingkai `.photo-frame` yang menyamakan warna (§6) |
| Scrolljacking membingungkan; animasi saat menggulir harus bisa dimatikan [nng-scrolljack][wcag-233] | Reveal CSS saja, hanya Beranda dan Tentang kami, mati bila "kurangi gerakan"; tanpa parallax |
| Masuk/daftar: tombol Google sama menonjol, formulir di atas pada HP, `autocomplete` benar [google-brand][webdev-signup] | Tata letak terbelah; di HP formulir lebih dulu, panel foto disembunyikan |

## 3. Token (`src/theme/theme.css` + permukaan di `marketing.css`)

Palet navy + emas dipakai semua permukaan (ADR-0045). `marketing.css` hanya mengganti permukaan publik: `<html data-surface="marketing">`
(`useDocumentSurface`) menukar `--background` ke kertas, `--muted`/`--secondary` ke kertas dalam, `--border` ke garis kertas.
Kartu tetap putih di atas kertas. Tabel kontras aplikasi: `DESIGN.md` §4.1.

| Peran | Nilai | Kontras (dihitung) |
|---|---|---|
| `--paper` (latar halaman publik) | #FAF7F2 | — |
| `--paper-deep` (pita bagian, permukaan tenang) | #EFE7D8 | `--muted-foreground` 5,57:1 · `--seal-text` 5,16:1 |
| `--paper-line` (garis, hiasan) | #DDD3C2 | non-teks |
| `--foreground` / `--primary` navy | #0B1B43 | 16,77:1 di putih |
| `--muted-foreground` | #4F5A78 | 6,85:1 di putih |
| `--seal` emas (segel, garis, ikon di latar terang; non-teks) | #B4853D | 3,30:1 di putih |
| `--seal-on-primary` emas logo (di pita navy, boleh teks) | #E0B074 | 8,49:1 di navy |
| `--seal-text` / `--seal-soft` | #7A5A1E / #F8F0E1 | 5,60:1 |
| `--on-primary-muted` (teks redup di navy) | #C3CBE0 | 10,33:1 |

Warna di komponen selalu lewat token semantik (`bg-paper`, `bg-primary`, `text-seal-text`, …); tanpa hex dan tanpa palet mentah.

## 4. Huruf dan skala

Satu sumber: `homepage/components/typography.ts` (`TYPE`). Judul h1–h3 di permukaan publik **Lora 600**, tracking −0,01em
(aturan di `marketing.css`, tidak berlapis, jadi `font-bold` di h1–h3 tidak berlaku); ukuran dan tinggi baris dari `TYPE`.
Badan Plus Jakarta Sans, tidak lebih tebal dari semibold.

| Peran | Desktop | Tablet | HP |
|---|---|---|---|
| `display` (h1 hero Beranda) | 48/54 (≥1280 px: 56/62) | 44/50 | 34/40 |
| `pageTitle` (h1 halaman lain) | 40/46 | 40/46 | 34/40 |
| `sectionTitle` (h2 bagian) | 36/42 | 36/42 | 28/34 |
| `bandTitle` (h2 Layar produk, Cara kerja, Jaminan) | 40/48 | 40/48 | 28/34 |
| `statement` (h2 pita Masalah) | 44/56 | 44/56 | 28/36 |
| `subTitle` (h2/h3 dalam bagian) | 22/28 | 22/28 | 20/26 |
| `lead` | 18/30 | 18/30 | 17/28 |
| `body` | 17/28 | 17/28 | 16/26 |

Lora variabel menambah ±38 KB ke berkas huruf; dimuat hanya oleh `MarketingLayout` dan layar masuk (`theme/heading-font`),
tidak oleh konsol. Baris ≤ 70 karakter; uang tabular. Target sentuh ≥ 44 px.

## 5. Beranda

Urutan mengikuti cara pemilik WO memutuskan: masalah → akibat → solusi → bukti → jaminan → ajakan. Tata letak "Surat singkat"
(sampel A, T-20261128-2): kertas hangat, satu pita tebal bergantian dengan kertas polos, lingkar emas bernomor untuk urutan nyata.
Teks mengikuti tiga manfaat usaha: **waktu** (kembali ke tim), **biaya** (salah hitung dan kerja ulang berkurang), **pendapatan**
(termin tertagih tepat waktu); tanpa angka hemat, persen, atau istilah teknis (HTTPS dan verifikasi dua langkah hanya anak kalimat).

1. `Hero`: judul (elemen LCP) dan satu kalimat pendek yang menyebut dua hasil: proyek wedding lebih rapi dan klien lebih percaya
   lewat Portal Klien; satu foto (satu-satunya gambar eager), `ProofSlip` di sudut kiri bawah foto. Dari 1024 px teks dan foto
   berdampingan di dalam lebar isi: foto berhenti di tepi kanan isi (sejajar tombol "Coba gratis" di header, bukan tepi layar),
   sudut membulat di semua sisi, tinggi seimbang dengan kolom teks; tombol utama "Coba gratis 14 hari", tautan "Lihat cara kerja",
   dan catatan "Tanpa kartu kredit".
2. `ProductScreens`: layar produk (WO Console dan Portal Klien) dari data contoh, dimuat lazy, dengan tiga catatan manfaat. Di
   bagian yang sama `TrustBand` (baris ringan): "20+ wedding organizer menggunakan ElProof", hanya bila API memberi angka (§10).
3. `Problem`: pita kertas dalam; satu kalimat tebal bergaris emas tentang jam kerja yang habis, termin telat ditagih, dan salah
   hitung baru ketahuan menjelang hari H.
4. `Steps`: cara kerja (`#cara-kerja`), empat lingkar emas bernomor (mendatar dari 1024 px). "Coba layar contoh" memuat
   pratinjau interaktif (`AppPreview`, lazy) hanya saat diminta, supaya chunk entri tetap di anggaran.
5. `Guarantee`: tiga butir yang dilakukan hari ini (§10), tautan kebijakan, dan badan hukum.
6. `Pricing` (`#harga`, §9), `HomeFaq`, lalu `ClosingCta`.

**Satu contoh data** untuk semua ilustrasi: `homepage/data/sample.ts` (Raka & Dinda, Sabtu 12 Des 2026; kontrak
Rp45.000.000 = uang muka 30% + termin + pelunasan; diverifikasi Rina). Angka dan tanggal diturunkan dari situ, jangan ditulis
langsung di komponen (QA FQ-11). Setiap slip dan layar yang memuatnya berlabel "Contoh data"; ia ilustrasi produk, bukan klaim
tentang seseorang.

`ProofSlip` (`components/ProofSlip.tsx`): kartu putih, tepi atas emas 3 px, judul, nilai (Lora), "Terverifikasi oleh …", label
contoh, segel (`ProofSeal`, `aria-hidden`). Miring 1,5° dari 768 px; di HP lurus di dalam gutter halaman.

## 6. Foto

- **Satu berkas sumber dan lisensi:** `src/assets/photos/CREDITS.md` (fotografer, halaman foto, lisensi Pexels/Unsplash, ukuran
  ekspor). Foto tanpa baris di berkas itu tidak boleh dipakai.
- Ekspor AVIF + WebP lebar 640/960/1280 px (tidak melebihi sumber); `Photo` (`shared/components/ui/Photo.tsx`) memilih sumber dengan
  `srcset`/`sizes`, `width`/`height` tetap supaya tidak bergeser. Hanya foto hero yang eager.
- `.photo-frame` (tidak berlapis, di `marketing.css`): sudut membulat, pencucian navy 8% (`mix-blend-mode: multiply`) supaya foto
  yang berbeda tampak satu seri. Bungkus foto dengan `div` bila perlu posisi mutlak (aturan ini mengalahkan utilitas Tailwind).
- Wajah boleh tampil dengan keterangan netral: tanpa nama, tanpa "klien kami", tanpa menyiratkan orang di foto memakai ElProof,
  tidak untuk iklan berbayar. Lisensi tidak menjamin ada persetujuan tertulis dari orang di foto.
- Bukan foto: untaian melati dipakai sebagai tekstur dekoratif (alt kosong).

## 7. Halaman lain

- **Tentang kami:** identitas PT (PT Prayora Karya Pratama / Elcodelabs, Bandung), apa yang dikerjakan, cara menjaga data
  (butir yang sama dengan kebijakan privasi), kontak, ajakan. Tanpa kisah pendiri, tanpa foto tim, tanpa angka pengguna.
- **FAQ, Kontak, Syarat dan ketentuan, Kebijakan privasi, Perjanjian pemrosesan data, Kebijakan refund:** isi tidak diubah;
  mewarisi bingkai (header, footer, kertas, Lora). FAQ tidak menyebut nama paket atau harga (diprarender; QA FQ-10). Halaman
  hukum: daftar isi lengket (desktop) / lipat (HP); penyelenggara di bawah judul (`COMPANY` + `CONTACT` di
  `homepage/data/contact.ts`, QA FQ-12); istilah mengikuti glosarium, didefinisikan sekali di Syarat dan ketentuan §1 (QA FQ-09).
- **Nama halaman:** sentence case, satu sumber: judul di `PUBLIC_PAGES` dipakai tab, h1 halaman hukum, menu, footer, sitemap,
  dan Open Graph (QA FQ-14).
- **Masuk, Daftar, Siapkan workspace, Undangan:** `AuthSplitLayout` (`modules/auth/components`): panel foto bertepi kertas dengan
  `AuthAside` (judul + isi + slip contoh pada Daftar), formulir di kartu putih di sisi lain; h1 di kolom formulir. Di HP formulir
  lebih dulu, panel foto disembunyikan. Daftar menjelaskan isi masa coba 14 hari dan, bila `?paket=<id>`, kotak "Paket pilihan Anda".
- **Footer:** `MarketingLayout`, kertas, lima kolom: merek, Produk, Perusahaan, Legal, Hubungi kami (email, WhatsApp, alamat, jam).

## 8. Gerak dan aksesibilitas

- `.reveal`: CSS `animation-timeline: view()` dalam `@supports` + `prefers-reduced-motion: no-preference`; opacity + ≤ 12 px
  selama paruh pertama elemen masuk layar; hanya Beranda dan Tentang kami; tidak pada harga, FAQ, formulir, atau hukum.
  **Tidak ada JavaScript yang menyembunyikan isi.**
- `.seal-press`: satu-satunya momen ekspresif, segel dicapkan sekali (≤ 700 ms) pada slip hero; statis bila "kurangi gerakan".
- Gerak yang menjawab tindakan (tab pratinjau, akordeon) boleh, di balik `motion-safe:`. Kerangka muat harga berdenyut hanya
  di bawah `motion-safe:`.
- Tab pratinjau pola APG (panah, Home/End); akordeon `aria-expanded`; "Lewati ke isi"; fokus 2 px:
  `focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring`.
- Tidak ada luapan ke samping di 360 dan 375 px (dijaga `structure.spec.ts`; grid satu kolom memakai `grid-cols-1`).
- Render pertama halaman publik tidak boleh bergantung pada browser (ukuran layar, storage, query string): baca di efek.

### Lapisan (z-index) — header selalu di atas isi

Satu aturan, satu mekanisme: **isi halaman adalah satu konteks susun sendiri.** `<main>` di `MarketingLayout` memakai `isolate`
(`isolation: isolate`), jadi `z-10` pada slip, foto, atau kartu di dalamnya hanya berlaku **di antara sesama isi** dan tidak pernah
bersaing dengan lapisan lengket di luarnya.

| Lapisan | Elemen | Cara |
|---|---|---|
| Isi halaman | semua yang ada di `<main>` (slip bukti, layar produk, foto, kartu harga) | `relative`/`absolute` + `z-10` boleh, **terkurung** oleh `isolate` pada `<main>` |
| Header dan bar aksi HP | `header[data-testid=site-header]`, `div[data-testid=phone-action-bar]` | `z-(--z-sticky)` (10), di luar `<main>`, menang karena konteks `<main>` bernilai z-auto |
| Menu HP terbuka | `nav` di dalam header | ikut konteks header, jadi di atas isi; tingginya dibatasi `max-h-[calc(100dvh-65px)]` (`md`: 69 px; tinggi baris header + garis bawahnya) dan menggulir sendiri |
| "Lewati ke isi" saat fokus | tautan pertama | `z-(--z-banner)` |
| Dialog, laci, popover, toast | portal ke `<body>` | skala `--z-*` di `theme.css`, selalu di luar `<main>` |

- **Penyebab bug produksi (28 Nov 2026):** header `z-(--z-sticky)` = 10 dan `figcaption` Hero `z-10` seri; yang berikutnya di DOM
  menang, jadi slip "Termin 2" melukis di atas tautan Kontak/Masuk dan tombol "Coba gratis" saat digulir ±500 px.
- Aturan penulisan: elemen isi **tidak** memakai token `--z-*` (itu skala lapisan lengket dan lapisan di atas halaman); `z-10`
  polos di dalam `<main>` cukup untuk "di atas foto". Komponen baru di isi tidak perlu memikirkan header.
- Jangan memindahkan header atau bar aksi ke dalam `<main>`, dan jangan menghapus `isolate` dari `<main>`.
- Halaman Masuk dan Daftar (`AuthSplitLayout`) tidak punya header lengket. Di layar lebar (`lg`) slip pada foto berada di dalam
  `aside` yang `sticky` (konteks susun sendiri), jadi `z-10` terkurung di kolom foto dan tidak menutup formulir. Di bawah `lg`
  `aside` tidak lengket dan tidak punya konteks sendiri; aman hanya karena letaknya setelah `<main>` dan tidak menimpa formulir
  (dijaga tes yang sama).
- Menu HP terbuka selalu di atas bar aksi: bar aksi disembunyikan selama menu terbuka (keduanya `z-(--z-sticky)`, jadi seri
  tidak boleh dibiarkan bertumpang).
- Menu HP selalu terjangkau: panel menu dibatasi setinggi layar di bawah header (`dvh`) dan punya gulir sendiri
  (`overflow-y-auto overscroll-contain`), sehingga item terakhir menu ("Masuk ke ElProof" di bawah 640 px, "Kontak" dari 640 px) tetap bisa digulir ke
  layar pada layar pendek, dan header tetap lengket. Panjang menu bertambah → panel menggulir, bukan terpotong.
- Esc menutup menu terbuka dan mengembalikan fokus ke tombol menu (`aria-expanded` mengikuti).
- Di lebar `sm` ke atas (≥ 640 px) tautan "Masuk" di header sudah tampil, jadi "Masuk" di dalam menu disembunyikan (`sm:hidden`);
  satu tujuan tidak tampil dua kali.
- Dijaga `e2e/tests/layering.spec.ts`: titik di dalam header (kiri, tengah, kanan, tiap tautan dan tombol) dijawab elemen di
  dalam header di setiap posisi gulir (langkah 120 px, titik tiap ±40 px) pada lebar 360/375/768/1024/1280/1440/1900/2560 untuk
  Beranda, Tentang kami, FAQ, Kontak, dan halaman hukum; sama untuk bar aksi HP, menu HP terbuka (juga di layar pendek, melewati
  ambang bar aksi), lompatan `#cara-kerja`/`#harga`, dan formulir Masuk/Daftar. Tes menu: item terakhir menu terjangkau dan titik tengahnya
  dijawab item itu pada 667×375, 375×600, 360×480 (muat tanpa gulir) serta 667×320 dan 360×400 (lebih pendek dari header terbuka,
  jadi panel harus menggulir sendiri; tes memastikan `scrollHeight > clientHeight`); Esc menutup menu dan memulangkan fokus;
  pada 768 px hanya satu tautan "Masuk" tampil di header.

## 9. Harga

Sumber `GET /api/v1/public/plans` (ADR-0038). Baris per paket, urut durasi; "RpX per bulan" dihitung; "Paling hemat" untuk harga
per bulan termurah; "Hemat X%" terhadap paket terpendek. Memuat = kerangka tanpa angka; galat atau kosong = ajakan bertanya
lewat WhatsApp. Judul dan pengantar mengikuti data (`pricingIntro`, EP-14), tidak pernah menjanjikan pilihan yang tidak ada:

| Paket aktif | Judul |
|---|---|
| belum terbaca / galat / kosong | Harga terbuka |
| satu paket | Harga terbuka, satu paket |
| beberapa paket, satu durasi | Harga terbuka, pilih paketnya |
| beberapa durasi | Harga terbuka, pilih lamanya |

Pengantar satu paket memakai kalimat "Satu biaya bulanan untuk seluruh tim dan semua proyek" hanya bila paket itu bulanan dan
fiturnya memuat "Anggota tim tanpa batas" dan "Proyek tanpa batas" (`isFlatMonthlyFee`, dijaga `nav.spec.ts`); selain itu pengantar
netral.

Kartu harga (`Pricing`) berlatar navy dengan daftar isi paket, catatan "Harga dalam Rupiah", dan langkah "Setelah Anda mendaftar".
`/daftar?paket=<id>`: kotak paket pilihan; id tidak dikenal, paket nonaktif, atau API gagal → Daftar biasa.

## 10. Salinan dan klaim

Teks yang dibaca orang berbahasa Indonesia, satu istilah glosarium per konsep (`check:terms` hijau). Kalimat jujur: setiap klaim
adalah hal yang dilakukan produk atau perusahaan hari ini.

- **Boleh (psikologi jujur):** coba gratis 14 hari tanpa kartu; harga terbuka; manfaat spesifik dengan mekanismenya; kerugian
  WhatsApp + spreadsheet yang nyata (bukti bayar hilang, jadwal terselip); otoritas = PT Prayora Karya Pratama dan keamanan data.
- **Tidak boleh:** kelangkaan atau desakan palsu, superlatif, testimoni atau logo karangan, angka pengguna selain di bawah,
  "klien kami" di foto, janji yang tidak ditulis di kebijakan.
- **Jaminan (`Guarantee`):** tiga butir, semua bisa dicek: masa coba tanpa kartu dan tanpa tagihan otomatis; data tiap usaha
  terpisah per peran (HTTPS anak kalimat); akses internal dibatasi, verifikasi dua langkah, dicatat. Badan hukum PT penyelenggara
  di baris bawah; "data tidak dihapus otomatis" ada di Tentang dan Perjanjian pemrosesan data.
- **Angka "20+":** satu-satunya angka tentang pengguna. Sumber `GET /api/v1/public/stats` →
  `{weddingOrganizerCount: number | null}` (`Cache-Control: public, max-age=300`). **API yang menghitung dan membulatkan**:
  jumlah workspace WO (`tenants`) yang tidak ditangguhkan (`is_suspended = 0`) dan tidak ditandai internal
  (`manual_activations.reason = 'internal'`), dibulatkan ke bawah ke kelipatan 10, `null` bila jumlah sebenarnya < 20. Frontend
  tidak menghitung apa pun: `TrustBand` mencetak angkanya diikuti "+", dan tidak menampilkan apa-apa saat memuat, galat, bentuk
  jawaban salah, atau `null`. Dijaga `e2e/tests/stats.spec.ts` (19 → tersembunyi; 20, 21, 30, 140 → tercetak apa adanya) dan tes
  Go. Definisi "workspace WO" yang dipakai API perlu dikonfirmasi terhadap data production (hanya baca) sebelum rilis.
- **Slot kisah pendiri:** sengaja tidak dirender; tidak ada cerita yang boleh dikarang.

## 11. Mesin pencari (ADR-0043)

Sepuluh halaman (`PUBLIC_PAGES`: Beranda, Tentang kami, FAQ, Kontak, empat halaman hukum, Daftar, Masuk) ditulis ke HTML saat build
dengan judul, deskripsi, canonical, Open Graph/Twitter, dan isinya sendiri, lalu dihidrasi di browser. `sitemap.xml` memuat
halaman yang boleh diindeks (tanpa Masuk); alamat yang tidak dikenal router dijawab 404 oleh server. Bagian "20+" tidak ada
di HTML prarender (angka dibaca di browser); dua panggilan API di Beranda (`plans` dan `stats`) dicatat di `perf-budget.json`.

## 12. Sumber (diakses 10 dan 28 Nov 2026)

[linear] https://linear.app/ · [attio] https://attio.com/ · [stripe] https://stripe.com/ · HoneyBook https://www.honeybook.com/ ·
Aisle Planner https://www.aisleplanner.com/ · [gatera] https://gatera.id/ · [yourdae] https://yourdae.com/ · [aksana]
https://aksana.co.id/ · [nng-scrolljack] https://www.nngroup.com/articles/scrolljacking-101/ · NN/g harga
https://www.nngroup.com/articles/show-price/ · [wcag-233] https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html ·
[google-brand] https://developers.google.com/identity/branding-guidelines · [webdev-signup]
https://web.dev/articles/sign-up-form-best-practices · Scroll-driven animations
https://developer.chrome.com/docs/css-ui/scroll-driven-animations · Lisensi foto: https://www.pexels.com/license/ ·
https://unsplash.com/license · Foto dan fotografer: `src/assets/photos/CREDITS.md`
