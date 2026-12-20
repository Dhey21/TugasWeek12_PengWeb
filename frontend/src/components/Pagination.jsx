export default function Pagination({ page, totalPages, hasPrev, hasNext, onChange }) {
  if (totalPages <= 1) return null;
  const btn =
    'rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50';
  return (
    <nav aria-label="Navigasi halaman" className="flex items-center justify-between pt-1">
      <button className={btn} disabled={!hasPrev} onClick={() => onChange(page - 1)}>
        ← Sebelumnya
      </button>
      <span className="text-sm text-slate-600">
        Halaman {page} dari {totalPages}
      </span>
      <button className={btn} disabled={!hasNext} onClick={() => onChange(page + 1)}>
        Berikutnya →
      </button>
    </nav>
  );
}
