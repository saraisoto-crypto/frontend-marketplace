import type { Role } from '@/types/product';

export default function RoleBadge({ role }: { role: Role }) {
  const isAdmin = role === 'ADMIN';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider ${
        isAdmin
          ? 'border-lime/40 bg-lime/10 text-lime'
          : 'border-coral/40 bg-coral/10 text-coral'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isAdmin ? 'bg-lime' : 'bg-coral'}`} />
      {role}
    </span>
  );
}
