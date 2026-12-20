import { memo } from 'react';
import { avatarIndex } from '../utils/avatar';

// React.memo: baris tidak dirender ulang selama props-nya sama
function StudentRow({ student, onEdit, onDelete }) {
  return (
    <li className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
      {/* OPTIMISASI GAMBAR: webp 96px untuk tampilan 48px (retina 2x), lazy, ukuran eksplisit */}
      <img
        src={`/img/avatars/a${avatarIndex(student.id)}.webp`}
        alt={`Foto ${student.name}`}
        width="48"
        height="48"
        loading="lazy"
        decoding="async"
        className="h-12 w-12 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-slate-800">{student.name}</p>
        <p className="truncate text-sm text-slate-500">
          {student.nim} · {student.major}
        </p>
      </div>
      <button onClick={() => onEdit(student)} className="rounded-lg px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50">
        Ubah
      </button>
      <button onClick={() => onDelete(student)} className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50">
        Hapus
      </button>
    </li>
  );
}

export default memo(StudentRow);
