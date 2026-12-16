import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TextPageHeader from "@/components/TextPageHeader";
import { ARROW, DEMO_BUTTON, WRAP } from "@/components/ui";

type GuidePageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
};

export default function GuidePage({ eyebrow, title, intro, children }: GuidePageProps) {
  return (
    <main className="bg-white text-slate-950">
      <TextPageHeader eyebrow={eyebrow} title={title}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-cyan-50 md:text-lg">{intro}</p>
      </TextPageHeader>

      <div className="px-5 py-9 sm:px-6 md:py-14">
        <div className={`grid gap-9 lg:grid-cols-[minmax(0,48rem)_1fr] lg:gap-16 ${WRAP}`}>
          <article className="min-w-0 space-y-6 text-base leading-7 text-slate-800 md:text-[17px]">{children}</article>

          {/* Stays in view beside the text on a computer; comes after it on a phone. */}
          <aside className="self-start rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-[102px]">
            <p className="text-lg font-bold leading-snug tracking-tight">See your own operation in FleetArabia</p>
            <Link href="/contact#demo-form" className={`mt-4 w-full ${DEMO_BUTTON}`}>
              Book a Demo
              <ArrowRight aria-hidden="true" className={ARROW} />
            </Link>
            <Link href="/resources" className="mt-3 flex min-h-11 items-center justify-center font-bold text-[#087674] underline decoration-[#087674]/30 underline-offset-4 hover:decoration-[#087674]">
              Back to Resources
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

export function GuideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 pt-2">
      <h2 className="text-2xl font-extrabold leading-snug tracking-tight text-slate-950">{title}</h2>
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
