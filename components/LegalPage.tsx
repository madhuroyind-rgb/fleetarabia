type LegalPageProps = {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
};

export default function LegalPage({ eyebrow, title, lastUpdated, children }: LegalPageProps) {
  return (
    <main className="fleet-teal-page bg-[#087674] text-white">
      <section className="relative overflow-hidden bg-[#087674] px-5 sm:px-6 pb-7 pt-10">
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-cyan-50">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-3xl font-black tracking-tight text-white md:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-cyan-50">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="bg-[#087674] px-5 sm:px-6 pb-10">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-white/20 bg-white p-6 text-slate-800 shadow-2xl shadow-black/10 sm:p-9">
            <div className="space-y-6 text-sm leading-7">{children}</div>
          </div>
        </div>
      </section>
    </main>
  );
}
