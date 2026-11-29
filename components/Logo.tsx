import Link from 'next/link';

export default function Logo({ href = '/' }: { href?: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-white"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-lime opacity-60 transition-opacity duration-300 group-hover:animate-ping" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime shadow-[0_0_12px_rgba(212,255,58,0.8)]" />
      </span>
      ProductStore
    </Link>
  );
}
