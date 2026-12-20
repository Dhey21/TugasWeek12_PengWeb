import { useEffect, useState } from 'react';
import { createStudent, deleteStudent, getStats, getStudents, updateStudent } from './api/students';
import { filterStudents } from './utils/filterStudents';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import StudentForm from './components/StudentForm';
import StudentRow from './components/StudentRow';

export default function App() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [query, setQuery] = useState('');
  const [major, setMajor] = useState('all');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const [list, st] = await Promise.all([getStudents(), getStats()]);
      setStudents(list);
      setStats(st);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // BASELINE: filter dihitung ulang di setiap render & setiap ketikan
  const filtered = filterStudents(students, { query, major });
  const majors = [...new Set(students.map((s) => s.major))].sort();

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      if (editing) await updateStudent(editing.id, values);
      else await createStudent(values);
      setEditing(null);
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (student) => {
    if (!window.confirm(`Hapus ${student.name}?`)) return;
    try {
      await deleteStudent(student.id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main className="mx-auto max-w-6xl space-y-5 p-4 md:p-6">
      <Hero />
      <StatsBar stats={stats} />

      {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-sm text-red-700">{error}</p>}

      <div className="grid gap-5 md:grid-cols-3">
        <div className="md:col-span-1">
          <StudentForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} submitting={submitting} />
        </div>

        <section className="space-y-3 md:col-span-2">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="search"
              aria-label="Cari mahasiswa"
              placeholder="Cari nama atau NIM..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              aria-label="Filter jurusan"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="all">Semua jurusan</option>
              {majors.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <p className="text-sm text-slate-600">Menampilkan {filtered.length} dari {students.length} mahasiswa</p>

          {loading ? (
            <p className="text-slate-500">Memuat data...</p>
          ) : filtered.length === 0 ? (
            <p className="rounded-xl bg-white p-6 text-center text-slate-500">Tidak ada data yang cocok.</p>
          ) : (
            <ul className="space-y-2">
              {/* BASELINE: semua data dirender sekaligus */}
              {filtered.map((s) => (
                <StudentRow key={s.id} student={s} onEdit={setEditing} onDelete={handleDelete} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
