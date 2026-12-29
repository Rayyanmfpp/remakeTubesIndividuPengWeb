# dailyTaskNote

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

Jalankan unit test (Vitest):
```bash
npm test
```

## Deployment Production (Week 14)
- Frontend (Vercel): https://dailytasknotefe.vercel.app
- Backend (Vercel Serverless): https://dailynotetakerbe.vercel.app
- Database (Neon PostgreSQL): managed PostgreSQL dengan `prisma migrate deploy` saat build (`vercel-build`).

## Integrasi AI API (Week 13)
Endpoint baru di backend:
- `POST /auth/login` : login sederhana (`user` / `123456`) untuk mendapatkan Bearer token
- `POST /ai/parse-task` : diproteksi `AuthGuard`, memvalidasi input (`validateParseTaskInput`), memanggil Gemini API memakai `GEMINI_API_KEY` dari `backend/.env`, lalu menormalisasi output lewat `normalizeTaskDraft()` (`judul`, `tenggat`, `status`).

Alur fitur AI (human-in-the-loop):
`Frontend (React) -> Backend (NestJS + AuthGuard) -> Gemini API -> Backend (normalizeTaskDraft) -> Frontend (draf form)`

Hasil AI hanya mengisi form sebagai draf. Data baru disimpan ke PostgreSQL (`POST /tasks`) setelah pengguna menekan tombol **Tambah**.

## Testing & Optimisasi Performa (Week 12)

### Fungsi Murni & Kontrak (`src/utils/taskUtils.js`)
1. `validateTask({ judul, tenggat })`
   - Seharusnya: mengembalikan `{ valid: true, error: '' }` jika judul terisi dan tenggat berformat `YYYY-MM-DD`.
   - Tidak seharusnya: meloloskan judul kosong/spasi saja atau tenggat dengan format salah.
2. `getTaskSummary(tasks)`
   - Seharusnya: menghitung `total`, `selesai`, dan `belumSelesai` sesuai isi array tugas.
   - Tidak seharusnya: error saat daftar kosong atau input bukan array (harus mengembalikan 0 semua).
3. `filterTasks(tasks, keyword)`
   - Seharusnya: menyaring tugas berdasarkan kata kunci tanpa membedakan huruf besar/kecil, dan mengembalikan semua data jika keyword kosong.
   - Tidak seharusnya: error jika input `tasks` bukan array (harus mengembalikan `[]`).

Unit test ditulis di `src/utils/taskUtils.test.js` dengan Vitest (9 test case, pola Arrange-Act-Assert).

### Audit Lighthouse & Optimisasi
Rekomendasi teratas sebelum optimisasi (Device: Mobile):
1. Render-blocking requests (est. savings 220 ms)
2. Reduce unused CSS (est. savings 28 KiB)
3. Reduce unused JavaScript (est. savings 42 KiB) & Avoid long main-thread tasks (7 long tasks)

Optimisasi yang diterapkan:
- Mencegah re-render berlebih di React menggunakan `React.memo` (`TaskSummary`, `TaskCard`, `TaskList`), `useMemo`, dan `useCallback` di `src/App.jsx`.
- Debouncing 300ms pada input pencarian tugas agar `filterTasks` tidak dijalankan setiap ketikan.
- Membuang CSS Bootstrap yang tidak terpakai saat build lewat PurgeCSS di `vite.config.js` (ukuran CSS turun dari 231.39 kB menjadi 25.09 kB), plus menambah `<meta name="description">` dan favicon SVG di `index.html`.

Perbandingan hasil Lighthouse (Mobile):
| Metrik | Sebelum | Sesudah |
| --- | --- | --- |
| Performance | 92 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 100 |
| SEO | 82 | 91 |
| FCP / LCP / Speed Index | 0.9 s | 0.8 s |
| Total Blocking Time | 340 ms | 70 ms |

Dampak perubahan: pemangkasan CSS tidak terpakai mempercepat proses download dan parsing CSS awal sehingga FCP/LCP membaik dan peringatan unused CSS hilang, sementara memoization + debouncing mengurangi beban kerja main-thread saat render dan mengetik sehingga Total Blocking Time turun dari 340 ms menjadi 70 ms.

