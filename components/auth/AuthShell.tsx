import Logo from '@/components/Logo';

export default function AuthShell({
  quote,
  quoteAccent,
  children,
}: {
  quote: string;
  quoteAccent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Panel visual */}
      <aside
        className="grain relative hidden overflow-hidden border-r border-white/10 bg-ink px-10 py-12 lg:flex lg:flex-col lg:justify-between lg:px-16 lg:py-14"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 15%, rgba(212,255,58,0.38), transparent 45%), radial-gradient(circle at 85% 90%, rgba(255,107,74,0.35), transparent 45%), radial-gradient(circle at 60% 45%, rgba(212,255,58,0.08), transparent 60%), linear-gradient(160deg, #11131a 0%, #0a0a0f 60%)',
        }}
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-lime/20 blur-[120px]" />
          <div className="absolute -bottom-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-coral/20 blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            }}
          />
        </div>

        <div className="relative">
          <Logo href="/login" />
        </div>

        <div className="relative animate-fade-up">
          <p className="mb-6 font-display text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
            Mini Marketplace — Edición nocturna
          </p>
          <h2 className="font-display text-6xl font-bold leading-[0.95] tracking-[-0.04em] text-white xl:text-7xl">
            {quote}
            <br />
            <span className="text-lime">{quoteAccent}</span>
          </h2>
        </div>

        <div className="relative flex items-center gap-6 text-sm text-white/40">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Envíos rápidos
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" /> Pago seguro
          </span>
        </div>
      </aside>

      {/* Formulario */}
      <section className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-10 lg:hidden">
            <Logo href="/login" />
          </div>
          {children}
        </div>
      </section>
    </div>
  );
}
