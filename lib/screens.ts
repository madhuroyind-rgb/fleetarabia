// Pictures of real FleetArabia screens. The data in them is invented (see
// docs/product-screens.md for how to retake them). Each picture is shown on one solution
// page and on the homepage, and listed in the XML sitemap under the page it belongs to.
export type ScreenKey = "executive" | "booking" | "leasing" | "workshop" | "fleet" | "finance";

export type Screen = {
  file: string;
  page: string;
  name: string;
  alt: string;
  title: string;
  text: string;
};

export const SCREENS: Record<ScreenKey, Screen> = {
  executive: {
    file: "executive-summary-dashboard",
    page: "/platform",
    name: "Executive Summary",
    alt: "FleetArabia executive summary dashboard: invoiced and unbilled revenue, collection, balances over 90 days, revenue by contract type and by region",
    title: "The month on one page",
    text: "Invoiced and unbilled revenue, collection, overdue balances and unrecovered charges, by contract type and by region.",
  },
  booking: {
    file: "car-rental-booking-chart",
    page: "/solutions/car-rental-software",
    name: "Booking Chart",
    alt: "FleetArabia car rental booking chart: three weeks of rentals, monthly rentals, leases and reservations for each vehicle",
    title: "See every vehicle and booking on one chart",
    text: "Each row is a vehicle and each bar is an agreement or a reservation, so the counter can see the next free car without calling another branch.",
  },
  leasing: {
    file: "vehicle-lease-quotations",
    page: "/solutions/fleet-leasing",
    name: "Lease Quotations",
    alt: "FleetArabia vehicle leasing software: list of corporate lease quotations with customer, vehicles, term, validity and status",
    title: "Every lease quotation in one list",
    text: "Customer, number of vehicles, term, validity and status for each quotation. When one is ready, it is sent to the customer for acceptance from the same line.",
  },
  workshop: {
    file: "workshop-bay-board",
    page: "/solutions/workshop-management",
    name: "Workshop Bay Board",
    alt: "FleetArabia workshop bay board: each bay with its job card, vehicle, job status, time in and expected time out",
    title: "Know what is in every bay",
    text: "Each bay shows its job card, the vehicle, the job status and when it is expected out. Free bays show up straight away.",
  },
  fleet: {
    file: "fleet-vehicle-status",
    page: "/solutions/fleet-management",
    name: "Vehicle Status",
    alt: "FleetArabia fleet management software: vehicle list with status, branch, contract, registration expiry and insurance expiry",
    title: "Status and expiry dates for the whole fleet",
    text: "On hire, available, on delivery or in maintenance, next to the registration and insurance dates. Dates that are close are highlighted.",
  },
  finance: {
    file: "trial-balance-report",
    page: "/solutions/billing-finance",
    name: "Trial Balance",
    alt: "FleetArabia trial balance report: debit, credit and balance in AED for each account, with matching totals",
    title: "A ledger that sits behind the operation",
    text: "Debit, credit and balance for each account, taken from posted journals, with the totals checked at the top.",
  },
};

export const screenUrl = (screen: Screen, width: 960 | 1920) => `/screens/${screen.file}-${width}.webp`;
