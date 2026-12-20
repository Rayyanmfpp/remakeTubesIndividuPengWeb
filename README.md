# TugasKu

Aplikasi catatan tugas harian sederhana menggunakan React, Bootstrap 5, NestJS, dan PostgreSQL.

## Frontend
Komponen di `src/components/`:
- `Navbar.jsx`: navigasi atas responsif
- `TaskSummary.jsx`: ringkasan jumlah tugas
- `TaskForm.jsx`: form tambah tugas
- `TaskList.jsx`: daftar tugas dan tampilan kosong
- `TaskCard.jsx`: kartu per item tugas

State daftar tugas disimpan di `src/App.jsx`.

Jalankan frontend:
```bash
npm install
npm run dev
```

## Backend (NestJS + PostgreSQL)
Folder `backend/` berisi endpoint `GET http://localhost:3000/tasks` yang terhubung ke PostgreSQL lokal (`dailyTaskNote_db`).

Alur komponen backend:
1. `main.ts` menjalankan aplikasi dari `AppModule` di port 3000.
2. `AppModule` mengimpor `TasksModule`.
3. `TasksModule` menghubungkan `DatabaseModule`, `TasksController`, dan `TasksService`.
4. `TasksController` menerima request `GET /tasks` dan memanggil `TasksService.findAll()`.
5. `TasksService` menjalankan query `SELECT` ke tabel `tasks` lewat `DatabaseService`.
6. `DatabaseService` mengelola koneksi `pg` ke PostgreSQL sesuai setting di `backend/.env`.

Jalankan backend:
```bash
cd backend
npm install
npm run start:dev
```

## Alasan Memilih Bootstrap
Bootstrap dipakai karena sudah ada grid (`container`, `row`, `col`) dan komponen standar seperti navbar, card, form, dan table, jadi lebih cepat bikin tampilan responsif untuk aplikasi catatan sederhana.

## Screenshot

### Week 9
Request `GET http://localhost:3000/tasks` lewat Postman menghasilkan status `200 OK` dan menampilkan 3 data dari tabel `tasks` di PostgreSQL (`dailyTaskNote_db`) dalam format JSON.

![Postman GET Tasks](screenshoot/postman-get-tasks%20%28week9%29.png)

### Week 6
![npm run dev](screenshoot/npm-run-dev%20%28week6%29.png)
![Tampilan Akhir](screenshoot/tampilan-akhir%20%28week6%29.png)
![Tambah Data](screenshoot/tambah-data%20%28week6%29.png)
![Daftar Kosong](screenshoot/daftar-kosong%20%28week6%29.png)
![Kode Navbar](screenshoot/kode-navbar%20%28week6%29.png)
![Kode TaskSummary](screenshoot/kode-tasksummary%20%28week6%29.png)
![Kode TaskForm](screenshoot/kode-taskform%20%28week6%29.png)
![Kode TaskList](screenshoot/kode-tasklist%20%28week6%29.png)
![Kode TaskCard](screenshoot/kode-taskcard%20%28week6%29.png)

### Week 4
![Dashboard Desktop](screenshoot/desktop-dashboard%20%28week4%29.png)
![Dashboard Mobile](screenshoot/mobile-dashboard%20%28week4%29.png)
![Daftar Tugas Desktop](screenshoot/desktop-daftar%20%28week4%29.png)
![Daftar Tugas Mobile](screenshoot/mobile-daftar%20%28week4%29.png)
![Tambah Tugas Desktop](screenshoot/desktop-tambah%20%28week4%29.png)
![Tambah Tugas Mobile](screenshoot/mobile-tambah%20%28week4%29.png)