## Backend (NestJS + Prisma + PostgreSQL)
Folder `backend/` berisi REST API menggunakan NestJS dan Prisma ORM yang terhubung ke PostgreSQL lokal (`dailyTaskNote_db`).

Model utama di `backend/prisma/schema.prisma`: `Task` (`id`, `judul`, `tenggat`, `status`, `createdAt`) yang dipetakan ke tabel `tasks`.

Endpoint CRUD:
- `GET /tasks` : ambil semua tugas
- `GET /tasks/:id` : ambil tugas berdasarkan id
- `POST /tasks` : tambah tugas baru
- `PATCH /tasks/:id` : ubah data tugas
- `DELETE /tasks/:id` : hapus tugas

Alur komponen backend:
1. `main.ts` menjalankan aplikasi dari `AppModule` di port 3000.
2. `AppModule` mengimpor `TasksModule`.
3. `TasksModule` menghubungkan `PrismaModule`, `TasksController`, dan `TasksService`.
4. `TasksController` menerima request HTTP lalu memanggil `TasksService`.
5. `TasksService` menjalankan query CRUD lewat `PrismaService` (`PrismaClient`) ke PostgreSQL sesuai `DATABASE_URL` di `backend/.env`.

Jalankan backend:
```bash
cd backend
npm install
npx prisma migrate dev
npm run start:dev
```

## Alasan Memilih Bootstrap
Bootstrap dipakai karena sudah ada grid (`container`, `row`, `col`) dan komponen standar seperti navbar, card, form, dan table, jadi lebih cepat bikin tampilan responsif untuk aplikasi catatan sederhana.

## Screenshot

### Week 14
![Deploy Production dan Fitur AI](screenshoot/deploy-ai%20%28week14%29.png)
![Bukti Network CORS Production](screenshoot/deploy-cors%20%28week14%29.png)

### Week 13
![Draf AI Human in the Loop](screenshoot/ai-draf%20%28week13%29.png)
![Simpan Draf AI ke Database](screenshoot/ai-simpan%20%28week13%29.png)
![Uji Prompt Injection](screenshoot/ai-injection%20%28week13%29.png)
![Uji Error API Key Rusak](screenshoot/ai-error-apikey%20%28week13%29.png)

### Week 12
![Hasil Vitest](screenshoot/test-vitest%20%28week12%29.png)
![Lighthouse Sebelum](screenshoot/lighthouse-sebelum%20%28week12%29.png)
![Lighthouse Sebelum Rekomendasi](screenshoot/lighthouse-sebelum-rekomendasi%20%28week12%29.png)
![Lighthouse Sesudah](screenshoot/lighthouse-sesudah%20%28week12%29.png)
![Lighthouse Sesudah Rekomendasi](screenshoot/lighthouse-sesudah-rekomendasi%20%28week12%29.png)
![Desktop Week 12](screenshoot/desktop%20%28week12%29.png)
![Mobile Week 12](screenshoot/mobile%20%28week12%29.png)

### Week 10
![Prisma Migrate](screenshoot/migrate%20%28week10%29.png)
![Uji CRUD Prisma](screenshoot/crud-prisma%20%28week10%29.png)
![Schema Prisma](screenshoot/kode-schema%20%28week10%29.png)
![Prisma Service](screenshoot/kode-prismaservice%20%28week10%29.png)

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

### Week 3
![Daftar Desktop](screenshoot/desktop-daftar%20%28week3%29.png)
![Daftar Mobile](screenshoot/mobile-daftar%20%28week3%29.png)
![Tambah Desktop](screenshoot/desktop-tambah%20%28week3%29.png)
![Tambah Mobile](screenshoot/mobile-tambah%20%28week3%29.png)
![Detail Desktop](screenshoot/desktop-detail%20%28week3%29.png)
![Detail Mobile](screenshoot/mobile-detail%20%28week3%29.png)

### Week 2
![Daftar Tugas](screenshoot/daftar%20%28week2%29.png)
![Tambah Tugas](screenshoot/tambah%20%28week2%29.png)
![Detail Tugas](screenshoot/detail%20%28week2%29.png)
