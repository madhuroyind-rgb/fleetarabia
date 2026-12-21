export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://www.fleetarabia.com";

// Official profiles. Used by the footer and by the Organization structured data.
export const LINKEDIN_URL = "https://www.linkedin.com/company/145205769/";

export const SITE_ROUTES = [
  { path: "/", label: "Home" },
  { path: "/platform", label: "Platform" },
  { path: "/solutions", label: "Solutions" },
  { path: "/solutions/car-rental-software", label: "Car Rental Software" },
  { path: "/solutions/fleet-leasing", label: "Fleet Leasing" },
  { path: "/solutions/fleet-management", label: "Fleet Management" },
  { path: "/solutions/vehicle-inspection", label: "Vehicle Inspection" },
  { path: "/solutions/workshop-management", label: "Workshop Management" },
  { path: "/solutions/billing-finance", label: "Billing & Invoicing" },
  { path: "/solutions/chauffeur-transport", label: "Chauffeur & Limousine" },
  { path: "/solutions/finance-accounting", label: "Finance & Accounting" },
  { path: "/solutions/crm-sales", label: "CRM & Sales" },
  { path: "/solutions/procurement-inventory", label: "Procurement & Inventory" },
  { path: "/solutions/hr-payroll", label: "HR & Payroll" },
  { path: "/solutions/employee-self-service", label: "Employee & Manager Self-Service" },
  { path: "/solutions/portals-mobile-apps", label: "Portals & Mobile Apps" },
  { path: "/solutions/car-sales", label: "Car Sales" },
  { path: "/industries", label: "Industries" },
  { path: "/integrations", label: "Integrations" },
  { path: "/deployment", label: "Deployment" },
  { path: "/services", label: "Services" },
  { path: "/pricing", label: "Pricing" },
  { path: "/company", label: "Company" },
  { path: "/resources", label: "Resources" },
  { path: "/resources/recover-salik-tolls-from-rental-customers", label: "Recovering Salik Tolls" },
  { path: "/resources/traffic-fines-on-rental-cars-uae", label: "Traffic Fines on Rental Cars" },
  { path: "/resources/uae-e-invoicing-car-rental-companies", label: "UAE E-Invoicing for Rentals" },
  { path: "/resources/uae-vat-car-rental-lease-invoices", label: "VAT on Rental Invoices" },
  { path: "/resources/vehicle-handover-inspection-checklist", label: "Vehicle Handover Checklist" },
  { path: "/resources/fleet-digital-transformation-guide", label: "Moving Off Spreadsheets" },
  { path: "/resources/erp-integration-checklist", label: "ERP Selection Checklist" },
  { path: "/contact", label: "Contact" },
  { path: "/sitemap", label: "Sitemap" },
  { path: "/privacy", label: "Privacy Policy" },
  { path: "/terms", label: "Terms of Use" },
] as const;
