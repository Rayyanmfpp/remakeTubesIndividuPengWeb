# TugasKu — Aplikasi Manajemen Tugas Sederhana

## Deskripsi Proyek
**TugasKu** adalah aplikasi manajemen tugas harian (*to-do list*) sederhana dengan entitas utama **Tugas** (`id`, `judul`, `tenggat`, `status`) yang dikembangkan bertahap menggunakan **React** dan **Bootstrap 5**.

## Struktur Komponen (Tugas 6 — React Dasar)
Seluruh tampilan dipecah menjadi 5 komponen terpisah di `src/components/`:
- `Navbar.jsx` — Header/navigasi responsif (`title`, `activePage`, `onNavigate`).
- `TaskSummary.jsx` — Ringkasan jumlah data tugas (`total`, `selesai`, `belumSelesai`).
- `TaskForm.jsx` — Form tambah data (*controlled component*) dengan tombol **Tambah** (`onAddTask`).
- `TaskList.jsx` — Daftar tugas menggunakan `.map()` dengan `key` unik serta *conditional rendering* `"Belum ada data Tugas"` saat daftar kosong (`tasks`, `onToggleStatus`, `onDeleteTask`).
- `TaskCard.jsx` — Kartu untuk tiap item tugas (`task`, `onToggleStatus`, `onDeleteTask`).

Daftar tugas disimpan sebagai `state` (array) di `src/App.jsx` dan dikirim ke komponen anak melalui `props`.

## Kerangka Halaman (Tugas 4 — Bootstrap)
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

## Screenshot Tampilan — Tugas 6 (React Dasar)

### 1. Menjalankan `npm run dev` (`localhost:5173`)
![npm run dev Week 6](screenshoot/npm-run-dev%20%28week6%29.png)

### 2. Tampilan Akhir Aplikasi (`localhost:5173`)
![Tampilan Akhir Week 6](screenshoot/tampilan-akhir%20%28week6%29.png)

### 3. Interaktivitas Form Tambah Tugas
![Tambah Data Week 6](screenshoot/tambah-data%20%28week6%29.png)

### 4. Conditional Rendering Saat Daftar Kosong
![Daftar Kosong Week 6](screenshoot/daftar-kosong%20%28week6%29.png)

### 5. Kode Komponen (`src/components/`)
- `Navbar.jsx`
![Kode Navbar Week 6](screenshoot/kode-navbar%20%28week6%29.png)
- `TaskSummary.jsx`
![Kode TaskSummary Week 6](screenshoot/kode-tasksummary%20%28week6%29.png)
- `TaskForm.jsx`
![Kode TaskForm Week 6](screenshoot/kode-taskform%20%28week6%29.png)
- `TaskList.jsx`
![Kode TaskList Week 6](screenshoot/kode-tasklist%20%28week6%29.png)
- `TaskCard.jsx`
![Kode TaskCard Week 6](screenshoot/kode-taskcard%20%28week6%29.png)

## Screenshot Tampilan — Tugas 4 (Desktop & Mobile)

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
