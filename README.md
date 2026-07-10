# Patria Paradise Villa — Landing Page

## Struktur folder

```
patria-paradise-villa/
├── index.html          ← halaman utama
├── css/
│   └── style.css       ← semua styling
├── js/
│   └── script.js       ← semua interaktivitas (slideshow, parallax, form, dll)
├── images/
│   ├── hero-1.jpg … hero-5.jpg   ← 5 foto slideshow hero
│   ├── story.jpg, lifestyle.jpg, wellness.jpg, outdoor.jpg
│   ├── villa-1.jpg, villa-2.jpg, villa-3.jpg   ← 3 tipe villa
│   ├── og-image.jpg    ← thumbnail preview saat link di-share (WA/FB/IG)
│   └── favicon.svg     ← ikon tab browser
├── sitemap.xml
└── robots.txt
```

## Cara ganti foto (paling sering dilakukan)

Semua foto di folder `images/` saat ini **placeholder** (ilustrasi gradient bertanda
"PLACEHOLDER", dibuat lokal — bukan link internet, jadi dijamin selalu muncul).

Untuk ganti ke foto asli: **cukup timpa file dengan nama yang sama persis**
(contoh: ganti `images/hero-1.jpg` dengan foto asli, tetap simpan dengan nama
`hero-1.jpg`). Tidak perlu sentuh `index.html` atau `css/style.css` sama sekali —
selama nama file sama, otomatis kepakai.

Kalau mau pakai nama file/format berbeda (misal `.png` atau `.webp`), cari komentar
`FOTO SEMENTARA` di `css/style.css` dan sesuaikan nama file di baris `url(...)`
persis di bawahnya.

**Rekomendasi ukuran foto:**
- Hero (hero-1 s/d hero-5): minimal 1920×1080px, landscape
- Foto section (story/lifestyle/wellness/outdoor/villa): minimal 1600×1000px
- `og-image.jpg`: harus 1200×630px (standar thumbnail social media)

## Sebelum live ke domain asli

1. Buka `index.html`, cari komentar `GANTI domain di bawah ini` di bagian `<head>` —
   ganti `https://www.patriaparadisevilla.com/` dengan domain asli kamu (muncul di
   beberapa tempat: canonical, og:url, JSON-LD).
2. **Penting:** `og:image` dan `twitter:image` di `index.html` saat ini pakai path
   relatif (`images/og-image.jpg`) supaya bisa dites langsung di komputer. Begitu live,
   **wajib** diganti jadi URL absolut penuh, misal:
   `https://www.patriaparadisevilla.com/images/og-image.jpg`
   — WhatsApp/Facebook/Instagram tidak bisa baca path relatif untuk thumbnail preview.
3. Sesuaikan koordinat lokasi (`latitude`/`longitude`) di bagian JSON-LD dengan titik
   lokasi persis (saat ini masih perkiraan area Sekotong).
4. Ganti `sitemap.xml` dan `robots.txt` dengan domain asli juga.

## Cara buka untuk preview lokal

Buka `index.html` langsung dua kali klik di browser — semua path di folder ini
relatif, jadi tidak perlu server tambahan untuk sekadar preview.

## Dependency eksternal (butuh internet)

- Google Fonts (Playfair Display, EB Garamond, Jost)
- `lottie-web` dari jsdelivr CDN (untuk animasi scroll cue di hero)

Kalau dua ini gagal dimuat (offline/network diblokir), situs tetap tampil normal —
cuma font & animasi scroll cue-nya jadi pakai fallback bawaan browser.
