import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import { CookieSettingsButton } from "@/components/AnalyticsConsent";
import { LINKEDIN_URL } from "@/lib/site";

type FooterLink = {
  label: string;
  href: string;
};

const columns: { title: string; items: FooterLink[] }[] = [
  {
    title: "Operations",
    items: [
      { label: "Car Rental Software", href: "/solutions/car-rental-software" },
      { label: "Fleet Leasing", href: "/solutions/fleet-leasing" },
      { label: "Chauffeur & Limousine", href: "/solutions/chauffeur-transport" },
      { label: "Car Sales", href: "/solutions/car-sales" },
      { label: "Fleet Management", href: "/solutions/fleet-management" },
      { label: "Vehicle Inspection", href: "/solutions/vehicle-inspection" },
      { label: "Workshop Management", href: "/solutions/workshop-management" },
      { label: "Portals & Mobile Apps", href: "/solutions/portals-mobile-apps" },
    ],
  },
  {
    title: "Back Office",
    items: [
      { label: "Finance & Accounting", href: "/solutions/finance-accounting" },
      { label: "Billing & Invoicing", href: "/solutions/billing-finance" },
      { label: "CRM & Sales", href: "/solutions/crm-sales" },
      { label: "Procurement & Inventory", href: "/solutions/procurement-inventory" },
      { label: "HR & Payroll", href: "/solutions/hr-payroll" },
      { label: "Employee Self-Service", href: "/solutions/employee-self-service" },
      { label: "All Modules", href: "/solutions" },
    ],
  },
  {
    title: "Platform",
    items: [
      { label: "Platform Overview", href: "/platform" },
      { label: "Deployment Options", href: "/deployment" },
      { label: "Business Intelligence & Analytics", href: "/solutions#business-intelligence-analytics" },
      { label: "Integrations", href: "/integrations" },
      { label: "Implementation Support", href: "/services" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About FleetArabia", href: "/company" },
      { label: "Industries", href: "/industries" },
      { label: "Services", href: "/services" },
      { label: "Pricing", href: "/pricing" },
      { label: "Resources", href: "/resources" },
      { label: "Careers", href: "/careers" },
      { label: "Investors", href: "/investors" },
      { label: "Contact", href: "/contact#demo-form" },
    ],
  },
];

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: FooterLink[];
}) {
  return (
    <div>
      <h2 className="text-xs font-black uppercase tracking-[0.22em] text-[#99f6e4]">
        {title}
      </h2>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-sm leading-6 text-cyan-50/80 transition hover:text-[#5eead4]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#043f3e] text-white">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-6 lg:pb-7 lg:pt-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_2.5fr_0.95fr] lg:gap-8">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Logo className="h-12 w-12 shrink-0" />

              <div>
                <div className="text-2xl font-black leading-none tracking-tight">
                  Fleet<span className="text-[#5eead4]">Arabia</span>
                </div>
                <div className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-cyan-50/80">
                  Mobility &amp; Cloud ERP
                </div>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-cyan-50/80">
              FleetArabia is one mobility platform and cloud ERP for rental,
              leasing, transport and workshop businesses in the UAE.
            </p>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-[#5eead4]/50 hover:text-[#5eead4]"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Follow us on LinkedIn
            </a>

          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {columns.map((column) => (
              <FooterColumn
                key={column.title}
                title={column.title}
                items={column.items}
              />
            ))}
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6">
            <h2 className="text-xs font-black uppercase tracking-[0.22em] text-[#99f6e4]">
              Contact
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-6 text-cyan-50">
              <p>Sharjah Media City, Sharjah, UAE</p>
              <p>Office 218, Amanora Ascent Avenue, Hadapsar, Pune, India 411028</p>
              <p>Patna, Bihar, India 800002</p>
              <p>
                <a
                  href="mailto:sales@fleetarabia.com"
                  className="transition hover:text-[#5eead4]"
                >
                  sales@fleetarabia.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+919060002063"
                  className="transition hover:text-[#5eead4]"
                >
                  +91 90600 02063 (India)
                </a>
              </p>
              <p>
                <a
                  href="tel:+971585868864"
                  className="transition hover:text-[#5eead4]"
                >
                  +971 58 586 8864 (UAE)
                </a>
              </p>
            </div>

            <Link
              href="/contact#demo-form"
              className="group mt-5 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#ffc233] px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#ffd166]"
            >
              Book a Demo
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 text-xs text-cyan-50/80 md:flex-row md:items-center md:justify-between">
          <p>© 2027 FleetArabia Technology LLC. All rights reserved.</p>

          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="transition hover:text-[#5eead4]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-[#5eead4]">
              Terms of Use
            </Link>
            <Link href="/sitemap" className="transition hover:text-[#5eead4]">
              Sitemap
            </Link>
            <CookieSettingsButton className="transition hover:text-[#5eead4]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
