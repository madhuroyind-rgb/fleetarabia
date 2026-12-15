import Link from "next/link";

type GuidePageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
};

export default function GuidePage({ eyebrow, title, intro, children }: GuidePageProps) {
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
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-cyan-50">
            {intro}
          </p>
        </div>
      </section>

      <section className="bg-[#087674] px-5 sm:px-6 pb-10">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-white/20 bg-white p-6 text-slate-800 shadow-2xl shadow-black/10 sm:p-9">
            <div className="space-y-6 text-base leading-7">{children}</div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact#demo-form"
              className="rounded-md bg-white px-7 py-3 text-sm font-black text-[#087674] shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:bg-cyan-50"
            >
              Book a Demo →
            </Link>
            <Link
              href="/resources"
              className="rounded-md border border-white/30 px-7 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#087674]"
            >
              Back to Resources →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export function GuideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 pt-2">
      <h2 className="text-xl font-extrabold leading-snug tracking-tight text-slate-950">{title}</h2>
      {children}
    </section>
  );
}

export function GuideTable({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  return (
    // Focusable so the table can be scrolled with the keyboard on narrow screens.
    <div className="overflow-x-auto rounded-xl border border-slate-200" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-6">
        <caption className="bg-slate-50 px-4 py-3 text-left text-sm font-bold text-slate-700">{caption}</caption>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="border-b border-slate-200 bg-[#087674] px-4 py-2.5 font-bold text-white">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="align-top even:bg-slate-50">
              {row.map((cell, i) => (
                <td key={i} className={`border-b border-slate-100 px-4 py-2.5 ${i === 0 ? "whitespace-nowrap font-semibold text-slate-950" : ""}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const GUIDE_LINK = "font-semibold text-[#087674] underline underline-offset-4 hover:text-[#065f5e]";
