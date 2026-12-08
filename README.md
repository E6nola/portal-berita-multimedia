# UDINUS Dispatch — Portal Berita & Multimedia Kampus

Portal berita institusi kampus bergaya editorial *Swiss broadsheet* dengan filter kategori interaktif, pencarian judul langsung, pembaca artikel modal dengan estimasi waktu baca dan *bookmark*, pemutar video dokumenter HTML5, serta laci pengajuan naskah/konsultasi daring.

## Live Demo

- **GitHub Pages**: https://e6nola.github.io/portal-berita-multimedia/

## Fitur Utama

- **Swiss Broadsheet Newsroom**: Tata letak laporan utama (*featured lead story*) dan grid editorial multi-kolom responsif (`1440x900` desktop hingga `390x844` mobile).
- **Filter & Pencarian Instan**: Filter kategori (`All`, `Campus Tech`, `Data & AI`, `Systems`, `Events`), pencarian judul/penulis secara langsung, serta mode tampilan artikel tersimpan.
- **Article Reader Modal**: Tampilan baca penuh dengan estimasi waktu baca, penyalin tautan, dan penanda *bookmark* tersimpan di `localStorage`.
- **Multimedia Spotlight**: Pemutar video HTML5 terintegrasi (`video/Hymne Dian Nuswantoro - Usman Sudibyo (144p, h264).mp4`) lengkap dengan kontrol kecepatan putar (`1.0x`, `1.25x`, `1.5x`).
- **Editorial Submission & Konsultasi**: Laci pengajuan naskah/konsultasi di halaman utama (`index.html`) serta halaman khusus `konsultasi.html` dan arsip `berita.html`.

## Struktur Berkas

```text
portal-berita-multimedia/
├── index.html          # Halaman utama newsroom & multimedia spotlight
├── styles.css          # Sistem desain broadsheet responsif
├── app.js              # Logika filter, pencarian, reader modal, bookmark & konsultasi
├── berita.html         # Arsip berita kampus
├── konsultasi.html     # Halaman formulir konsultasi mahasiswa
├── img/                # Aset foto kampus
└── video/              # Aset video Hymne UDINUS (MP4)
```

## Menjalankan Secara Lokal

Buka proyek melalui server HTTP statis (misalnya `python -m http.server 8000`) lalu kunjungi `http://localhost:8000/`.
