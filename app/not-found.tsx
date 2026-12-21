import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TextPageHeader from "@/components/TextPageHeader";
import { ARROW, LINK_ON_TEAL, WRAP } from "@/components/ui";
import { SITE_ROUTES } from "@/lib/site";

// Metadata merges shallowly, so without its own `alternates` and `description`
// this page would inherit the root layout's canonical "/" and home description
// and tell search engines it is the home page.
export const metadata: Metadata = {
  title: "Page Not Found | FleetArabia",
  description: "The page you're looking for may have been moved or the link may be incorrect.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="bg-white text-slate-950">
      <TextPageHeader eyebrow="404" title="This page doesn't exist">
        <p className="mt-4 max-w-xl text-base leading-relaxed text-cyan-50 md:text-lg">
          The page you&apos;re looking for may have been moved or the link may be
          incorrect. Here are a few places to go instead.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
          <Link href="/" className={LINK_ON_TEAL}>
            Back to Home
            <ArrowRight aria-hidden="true" className={ARROW} />
          </Link>
          <Link href="/contact#demo-form" className={LINK_ON_TEAL}>
            Contact Us
            <ArrowRight aria-hidden="true" className={ARROW} />
          </Link>
        </div>
      </TextPageHeader>

      <div className="px-5 py-8 sm:px-6 md:py-10">
        <ul className={`grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3 ${WRAP}`}>
          {SITE_ROUTES.filter((route) => route.path !== "/").map((route) => (
            <li key={route.path} className="border-b border-slate-200">
              <Link href={route.path} className="block py-3 font-semibold leading-snug hover:text-[#087674]">
                {route.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
