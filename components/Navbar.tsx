"use client";

import { useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";

type NavLink = { label: string; href: string };
type NavGroup = { title: string; links: NavLink[] };
// `children` is a short list under the item. `groups` is the wide panel with headings,
// and `footer` is the row at the bottom of that panel.
type NavItem = { label: string; href: string; children?: NavLink[]; groups?: NavGroup[]; footer?: NavLink[] };

const nav: NavItem[] = [
  {
    label: "Cloud ERP",
    href: "/platform",
    children: [
      { label: "Cloud ERP Overview", href: "/platform" },
      { label: "Integrations", href: "/integrations" },
      { label: "Deployment", href: "/deployment" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    groups: [
      {
        title: "Rental & Car Sales",
        links: [
          { label: "Car Rental", href: "/solutions/car-rental-software" },
          { label: "Fleet Leasing", href: "/solutions/fleet-leasing" },
          { label: "Chauffeur & Limousine", href: "/solutions/chauffeur-transport" },
          { label: "Car Sales", href: "/solutions/car-sales" },
        ],
      },
      {
        title: "Fleet & Workshop",
        links: [
          { label: "Fleet Management", href: "/solutions/fleet-management" },
          { label: "Vehicle Inspection", href: "/solutions/vehicle-inspection" },
          { label: "Workshop Management", href: "/solutions/workshop-management" },
        ],
      },
      {
        title: "Finance",
        links: [
          { label: "Finance & Accounting", href: "/solutions/finance-accounting" },
          { label: "Billing & Invoicing", href: "/solutions/billing-finance" },
          { label: "Fixed Assets", href: "/solutions/finance-accounting#fixed-assets" },
          { label: "E-Invoicing", href: "/solutions/finance-accounting#e-invoicing" },
        ],
      },
      {
        title: "Sales & Purchasing",
        links: [
          { label: "CRM & Sales", href: "/solutions/crm-sales" },
          { label: "Procurement", href: "/solutions/procurement-inventory" },
          { label: "Inventory", href: "/solutions/procurement-inventory#inventory" },
        ],
      },
      {
        title: "People",
        links: [
          { label: "HR & Payroll", href: "/solutions/hr-payroll" },
          { label: "Employee Self-Service", href: "/solutions/employee-self-service" },
          { label: "Manager Self-Service", href: "/solutions/employee-self-service#manager-self-service" },
        ],
      },
      {
        title: "Portals & Apps",
        links: [
          { label: "B2B Customer Portal", href: "/solutions/portals-mobile-apps" },
          { label: "B2C Online Booking", href: "/solutions/portals-mobile-apps#online-booking" },
          { label: "Mobile App", href: "/solutions/portals-mobile-apps#mobile-app" },
        ],
      },
    ],
    footer: [
      { label: "All Modules", href: "/solutions" },
      { label: "Industries", href: "/industries" },
    ],
  },
  { label: "Resources", href: "/resources" },
  {
    label: "Company",
    href: "/company",
    children: [
      { label: "About FleetArabia", href: "/company" },
      { label: "Services", href: "/services" },
      { label: "Pricing", href: "/pricing" },
      { label: "Careers", href: "/careers" },
      { label: "Investors", href: "/investors" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const linksOf = (item: NavItem): NavLink[] => [
  ...(item.children ?? []),
  ...(item.groups ?? []).flatMap((group) => group.links),
  ...(item.footer ?? []),
];

function isActive(pathname: string, item: NavItem) {
  const links = linksOf(item);
  const hrefs = links.length ? links.map((link) => link.href.split("#")[0]) : [item.href];
  return hrefs.some((href) => pathname === href || pathname.startsWith(`${href}/`));
}

const GROUP_TITLE = "text-[11px] font-black uppercase tracking-[0.16em] text-cyan-200";

function Chevron({ up = false }: { up?: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className={`transition-transform ${up ? "rotate-180" : ""}`}
    >
      <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>("Solutions");
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    }
    function onPointerDown(event: globalThis.PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  // A mouse opens a menu by pointing at it. Touch and keyboard open it with the button, so
  // pointer events from a finger are ignored here (they would open it just before the tap
  // closes it again).
  const hover = (label: string | null) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") setOpenMenu(label);
  };
  const toggle = (label: string, expanded: boolean) => (event: MouseEvent) => {
    const byMouse = (event.nativeEvent as globalThis.PointerEvent).pointerType === "mouse";
    setOpenMenu(expanded && !byMouse ? null : label);
  };
  // Tabbing out of an open menu closes it.
  const leave = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && !event.currentTarget.contains(next)) setOpenMenu(null);
  };

  const menuLink = (link: NavLink, className: string, onNavigate: () => void) => (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={pathname === link.href ? "page" : undefined}
      className={`block rounded-lg font-bold transition hover:bg-white/10 hover:text-cyan-300 ${
        pathname === link.href ? "text-cyan-300" : "text-slate-100"
      } ${className}`}
    >
      {link.label}
    </Link>
  );
  const closeMenu = () => setOpenMenu(null);
  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      ref={headerRef}
      className="fleet-navbar sticky top-0 z-50 border-b border-white/10 bg-[#041124]/95 text-white backdrop-blur-xl"
    >
      <div className="fleet-navbar-inner mx-auto flex h-[64px] max-w-7xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-10 w-10 shrink-0" />

          <div>
            <div className="fleet-logo-title text-xl font-black leading-none tracking-tight">
              Fleet<span className="text-cyan-400">Arabia</span>
            </div>
            <div className="fleet-logo-subtitle mt-1 text-[10px] font-medium tracking-wide text-slate-400">
              Mobility Solutions &amp; Cloud ERP
            </div>
          </div>
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-5 self-stretch whitespace-nowrap text-sm font-extrabold lg:flex xl:gap-7 xl:text-[15px]"
        >
          {nav.map((item) => {
            const active = isActive(pathname, item);
            const linkClass = `inline-flex items-center gap-1.5 border-b-2 py-2 transition hover:text-cyan-300 ${
              active ? "border-cyan-400 text-white" : "border-transparent text-slate-200"
            }`;

            if (!item.children && !item.groups) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={linkClass}
                >
                  {item.label}
                </Link>
              );
            }

            const expanded = openMenu === item.label;

            return (
              // As tall as the header, so the mouse never crosses a gap on its way down.
              // The wide panel is placed by the header itself, not by this item.
              <div
                key={item.label}
                className={`flex h-full items-center ${item.groups ? "" : "relative"}`}
                onPointerEnter={hover(item.label)}
                onPointerLeave={hover(null)}
                onBlur={leave}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={expanded}
                  onClick={toggle(item.label, expanded)}
                  className={linkClass}
                >
                  {item.label}
                  <Chevron up={expanded} />
                </button>

                {expanded && item.children && (
                  <ul className="absolute left-0 top-full w-60 rounded-b-xl border border-white/10 bg-[#041124] p-2 shadow-2xl shadow-black/40">
                    {item.children.map((child) => (
                      <li key={child.href}>{menuLink(child, "px-3 py-2.5 text-sm", closeMenu)}</li>
                    ))}
                  </ul>
                )}

                {expanded && item.groups && (
                  <div className="absolute left-1/2 top-full w-[min(54rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-b-2xl border border-white/10 bg-[#041124] shadow-2xl shadow-black/40">
                    <div className="grid grid-cols-3 gap-x-4 gap-y-5 px-5 pb-5 pt-5">
                      {item.groups.map((group) => (
                        <div key={group.title}>
                          <div className={`px-3 pb-1.5 ${GROUP_TITLE}`}>{group.title}</div>
                          <ul>
                            {group.links.map((link) => (
                              <li key={link.href}>{menuLink(link, "px-3 py-2 text-sm", closeMenu)}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {item.footer && (
                      <ul className="flex gap-2 border-t border-white/10 bg-white/[0.04] px-5 py-2.5">
                        {item.footer.map((link) => (
                          <li key={link.href}>{menuLink(link, "px-3 py-2 text-sm", closeMenu)}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact#demo-form"
            className="fleet-contact-cta group hidden items-center gap-2 rounded-md bg-[#ffc233] px-5 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-black/20 transition hover:bg-[#ffd166] md:inline-flex"
          >
            Book a Demo
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="fleet-mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white transition hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="fleet-mobile-menu"
          aria-label="Main"
          className="max-h-[calc(100dvh-70px)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#041124] px-4 py-3 sm:px-6 lg:hidden"
        >
          <ul>
            {nav.map((item) => {
              if (!item.children && !item.groups) {
                return (
                  <li key={item.label} className="border-b border-white/10 py-1">
                    {menuLink(item, "px-3 py-3 text-base", closeMobile)}
                  </li>
                );
              }

              const open = mobileSection === item.label;

              return (
                <li key={item.label} className="border-b border-white/10 py-1">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setMobileSection(open ? null : item.label)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-bold text-slate-100 transition hover:bg-white/10"
                  >
                    {item.label}
                    <Chevron up={open} />
                  </button>

                  {open && item.children && (
                    <ul className="pb-2">
                      {item.children.map((child) => (
                        <li key={child.href}>{menuLink(child, "px-3 py-2.5 text-sm", closeMobile)}</li>
                      ))}
                    </ul>
                  )}

                  {open && item.groups && (
                    <div className="pb-2">
                      <div className="grid grid-cols-2 gap-x-2 gap-y-4 pt-1 sm:grid-cols-3">
                        {item.groups.map((group) => (
                          <div key={group.title}>
                            <div className={`px-3 pb-1 ${GROUP_TITLE} tracking-[0.08em]`}>{group.title}</div>
                            <ul>
                              {group.links.map((link) => (
                                <li key={link.href}>{menuLink(link, "px-3 py-2.5 text-sm leading-5", closeMobile)}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {item.footer && (
                        <ul className="mt-3 grid grid-cols-2 gap-2">
                          {item.footer.map((link) => (
                            <li key={link.href}>
                              {menuLink(link, "bg-white/[0.06] px-3 py-2.5 text-center text-sm", closeMobile)}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact#demo-form"
            onClick={closeMobile}
            className="mt-3 flex items-center justify-center gap-2 rounded-md bg-[#ffc233] px-5 py-3 text-sm font-black text-slate-950 shadow-lg shadow-black/20 transition hover:bg-[#ffd166] md:hidden"
          >
            Book a Demo
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </nav>
      )}
    </header>
  );
}
