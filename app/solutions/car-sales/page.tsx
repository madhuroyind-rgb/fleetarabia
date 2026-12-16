import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import EnterprisePage from "@/components/EnterprisePage";
import { breadcrumbJsonLd, pageOpenGraph, webPageJsonLd } from "@/lib/seo";
import {
  BadgeDollarSign,
  BookOpen,
  Calculator,
  CarFront,
  CheckCheck,
  ClipboardCheck,
  FileMinus,
  FileText,
  Handshake,
  KeyRound,
  ListChecks,
  PackageCheck,
  ReceiptText,
  Repeat,
  SearchCheck,
  ShieldCheck,
  Tags,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

// Claims checked in the ERP code on 2026-12-16 (docs/seo/product-fact-validation.md section I):
// fleet car sale = routers/car_sales.py, routers/disposal.py, services/car_sale_posting.py;
// dealer = routers/dealer.py.
// NOT claimed: buyer management, offers and bids, payment clearance, ownership transfer and
// handover for fleet cars (those screens are placeholders), automatic accounting of dealer deals
// (nothing posts them to the ledger), auctions, or a public car listing site.
const PATH = "/solutions/car-sales";
const TITLE = "Car Sales & Dealership Software in the UAE | FleetArabia";
const DESCRIPTION =
  "Sell the cars that leave your fleet, with valuation, approvals, sales order and invoice. Or run a dealership: stock, leads, quotations, trade-in and delivery.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function CarSalesPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PATH, TITLE, DESCRIPTION)} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="Car Sales"
        title="Car sales software"
        highlight="for rental fleets and dealers"
        description="A rental company sells part of its fleet every year, and a dealer sells cars every day. FleetArabia has a flow for both: from the decision to sell until the car has left, with the price approved on the way."
        secondaryCta={{ label: "See All Modules", href: "/solutions" }}
        proofPoints={["Price Approval", "Sales Order and Invoice", "Trade-In"]}
        visual={{
          kind: "split",
          caption: "Two ways to sell",
          options: [
            { title: "Cars from your fleet", icon: KeyRound, points: ["Which cars to sell", "Valuation", "Approval levels", "Order and invoice"] },
            { title: "Dealership", icon: CarFront, points: ["Stock and leads", "Quotation", "Trade-in", "Booking and delivery"] },
          ],
          footer: "In the same ERP as your fleet",
        }}
        sections={[
          {
            id: "fleet-car-sale",
            eyebrow: "Cars From Your Fleet",
            title: "From the rental line to the buyer",
            text: "Every sale follows the same steps, so nobody sells a car below the price that was agreed.",
            items: [
              { icon: SearchCheck, title: "Which cars to sell", text: "The system lists cars by age, odometer, book value and repair cost. A manager decides which ones go." },
              { icon: Calculator, title: "Valuation", text: "Record the estimated value and the lowest price you accept, with the valuation paper attached." },
              { icon: CheckCheck, title: "Approval levels", text: "The price goes through up to four levels. Each one is recorded with the name and the time." },
              { icon: FileText, title: "Sales order", text: "The approved valuation becomes the sales order, ready to print for the buyer." },
              { icon: ReceiptText, title: "Sales invoice", text: "The price and the VAT come from the approved order, not from what somebody types at the end." },
              { icon: FileMinus, title: "Out of the fleet", text: "When the invoice is approved, the car leaves the fleet list and cannot be rented by mistake." },
            ],
          },
          {
            id: "dealership",
            eyebrow: "Dealership",
            title: "One screen from the customer to the keys",
            text: "For companies that buy cars to sell them, new or used.",
            variant: "dark",
            items: [
              { icon: CarFront, title: "Dealer stock", text: "Each car by chassis number, with its cost, freight and customs, its price, and whether it is free, reserved or booked." },
              { icon: UserPlus, title: "Sales leads", text: "From the first inquiry to the test drive and the offer, with the next call date." },
              { icon: Tags, title: "Quotations", text: "Price, discount, accessories, registration, insurance and VAT on one page, ready as PDF." },
              { icon: PackageCheck, title: "Booking", text: "Take the advance and the car is booked. Nobody else can sell it." },
              { icon: ListChecks, title: "Before delivery", text: "The bank, insurance and registration steps are shown. If one is still open, the system stops you and asks." },
              { icon: Handshake, title: "Delivery", text: "Checklist, fuel, odometer and the customer's signature on the screen." },
            ],
          },
          {
            id: "trade-in",
            eyebrow: "Trade-In and After the Sale",
            title: "The old car, and the papers that follow",
            text: "The parts of a deal that are often kept in a separate file.",
            items: [
              { icon: ClipboardCheck, title: "Trade-in inspection", text: "Record the condition of the customer's car and what it is worth." },
              { icon: ShieldCheck, title: "A second person agrees", text: "The person who valued the car cannot approve the value." },
              { icon: Repeat, title: "Back into stock", text: "When you buy the car, it becomes a stock car with its own record and cost." },
              { icon: BookOpen, title: "Insurance and registration", text: "Keep the policy, the registration and their dates for each car you sold." },
            ],
          },
          {
            id: "accounts",
            eyebrow: "The Accounts",
            title: "What the sale of a fleet car does to the books",
            text: "A sold car is an asset that leaves the company. Finance sets the accounts once, and then the sale can post by itself.",
            variant: "dark",
            items: [
              { icon: ReceiptText, title: "Tax invoice", text: "The invoice to the buyer, with VAT, and the amount that the buyer owes you." },
              { icon: BadgeDollarSign, title: "Gain or loss", text: "The price is compared with the book value, and the difference goes to the right account." },
              { icon: Wallet, title: "Fixed assets", text: "Cost and depreciation of the car are taken out together.", href: "/solutions/finance-accounting#fixed-assets", linkLabel: "Fixed Assets →" },
            ],
          },
          {
            eyebrow: "FAQ",
            title: "Car sales: common questions",
            text: "Short answers about selling cars in FleetArabia.",
            columns: 2,
            items: [
              { title: "Can we sell a car that is still on rent?", text: "No. Only cars that are free and at a sales location can be chosen." },
              { title: "Who approves the price?", text: "The people you choose. The steps are first, second, third and final approval." },
              { title: "Does the sale post to the ledger?", text: "For fleet cars, yes, after your finance team has set the accounts. Dealer deals are posted by finance today." },
              { title: "Can we start without the dealership part?", text: "Yes. A rental company usually needs only the sale of its own cars." },
            ],
          },
          {
            eyebrow: "Related",
            title: "Where car sales connect",
            text: "A car is bought, rented, repaired and sold in one system.",
            variant: "dark",
            columns: 2,
            items: [
              { icon: KeyRound, title: "Fleet management", text: "The vehicle register, transfers and drivers.", href: "/solutions/fleet-management", linkLabel: "Fleet Management →" },
              { icon: Users, title: "Procurement", text: "Buy the next cars with quotations, an LPO and a receipt.", href: "/solutions/procurement-inventory", linkLabel: "Procurement & Inventory →" },
            ],
          },
        ]}
        finalCtaTitle="See a car go from the fleet to the buyer"
        finalCtaText="Tell us how many cars you sell in a year, and we'll show you the steps with one of them."
      />
    </>
  );
}
