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
  { path: "/solutions/billing-finance", label: "Billing & Finance" },
  { path: "/solutions/chauffeur-transport", label: "Chauffeur & Transport" },
  { path: "/industries", label: "Industries" },
  { path: "/integrations", label: "Integrations" },
  { path: "/deployment", label: "Deployment" },
  { path: "/services", label: "Services" },
  { path: "/company", label: "Company" },
  { path: "/resources", label: "Resources" },
  { path: "/resources/recover-salik-tolls-from-rental-customers", label: "Recovering Salik Tolls" },
  { path: "/resources/traffic-fines-on-rental-cars-uae", label: "Traffic Fines on Rental Cars" },
  { path: "/resources/uae-vat-car-rental-lease-invoices", label: "VAT on Rental Invoices" },
  { path: "/resources/vehicle-handover-inspection-checklist", label: "Vehicle Handover Checklist" },
  { path: "/resources/fleet-digital-transformation-guide", label: "Fleet Digital Transformation Guide" },
  { path: "/resources/erp-integration-checklist", label: "ERP Integration Checklist" },
  { path: "/contact", label: "Contact" },
  { path: "/sitemap", label: "Sitemap" },
  { path: "/privacy", label: "Privacy Policy" },
  { path: "/terms", label: "Terms of Use" },
] as const;
