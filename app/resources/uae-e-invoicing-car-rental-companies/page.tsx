import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GuidePage, { GUIDE_LINK, GuideSection, GuideTable } from "@/components/GuidePage";
import { articleJsonLd, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

// Every rule here was read on 2026-12-16 in the official texts of the Ministry of Finance:
// Ministerial Decision 243 of 2025 (scope, credit notes, notice to the provider) as amended by
// 197 of 2026 (14 BUSINESS days, tax groups) and 269 of 2026 (more exclusions; read 2026-12-30); 244 of 2025 (dates, consumers) as amended by 66 of
// 2026 (October 30); Cabinet Decision 173 of 2026 (penalties, replaces 106 of 2025); Electronic
// Invoicing Guidelines, October 2026 (6.2 scope, 10.2 buyer not ready, scenarios 4 and 5, 17.1.1
// advance payments); Mandatory Fields V1.1, October 28, 2026 (51 fields for a tax invoice).
// Product claim: FleetArabia builds and checks the e-invoice. It does NOT send it (fact document,
// section I). Never shorten the last section so that this is lost.
const PATH = "/resources/uae-e-invoicing-car-rental-companies";
const TITLE = "UAE E-Invoicing for Car Rental & Leasing Firms | FleetArabia";
const HEADLINE = "UAE e-invoicing for car rental and leasing companies: what changes in 2027";
const DESCRIPTION =
  "Which rental and lease invoices must be electronic from January 1 or July 1, 2027, the dates, the penalties, and how to prepare your customer records.";

const UPLOADS = "https://mof.gov.ae/wp-content/uploads";
const DECISION_243 = `${UPLOADS}/2026/12/Ministerial-Decision-No.-243-of-2025-and-its-amendments-%E2%80%93-Consolidated-version-En.pdf`;
const DECISION_269 = `${UPLOADS}/2026/12/Ministerial-Decision-No.-269-of-2026-amending-MD-No.-243-of-2025-En.pdf`;
const DECISION_244 = `${UPLOADS}/2025/10/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf`;
const DECISION_66 = `${UPLOADS}/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf`;
const DECISION_197 = `${UPLOADS}/2026/10/Ministerial-Decision-No.-197-of-2026-%E2%80%93-Amending-Certain-Provisions-of-Ministerial-Decision-No.-243-of-2025-on-the-Electronic-Invoicing-System_En.pdf`;
const PENALTIES = `${UPLOADS}/2026/10/Cabinet-Decision-No.-173-of-2026-On-the-Violations-and-Administrative-Penalties-Resulting-from-Violation-of-the-Legislation-Regulating-the-Electronic-Invoicing-System_En.pdf`;
const GUIDELINES = `${UPLOADS}/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf`;
const FIELDS = `${UPLOADS}/2026/10/UAE-Electronic-Invoice-Mandatory-Field-Requirements.pdf`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className={GUIDE_LINK} href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

export default function EInvoicingGuidePage() {
  return (
    <>
      <JsonLd data={articleJsonLd(PATH, HEADLINE, DESCRIPTION, "2026-12-16", "2026-12-30")} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <GuidePage
        eyebrow="Guide"
        title={HEADLINE}
        intro="The official rules, explained for companies that rent and lease cars."
      >
        <p>
          From January 1, 2027, a UAE company with revenue of AED 50 million or more must issue electronic invoices to its
          business customers. Smaller companies start on July 1, 2027. A rental to a private person, such as a tourist, is
          outside the system for now.
        </p>
        <p>
          So most rental companies will work in two ways at the same time: electronic invoices for companies, and normal
          invoices for private renters. This guide explains where the line is and what to prepare.
        </p>

        <GuideSection title="The dates">
          <GuideTable
            caption="When each group must be ready"
            head={["Your company", "Appoint a provider by", "Start by"]}
            rows={[
              ["Revenue of AED 50 million or more", "October 30, 2026", "January 1, 2027"],
              ["Revenue below AED 50 million", "March 31, 2027", "July 1, 2027"],
              ["Government entities", "March 31, 2027", "October 1, 2027"],
            ]}
          />
          <p>
            The dates are in <Source href={DECISION_244}>Ministerial Decision 244 of 2025</Source>. The first deadline to
            appoint a provider was moved to October 30 by <Source href={DECISION_66}>Decision 66 of 2026</Source>. Revenue
            means the gross income in the financial statements of your most recent accounting period.
          </p>
          <p>
            The rules apply to companies doing business in the UAE, also without VAT registration. Sales by an individual
            who is not registered, and not required to register, for VAT are excluded, under{" "}
            <Source href={DECISION_269}>Decision 269 of 2026</Source>. If your company is in the first group and has no
            provider yet, do that first: the deadline has passed.
          </p>
        </GuideSection>

        <GuideSection title="What an electronic invoice is">
          <p>
            It is not a PDF sent by email. It is a structured file, in a format called PINT AE, that software can read. Your
            system gives the invoice data to an Accredited Service Provider. Your provider checks it, passes it to your
            customer&apos;s provider, and reports the tax data to the Federal Tax Authority.
          </p>
          <p>
            You appoint one provider for both directions: the invoices you send, and the invoices you receive from car
            agencies, garages and insurers. The list of providers is on the{" "}
            <Source href="https://mof.gov.ae/einvoicing/">Ministry of Finance e-invoicing page</Source>.
          </p>
        </GuideSection>

        <GuideSection title="Which rental invoices are included?">
          <p>
            The question is who the customer is, not how long the rental lasts. The decision excludes business with &quot;a
            natural person not carrying on Business&quot;.
          </p>
          <GuideTable
            caption="Common cases in a rental company"
            head={["Customer", "Electronic invoice?", "Why"]}
            rows={[
              ["Tourist or resident, private rental", "No, for now", "Private persons are excluded until the Minister decides"],
              ["Company with a monthly rental or lease", "Yes", "Business to business"],
              ["Person renting for their own business", "Yes", "A person who carries on business is not a consumer"],
              ["Government department", "Yes", "Supplies to government are included"],
              ["Company in the same VAT group", "Not until 2029", "A 24-month grace period from January 1, 2027"],
            ]}
          />
          <p>
            A company that deals only with private persons is outside the system for now. One corporate contract is enough to
            bring you in.
          </p>
          <p>
            The customer may not be ready when you are. That does not change your duty. You issue the electronic invoice, and
            also give them a normal tax invoice, for example a PDF.
          </p>
        </GuideSection>

        <GuideSection title="How it changes daily work">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Time limit.</strong> The invoice must go through the system within 14 business days of the rental
              charge or the payment, whichever comes first. This is the new text in{" "}
              <Source href={DECISION_197}>Decision 197 of 2026</Source>. Companies registered for VAT must also keep the
              dates of the VAT law, so plan for the shorter limit of{" "}
              <Link className={GUIDE_LINK} href="/resources/uae-vat-car-rental-lease-invoices">14 calendar days</Link>.
            </li>
            <li>
              <strong>Corrections.</strong> You cannot edit an invoice after it is sent. An early return, a lower rate, a
              refund or a typing error needs an electronic credit note.
            </li>
            <li>
              <strong>Leases.</strong> Monthly lease invoices are a &quot;continuous supply&quot;. The file has a mark for
              this, and another for a summary invoice that covers several supplies.
            </li>
            <li>
              <strong>Payment in advance.</strong> If you already invoiced an advance payment, the final invoice shows only
              the rest and refers to the first invoice.
            </li>
            <li>
              <strong>Supplier invoices.</strong> They will reach you through the same system, so the accounts team needs a
              way to receive and check them.
            </li>
          </ul>
          <p>
            The details are in the Ministry&apos;s{" "}
            <Source href={GUIDELINES}>Electronic Invoicing Guidelines</Source>.
          </p>
        </GuideSection>

        <GuideSection title="The data you need, and what is often missing">
          <p>
            An electronic tax invoice has <Source href={FIELDS}>51 mandatory fields</Source>. Good software fills most of
            them. These depend on what your team typed at the counter:
          </p>
          <GuideTable
            caption="Check these in your customer list first"
            head={["Field", "Typical problem"]}
            rows={[
              ["Customer name", "A short name or a brand, not the name on the trade license"],
              ["TRN", "Missing, or 14 digits where there should be 15"],
              ["Address, city and emirate", "Only a P.O. box, or the word \"Dubai\" in the address line"],
              ["Payment due date", "Left empty because \"everybody knows\" it is 30 days"],
              ["Line description", "\"Rental\" with no car, period or agreement number"],
              ["VAT on each line", "One VAT amount at the bottom, for rental, toll and fine together"],
            ]}
          />
          <p>
            Your electronic address in the system is your Tax Identification Number: the first 10 digits of your TRN. Members
            of a tax group use their own number, not the number of the group&apos;s representative.
          </p>
        </GuideSection>

        <GuideSection title="The penalties">
          <GuideTable
            caption="Cabinet Decision 173 of 2026"
            head={["What went wrong", "Penalty"]}
            rows={[
              ["System not implemented, or no provider appointed", "AED 5,000, then AED 5,000 for each month or part of a month. Maximum AED 50,000 in 12 months"],
              ["Electronic invoice not issued", "AED 100 each, up to AED 5,000 a month"],
              ["Electronic credit note not issued", "AED 100 each, up to AED 5,000 a month"],
              ["Provider not told about changed tax details", "AED 250 a day, up to AED 5,000 a month"],
            ]}
          />
          <p>
            This <Source href={PENALTIES}>decision</Source> replaced the older one from 2025. The last line is easy to miss:
            when you change your company name or address with the tax authority, you have{" "}
            <Source href={DECISION_243}>five business days</Source> from the authority&apos;s
            confirmation to tell your provider in writing.
          </p>
        </GuideSection>

        <GuideSection title="A plan you can start this week">
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Check your revenue in the last financial statements. It decides your date.</li>
            <li>Mark every customer as a company or a private person. Ask at the counter from today.</li>
            <li>List the companies with no TRN or no full address, and write to them. Start with the biggest.</li>
            <li>Look at one lease invoice. Can a stranger see the car, the period and the VAT on each line?</li>
            <li>Ask your software supplier what it creates today, what it checks, and which provider it works with.</li>
            <li>Compare two or three Accredited Service Providers, and appoint one.</li>
            <li>Test with one friendly customer before your date: an invoice, then a credit note.</li>
          </ol>
        </GuideSection>

        <GuideSection title="What FleetArabia does today">
          <p>
            FleetArabia turns a posted invoice or credit note into a PINT AE file and checks it. Missing tax numbers,
            names and addresses are listed in plain words, so your team can correct them early. FleetArabia is not connected
            to an Accredited Service Provider today, so it does not transmit the file. That connection is planned together
            with each customer. See{" "}
            <Link className={GUIDE_LINK} href="/solutions/finance-accounting#e-invoicing">e-invoice preparation in FleetArabia</Link>.
          </p>
        </GuideSection>

        <p className="border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">
          Published December 16, 2026, updated December 30, 2026, from the official texts available on that date. Rules can change. This is general
          information, not tax advice: confirm your own case with a tax adviser.
        </p>
      </GuidePage>
    </>
  );
}
