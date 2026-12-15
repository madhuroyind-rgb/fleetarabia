import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GuidePage, { GUIDE_LINK, GuideSection, GuideTable } from "@/components/GuidePage";
import { articleJsonLd, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

// Was "ERP Integration Checklist", which contradicted the positioning that FleetArabia is the ERP
// (docs/seo/content-plan.md). The URL is kept so that existing links keep working.
// Product claims: only those in docs/seo/product-fact-validation.md section D. Electronic
// invoicing and backups are questions for the reader to ask, never claims about the product.
const PATH = "/resources/erp-integration-checklist";
const TITLE = "ERP Checklist for Car Rental and Fleet Firms | FleetArabia";
const HEADLINE = "How to choose an ERP for a car rental or fleet business";
const DESCRIPTION =
  "The questions to ask an ERP supplier for a UAE rental, leasing or fleet business, seven cases to test in the demo, and what to agree before you sign.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function ErpSelectionChecklistPage() {
  return (
    <>
      <JsonLd data={articleJsonLd(PATH, HEADLINE, DESCRIPTION, "2026-07-09", "2026-12-16")} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <GuidePage
        eyebrow="Checklist"
        title={HEADLINE}
        intro="Use it with every supplier on your list, including us. The same questions and the same test cases make the answers easy to compare."
      >
        <p>
          The best test of an ERP is your own work. Give each supplier the same real cases, watch them do the whole case
          on the screen, and write down every step that needs a spreadsheet. A general ERP can do accounts well and still
          not know what a replacement vehicle or a Salik crossing is.
        </p>

        <GuideSection title="1. Write down what you need before you see a demo">
          <p>One page is enough. Include:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>What you do: daily rental, monthly rental, leasing, chauffeur, limousine, your own workshop.</li>
            <li>How many vehicles, branches, companies and users you have now, and expect in three years.</li>
            <li>The three problems that cost you the most today.</li>
            <li>What must stay as it is, and what you are happy to change.</li>
          </ul>
          <p>
            If you are still on spreadsheets, our guide to{" "}
            <Link className={GUIDE_LINK} href="/resources/fleet-digital-transformation-guide">moving off them</Link> helps
            you find those three problems.
          </p>
        </GuideSection>

        <GuideSection title="2. Questions about the daily work">
          <GuideTable
            caption="Operations"
            head={["Ask", "A good answer shows you"]}
            rows={[
              ["Changing the car during a rental", "One agreement with two vehicles and the time of the change"],
              ["Charging a toll or a fine", "A match by date and time, and a list of what did not match"],
              ["Extending a rental", "The new rate and the next invoice, without a new agreement"],
              ["Recording damage", "Photos and marks at handover and at return, on the same agreement"],
              ["Car back from the workshop", "A status that changes when the job is closed, not by phone"],
              ["Billing leases each month", "One run for all leases, and a list of the ones left out"],
            ]}
          />
        </GuideSection>

        <GuideSection title="3. Questions about accounts and UAE tax">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Is the ledger inside the system, or is there an export to another program?</li>
            <li>Can each type of charge have its own VAT treatment on the same invoice?</li>
            <li>Does the tax invoice show everything the UAE rules ask for?</li>
            <li>Is there a VAT return report, and can I open a total and see the invoices behind it?</li>
            <li>How do I correct a wrong invoice? The answer should be a credit note, never a deleted number.</li>
            <li>What is your plan for UAE electronic invoicing, and by which date?</li>
          </ul>
          <p>
            Our guide to{" "}
            <Link className={GUIDE_LINK} href="/resources/uae-vat-car-rental-lease-invoices">VAT on rental and lease invoices</Link>{" "}
            lists what the invoice must show, with links to the official texts.
          </p>
        </GuideSection>

        <GuideSection title="4. Questions about access and control">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Can a user see only their own branch or company?</li>
            <li>Is there a second step at sign-in?</li>
            <li>Who can give a discount, cancel an invoice or change a rate, and is there an approval?</li>
            <li>Can I see who changed a record, and when?</li>
            <li>What happens to a user&apos;s access on the day they leave?</li>
          </ul>
        </GuideSection>

        <GuideSection title="5. Seven cases to test in the demo">
          <p>
            Do not accept a prepared tour. Send these cases two days before, with your own rates, and ask to see each one
            from start to finish:
          </p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>A three-day rental that comes back one day late with less fuel.</li>
            <li>A monthly rental that is extended twice and changes car once.</li>
            <li>Twenty toll crossings, two of them while the car was in your own yard.</li>
            <li>A traffic fine that arrives after the deposit was returned.</li>
            <li>A lease of five cars to one company, with one summary invoice each month.</li>
            <li>A repair that needs an approval before the work starts.</li>
            <li>A wrong invoice, corrected, with the VAT report before and after.</li>
          </ol>
          <p>
            For each case, count the screens, the times something was typed twice, and the times you heard &quot;we can
            build that&quot;. Ask for a date and a price for everything that has to be built.
          </p>
        </GuideSection>

        <GuideSection title="6. What to agree before you sign">
          <GuideTable
            caption="Commercial points"
            head={["Point", "What to ask for in writing"]}
            rows={[
              ["Price", "Subscription, setup, data migration, training and extra users, each on its own line"],
              ["Hosting", "Where your data is kept, who can see it, how it is backed up, and when a restore was last tested"],
              ["Support", "The hours, how to report a problem, and how fast you get an answer"],
              ["Changes", "What is included, and the price of a change that is not"],
              ["Leaving", "How you get all your data back, in which format, and how long you have to do it"],
              ["References", "A business like yours that you may call. If there is none yet, a longer test with your own data"],
            ]}
          />
        </GuideSection>

        <GuideSection title="7. Score every supplier in the same way">
          <p>
            Give each area a weight before the first demo, so that a nice screen does not change your mind later. A simple
            split: daily work 40, accounts and tax 25, access and control 15, support and contract 20. Let the people who
            will use the system give the score for daily work. They will see what a manager does not.
          </p>
        </GuideSection>

        <GuideSection title="Warning signs">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>The supplier answers &quot;yes&quot; to every question and shows nothing.</li>
            <li>Rental is a set of extra fields added to a sales order.</li>
            <li>Nobody asks about your data until after the contract is signed.</li>
            <li>What happens when you leave is not written anywhere.</li>
          </ul>
        </GuideSection>

        <GuideSection title="How FleetArabia fits">
          <p>
            FleetArabia is an ERP made for rental, leasing, transport and workshop businesses in the UAE. The ledger and
            the VAT return are in the same system as the contracts. Salik tolls and traffic fines are imported and matched
            to the agreement that had the vehicle. Access is by role, with multi-factor sign-in, approvals and an audit
            trail. See <Link className={GUIDE_LINK} href="/platform">what the ERP covers</Link> and{" "}
            <Link className={GUIDE_LINK} href="/deployment">how it is hosted</Link>, then{" "}
            <Link className={GUIDE_LINK} href="/contact#demo-form">book a demo</Link> and bring your seven cases.
          </p>
        </GuideSection>

        <p className="border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">
          First published July 9, 2026. Rewritten December 16, 2026. This is general information, not legal or tax advice.
        </p>
      </GuidePage>
    </>
  );
}
