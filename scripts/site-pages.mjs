// The site's pages, in one place, for every check script. Keep in step with SITE_ROUTES in
// lib/site.ts (the sitemap and breadcrumbs read that list; these scripts cannot import TypeScript).
export const SOLUTION_PAGES = [
  "/solutions/car-rental-software",
  "/solutions/fleet-leasing",
  "/solutions/fleet-management",
  "/solutions/vehicle-inspection",
  "/solutions/workshop-management",
  "/solutions/billing-finance",
  "/solutions/chauffeur-transport",
  "/solutions/car-sales",
  "/solutions/finance-accounting",
  "/solutions/crm-sales",
  "/solutions/procurement-inventory",
  "/solutions/hr-payroll",
  "/solutions/employee-self-service",
  "/solutions/portals-mobile-apps",
];

export const PAGES = ["/", "/platform", "/solutions", ...SOLUTION_PAGES, "/industries", "/integrations", "/deployment",
  "/services", "/pricing", "/company", "/resources", "/resources/uae-e-invoicing-car-rental-companies",
  "/resources/recover-salik-tolls-from-rental-customers",
  "/resources/traffic-fines-on-rental-cars-uae", "/resources/uae-vat-car-rental-lease-invoices",
  "/resources/vehicle-handover-inspection-checklist", "/resources/erp-integration-checklist",
  "/resources/fleet-digital-transformation-guide", "/careers", "/investors", "/contact", "/sitemap", "/privacy", "/terms"];
