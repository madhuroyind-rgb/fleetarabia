import Link from "next/link";
import { Check, type LucideIcon } from "lucide-react";

// The white panel beside a page's heading. Each one says something about THAT page (its
// workflow, layers, options or modules). Every label here must come from copy already on the
// page it decorates — no new claims, no numbers, no mock product screens. Pure markup, no
// client JS. It is shown from 1024 px; on a phone the sections below say the same.

type Row = { label: string; detail?: string; icon?: LucideIcon };

export type HeroVisualSpec =
  | { kind: "flow"; caption: string; steps: Row[]; footer?: string }
  | { kind: "stack"; caption: string; layers: (Row & { tag: string })[]; footer?: string }
  | { kind: "split"; caption: string; options: { title: string; icon: LucideIcon; points: string[] }[]; footer: string }
  | { kind: "groups"; caption: string; groups: { title: string; items: Row[] }[] }
  | { kind: "tiles"; caption: string; items: Row[] }
  | { kind: "bridge"; caption: string; left: { title: string; items: string[] }; center: string; right: Row[] }
  | { kind: "docs"; caption: string; docs: { tag: string; title: string; href: string }[]; pending: string }
  | { kind: "facts"; caption: string; facts: Row[] };

const TEXT = "text-[15px] leading-snug text-slate-600";
const LABEL = "font-bold leading-snug";

function RowIcon({ icon: Icon, className = "" }: { icon?: LucideIcon; className?: string }) {
  return Icon ? <Icon aria-hidden="true" className={`h-5 w-5 shrink-0 text-[#087674] ${className}`} strokeWidth={2} /> : null;
}

export default function HeroVisual({ spec }: { spec: HeroVisualSpec }) {
  return (
    <div className="hidden min-w-0 py-12 pr-6 lg:block xl:pr-0">
      <div className="ml-auto w-full max-w-[34rem] rounded-2xl bg-white p-6 text-slate-950 xl:p-8">
        <p className="text-lg font-bold tracking-tight">{spec.caption}</p>
        <div className="mt-5">
          <Body spec={spec} />
        </div>
      </div>
    </div>
  );
}

function Body({ spec }: { spec: HeroVisualSpec }) {
  switch (spec.kind) {
    case "flow":
      return (
        <>
          <ol>
            {spec.steps.map((step, i) => (
              <li key={step.label} className="relative flex gap-4 pb-3 last:pb-0">
                {i < spec.steps.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[17px] top-9 w-0.5 bg-[#087674]/25" />
                )}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#087674] text-sm font-bold tabular-nums text-white">
                  {i + 1}
                </span>
                <div className="min-w-0 pt-1.5">
                  <p className={LABEL}>{step.label}</p>
                  {step.detail && <p className={`mt-0.5 ${TEXT}`}>{step.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
          {spec.footer && <Footer text={spec.footer} />}
        </>
      );

    case "stack":
      return (
        <>
          <ol className="divide-y divide-slate-200 border-y border-slate-200">
            {spec.layers.map((layer) => (
              <li key={layer.label} className="flex gap-4 py-3.5">
                <RowIcon icon={layer.icon} className="mt-0.5" />
                <div className="min-w-0">
                  <p className={LABEL}>{layer.label}</p>
                  <p className={`mt-0.5 ${TEXT}`}>{layer.detail ?? layer.tag}</p>
                </div>
              </li>
            ))}
          </ol>
          {spec.footer && <Footer text={spec.footer} />}
        </>
      );

    case "split":
      return (
        <>
          <div className="grid grid-cols-2 gap-6">
            {spec.options.map((option) => (
              <div key={option.title} className="border-t-2 border-[#087674] pt-4">
                <p className={`flex items-start gap-2 ${LABEL}`}>
                  <RowIcon icon={option.icon} />
                  {option.title}
                </p>
                <ul className="mt-3 space-y-2">
                  {option.points.map((point) => (
                    <li key={point} className={TEXT}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Footer text={spec.footer} />
        </>
      );

    case "groups":
      return (
        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
          {spec.groups.map((group) => (
            <div key={group.title}>
              <p className="border-b border-slate-200 pb-2 text-[15px] font-bold leading-snug">{group.title}</p>
              <ul className="mt-2.5 space-y-2">
                {group.items.map((item) => (
                  <li key={item.label} className={`flex items-center gap-2.5 ${TEXT}`}>
                    <RowIcon icon={item.icon} className="!h-[18px] !w-[18px]" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "tiles":
      return (
        <ul className="grid grid-cols-2 gap-x-6">
          {spec.items.map((item) => (
            <li key={item.label} className="flex items-center gap-3 border-t border-slate-200 py-3 text-[15px] font-semibold leading-snug">
              <RowIcon icon={item.icon} />
              {item.label}
            </li>
          ))}
        </ul>
      );

    case "bridge":
      return (
        <div className="grid grid-cols-[1.15fr_1fr] gap-6">
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {spec.right.map((item) => (
              <li key={item.label} className="flex items-center gap-3 py-3 text-[15px] font-semibold leading-snug">
                <RowIcon icon={item.icon} />
                {item.label}
              </li>
            ))}
          </ul>
          <div className="flex flex-col justify-center rounded-xl bg-[#065f5e] p-5 text-white">
            <p className="text-sm font-semibold text-cyan-100">{spec.center}</p>
            <p className="mt-1 text-lg font-bold">{spec.left.title}</p>
            <ul className="mt-3 space-y-1.5">
              {spec.left.items.map((item) => (
                <li key={item} className="text-[15px] leading-snug text-cyan-50">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "docs":
      return (
        <>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {spec.docs.map((doc) => (
              <li key={doc.title}>
                <Link href={doc.href} className="block py-3.5 hover:text-[#087674]">
                  <span className="text-sm font-semibold text-[#087674]">{doc.tag}</span>
                  <span className={`block ${LABEL}`}>{doc.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={`mt-4 ${TEXT}`}>{spec.pending}</p>
        </>
      );

    case "facts":
      return (
        <dl className="divide-y divide-slate-200 border-y border-slate-200">
          {spec.facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-[1.25rem_1fr] gap-x-4 py-3.5">
              <dt className={`col-start-2 ${TEXT}`}>{fact.label}</dt>
              <dd className={`col-start-2 ${LABEL}`}>{fact.detail}</dd>
              <RowIcon icon={fact.icon} className="col-start-1 row-start-1" />
            </div>
          ))}
        </dl>
      );
  }
}

function Footer({ text }: { text: string }) {
  return (
    <p className={`mt-5 flex items-start gap-2.5 border-t border-slate-200 pt-4 ${TEXT}`}>
      <Check aria-hidden="true" className="mt-px h-[18px] w-[18px] shrink-0 text-[#087674]" strokeWidth={2.5} />
      {text}
    </p>
  );
}
