import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GuidePage, { GUIDE_LINK, GuideSection, GuideTable } from "@/components/GuidePage";
import { articleJsonLd, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

// Article 4 of docs/seo/content-plan.md. Product claims: D1 and D15 only.
// Every VAT rule here was read on 2026-12-16 in the official texts linked below:
// Executive Regulation (Cabinet Decision 52 of 2017, as published by the Ministry of Finance in
// October 2026) Articles 53, 59, 60; Federal Decree-Law 8 of 2017 Articles 26 and 67; VATP013.
// The electronic invoicing paragraph states the law only. It is not a product claim.
const PATH = "/resources/uae-vat-car-rental-lease-invoices";
const TITLE = "UAE VAT on Car Rental and Lease Invoices | FleetArabia";
const HEADLINE = "UAE VAT on car rental and lease invoices: what each one needs";
const DESCRIPTION =
  "What a UAE tax invoice must show, the 14-day rule, which rental charges carry 5% VAT, and when a customer can claim VAT back on a rented or leased car.";

const REGULATION =
  "https://mof.gov.ae/wp-content/uploads/2026/10/Cabinet-Decision-No.-52-of-2017-of-the-Executive-Regulation-of-Federal-Decree-Law-No-8-of-2017-and-its-amendments_En.pdf";
const VAT_LAW =
  "https://mof.gov.ae/wp-content/uploads/2025/12/Federal-Decree-Law-No.-8-of-2017-and-amendments-en-3.12.25.pdf";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function VatInvoicesPage() {
  return (
    <>
      <JsonLd data={articleJsonLd(PATH, HEADLINE, DESCRIPTION, "2026-12-16")} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <GuidePage
        eyebrow="Guide"
        title={HEADLINE}
        intro="The invoice rules from the official texts, explained for people who bill rentals and leases."
      >
        <p>
          Renting or leasing a car in the UAE carries 5% VAT. If your company is registered for VAT, you must give a tax
          invoice that shows your tax number (TRN), what was supplied, the VAT rate and the VAT amount in dirhams. A full
          tax invoice is due within 14 days of the date of supply.
        </p>
        <p>
          The harder questions are about the other lines: tolls, fines, deposits and damage. This guide takes them one
          by one.
        </p>

        <GuideSection title="What a full tax invoice must show">
          <p>
            The list comes from Article 59 of the{" "}
            <a className={GUIDE_LINK} href={REGULATION} target="_blank" rel="noopener">
              VAT Executive Regulation
            </a>
            :
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>The words &quot;Tax Invoice&quot;, clearly displayed.</li>
            <li>Your name, address and TRN.</li>
            <li>The customer&apos;s name and address, and the TRN if the customer is registered for VAT.</li>
            <li>An invoice number that follows a sequence.</li>
            <li>The date of the invoice, and the date of supply if it is different.</li>
            <li>A description of what was supplied.</li>
            <li>For each line: unit price, quantity, VAT rate and amount payable in AED.</li>
            <li>Any discount.</li>
            <li>The gross amount payable and the VAT amount, both in AED.</li>
          </ul>
          <p>
            For a rental, a good description names the car, the plate, the agreement number and the period: &quot;Rental
            of Toyota Corolla, plate A 00312, agreement 2101, November 1 to 30, 2026.&quot; The regulation asks only for a
            description. The details save you the phone call from the customer&apos;s accounts department.
          </p>
        </GuideSection>

        <GuideSection title="When a short invoice is enough">
          <p>
            A simplified tax invoice has fewer items: the words &quot;Tax Invoice&quot;, your name, address and TRN, the
            date, a description, the total and the VAT amount. You can use it in two cases:
          </p>
          <GuideTable
            caption="Full or simplified?"
            head={["Customer", "Invoice you can use", "When it is due"]}
            rows={[
              ["Not registered for VAT, for example a tourist", "Simplified", "On the date of supply"],
              ["Registered, up to AED 10,000", "Simplified", "On the date of supply"],
              ["Registered, above AED 10,000", "Full", "Within 14 days of the date of supply"],
              ["Registered, several supplies in one month", "Summary tax invoice", "Within 14 days of the end of the month"],
            ]}
          />
          <p>
            Business customers usually want the full invoice even for small amounts, so the simple
            rule is to issue the full one to every registered customer.
          </p>
        </GuideSection>

        <GuideSection title="The date of supply on monthly rentals and leases">
          <p>
            A lease is one contract with many payments. For contracts like this, Article 26 of the{" "}
            <a className={GUIDE_LINK} href={VAT_LAW} target="_blank" rel="noopener">
              VAT law
            </a>{" "}
            says the date of supply is the earliest of these: the date of the tax invoice, the date the payment is due on
            that invoice, the date you receive the payment, or one year after the service was provided.
          </p>
          <p>
            Payment counts. If a customer pays three months in advance on December 1, the date of supply for all three is
            December 1, and the VAT belongs to that tax period, not to January and February.
          </p>
        </GuideSection>

        <GuideSection title="VAT on each line of a rental invoice">
          <GuideTable
            caption="Common lines and how to think about them"
            head={["Line", "Usual treatment", "Watch out for"]}
            rows={[
              ["Rental or lease charge", "5% VAT", "Show the period"],
              ["Extra kilometers, extra driver, child seat, delivery", "5% VAT", "They are part of your service"],
              ["Salik tolls", "Depends on your contract", "Salik itself has charged 5% VAT since June 1, 2026"],
              ["Traffic fine", "The fine itself carries no VAT", "Show it apart from your fee"],
              ["Handling fee for a fine or toll", "5% VAT", "It is your service, not the authority's"],
              ["Refundable deposit", "Not income while you only hold it", "This changes if you keep it or use it to settle a charge"],
              ["Damage charge", "Ask your tax adviser", "Compensation and a repair service are treated differently"],
            ]}
          />
          <p>
            For costs you pass on, the question is whether you paid for the customer, or bought something yourself and
            charged it on. The{" "}
            <a className={GUIDE_LINK} href="https://tax.gov.ae/DataFolder/Files/Pdf/VATP013%20-%20Disbursements%20and%20Reimbursements.pdf" target="_blank" rel="noopener">
              Federal Tax Authority&apos;s clarification VATP013
            </a>{" "}
            lists the tests. Passing on a cost without VAT requires, among other things, that the customer received the
            service, got the supplier&apos;s invoice in their own name, and is charged the exact amount with nothing added.
            If you fail one of these, the amount normally follows the VAT treatment of the rental.
          </p>
        </GuideSection>

        <GuideSection title="Can the customer claim the VAT back?">
          <p>
            Corporate customers often ask this. Under Article 53 of the regulation, a business cannot recover the VAT
            on a car that it buys, rents or leases if the car is available for anyone&apos;s personal use. &quot;Car&quot;
            here means a road vehicle for up to 10 people, including the driver. Trucks, forklifts and similar vehicles are
            not included.
          </p>
          <p>
            So a company that leases a van for deliveries, kept at work, is in a different position from one that leases a
            sedan an employee takes home. That is the customer&apos;s decision and the customer&apos;s tax return. You help
            by stating the type of vehicle clearly on the invoice.
          </p>
          <p>
            For your own fleet, the same article says that a vehicle used in a vehicle rental business and rented to
            customers is not treated as available for private use.
          </p>
        </GuideSection>

        <GuideSection title="When the invoice was wrong">
          <p>
            Do not delete it and do not reuse the number. Issue a tax credit note. It must show the words &quot;Tax Credit
            Note&quot;, both parties, the date, the original value, the correct value, the difference and its VAT, a short
            reason, and enough detail to find the original invoice. In rentals the usual reasons are an early return, a
            wrong rate, or a toll charged to the wrong customer.
          </p>
        </GuideSection>

        <GuideSection title="Electronic invoicing has started">
          <p>
            From January 1, 2027, businesses with annual revenue of AED 50 million or more{" "}
            <a className={GUIDE_LINK} href="https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/" target="_blank" rel="noopener">
              must use the UAE electronic invoicing system
            </a>
            .{" "}
            <a className={GUIDE_LINK} href="https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf" target="_blank" rel="noopener">
              Smaller businesses follow on July 1, 2027
            </a>
            . Electronic invoices have their own format, and the simplified
            invoice rules above do not apply to them. Good data now makes that step easier: correct customer names,
            addresses and TRNs. Read{" "}
            <Link className={GUIDE_LINK} href="/resources/uae-e-invoicing-car-rental-companies">
              what e-invoicing changes for rental companies
            </Link>
            .
          </p>
        </GuideSection>

        <GuideSection title="A five-minute check of your own invoices">
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Take five invoices from last month: a short rental, a monthly one, a lease, one with tolls and one with a fine.</li>
            <li>Check each against the list at the top of this page.</li>
            <li>Compare the invoice date with the date of supply. Is it within 14 days?</li>
            <li>Look at toll and fine lines. Are the cost and your fee on separate lines?</li>
            <li>Check the TRN of each corporate customer.</li>
          </ol>
        </GuideSection>

        <GuideSection title="How FleetArabia does it">
          <p>
            In FleetArabia, invoices are raised from the rental agreement or the lease, with UAE VAT on every line. The VAT
            treatment is set up once for each type of charge, so a toll and a handling fee can be treated differently on the
            same invoice. Credit notes, the trial balance and the VAT return are in the same system. See{" "}
            <Link className={GUIDE_LINK} href="/solutions/billing-finance">billing and finance in FleetArabia</Link>, or
            read how to{" "}
            <Link className={GUIDE_LINK} href="/resources/recover-salik-tolls-from-rental-customers">
              recover Salik tolls from customers
            </Link>
            .
          </p>
        </GuideSection>

        <p className="border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">
          Published December 16, 2026, from the official texts available on that date. Rules can change. This is general
          information, not tax advice: confirm your own case with a tax adviser.
        </p>
      </GuidePage>
    </>
  );
}
