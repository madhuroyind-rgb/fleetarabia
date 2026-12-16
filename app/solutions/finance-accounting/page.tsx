import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import EnterprisePage from "@/components/EnterprisePage";
import { breadcrumbJsonLd, pageOpenGraph, webPageJsonLd } from "@/lib/seo";
import {
  ArrowLeftRight,
  Banknote,
  BookOpen,
  Building2,
  CalendarCheck,
  CalendarClock,
  ChartColumn,
  Coins,
  FileCheck,
  FileCode,
  FileText,
  Landmark,
  Layers,
  ListChecks,
  Percent,
  Plug,
  ReceiptText,
  RefreshCw,
  Scale,
  Target,
  Trash2,
  TrendingDown,
  Wallet,
} from "lucide-react";

// Claims checked in the ERP code on 2026-12-16 (docs/seo/product-fact-validation.md section I).
// E-INVOICING: the ERP builds and checks the structured invoice. It does NOT send it: no
// Accredited Service Provider is connected. Never shorten the text below so that this is lost.
const PATH = "/solutions/finance-accounting";
const TITLE = "Accounting Software for Rental & Fleet Firms | FleetArabia";
const DESCRIPTION =
  "Ledger, payables, receivables, cash and bank, fixed assets, budgets, VAT return, e-invoice preparation and financial statements, inside one UAE cloud ERP.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function FinanceAccountingPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PATH, TITLE, DESCRIPTION)} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="Finance & Accounting"
        title="Accounting software"
        highlight="inside your fleet ERP"
        description="FleetArabia has its own finance system: general ledger, payables, receivables, cash and bank, fixed assets, budgets, UAE VAT and financial statements. Every module posts to one ledger, so the accounts and the operation agree."
        secondaryCta={{ label: "See All Modules", href: "/solutions" }}
        proofPoints={["One General Ledger", "UAE VAT Return", "Approval Before Posting"]}
        visual={{
          kind: "groups",
          caption: "The finance modules",
          groups: [
            {
              title: "Ledgers",
              items: [
                { label: "General Ledger", icon: BookOpen },
                { label: "Payables", icon: ReceiptText },
                { label: "Receivables", icon: FileText },
                { label: "Cash & Bank", icon: Landmark },
              ],
            },
            {
              title: "Control",
              items: [
                { label: "Fixed Assets", icon: Building2 },
                { label: "Budgets", icon: Target },
                { label: "Intercompany", icon: ArrowLeftRight },
                { label: "Expenses", icon: Wallet },
              ],
            },
            {
              title: "Tax & Reports",
              items: [
                { label: "VAT Return", icon: Percent },
                { label: "E-Invoicing", icon: FileCode },
                { label: "Statements", icon: ChartColumn },
                { label: "Year-End", icon: CalendarCheck },
              ],
            },
          ],
        }}
        sections={[
          {
            id: "general-ledger",
            eyebrow: "General Ledger",
            title: "One ledger under every module",
            text: "Rentals, purchases, payroll and bank payments all end in the same accounts. You set the accounts once, and the postings follow.",
            items: [
              { icon: BookOpen, title: "Chart of accounts", text: "Your own accounts, with cost centers, profit centers, departments and branches for analysis." },
              { icon: FileText, title: "Journals", text: "Manual journals go through entry, approval and posting. Every other module posts through the same rules." },
              { icon: CalendarClock, title: "Period close", text: "Close a month when it is finished, so nobody can post into it afterwards." },
              { icon: CalendarCheck, title: "Year-end", text: "Preview the closing journal, close the year, and carry the result to retained earnings." },
            ],
          },
          {
            id: "payables-receivables",
            eyebrow: "Payables and Receivables",
            title: "What you owe, and what you are owed",
            text: "Suppliers and customers each have a ledger with aging, so you see what is due before someone calls about it.",
            variant: "dark",
            items: [
              { icon: ReceiptText, title: "Accounts payable", text: "Supplier invoices matched to the order and the receipt, supplier ledger, aging and payments.", href: "/solutions/procurement-inventory", linkLabel: "Procurement →" },
              { icon: FileText, title: "Accounts receivable", text: "Customer invoices, debit notes, credit notes, customer ledger, outstanding amounts and aging.", href: "/solutions/billing-finance", linkLabel: "Billing →" },
              { icon: Wallet, title: "Employee expenses", text: "An approved expense claim from HR is posted to the right account and paid back from the bank or cash.", href: "/solutions/employee-self-service", linkLabel: "Self-Service →" },
              { icon: ArrowLeftRight, title: "Intercompany", text: "One company charges another, the other accepts, and both sets of books stay equal." },
            ],
          },
          {
            id: "cash-bank",
            eyebrow: "Cash and Bank",
            title: "Every dirham in and out",
            text: "Receipts, payments and transfers are documents with an approval, not lines typed into a sheet.",
            items: [
              { icon: Banknote, title: "Receipts and payments", text: "Bank and cash receipts, payments and transfers, with the cash book and bank book behind them." },
              { icon: Scale, title: "Bank reconciliation", text: "Load the bank statement, match it to your entries, and see what is left." },
              { icon: ListChecks, title: "Cheques", text: "A register of cheques received and issued, with their status and the ones still outstanding." },
              { icon: Coins, title: "Other currencies", text: "Keep a document in its own currency and post it in AED at the rate of the day." },
            ],
          },
          {
            id: "fixed-assets",
            eyebrow: "Fixed Assets",
            title: "Vehicles, equipment and their value",
            text: "A fleet business lives on its assets. The asset register shows what each one cost, what it is worth today, and what happened to it.",
            variant: "dark",
            items: [
              { icon: Building2, title: "Asset register", text: "Vehicles, IT, furniture, equipment and buildings, with plate or serial number, location and supplier." },
              { icon: TrendingDown, title: "Monthly depreciation", text: "Straight line or declining balance by category. Preview the month, then post one journal for all assets." },
              { icon: RefreshCw, title: "Transfer and revalue", text: "Move an asset to another location, change its cost or revalue it, with the reason on record." },
              { icon: Trash2, title: "Sale or write-off", text: "Record the date and the amount received. The gain or loss is worked out and posted.", href: "/solutions/car-sales", linkLabel: "Car Sales →" },
            ],
          },
          {
            id: "budgets-revenue",
            eyebrow: "Budgets and Revenue",
            title: "Plan the year, and put income in the right month",
            text: "Two things that usually live in a spreadsheet next to the accounts.",
            columns: 2,
            items: [
              { icon: Target, title: "Budgets and cost control", text: "Budget by account, cost center and department, with versions and approval. Postings are checked against what is left, and reports compare budget with actual." },
              { icon: CalendarClock, title: "Revenue over the service period", text: "An invoice for several months can be spread over those months. The part not yet earned stays in deferred revenue, and a monthly run moves it." },
            ],
          },
          {
            id: "vat-return",
            eyebrow: "Tax and VAT",
            title: "From the invoice line to the VAT return",
            text: "The return is built from posted documents, so each box can be traced back to the invoices behind it.",
            variant: "dark",
            items: [
              { icon: Percent, title: "VAT on each line", text: "Standard rated, zero rated, exempt or out of scope, decided for each type of charge." },
              { icon: Scale, title: "VAT return", text: "The boxes of the UAE VAT201 form, with supplies, expenses and reverse charge." },
              { icon: FileCheck, title: "Check and approve", text: "The return is submitted and approved inside the system. If a figure changes after that, approval stops." },
              { icon: CalendarCheck, title: "Filed means closed", text: "Once you record the return as filed, no invoice can be posted into that period." },
            ],
          },
          {
            id: "e-invoicing",
            eyebrow: "E-Invoicing",
            title: "Getting ready for UAE e-invoicing",
            text: "The UAE is moving to structured electronic invoices that pass through an Accredited Service Provider. FleetArabia prepares the invoice. The connection that sends it is a separate step.",
            items: [
              { icon: FileCode, title: "Builds the e-invoice", text: "A posted invoice, debit note or credit note becomes a structured file in the UAE format, PINT AE." },
              { icon: ListChecks, title: "Checks it first", text: "Missing tax numbers, names or addresses are listed in plain words, so you can correct them before the deadline." },
              { icon: ChartColumn, title: "Shows what is ready", text: "A register of all e-invoices, with the ones that are ready and the ones that still have errors." },
              { icon: Plug, title: "Sending is not included yet", text: "FleetArabia is not connected to an Accredited Service Provider today. The connection is planned together with each customer.", href: "/resources/uae-e-invoicing-car-rental-companies", linkLabel: "Guide: Dates and Rules →" },
            ],
          },
          {
            id: "financial-reports",
            eyebrow: "Financial Reports",
            title: "Statements without a spreadsheet",
            text: "The reports read posted entries, so they always agree with the ledger.",
            variant: "teal",
            compact: true,
            items: [
              { title: "Trial Balance" },
              { title: "Income Statement" },
              { title: "Financial Position" },
              { title: "Profit by Branch" },
              { title: "Profit by Cost Center" },
              { title: "Consolidated Reports" },
              { title: "Budget vs Actual" },
              { title: "Expense & Revenue Analysis" },
            ],
          },
          {
            eyebrow: "FAQ",
            title: "Finance: common questions",
            text: "Short answers about the accounting side of FleetArabia.",
            variant: "dark",
            columns: 2,
            items: [
              { title: "Do we still need another accounting program?", text: "The finance modules cover the ledger, payables, receivables, bank, assets, VAT and statements. Show us your reports and we will go through them together." },
              { title: "Can it send e-invoices today?", text: "No. It builds and checks them. Sending needs a connection to an Accredited Service Provider, which is set up with each customer." },
              { title: "Who can post to the ledger?", text: "Only the roles you choose. Documents can go through one or more approval levels, with amount limits, before they post." },
              { title: "Can we run several companies?", text: "Yes. Each company has its own books, VAT details and approvals, with intercompany entries between them." },
            ],
          },
          {
            eyebrow: "Related",
            title: "Where finance connects",
            text: "The entries come from the work itself.",
            columns: 2,
            items: [
              { icon: ReceiptText, title: "Billing and invoicing", text: "Rental, lease, toll and transport invoices, raised from the contract.", href: "/solutions/billing-finance", linkLabel: "Billing & Invoicing →" },
              { icon: Layers, title: "HR and payroll", text: "The monthly payroll and its accruals are posted to the same ledger.", href: "/solutions/hr-payroll", linkLabel: "HR & Payroll →" },
            ],
          },
        ]}
        finalCtaTitle="See the books behind the fleet"
        finalCtaText="Bring your chart of accounts and one month-end, and we'll show you how it works in FleetArabia."
      />
    </>
  );
}
