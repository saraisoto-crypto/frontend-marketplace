export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-10 text-sm text-white/40 sm:flex-row sm:px-6 lg:px-8">
        <span className="font-display text-base font-semibold tracking-tight text-white/70">
          ProductStore<span className="text-lime">.</span>
        </span>
        <span>© {new Date().getFullYear()} ProductStore. Todos los derechos reservados.</span>
      </div>
    </footer>
  );
}
