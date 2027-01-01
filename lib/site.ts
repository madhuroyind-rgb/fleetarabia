export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://www.fleetarabia.com";

// Official profiles. Used by the footer and by the Organization structured data.
export const LINKEDIN_URL = "https://www.linkedin.com/company/145205769/";

// updated = the day the page's own text or title last changed (not a site-wide style change).
// The sitemap sends it to search engines as lastmod, so change it whenever you edit a page's words.
export const SITE_ROUTES = [
  { path: "/", label: "Home", updated: "2027-01-01" },
  { path: "/platform", label: "Platform", updated: "2026-12-24" },
  { path: "/solutions", label: "Solutions", updated: "2026-12-30" },
  { path: "/solutions/car-rental-software", label: "Car Rental Software", updated: "2026-12-24" },
  { path: "/solutions/fleet-leasing", label: "Fleet Leasing", updated: "2026-12-24" },
  { path: "/solutions/fleet-management", label: "Fleet Management", updated: "2026-12-24" },
  { path: "/solutions/vehicle-inspection", label: "Vehicle Inspection", updated: "2026-12-24" },
  { path: "/solutions/workshop-management", label: "Workshop Management", updated: "2026-12-24" },
  { path: "/solutions/billing-finance", label: "Billing & Invoicing", updated: "2026-12-24" },
  { path: "/solutions/chauffeur-transport", label: "Chauffeur & Limousine", updated: "2026-12-21" },
  { path: "/solutions/finance-accounting", label: "Finance & Accounting", updated: "2026-12-16" },
  { path: "/solutions/crm-sales", label: "CRM & Sales", updated: "2026-12-24" },
  { path: "/solutions/procurement-inventory", label: "Procurement & Inventory", updated: "2026-12-24" },
  { path: "/solutions/hr-payroll", label: "HR & Payroll", updated: "2027-01-01" },
  { path: "/solutions/employee-self-service", label: "Employee & Manager Self-Service", updated: "2026-12-16" },
  { path: "/solutions/portals-mobile-apps", label: "Portals & Mobile Apps", updated: "2026-12-30" },
  { path: "/solutions/car-sales", label: "Car Sales", updated: "2026-12-24" },
  { path: "/industries", label: "Industries", updated: "2026-12-30" },
  { path: "/integrations", label: "Integrations", updated: "2026-12-30" },
  { path: "/deployment", label: "Deployment", updated: "2026-12-24" },
  { path: "/services", label: "Services", updated: "2026-12-24" },
  { path: "/pricing", label: "Pricing", updated: "2026-12-24" },
  { path: "/company", label: "Company", updated: "2026-12-30" },
  { path: "/resources", label: "Resources", updated: "2027-01-01" },
  { path: "/resources/recover-salik-tolls-from-rental-customers", label: "Recovering Salik Tolls", updated: "2026-12-16" },
  { path: "/resources/traffic-fines-on-rental-cars-uae", label: "Traffic Fines on Rental Cars", updated: "2026-12-16" },
  { path: "/resources/uae-e-invoicing-car-rental-companies", label: "UAE E-Invoicing for Rentals", updated: "2026-12-30" },
  { path: "/resources/uae-vat-car-rental-lease-invoices", label: "VAT on Rental Invoices", updated: "2027-01-01" },
  { path: "/resources/vehicle-handover-inspection-checklist", label: "Vehicle Handover Checklist", updated: "2026-12-16" },
  { path: "/resources/fleet-digital-transformation-guide", label: "Moving Off Spreadsheets", updated: "2026-12-16" },
  { path: "/resources/erp-integration-checklist", label: "ERP Selection Checklist", updated: "2026-12-16" },
  { path: "/careers", label: "Careers", updated: "2026-12-30" },
  { path: "/investors", label: "Investors", updated: "2027-01-01" },
  { path: "/contact", label: "Contact", updated: "2026-12-30" },
  { path: "/sitemap", label: "Sitemap", updated: "2026-12-21" },
  { path: "/privacy", label: "Privacy Policy", updated: "2026-12-30" },
  { path: "/terms", label: "Terms of Use", updated: "2026-12-15" },
] as const;
