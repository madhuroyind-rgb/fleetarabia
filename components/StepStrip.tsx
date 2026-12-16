// A numbered row of steps under a page's hero: a row on a computer, a short grid on a phone.
export default function StepStrip({ label, steps }: { label: string; steps: string[] }) {
  return (
    <section aria-label={label} className="border-b border-slate-200 bg-white px-5 py-7 sm:px-6 md:py-9">
      <ol className="mx-auto grid max-w-[77rem] grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 lg:flex lg:gap-0">
        {steps.map((step, index) => (
          <li key={step} className="relative flex items-center gap-3 lg:block lg:flex-1">
            {index < steps.length - 1 && (
              <span aria-hidden="true" className="absolute left-9 right-0 top-[1.125rem] hidden h-0.5 bg-[#087674]/25 lg:block" />
            )}
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#087674] text-sm font-bold tabular-nums text-white">
              {index + 1}
            </span>
            <span className="text-[15px] font-bold leading-snug lg:mt-3 lg:block lg:pr-4 lg:text-base">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
