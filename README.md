# TugasWeek10_Pengweb

Aplikasi data mahasiswa (fullstack) untuk mata kuliah Perancangan dan Pemrograman Web.

- **Backend** (Tugas Bab 10): REST API NestJS + Prisma + PostgreSQL — folder [`backend/`](backend).
- **Frontend** (Tugas Bab 12): React + Vite + Tailwind CSS — folder [`frontend/`](frontend).

## Deskripsi
Aplikasi untuk mengelola data mahasiswa (nama, NIM, jurusan): tambah, ubah, hapus, cari (nama/NIM), filter jurusan, dan statistik jumlah mahasiswa per jurusan. Data disimpan permanen di PostgreSQL.

## Struktur
```
backend/    NestJS + Prisma (src/, prisma/, package.json)
frontend/   React + Vite + Tailwind (src/, public/, package.json)
docs/       dokumentasi & screenshot
```

## Cara menjalankan
```bash
# 1) Backend (port 3000)
cd backend
cp .env.example .env            # sesuaikan user/password DB
npm install
npx prisma migrate dev
npm run prisma:seed             # 3 data awal + 150 data tambahan
npm run start:dev

# 2) Frontend (port 5173, proxy /api -> localhost:3000) — terminal baru
cd frontend
npm install
npm run dev
```

## Tugas 12 — Testing + Optimisasi Performa
Detail lengkap (kontrak fungsi, hasil test, audit Lighthouse sebelum/sesudah) ada di [`docs/TUGAS12.md`](docs/TUGAS12.md).

```bash
cd frontend
npm test                         # unit test Vitest (24 test, 3 fungsi)
```

Versi sebelum optimisasi ditandai git tag `before-optimization`; versi sesudah optimisasi adalah `main`.

## Screenshot
Screenshot setiap tahapan ada di [`docs/screenshots`](docs/screenshots).
