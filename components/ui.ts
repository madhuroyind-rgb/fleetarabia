// The shared look of every page: one width, one heading size, one strong button.
export const WRAP = "mx-auto max-w-[77rem]";
export const SECTION = "px-5 py-8 sm:px-6 md:py-10";
export const H2 = "text-[1.625rem] font-extrabold leading-[1.2] tracking-tight md:text-[2.125rem]";
// The one strong color on the site. Keep it for booking a demo only.
export const DEMO_BUTTON =
  "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#ffc233] px-7 py-3.5 text-base font-bold text-slate-950 transition hover:bg-[#ffd166]";
export const ARROW = "h-4 w-4 shrink-0 transition group-hover:translate-x-1";
export const LINK_ON_TEAL =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap py-2 text-base font-bold text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white";
// On wide screens the text starts under the logo while a photo runs to the screen's edge.
// cqw, not vw: vw includes the scrollbar and pushed the text 7px to the right. The hero's <section>
// must have the @container class.
export const HERO_TEXT_LEFT = "xl:pl-[max(1.5rem,calc((100cqw-77rem)/2))]";
