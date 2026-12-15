import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GuidePage, { GUIDE_LINK, GuideSection, GuideTable } from "@/components/GuidePage";
import { articleJsonLd, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

// Article 1 of docs/seo/content-plan.md. Product claims: D8 and D15 only.
// UAE facts checked 2026-12-16 against the pages linked in the text.
const PATH = "/resources/recover-salik-tolls-from-rental-customers";
const TITLE = "Salik on Rental Cars: How to Recover Tolls | FleetArabia";
const HEADLINE = "How to recover Salik tolls from rental customers";
const DESCRIPTION =
  "A step-by-step process for UAE rental companies: match each Salik crossing to the right agreement, handle the 5% VAT, and bill before the deposit goes back.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function RecoverSalikPage() {
  return (
    <>
      <JsonLd data={articleJsonLd(PATH, HEADLINE, DESCRIPTION, "2026-12-16")} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <GuidePage
        eyebrow="Guide"
        title={HEADLINE}
        intro="Match every crossing to the customer who had the car, bill it before the deposit goes back, and stop paying for other people's tolls."
      >
        <p>
          To recover Salik tolls, take the crossing list from your Salik account, compare the date and time of each
          crossing with the hire period of the vehicle, and charge it to the agreement that was open at that moment.
          The idea is simple. The money is lost in the details: cars swapped halfway through a rental, crossings on
          the return day, and tolls that show up after the deposit has been refunded.
        </p>
        <p>This guide goes through the process in order, with an example you can check your own method against.</p>

        <GuideSection title="What a crossing costs you in 2026">
          <p>
            Salik charges by time of day. On the standard timetable a crossing is AED 6 in peak hours (Monday to
            Saturday, 6 to 10 a.m. and 4 to 8 p.m.), AED 4 at other paid times and on Sundays, and free from 1 to
            6 a.m. Timings change in Ramadan and on special days, so check the{" "}
            <a className={GUIDE_LINK} href="https://www.dubai.ae/living/driving-transportation/road-toll-in-dubai-salik" target="_blank" rel="noopener">
              Dubai government page on Salik
            </a>{" "}
            for the current ones.
          </p>
          <p>
            Since June 1, 2026,{" "}
            <a className={GUIDE_LINK} href="https://www.zawya.com/en/press-release/companies-news/salik-to-apply-vat-on-toll-tariffs-starting-1-june-2026-337664" target="_blank" rel="noopener">
              Salik adds 5% VAT to toll charges and tag activation fees
            </a>
            . An AED 6 crossing now costs AED 6.30, and an AED 4 crossing costs AED 4.20. If your rental terms or price
            list still show the old amounts, update them, and settle how you handle the VAT (step 6).
          </p>
        </GuideSection>

        <GuideSection title="Step 1: Say it in the rental agreement">
          <p>The customer should know before driving away. Put these points in the agreement, in plain words:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Tolls during the hire period are charged to the customer.</li>
            <li>The amount charged per crossing, and whether VAT is included.</li>
            <li>Any handling fee, shown apart from the toll itself.</li>
            <li>That tolls can be billed after the car is returned, and for how long.</li>
          </ul>
        </GuideSection>

        <GuideSection title="Step 2: Record the exact time out and time in">
          <p>
            Matching is only as good as your handover times. A date is not enough. If a car comes back at 11 a.m. and
            goes out again at 2 p.m., only the clock tells you which customer crossed the gate that day. Record the
            actual time at handover and at return, not the time that was booked.
          </p>
        </GuideSection>

        <GuideSection title="Step 3: Match each crossing to one agreement">
          <p>
            Take the crossings from your Salik account every week at least. For each one, find the vehicle by its plate
            or tag, then find the agreement that was open at that minute. Here is how it works for one car:
          </p>
          <GuideTable
            caption="Example: one car, two customers (sample data)"
            head={["Crossing", "What the car was doing", "Charge to"]}
            rows={[
              ["Nov 12, 8:40 a.m.", "On agreement 2101 (Nov 10, 9 a.m. to Nov 13, 6 p.m.)", "Agreement 2101"],
              ["Nov 13, 5:20 p.m.", "Still on agreement 2101, on the way back to the branch", "Agreement 2101"],
              ["Nov 13, 7:05 p.m.", "Returned, no agreement open. Staff moved the car", "Company cost, or the staff member responsible"],
              ["Nov 14, 10:12 a.m.", "On agreement 2108 (from Nov 14, 10 a.m.)", "Agreement 2108"],
            ]}
          />
          <p>If you match by date only, the crossing at 7:05 p.m. would go to the first customer, who would be right to refuse it.</p>
        </GuideSection>

        <GuideSection title="Step 4: Deal with the difficult ones">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Replacement vehicle.</strong> The customer had two cars on one agreement. Match each car only for the
              hours the customer had it.
            </li>
            <li>
              <strong>Late return.</strong> The customer is responsible until the actual return time, not the booked one.
            </li>
            <li>
              <strong>Tag moved to another car.</strong> Keep a dated record of which tag was on which plate.
            </li>
            <li>
              <strong>No agreement at that time.</strong> Keep these on a list and review it every week. Deliveries, workshop
              runs and staff use will explain most of them. The rest may be a missing agreement.
            </li>
          </ul>
        </GuideSection>

        <GuideSection title="Step 5: Bill before the deposit goes back">
          <p>
            Dubai rules give you a limit here. Rental companies must{" "}
            <a className={GUIDE_LINK} href="https://khaleejtimes.com/uae/renting-a-car-in-dubai-new-circular-spells-out-payment-rules-banned-practices" target="_blank" rel="noopener">
              release the security deposit within 30 days of the car&apos;s return
            </a>
            . Once it is released, a toll of a few dirhams is rarely worth chasing. So give yourself a fixed routine:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>On the return day, bill the crossings you already have.</li>
            <li>About two weeks later, check again for late ones.</li>
            <li>Release the deposit only after that second check, and always within the 30 days.</li>
            <li>For monthly and corporate customers, add tolls to the monthly invoice with the list attached.</li>
          </ul>
        </GuideSection>

        <GuideSection title="Step 6: Decide how to treat the VAT">
          <p>
            Now that Salik charges VAT, agree one treatment with your tax adviser and use it on every invoice. The
            question is whether you are passing on a cost that belongs to the customer, or recovering your own cost as
            part of the rental. The Federal Tax Authority explains the difference in its{" "}
            <a className={GUIDE_LINK} href="https://tax.gov.ae/DataFolder/Files/Pdf/VATP013%20-%20Disbursements%20and%20Reimbursements.pdf" target="_blank" rel="noopener">
              clarification on disbursements and reimbursements (VATP013)
            </a>
            . The answer depends on your contract and on whose name the toll account is in, so this guide does not
            choose for you.
          </p>
        </GuideSection>

        <GuideSection title="Step 7: Give the customer the proof">
          <p>
            Most toll disputes end when the customer sees the list. Send the date, time, gate, plate and amount of every
            crossing with the invoice. &quot;Salik charges: AED 88.20&quot; starts an argument. Fourteen lines with times
            usually do not.
          </p>
        </GuideSection>

        <GuideSection title="One number to watch every month">
          <p>
            Compare two totals: what Salik charged your account, and what you billed to customers. The gap is your own
            use plus what you failed to recover. If it grows, look at the unmatched list first.
          </p>
        </GuideSection>

        <GuideSection title="How FleetArabia does it">
          <p>
            FleetArabia imports your Salik toll file and matches each crossing to the agreement that had the vehicle at
            that time, then invoices it with UAE VAT. Crossings without an agreement wait in an exception list for a
            person to check. See{" "}
            <Link className={GUIDE_LINK} href="/integrations#salik">how the Salik import works</Link>, or read about{" "}
            <Link className={GUIDE_LINK} href="/solutions/car-rental-software">our car rental software</Link>.
          </p>
          <p>
            Next: the{" "}
            <Link className={GUIDE_LINK} href="/resources/vehicle-handover-inspection-checklist">
              vehicle handover and return checklist
            </Link>
            , where those exact times are recorded, and the guide to{" "}
            <Link className={GUIDE_LINK} href="/resources/traffic-fines-on-rental-cars-uae">traffic fines on rental cars</Link>.
          </p>
        </GuideSection>

        <p className="border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">
          Published December 16, 2026. Toll and VAT rules were checked on that date and can change. This is general
          information, not tax or legal advice.
        </p>
      </GuidePage>
    </>
  );
}
