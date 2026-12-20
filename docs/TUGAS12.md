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


