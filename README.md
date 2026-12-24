# XII TKJ 2 — Website Kenangan

Website kenangan kelas **XII TKJ 2** (statis, tanpa build step, langsung siap deploy ke Vercel).

## Fitur Utama
- **Mode Gelap & Terang** dengan ikon **bulan sabit** (bintang berkedip) dan **matahari / cahaya** (sinar lembut) serta transisi lingkaran halus.
- **6 Gaya Visual × 2 Mode = 12 Tampilan**:
  1. **Gold Luxe** — elegan modern dengan aksen emas hangat.
  2. **Komik 3D** — gaya komik pop-art 3D putih-kuning (atau noir kuning-hitam di mode gelap), outline tinta tegas, halftone, balon kata, dan efek stiker hover.
  3. **Aurora Glass** — glassmorphism lembut dengan cahaya aurora bergerak.
  4. **Cyber TKJ** — futuristik neon dengan grid perspektif.
  5. **Editorial** — gaya majalah modern minimalis dengan tipografi tegas.
  6. **Polaroid** — scrapbook nostalgia dengan bingkai foto instan & selotip.
- **4 Tata Letak Galeri**: Masonry, Bento, Grid, dan Geser (strip horizontal).
- **Lightbox Interaktif**: zoom foto, slideshow otomatis, navigasi keyboard (`←`, `→`, `Esc`, `Space`), swipe layar sentuh, thumbnail strip, dan tombol unduh.
- **Filter Album, Perjalanan Kelas, Kata Perpisahan** (termasuk form tambah pesan tersimpan di browser), **Kartu Hero 3D**, dan **Konfeti** sesuai warna tema aktif.

## Struktur Folder
```text
ForClass/
├── index.html          # Halaman utama
├── css/
│   └── style.css       # Semua gaya, tema (6 × 2), layout & responsif
├── js/
│   ├── data.js         # Edit foto, caption, perjalanan, pesan & anggota di sini
│   └── main.js         # Logika tema, galeri, lightbox, animasi & konfeti
├── foto/               # 16 foto yang sudah dioptimalkan untuk web
│   └── asli/           # Cadangan foto asli (otomatis diabaikan saat deploy Vercel)
├── scripts/
│   └── optimize-photos.ps1
├── vercel.json         # Pengaturan header & caching Vercel
└── .vercelignore
```

## Cara Menambah atau Mengedit Isi
Buka `js/data.js` lalu ubah bagian yang diinginkan:
- **Tambah foto baru**: masukkan file ke folder `foto/` (atau taruh di `foto/asli/` lalu jalankan `scripts/optimize-photos.ps1`), lalu tambahkan entri baru di `SITE.photos`.
- **Hitung mundur kelulusan (opsional)**: isi `SITE.graduationDate` dengan format `'YYYY-MM-DD'`.
- **Daftar anggota kelas (opsional)**: isi array `SITE.members` agar bagian **Keluarga** muncul otomatis.

## Cara Upload ke Vercel
### Opsi 1 — Lewat GitHub (paling mudah)
1. Push folder ini ke repository GitHub baru.
2. Buka [vercel.com/new](https://vercel.com/new), login, lalu pilih repository tersebut.
3. Biarkan **Framework Preset: Other** dan **Build Command** kosong.
4. Klik **Deploy**.

### Opsi 2 — Langsung lewat Vercel CLI
Jalankan di terminal dari dalam folder proyek:
```bash
npx vercel --prod
```
