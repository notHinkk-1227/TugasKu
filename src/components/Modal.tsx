'use client';
import { useEffect, useId, useRef } from 'react';
import { Icon } from './Icon';

/** Secondary window bergaya modal (Step 5). Memakai <dialog> native: fokus terkunci & Esc menutup. */
export function Modal({ open, onClose, title, icon, children }: {
  open: boolean; onClose: () => void; title: string; icon?: string; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const tid = useId(); // id unik: beberapa <dialog> ada di halaman yang sama
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby={tid}>
      {open && (<><h2 id={tid}>{icon && <Icon n={icon} />}{title}</h2>{children}</>)}
    </dialog>
  );
}
