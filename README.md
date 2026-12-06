<div align="center">

# Umkatalog

**Studi Kasus UI/UX & Prototipe Interaktif — Platform Katalog & Promosi UMKM Lokal**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Design Thinking](https://img.shields.io/badge/Method-Design_Thinking-2A6142?style=flat-square)
![Screens](https://img.shields.io/badge/High--Fidelity-35_Screens-D97A3F?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-161C18?style=flat-square)

<br>

<img src="assets/UI%20KIT_2.png" alt="UI Kit & Design System Umkatalog" width="880">

<br>

[Prototipe Interaktif Figma](https://www.figma.com/proto/kakGqbkW3G0r4ywaJUZK4s/MMPL?node-id=174-125&t=kBC3IsO3zL7ZrPkE-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=174%3A125&show-proto-sidebar=1) · [Gambaran Umum](#gambaran-umum) · [Layar Utama](#layar-utama) · [Design System](#design-system--tokens) · [Evaluasi & Iterasi](#evaluasi--iterasi-desain)

</div>

---

## Identitas Proyek UAS

- **Nama Mahasiswa:** Viola Puspa Kirana
- **NIM:** 254311034
- **Program Studi:** Teknologi Rekayasa Perangkat Lunak (TRPL) — Semester 3
- **Institusi:** Politeknik Negeri Madiun
- **Mata Kuliah:** Perancangan UI/UX
- **Dosen Pengampu:** Rahmania Kumalasari, S.Kom., M.Kom.

---

## Gambaran Umum

**Umkatalog** adalah rancangan aplikasi mobile katalog digital yang menjembatani kebutuhan pembeli lokal dan pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) dalam satu platform terpadu. Perancangan dilakukan menggunakan metode **Design Thinking** (Empathize, Define, Ideate, Prototype, dan Test):

1. **Eksplorasi Pembeli yang Transparan** — Menampilkan 4 kategori UMKM terstruktur (*Makanan, Minuman, Kerajinan, dan Jasa*), jarak lokasi usaha, harga produk yang pasti, status operasional **Buka/Tutup**, badge **Terverifikasi**, serta fitur simpan **Favorit**.
2. **Manajemen Katalog Mandiri bagi Pelaku UMKM** — Menyediakan alur pendaftaran dan dashboard khusus mode **Penjual** untuk mengatur status buka toko, memperbarui profil usaha, serta menambahkan produk baru tanpa perlu membuat konten video setiap hari.

Website portofolio ini dibangun menggunakan **HTML, CSS, dan Vanilla JavaScript** yang di-deploy langsung melalui **Vercel** lengkap dengan *direct embed* prototipe interaktif Figma.

---

## Layar Utama (35 Layar High-Fidelity)

Seluruh 35 layar antarmuka dirancang di **Figma** dengan pemisahan alur **Pembeli** dan **Penjual**:

| Beranda Pembeli | Detail Usaha | Beranda Penjual | Kelola Usaha (+ Notif) |
| :---: | :---: | :---: | :---: |
| <img src="assets/Beranda-pembeli.png" alt="Beranda Pembeli Umkatalog" width="190"> | <img src="assets/Detail%20usaha.png" alt="Detail Usaha Umkatalog" width="190"> | <img src="assets/Beranda%20Penjual.png" alt="Beranda Penjual Umkatalog" width="190"> | <img src="assets/Kelola%20Usaha%20+%20notif%20simpan.png" alt="Kelola Usaha Umkatalog" width="190"> |

<details>
<summary><strong>Lihat layar lainnya (Kategori, Detail Produk, Favorit, Tambah Produk)</strong></summary>
<br>

| Kategori Makanan | Detail Produk | Halaman Favorit | Tambah Data Produk |
| :---: | :---: | :---: | :---: |
| <img src="assets/Kategori%20makanan.png" alt="Kategori Makanan" width="190"> | <img src="assets/Detail%20produk.png" alt="Detail Produk" width="190"> | <img src="assets/Favorito.png" alt="Halaman Favorit" width="190"> | <img src="assets/Tambah%20Data.png" alt="Tambah Data Produk" width="190"> |

</details>

---

## Design System & Tokens

### Palet Warna Umkatalog

| Peran | Token | Kode Hex | Pratinjau |
| :--- | :--- | :--- | :---: |
| **Primary Hijau Hutan** | `--accent` (Light) | `#2A6142` | ![#2A6142](https://img.shields.io/badge/%20-2A6142?style=flat-square&color=2A6142) |
| **Secondary Terakota** | `--accent` (Dark) | `#D97A3F` | ![#D97A3F](https://img.shields.io/badge/%20-D97A3F?style=flat-square&color=D97A3F) |
| **Accent Amber** | `--accent-warm` | `#D98A0F` | ![#D98A0F](https://img.shields.io/badge/%20-D98A0F?style=flat-square&color=D98A0F) |
| **Neutral Krem Hangat** | `--bg` (Light) | `#F8F5EE` | ![#F8F5EE](https://img.shields.io/badge/%20-F8F5EE?style=flat-square&color=F8F5EE) |
| **Forest Night** | `--bg` (Dark) | `#111F18` | ![#111F18](https://img.shields.io/badge/%20-111F18?style=flat-square&color=111F18) |

### Tipografi

- **Editorial Display (Portofolio):** `Fraunces` (600/700) — judul utama dan identitas merek
- **UI & Body Copy:** `Plus Jakarta Sans` & `Inter` (400/500/600/700) — teks antarmuka aplikasi dan dokumentasi studi kasus

---

## Evaluasi & Iterasi Desain

| Aspek Pengujian | Sebelum Revisi | Sesudah Revisi | Status |
| :--- | :--- | :--- | :---: |
| **Pemisahan Alur Registrasi** | Form pendaftaran awal belum membedakan data pembeli dan pelaku UMKM. | Dipisah menjadi layar `Daftar-pembeli` dan `Daftar-penjual`. | Selesai |
| **Status Operasional Toko** | Pengguna ragu apakah usaha sedang buka atau tutup. | Ditambahkan badge `Buka`, `Tutup`, dan `Terverifikasi` di UI Kit & Detail Usaha. | Selesai |
| **Umpan Balik Simpan & Favorit** | Belum ada konfirmasi visual saat menyimpan perubahan usaha atau favorit. | Ditambahkan notifikasi simpan usaha dan state aktif tombol favorit. | Selesai |

---

## Struktur Proyek

- `index.html` — Halaman studi kasus Design Thinking, galeri 35 layar & embed Figma
- `styles.css` — Tema warna Umkatalog (Krem Hangat, Hijau Hutan, Terakota) & Dark/Light mode
- `script.js` — Interaksi Lightbox zoom, reveal animasi & kontrol tema
- `LICENSE` — Lisensi MIT
- `assets/` — 10 artefak riset Design Thinking + 35 layar High-Fidelity (PNG)

---

## Lisensi

Proyek ini menggunakan **[MIT License](LICENSE)**.