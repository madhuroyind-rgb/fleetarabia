import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, type LucideIcon } from "lucide-react";
import HeroVisual, { type HeroVisualSpec } from "@/components/HeroVisual";
import StepStrip from "@/components/StepStrip";
import { ARROW, DEMO_BUTTON, H2, HERO_GRID, HERO_PICTURE, HERO_TITLE, LINK_ON_TEAL, SECTION, WRAP } from "@/components/ui";
import { slugify } from "@/lib/slug";

type Item = {
  // Anchor for this item, e.g. "salik" for /integrations#salik.
  id?: string;
  title: string;
  text?: string;
  tag?: string;
  icon?: LucideIcon;
  href?: string;
  linkLabel?: string;
};

type Look =
  // Icon, title and text in columns, without boxes. The default.
  | "plain"
  // White boxes, for items that each lead to another page. The default when every item has a link.
  | "cards"
  // Heading on the left, a short list on the right. For two or three items.
  | "split"
  // The one dark teal band of a page. Use it once, and never as the last section.
  | "band"
  // Questions that open their answer when tapped.
  | "faq"
  // Titles only, with ticks.
  | "ticks";

// A screen of the FleetArabia Android app (taken from the company presentation, sample data only).
type Screen = { src: StaticImageData; alt: string; caption: string };

type Section = {
  // Anchor for the whole section, e.g. "drivers" for /solutions/fleet-management#drivers.
  // Without it, the anchor comes from the eyebrow.
  id?: string;
  // Short name of the section, used in the "On this page" list.
  eyebrow: string;
  title: string;
  text?: string;
  items: Item[];
  look?: Look;
  // Give each item an id from its title so other pages can deep-link to it.
  anchors?: boolean;
  // Phone screens shown in a row under the items.
  screens?: Screen[];
  // A picture under the text of a "split" section, with a caption.
  picture?: Screen;
  // A cut-out picture of a phone (transparent, with its shadow) beside a "split" section, with the text on the left.
  phone?: { src: StaticImageData; alt: string };
};

type Cta = { label: string; href: string };

type EnterprisePageProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  proofPoints?: string[];
  // The hero's right-hand panel, specific to the page (see HeroVisual.tsx).
  visual: HeroVisualSpec;
  // A photo in place of the panel. A "flow" panel then becomes a row of steps under the hero.
  // full: show the whole picture, never cropped (for pictures of our screens). Otherwise it is cropped to 16:10.
  photo?: { src: StaticImageData; alt: string; full?: boolean };
  sections: Section[];
  finalCtaTitle?: string;
  finalCtaText?: string;
  // The link beside "Book a Demo" at the end of the page.
  finalCtaLink?: Cta;
  // Shown directly under the hero, before the sections.
  children?: ReactNode;
};

const sectionId = (section: Section) => section.id ?? slugify(section.eyebrow);

// White and light gray take turns, starting with white; the dark band starts the count again.
function backgroundsFor(sections: Section[]) {
  let gray = true;
  return sections.map((section) => {
    if (section.look === "band") {
      gray = true;
      return "bg-[#065f5e] text-white";
    }
    gray = !gray;
    return gray ? "bg-slate-50" : "bg-white";
  });
}

