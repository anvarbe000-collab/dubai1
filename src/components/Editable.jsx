import { Pencil } from 'lucide-react';
import { useEdit } from '../admin/editContext';

/**
 * Bo'lim o'rami: oddiy saytda hech narsa qo'shmaydi; /admin'da bo'lim tepasida
 * bitta «Tahrirlash» tugmasi (bir bo'limga — bitta).
 */
export default function Editable({ id, label, children }) {
  const edit = useEdit();
  if (!edit) return children;

  return (
    <div className="relative">
      {children}
      <button
        type="button"
        onClick={() => edit.open(id)}
        aria-label={`Tahrirlash: ${label}`}
        className="absolute top-[calc(4.8rem+env(safe-area-inset-top,0px))] right-3 z-[45] flex items-center gap-2 rounded-full bg-amethyst px-4 py-2.5 text-[14px] font-bold text-white shadow-lift ring-2 ring-white/70 transition-transform hover:scale-105"
      >
        <Pencil size={15} aria-hidden="true" />
        Tahrirlash<span className="hidden sm:inline"> · {label}</span>
      </button>
    </div>
  );
}
