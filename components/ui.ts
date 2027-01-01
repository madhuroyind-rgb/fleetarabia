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
// The top of every page: text on the left, a picture or a white panel on the right, both inside the
// content width. On a phone the picture runs to the screen's edges, so the children carry the padding.
export const HERO_GRID = `grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 ${WRAP}`;
export const HERO_TITLE = "text-[1.875rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.5rem] xl:text-[2.875rem]";
export const HERO_PICTURE = "lg:flex lg:items-center lg:py-10 lg:pr-6 xl:pr-0";
