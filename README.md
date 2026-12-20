# TugasKu — Aplikasi Manajemen Tugas Sederhana

## Deskripsi Proyek
**TugasKu** adalah aplikasi manajemen tugas harian (*to-do list*) sederhana yang dirancang untuk mencatat, memantau ringkasan status, dan menambahkan daftar tugas. Pada tahap ini (Tugas 4), proyek masih berupa kerangka tampilan (*frontend skeleton*) menggunakan **React** dan **Bootstrap 5** tanpa koneksi ke backend maupun database.

## Kerangka Halaman
- **Dashboard (`#dashboard`)**: Halaman utama dengan layout grid Bootstrap (`container`, `row`, `col-12 col-md-4`) untuk menampilkan ringkasan jumlah total tugas, tugas selesai, dan tugas belum selesai.
- **Daftar Tugas (`#daftar`)**: Halaman berisi tabel data tugas (`table-responsive`, `table`) menggunakan data statis.
- **Tambah Tugas (`#tambah`)**: Halaman form untuk menambahkan tugas baru (Nama Tugas, Tenggat, dan Status).
- **Navigasi Responsif**: Navbar Bootstrap (`navbar-expand-md`) yang menampilkan menu horizontal di layar desktop dan berubah menjadi tombol menu (*hamburger*) di layar mobile.

## Alasan Pemilihan Bootstrap
Proyek **TugasKu** merupakan aplikasi CRUD sederhana yang berfokus pada fungsionalitas inti seperti dashboard ringkasan, tabel data, dan form input. **Bootstrap 5** dipilih karena menyediakan sistem grid responsif (`container`, `row`, `col`) serta komponen UI siap pakai (navbar, card, table, form, badge) yang langsung konsisten di berbagai ukuran layar, sehingga pembangunan kerangka antarmuka menjadi lebih cepat dan rapi untuk proyek fullstack bertahap.

## Cara Menjalankan
```bash
npm install
npm run dev
```

## Screenshot Tampilan (Desktop & Mobile)

### 1. Halaman Dashboard
**Desktop**
![Dashboard Desktop](screenshoot/desktop-dashboard%20%28week4%29.png)

**Mobile**
![Dashboard Mobile](screenshoot/mobile-dashboard%20%28week4%29.png)

### 2. Halaman Daftar Tugas (Tabel Data)
**Desktop**
![Daftar Tugas Desktop](screenshoot/desktop-daftar%20%28week4%29.png)

**Mobile**
![Daftar Tugas Mobile](screenshoot/mobile-daftar%20%28week4%29.png)

### 3. Halaman Tambah Tugas (Form)
**Desktop**
![Tambah Tugas Desktop](screenshoot/desktop-tambah%20%28week4%29.png)

**Mobile**
![Tambah Tugas Mobile](screenshoot/mobile-tambah%20%28week4%29.png)
