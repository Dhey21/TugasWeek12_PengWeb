# Tugas 12 — Testing + Optimisasi Performa

## 1. Fungsi yang diuji dan kontraknya
Ketiga fungsi adalah JavaScript murni di `frontend/src/utils/`.

### `validateStudent(input)` — validasi form mahasiswa
| Seharusnya | Tidak seharusnya |
|---|---|
| `name` wajib, hasil trim tidak kosong, maks 100 karakter | Menerima nama kosong/spasi saja atau > 100 karakter |
| `nim` wajib, hanya angka, 6–20 digit | Menerima huruf/simbol di NIM atau panjang di luar 6–20 |
| `major` wajib, maks 100 karakter | Menerima jurusan kosong |
| Mengembalikan `{ valid, errors, values }` dengan `values` sudah di-trim | Melempar error saat input `null`/`undefined`/bukan object; memutasi input |

### `filterStudents(students, { query, major })` — pencarian & filter jurusan
| Seharusnya | Tidak seharusnya |
|---|---|
| Cocokkan `query` ke nama **atau** NIM, tidak peka huruf besar/kecil | Peka huruf besar/kecil; spasi pinggir ikut dihitung |
| `major` cocok persis (case-insensitive); `''`/`'all'` = semua | Memfilter jurusan saat `'all'` |
| Query dan jurusan digabung dengan AND; urutan data tetap | Mengubah urutan atau memutasi array asli |
| Input bukan array → `[]` | Melempar error pada input `null`/`undefined` |

### `paginate(items, page, pageSize = 10)` — pembagian halaman
| Seharusnya | Tidak seharusnya |
|---|---|
| Mengembalikan `items` halaman itu + `totalPages`, `hasPrev`, `hasNext` | Mengembalikan halaman kosong karena page di luar batas |
| `page` di luar rentang/bukan angka di-clamp ke `[1, totalPages]` | Menghasilkan `totalPages = 0` untuk data kosong (harus 1) |
| `pageSize` tidak valid → 10 | Membagi dengan 0 / pageSize negatif |
| Tidak memutasi array asli | Melempar error pada input bukan array |

## 2–3. Unit test (Vitest, pola Arrange-Act-Assert)
File: `validateStudent.test.js`, `filterStudents.test.js`, `paginate.test.js` — masing-masing 8 test (happy path + edge case). Total **24 test**.

```bash
cd frontend && npm test
```
> 📸 Screenshot hasil run test: `docs/screenshots/01-unit-test.png`

## 4. Audit performa SEBELUM optimisasi
```bash
git checkout before-optimization
cd frontend && npm install && npm run build && npm run preview
# backend harus jalan (cd backend && npm run start:dev) dan seed sudah dijalankan
```
Buka `http://localhost:4173` di Chrome **Incognito** → DevTools → Lighthouse → Mode *Navigation*, kategori *Performance*, jalankan untuk **Mobile** dan **Desktop**.

| Metrik | Sebelum | Sesudah |
|---|---|---|
| Performance score (mobile) | _isi_ | _isi_ |
| Performance score (desktop) | _isi_ | _isi_ |
| LCP | _isi_ | _isi_ |
| Total Blocking Time | _isi_ | _isi_ |
| Total transfer size | _isi_ | _isi_ |

Rekomendasi Lighthouse teratas sebelum optimisasi (isi sesuai laporanmu; yang paling mungkin muncul pada versi ini): *Properly size images*, *Serve images in next-gen formats*, *Defer offscreen images*, *Avoid enormous network payloads*, *Avoid an excessive DOM size*.

> 📸 `docs/screenshots/02-lighthouse-before-mobile.png`, `02-lighthouse-before-desktop.png`

## 5. Optimisasi yang diterapkan
| # | Optimisasi | Di mana | Efek |
|---|---|---|---|
| 1 | **Gambar**: PNG 2400px → WebP 600/1200px dengan `srcset`; avatar JPG 800px (±250 KB) → WebP 96px (±1 KB); `loading="lazy"` + `width/height` pada avatar; `fetchpriority="high"` pada hero (elemen LCP) | `Hero.jsx`, `StudentRow.jsx` | Total gambar ±8,4 MB → ±116 KB di `public/img` |
| 2 | **Pagination** 10 data/halaman | `paginate.js`, `Pagination.jsx`, `App.jsx` | DOM dari ±153 baris menjadi 10 baris |
| 3 | **Debounce** 300 ms pada input pencarian | `useDebounce.js` | Filter tidak diproses tiap ketikan |
| 4 | **useMemo / useCallback / React.memo** | `App.jsx`, `StudentRow.jsx` | Filter, daftar jurusan, dan baris tidak dihitung/dirender ulang tanpa perubahan input |

## 6. Audit SETELAH optimisasi
```bash
git checkout main
cd frontend && npm run build && npm run preview
```
Ulangi Lighthouse dengan pengaturan yang sama persis, isi kolom *Sesudah* pada tabel di atas.

> 📸 `docs/screenshots/03-lighthouse-after-mobile.png`, `03-lighthouse-after-desktop.png`

**Penjelasan dampak** (sesuaikan dengan angka hasilmu):
- *Gambar*: ukuran file turun >98%, sehingga waktu unduh hero (LCP) dan total payload turun drastis — ini biasanya kontributor terbesar kenaikan skor di mobile.
- *Pagination*: jumlah node DOM dan elemen `<img>` yang dirender di awal turun dari ±153 baris menjadi 10, sehingga waktu render/layout dan Total Blocking Time lebih kecil.
- *Lazy loading*: avatar di luar layar tidak diunduh sampai dibutuhkan.
- *Debounce + memo*: tidak mengubah skor load Lighthouse, tetapi mengurangi pekerjaan CPU saat interaksi (mengetik di kolom cari), yang terasa pada perangkat lambat.

## 7. Tampilan mobile & desktop
> 📸 `docs/screenshots/04-mobile.png`, `04-desktop.png` (DevTools → Toggle device toolbar untuk mobile)
