import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import EnterprisePage from "@/components/EnterprisePage";
import { breadcrumbJsonLd, pageOpenGraph, webPageJsonLd } from "@/lib/seo";
import {
  Boxes,
  Building2,
  CarFront,
  ClipboardList,
  FileCheck,
  FileText,
  Landmark,
  ListChecks,
  MapPin,
  Package,
  PackageCheck,
  PackageMinus,
  Paperclip,
  ReceiptText,
  RotateCcw,
  Scale,
  ShoppingCart,
  SlidersHorizontal,
  Wallet,
  Wrench,
} from "lucide-react";

// Claims checked in the ERP code on 2026-12-16 (docs/seo/product-fact-validation.md section I).
const PATH = "/solutions/procurement-inventory";
const TITLE = "Procurement & Inventory Software, UAE | FleetArabia";
const DESCRIPTION =
  "Purchase requests, supplier quotations, LPOs, goods receipts, supplier invoices, vehicle purchase and stock by location, with approval limits, in one cloud ERP.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function ProcurementInventoryPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PATH, TITLE, DESCRIPTION)} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="Procurement & Inventory"
        title="From the request to the payment,"
        highlight="with the stock in between"
        description="Buy vehicles, parts and services through one chain: request, quotations, LPO, receipt, supplier invoice and payment. Each step starts from the one before it, and the stock moves with the receipt."
        secondaryCta={{ label: "See All Modules", href: "/solutions" }}
        proofPoints={["Approval by Amount", "Invoice Matched to Order", "Stock by Location"]}
        visual={{
          kind: "flow",
          caption: "One purchase, one chain",
          steps: [
            { label: "Purchase request", icon: ClipboardList },
            { label: "Supplier quotations", icon: FileText },
            { label: "LPO", icon: ShoppingCart },
            { label: "Goods receipt", icon: PackageCheck },
            { label: "Supplier invoice", icon: ReceiptText },
            { label: "Payment", icon: Wallet },
          ],
          footer: "Each step is filled from the one before it",
        }}
        sections={[
          {
            id: "procurement",
            eyebrow: "Buying",
            title: "The purchase, step by step",
            text: "Start with a request, or go straight to an order when you already know the supplier.",
            items: [
              { icon: ClipboardList, title: "Purchase requests", text: "A branch or the workshop says what it needs and why. The request waits for its approval." },
              { icon: Scale, title: "Quotations compared", text: "Ask several suppliers, enter their quotations, and compare them side by side before you choose." },
              { icon: ShoppingCart, title: "LPO", text: "The chosen quotation becomes the order. It cannot be received before it is approved." },
              { icon: CarFront, title: "Vehicle purchase", text: "Order vehicles in the same way. Each chassis becomes its own vehicle record at the branch that receives it." },
            ],
          },
          {
            id: "receiving-invoices",
            eyebrow: "Receiving and Paying",
            title: "Pay for what you ordered and received",
            text: "The supplier invoice is compared with the order and the receipt. A difference is held until somebody looks at it.",
            variant: "dark",
            items: [
              { icon: PackageCheck, title: "Goods receipt", text: "Record what arrived, what was accepted and what was not, against the order." },
              { icon: SlidersHorizontal, title: "Landed cost", text: "Add freight, customs and other charges to the receipt, so the item carries its real cost." },
              { icon: ReceiptText, title: "Supplier invoice", text: "Matched to the order and the receipt, with a tolerance that you set." },
              { icon: Wallet, title: "Supplier payment", text: "Pay one or several invoices from the bank or cash, and see what is still open." },
            ],
          },
          {
            id: "inventory",
            eyebrow: "Inventory",
            title: "Stock that nobody types by hand",
            text: "A quantity changes only through a document. If the count is wrong, you can find the entry that made it wrong.",
            items: [
              { icon: Boxes, title: "Item master", text: "Parts, tires, consumables and services, with groups, units and suppliers. Load a long list from a file." },
              { icon: MapPin, title: "Stock by location", text: "See how much of an item is in each store, with its latest movements." },
              { icon: PackageMinus, title: "Issue", text: "Give stock to a vehicle, a job card, a department or an employee, and the cost goes with it." },
              { icon: RotateCcw, title: "Returns and adjustments", text: "Send goods back to the supplier, or correct a count, always with a reason." },
            ],
          },
          {
            id: "suppliers-control",
            eyebrow: "Suppliers and Control",
            title: "Who may buy, from whom, and up to how much",
            text: "Purchasing needs more control than any other part of the business. These rules are part of the system.",
            variant: "dark",
            items: [
              { icon: Building2, title: "Supplier master", text: "Trade name, tax number, addresses, contacts and bank details in one place." },
              { icon: Landmark, title: "Bank details need two people", text: "A change to a supplier's bank account has to be approved by a second person." },
              { icon: ListChecks, title: "Approval by amount", text: "Each type of document has its own approval route, with levels and amount limits." },
              { icon: Paperclip, title: "Files attached", text: "Keep the quotation, the delivery note and the invoice copy on the document itself." },
            ],
          },
          {
            eyebrow: "Who Uses It",
            title: "The people around a purchase",
            text: "Each one works on their own step of the same chain.",
            items: [
              { icon: Wrench, title: "Workshop", text: "Requests parts for a job and takes them from stock." },
              { icon: ShoppingCart, title: "Buyers", text: "Collect quotations, place orders and follow deliveries." },
              { icon: Package, title: "Storekeepers", text: "Receive, issue and count, and see the stock of their own store." },
              { icon: ReceiptText, title: "Accounts", text: "Match supplier invoices, post them and pay them." },
            ],
          },
          {
            eyebrow: "FAQ",
            title: "Procurement: common questions",
            text: "Short answers about buying and stock.",
            variant: "dark",
            columns: 2,
            items: [
              { title: "Can we order without a request?", text: "Yes. You can start with an LPO when the supplier is already agreed. The approval still applies." },
              { title: "What happens when an invoice is higher than the order?", text: "It is held when the difference is above your tolerance, until somebody with the right accepts or rejects it." },
              { title: "Can we buy in another currency?", text: "Yes. The order, invoice and payment keep their currency, and the accounts are kept in AED." },
              { title: "Does stock reach the accounts?", text: "Yes, when you switch it on. Receipts and issues can post to the ledger with the accounts you choose." },
            ],
          },
          {
            eyebrow: "Related",
            title: "Where purchasing connects",
            text: "A purchase usually starts in the workshop and ends in the accounts.",
            columns: 2,
            items: [
              { icon: Wrench, title: "Workshop management", text: "Job cards, parts and labor, quality check and release.", href: "/solutions/workshop-management", linkLabel: "Workshop Management →" },
              { icon: FileCheck, title: "Finance and accounting", text: "Payables, bank, fixed assets and the VAT return.", href: "/solutions/finance-accounting", linkLabel: "Finance & Accounting →" },
            ],
          },
        ]}
        finalCtaTitle="Follow one purchase from start to finish"
        finalCtaText="Bring a recent purchase with its papers, and we'll take it through the system with you."
      />
    </>
  );
}
