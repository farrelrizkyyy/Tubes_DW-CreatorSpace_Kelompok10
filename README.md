# CreatorSpace

![Status](https://img.shields.io/badge/status-tugas%20kuliah-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)<img width="1160" height="725" alt="desktop" src="https://github.com/user-attachments/assets/d046d4c8-dd7f-4fda-a7be-6373ed0c9d71" />


Website agensi kreatif digital yang menyediakan layanan pembuatan konten dan desain digital. CreatorSpace dibuat sebagai media informasi dan promosi agar calon pelanggan dapat mengenal layanan, melihat hasil karya, mengetahui proses pengerjaan proyek, serta menghubungi tim CreatorSpace dengan mudah.

> Proyek ini dibuat untuk memenuhi Tugas Besar mata kuliah **Desain Web – Kelas A, Kelompok 8**.

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Tujuan Pengguna](#tujuan-pengguna)
- [Fitur dan Halaman](#fitur-dan-halaman)
- [Desain Visual](#desain-visual)
- [Tampilan Website](#tampilan-website)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Struktur Folder](#struktur-folder)
- [Cara Menjalankan Proyek](#cara-menjalankan-proyek)
- [Responsivitas dan Pengujian Perangkat](#responsivitas-dan-pengujian-perangkat)
- [Alur Kerja Proyek](#alur-kerja-proyek)
- [Tim Pengembang](#tim-pengembang)
- [Informasi Mata Kuliah](#informasi-mata-kuliah)
- [Lisensi](#lisensi)

---

## Tentang Proyek

Perkembangan teknologi digital membuat kebutuhan terhadap konten kreatif semakin meningkat. Banyak individu, kreator konten, maupun brand membutuhkan media digital untuk memperkenalkan produk, membangun identitas, dan menjangkau audiens yang lebih luas.

CreatorSpace hadir sebagai jawaban atas kebutuhan tersebut dalam bentuk website agensi kreatif digital yang ditujukan untuk kreator konten, individu, pelaku usaha, dan brand yang membutuhkan layanan kreatif digital.

## Tujuan Pengguna

| No | Tujuan |
|----|--------|
| 1 | Mengetahui informasi layanan yang tersedia |
| 2 | Melihat hasil karya dan portofolio |
| 3 | Mengetahui proses pengerjaan proyek |
| 4 | Mendapatkan informasi layanan dan harga |
| 5 | Menghubungi CreatorSpace untuk mengajukan proyek |
| 6 | Mengakses website dari berbagai perangkat |

## Fitur dan Halaman

| Halaman | Deskripsi |
|---------|-----------|
| **Home (Beranda)** | Pengenalan CreatorSpace dan ringkasan layanan |
| **Portfolio** | Kumpulan hasil karya dan proyek, misalnya *Behind the Scenes Reel*, *Poster Pameran Seni Loft*, dan proyek *Brand & Web* |
| **Services (Layanan)** | Video Kreatif, Poster & Desain Grafis, Fotografi, UI/UX Design, dan Web Development |
| **Process (Proses)** | Lima tahap alur kerja agensi: Brief & riset → Konsep & storyboard → Produksi → Revisi → Publish & laporan |
| **Team (Tim)** | Perkenalan anggota atau tim CreatorSpace |
| **Contact (Kontak)** | Informasi dan formulir untuk menghubungi CreatorSpace |

### Formulir Kontak

Halaman Contact memiliki formulir dengan field berikut:

| Field | Keterangan |
|-------|-----------|
| Nama | Input teks |
| Email | Input email |
| Layanan | Dropdown pilihan layanan |
| Rentang Budget | < Rp 2 jt, Rp 2–5 jt, atau > Rp 5 jt |
| Deskripsi Proyek | Area teks bebas |
| Persetujuan | Checkbox kesediaan dihubungi lewat email |

> [TODO] Konfirmasi apakah formulir sudah terhubung ke backend atau hanya tampilan (front-end).

## Desain Visual

- **Tema:** Gelap (*dark mode*) dengan aksen oranye
- **Tipografi:** Besar dan tegas, dengan sentuhan *grain*
- **Navbar:** Sederhana, dengan menu hamburger pada tampilan mobile
- **Tombol CTA:** "Mulai Proyek Anda"
- **Footer:** Berisi navigasi halaman dan teks hak cipta © 2026 CreatorSpace

## Tampilan Website

Screenshot di bawah diambil dari hasil implementasi prototype pada laporan (Gambar 4.1 sampai 4.3).

### Desktop

![Tampilan Desktop] <img width="1160" height="725" alt="desktop" src="https://github.com/user-attachments/assets/2b0f288e-4b1a-4905-ba80-4a8ab9af2e63" />


*Gambar 4.1 Hasil Implementasi Website Desktop*

### Tablet

![Tampilan Tablet]<img width="820" height="1180" alt="tablet" src="https://github.com/user-attachments/assets/4ecf2a94-a9da-4886-babd-3df8137ed05a" />


*Gambar 4.2 Hasil Implementasi Website Tablet*

### Mobile

![Tampilan Mobile] <img width="390" height="844" alt="mobile" src="https://github.com/user-attachments/assets/3c2692b6-e84b-45e8-959c-4f8f7864dffa" />


*Gambar 4.3 Hasil Implementasi Website Mobile*

## Teknologi yang Digunakan

| Teknologi | Keterangan |
|-----------|-----------|
| HTML5 | Struktur halaman |
| CSS3 (Custom CSS) | Gaya dan tata letak kustom |
| Bootstrap 5 | Framework CSS untuk grid dan komponen responsif |

> [TODO] Jika ada JavaScript (misalnya untuk navbar atau validasi form), tambahkan di tabel ini.

## Struktur Folder

Struktur berikut adalah contoh dan perlu disesuaikan dengan kode proyek yang sebenarnya:

```
creatorspace/
├── index.html          # Halaman Beranda (Home)
├── portfolio.html      # Halaman Portfolio
├── layanan.html        # Halaman Services
├── proses.html         # Halaman Process
├── tim.html            # Halaman Team
├── kontak.html         # Halaman Contact
├── css/
│   ├── bootstrap.min.css
│   └── style.css       # Custom CSS
├── js/                 # [TODO] Jika ada script tambahan
├── images/             # Aset gambar dan hasil karya
└── docs/
    └── screenshots/    # Screenshot desktop, tablet, mobile
```

## Cara Menjalankan Proyek

1. Clone atau unduh repositori ini.
   ```bash
   git clone https://github.com/[username]/creatorspace.git
   cd creatorspace
   ```
2. Buka file `index.html` langsung di browser, atau
3. Jalankan dengan **Live Server** (ekstensi VS Code) agar perubahan langsung terlihat.

> [TODO] Sesuaikan URL repositori dan langkah lain jika ada konfigurasi khusus.

## Responsivitas dan Pengujian Perangkat

Website diuji pada tiga ukuran layar:

| Perangkat | Lebar Layar | Halaman Uji Detail |
|-----------|-------------|--------------------|
| Smartphone | 390 px | Beranda, Portfolio, Detail Proyek |
| Tablet | 820 px | Beranda, Portfolio, Detail Proyek, Kontak |
| Desktop | 1440 px | Beranda, Portfolio, Detail Proyek |

> Laporan menyebutkan halaman detail proyek juga diuji pada ketiga perangkat tersebut.

## Alur Kerja Proyek

Pengembangan website mengikuti tahapan berikut:

```
Wireframe  →  Mockup  →  Prototype  →  Implementasi
```

1. **Wireframe:** Rancangan kerangka abu-abu untuk menentukan tata letak, struktur, dan posisi elemen.
2. **Mockup:** Desain visual lengkap dengan pemilihan warna, tipografi, gambar, dan ikon.
3. **Prototype:** Penerapan desain ke dalam website sehingga pengguna dapat melihat tampilan dan mencoba fitur.
4. **Implementasi:** Pembuatan website menggunakan HTML5, Bootstrap 5, dan custom CSS sesuai mockup.

## Tim Pengembang

| No | Nama | NIM |
|----|------|-----|
| 1 | Syabita Putri Safina | 4525210072 |
| 2 | Muhamad Aria Khalil Mirzahamzah | 4525210094 |
| 3 | Aulia Fachri | 4525210098 |
| 4 | Muhammad Farrel Rizky | 4523210107 |
| 5 | Rangga Prataya Setiono Putro | 4525210131 |

## Informasi Mata Kuliah

| Keterangan | Detail |
|------------|--------|
| Mata Kuliah | Desain Web – Kelas A |
| Kelompok | 8 |
| Program Studi | S1 Teknik Informatika |
| Fakultas | Fakultas Teknik Universitas Pancasila |
| Dosen Pengampu | Ari Wibowo |
| Tahun Akademik | 2026/2027 |

## Lisensi

Dibuat untuk keperluan tugas kuliah.