export default function EnterprisePage({
  eyebrow,
  title,
  highlight,
  description,
  primaryCta = { label: "Book a Demo", href: "/contact#demo-form" },
  secondaryCta = { label: "Explore Solutions", href: "/solutions" },
  proofPoints = ["Enterprise Ready", "Finance Built In", "Built for the UAE"],
  visual,
  photo,
  sections,
  finalCtaTitle = "Ready to modernize your mobility operations?",
  finalCtaText = "Tell us how your rental, leasing, transport or workshop operation runs today, and we'll show you how it looks in one system.",
  finalCtaLink = { label: "View Solutions", href: "/solutions" },
  children,
}: EnterprisePageProps) {
  const backgrounds = backgroundsFor(sections);

  return (
    <main className="bg-white text-slate-950">
      <section className="bg-[#065f5e] text-white">
        <div className={`${photo ? "" : "items-start"} ${HERO_GRID}`}>
          <div
            className={`px-5 pb-7 pt-8 sm:px-6 lg:py-12 xl:px-0 ${photo ? "lg:flex lg:flex-col lg:justify-center" : ""}`}
          >
            <p className="text-[15px] font-semibold text-cyan-100">{eyebrow}</p>
            <h1 className={`mt-2 max-w-2xl ${HERO_TITLE}`}>
              {highlight ? `${title} ${highlight}` : title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cyan-50 md:text-lg">{description}</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <Link href={primaryCta.href} className={DEMO_BUTTON}>
                {primaryCta.label}
                <ArrowRight aria-hidden="true" className={ARROW} />
              </Link>
              <Link href={secondaryCta.href} className={LINK_ON_TEAL}>
                {secondaryCta.label}
                <ArrowRight aria-hidden="true" className={ARROW} />
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {proofPoints.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[15px] text-cyan-50">
                  <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-200" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {photo?.full ? (
            <div className={HERO_PICTURE}>
              <Image
                src={photo.src}
                alt={photo.alt}
                preload
                placeholder="blur"
                sizes="(min-width: 1280px) 563px, (min-width: 1024px) 44vw, 100vw"
                className="h-auto w-full lg:rounded-2xl"
              />
            </div>
          ) : photo ? (
            <div className={HERO_PICTURE}>
              <Image
                src={photo.src}
                alt={photo.alt}
                preload
                placeholder="blur"
                sizes="(min-width: 1280px) 563px, (min-width: 1024px) 44vw, 100vw"
                className="h-52 w-full object-cover sm:h-80 lg:aspect-[16/10] lg:h-auto lg:rounded-2xl"
              />
            </div>
          ) : (
            <HeroVisual spec={visual} />
          )}
        </div>
      </section>

      {photo && visual.kind === "flow" && <StepStrip label={visual.caption} steps={visual.steps.map((step) => step.label)} />}

      {sections.length >= 5 && <OnThisPage sections={sections} />}

      {children}

      {sections.map((section, index) => (
        <PageSection key={section.title} section={section} background={backgrounds[index]} />
      ))}

      <section className={`bg-[#087674] text-white ${SECTION}`}>
        <div className={`flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between ${WRAP}`}>
          <div className="max-w-2xl">
            <h2 className={H2}>{finalCtaTitle}</h2>
            <p className="mt-3 text-base leading-relaxed text-cyan-50 md:text-lg">{finalCtaText}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/contact#demo-form" className={DEMO_BUTTON}>
              Book a Demo
              <ArrowRight aria-hidden="true" className={ARROW} />
            </Link>
            <Link href={finalCtaLink.href} className={LINK_ON_TEAL}>
              {finalCtaLink.label}
              <ArrowRight aria-hidden="true" className={ARROW} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function OnThisPage({ sections }: { sections: Section[] }) {
  return (
    // Stays under the header while the page scrolls (see globals.css).
    <nav aria-label="On this page" data-section-links="" className="border-b border-slate-200 bg-white">
      {/* One line; it scrolls sideways when the screen is too narrow for it. */}
      <ul className={`flex gap-x-6 overflow-x-auto lg:gap-x-5 px-5 [scrollbar-width:none] sm:px-6 xl:px-0 ${WRAP}`}>
        {sections.map((section) => (
          <li key={section.title} className="shrink-0">
            <a
              href={`#${sectionId(section)}`}
              className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] font-semibold text-slate-700 hover:text-[#087674]"
            >
              {section.eyebrow}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Three or four in a row, whichever leaves the fullest last row.
function columnsFor(count: number) {
  if (count === 2 || count === 10) return "md:grid-cols-2";
  return [3, 5, 6, 9, 12].includes(count) ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-4";
}

function PageSection({ section, background }: { section: Section; background: string }) {
  const look = section.look ?? (section.items.every((item) => item.href) ? "cards" : "plain");
  const beside = look === "split" || look === "faq";

  if (section.phone) {
    return (
      <section id={sectionId(section)} className={`scroll-mt-[70px] lg:scroll-mt-[78px] ${SECTION} ${background}`}>
        <div className={`grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 ${WRAP}`}>
          <div>
            <h2 className={H2}>{section.title}</h2>
            {section.text && <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 md:text-lg">{section.text}</p>}
            <div className="mt-6">
              <Items section={section} look={look} />
            </div>
          </div>
          <Image
            src={section.phone.src}
            alt={section.phone.alt}
            sizes="(min-width: 1024px) 368px, 320px"
            className="mx-auto h-auto w-80 lg:-my-4 lg:w-[23rem]"
          />
        </div>
      </section>
    );
  }

  return (
    <section id={sectionId(section)} className={`scroll-mt-[70px] lg:scroll-mt-[78px] ${SECTION} ${background}`}>
      <div className={`${WRAP} ${beside ? "grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16" : ""}`}>
        <div className="max-w-3xl">
          <h2 className={H2}>{section.title}</h2>
          {section.text && (
            <p className={`mt-3 text-pretty text-base leading-relaxed md:text-lg ${look === "band" ? "text-cyan-50" : "text-slate-600"}`}>{section.text}</p>
          )}
          {section.picture && (
            <figure className="mt-6">
              <Image
                src={section.picture.src}
                alt={section.picture.alt}
                placeholder="blur"
                sizes="(min-width: 1280px) 467px, (min-width: 1024px) 38vw, 100vw"
                className="h-auto w-full rounded-2xl"
              />
              <figcaption className="mt-2.5 text-[15px] leading-snug text-slate-700">{section.picture.caption}</figcaption>
            </figure>
          )}
        </div>
        <Items section={section} look={look} />
      </div>
      {section.screens && <AppScreens screens={section.screens} />}
    </section>
  );
}

function Items({ section, look }: { section: Section; look: Look }) {
  const { items } = section;
  const idOf = (item: Item) => item.id ?? (section.anchors ? slugify(item.title) : undefined);

  if (look === "ticks") {
    return (
      <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.title} className="flex items-center gap-3 border-b border-slate-200 py-3 font-semibold leading-snug">
            <Check aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#087674]" strokeWidth={2.5} />
            {item.title}
          </li>
        ))}
      </ul>
    );
  }

  if (look === "faq") {
    return (
      // The first answer is open, so it is clear that the others open too.
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {items.map((item, index) => (
          <details key={item.title} open={index === 0} className="group/faq">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-bold leading-snug hover:text-[#087674] [&::-webkit-details-marker]:hidden">
              {item.title}
              <ChevronDown
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[#087674] transition-transform group-open/faq:rotate-180 motion-reduce:transition-none"
                strokeWidth={2.2}
              />
            </summary>
            <p className="pb-4 pr-9 leading-relaxed text-slate-600">{item.text}</p>
          </details>
        ))}
      </div>
    );
  }

  if (look === "band") {
    return (
      <ul className={`mt-5 grid gap-5 md:mt-6 md:gap-7 ${columnsFor(items.length)}`}>
        {items.map((item) => (
          <li key={item.title} id={idOf(item)} className="scroll-mt-28 border-t border-white/25 pt-4">
            <h3 className="text-lg font-bold leading-snug">{item.tag ? `${Number(item.tag)}. ${item.title}` : item.title}</h3>
            {item.text && <p className="mt-1.5 leading-relaxed text-cyan-50">{item.text}</p>}
            <ItemLink item={item} className="text-white" />
          </li>
        ))}
      </ul>
    );
  }

  if (look === "cards") {
    return (
      <ul className={`mt-5 grid gap-3 md:gap-4 ${columnsFor(items.length)}`}>
        {items.map((item) => (
          <li
            key={item.title}
            id={idOf(item)}
            className="relative flex scroll-mt-28 flex-col rounded-2xl border border-slate-200 bg-white p-4 transition has-[a]:hover:border-[#087674] md:p-5"
          >
            {item.tag && <p className="mb-1.5 text-sm font-semibold text-[#087674]">{item.tag}</p>}
            <ItemTitle item={item} />
            {item.text && <p className="mt-2 flex-1 leading-relaxed text-slate-600">{item.text}</p>}
            {/* The link covers the whole card. */}
            <ItemLink item={item} className="text-[#087674] after:absolute after:inset-0 after:rounded-2xl" />
          </li>
        ))}
      </ul>
    );
  }

  // plain and split
  return (
    <ul
      className={
        look === "split"
          ? "divide-y divide-slate-200 border-y border-slate-200"
          : `mt-5 grid gap-x-8 gap-y-5 md:mt-6 md:gap-y-7 ${columnsFor(items.length)}`
      }
    >
      {items.map((item) => (
        <li key={item.title} id={idOf(item)} className={`scroll-mt-28 ${look === "split" ? "py-5" : ""}`}>
          <ItemTitle item={item} />
          {item.text && <p className="mt-1.5 leading-relaxed text-slate-600">{item.text}</p>}
          <ItemLink item={item} className="text-[#087674]" />
        </li>
      ))}
    </ul>
  );
}

// One row of phones. It scrolls sideways until the screen is wide enough for all of them.
function AppScreens({ screens }: { screens: Screen[] }) {
  const row = screens.length <= 4 ? "lg:overflow-visible" : "xl:overflow-visible";
  const phone = screens.length <= 4 ? "lg:w-auto lg:max-w-[13.5rem] lg:flex-1" : "xl:w-auto xl:max-w-[13.5rem] xl:flex-1";
  return (
    <div className={`mt-6 md:mt-7 ${WRAP}`}>
      <ul className={`-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:gap-6 xl:mx-0 xl:px-0 ${row}`}>
        {screens.map((screen) => (
          <li key={screen.caption} className={`w-[58%] shrink-0 snap-start sm:w-[36%] md:w-[27%] ${phone}`}>
            <figure>
              <div className="overflow-hidden rounded-[1.4rem] border-[5px] border-slate-900 bg-slate-900 shadow-md">
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 216px, (min-width: 768px) 27vw, (min-width: 640px) 36vw, 58vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-2.5 text-center text-[15px] font-semibold leading-snug text-slate-800">{screen.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[15px] text-slate-700">Screens from the FleetArabia Android app, shown with sample data.</p>
    </div>
  );
}

function ItemTitle({ item }: { item: Item }) {
  return (
    <h3 className="flex items-start gap-2.5 text-lg font-bold leading-snug tracking-tight">
      {item.icon && <item.icon aria-hidden="true" className="mt-[3px] h-5 w-5 shrink-0 text-[#087674]" strokeWidth={2.2} />}
      {item.title}
    </h3>
  );
}

function ItemLink({ item, className }: { item: Item; className: string }) {
  if (!item.href) return null;
  return (
    <Link href={item.href} className={`group mt-2 inline-flex items-center gap-1.5 self-start py-1 text-[15px] font-bold ${className}`}>
      {item.linkLabel ?? "Read Guide"}
      <ArrowRight aria-hidden="true" className={ARROW} />
    </Link>
  );
}
