import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import Link from "next/link";
import TextPageHeader from "@/components/TextPageHeader";
import { WRAP } from "@/components/ui";
import { SITE_ROUTES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sitemap | FleetArabia",
  description: "Browse all pages on the FleetArabia website.",
  alternates: { canonical: "/sitemap" },
  openGraph: pageOpenGraph("/sitemap"),
};

export default function SitemapPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/sitemap")} />
      <main className="bg-white text-slate-950">
        <TextPageHeader title="All FleetArabia Pages" />

        <div className="px-5 py-8 sm:px-6 md:py-10">
          <ul className={`grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3 ${WRAP}`}>
            {SITE_ROUTES.map((route) => (
              <li key={route.path} className="border-b border-slate-200">
                <Link href={route.path} className="block py-3 font-semibold leading-snug hover:text-[#087674]">
                  {route.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
