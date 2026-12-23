# portal-berita-multimedia

![portal-berita-multimedia preview](assets/preview.png)

﻿# UDINUS Dispatch | Portal Berita & Multimedia Kampus

Portal berita institusi Universitas Dian Nuswantoro dan Fakultas Teknologi Cerdas (FTC) bergaya editorial *Swiss broadsheet* dengan sistem visual **SOLAR NOIR** (`#F8D028`, `#FFFFFF`, `#0A0A0A`, `#DFE1DD`, `#ECEEE9`), tipografi `Bodoni Moda` dan `Jost`, filter kategori interaktif, pencarian judul langsung, pembaca artikel panjang, pemutar video dokumenter HTML5, serta meja konsultasi dan kiriman naskah daring.

## Fitur Utama

- **Swiss Broadsheet Newsroom (`index.html`)**: Komposisi Phi `61.8% : 38.2%` yang memadukan laporan utama berfoto tajam `0px` dengan indeks berita bernomor `01..04`, grid editorial 3 kolom bergaris tipis `1px`, pita kutipan redaksi berlatar *Stone Mist*, direktori program studi, dan strip buletin mingguan kampus.
- **Filter, Pencarian & Daftar Simpan**: Filter kategori (`Semua`, `Campus Tech`, `Data & AI`, `Systems`, `Events`), pencarian judul atau penulis secara langsung, pembaca cepat modal, serta penanda simpan yang tersinkronisasi melalui `localStorage`.
- **Arsip & Pembaca Artikel Panjang (`berita.html`)**: Tata letak majalah editorial `2 / 7 / 3` dengan bilah progres baca, indeks edisi tempel, ukuran teks baca (`S / M / L`), kolom prosa terukur (`<= 65ch`), kutipan redaksi, dan seluruh arsip berita kampus.
- **Meja Konsultasi & Ringkasan Tri-Band (`konsultasi.html`)**: Formulir konsultasi akademik dan kiriman liputan bergaya garis bawah arsitektural dengan validasi aksesibel, pratinjau langsung, ringkasan konfirmasi *Tri-Band* lengkap dengan nomor tiket, serta riwayat antrean lokal yang sinkron dengan panel Newsroom.
- **Arsip Multimedia HTML5**: Pemutar video dokumenter *Hymne Universitas Dian Nuswantoro* (`video/Hymne Dian Nuswantoro - Usman Sudibyo (144p, h264).mp4`) dengan kontrol kecepatan putar (`1.0x`, `1.25x`, `1.5x`) dan catatan arsip.

## Struktur Berkas

```text
portal-berita-multimedia/
├── index.html          # Halaman utama newsroom, multimedia spotlight & direktori FTC
├── berita.html         # Pembaca artikel panjang & arsip berita kampus
├── konsultasi.html     # Halaman formulir konsultasi mahasiswa & ringkasan antrean
├── styles.css          # Stylesheet terpadu SOLAR NOIR responsif lintas halaman
├── app.js              # Logika filter, pencarian, reader, bookmark, arsip & konsultasi
├── img/                # Aset fotografi kampus
└── video/              # Aset video Hymne UDINUS (MP4)
```

## Menjalankan Secara Lokal

Jalankan server HTTP statis pada direktori proyek lalu buka melalui browser:

```bash
python -m http.server 8000
```

Kunjungi `http://localhost:8000/index.html`, `http://localhost:8000/berita.html`, atau `http://localhost:8000/konsultasi.html`.
