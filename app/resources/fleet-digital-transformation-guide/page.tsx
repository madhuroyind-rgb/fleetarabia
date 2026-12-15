import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GuidePage, { GUIDE_LINK, GuideSection, GuideTable } from "@/components/GuidePage";
import { articleJsonLd, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

// Product claims: only those in docs/seo/product-fact-validation.md section D.
// The figures in the utilization example are invented, and the page says so.
const PATH = "/resources/fleet-digital-transformation-guide";
const TITLE = "Moving a Fleet Business Off Spreadsheets | FleetArabia";
const HEADLINE = "How to move a rental or fleet business off spreadsheets";
const DESCRIPTION =
  "Which spreadsheet to replace first, how to clean your vehicle and customer data, how to run the first month, and five numbers that show it worked.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function MovingOffSpreadsheetsPage() {
  return (
    <>
      <JsonLd data={articleJsonLd(PATH, HEADLINE, DESCRIPTION, "2026-07-09", "2026-12-16")} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <GuidePage
        eyebrow="Guide"
        title={HEADLINE}
        intro="Where to start, what to clean first, and how to get through the first month without losing a booking or an invoice."
      >
        <p>
          People call this digital transformation. For a rental, leasing or workshop business it means something simple:
          the counter, the workshop and the accounts all work from the same record. Start with the spreadsheet that costs
          you the most money, clean its data, move that one area, and only then move the next.
        </p>

        <GuideSection title="Six signs that the spreadsheets have had their day">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>You phone a branch to find out whether a car is free.</li>
            <li>Two people have two versions of the same file, and both are called &quot;final&quot;.</li>
            <li>The company pays tolls and fines because nobody found the customer in time.</li>
            <li>An extended rental is still on the old rate, or was never invoiced at all.</li>
            <li>Month-end takes a week, and most of that week goes into comparing lists.</li>
            <li>One person understands the main file. When they are on leave, work waits.</li>
          </ul>
          <p>If three of these are true, the spreadsheet is no longer the cheap option.</p>
        </GuideSection>

        <GuideSection title="Step 1: List your files and what each one costs you">
          <p>
            Ask every team to send the files they really use, including the ones nobody talks about. Then put them in
            one table:
          </p>
          <GuideTable
            caption="Example: the files in a rental company"
            head={["File", "Who uses it", "What goes wrong"]}
            rows={[
              ["Booking sheet", "Counter", "Two customers promised the same car"],
              ["Vehicle list", "Operations", "Expired registration found at the handover"],
              ["Toll and fine list", "Back office", "Charged after the deposit was returned, or never"],
              ["Workshop log", "Workshop", "Nobody knows when the car comes back"],
              ["Lease billing sheet", "Accounts", "A renewed lease missing from the monthly run"],
            ]}
          />
          <p>
            Write a rough cost next to each one: money not charged, hours spent, or cars standing still. You do not need
            an exact figure. You need to know which line is the biggest.
          </p>
        </GuideSection>

        <GuideSection title="Step 2: Choose one area to start">
          <p>
            It is hard to change the counter, the workshop and the accounts in the same month. Pick one area. These
            three rules help:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Start where the money leaks.</strong> In a rental company that is often contracts and billing,
              because every other charge hangs on the contract.
            </li>
            <li>
              <strong>Start where the manager wants it.</strong> A branch manager who asks for the change will carry it
              through a difficult week.
            </li>
            <li>
              <strong>Do not start with reports.</strong> A dashboard can only show what people have entered. Reports come
              after the daily work has moved.
            </li>
          </ul>
        </GuideSection>

        <GuideSection title="Step 3: Clean the data before you move it">
          <p>
            A new system with old mistakes in it gives you the same arguments on a better screen. Clean three lists first:
          </p>
          <GuideTable
            caption="What to check in each list"
            head={["List", "Fix before the move", "Leave behind"]}
            rows={[
              ["Vehicles", "Plate, chassis number, branch, registration and insurance expiry", "Cars you have sold or given back"],
              ["Customers", "Legal name, tax number, email, one record for each customer", "Duplicates, and names with no contact details"],
              ["Open contracts", "Vehicle, start date, rate, deposit held, expected return", "Closed contracts. Keep the old file for reference"],
            ]}
          />
          <p>
            Give each list to one person, with a date. Then check a sample by hand: take ten cars from the list, walk to
            the yard, and see whether the list is right.
          </p>
        </GuideSection>

        <GuideSection title="Step 4: Agree on the rules">
          <p>
            A spreadsheet lets everyone work in their own way. A system asks you to decide. Settle these questions before
            the setup starts:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Who may give a discount, and from what amount must somebody approve it?</li>
            <li>When does an extra hour become an extra day?</li>
            <li>What handling fee do you charge for a toll or a fine?</li>
            <li>Who may release a deposit, and what must be checked first?</li>
            <li>Who may change a vehicle from &quot;in the workshop&quot; to &quot;available&quot;?</li>
          </ul>
        </GuideSection>

        <GuideSection title="Step 5: Plan the first month">
          <GuideTable
            caption="A simple plan around the start date"
            head={["When", "What to do"]}
            rows={[
              ["Two weeks before", "Train each person on their own daily tasks, with your own cars and customers"],
              ["One week before", "Load the clean lists. Ask each branch to check its own vehicles and open contracts"],
              ["Start day", "Begin on a quiet weekday, not on a weekend or the last day of the month"],
              ["First week", "Enter every new contract in the new system only. Meet for ten minutes a day to list problems"],
              ["Second week", "Make the old files read-only, so nobody goes back to them"],
              ["First month-end", "Compare the totals with the old method once. Explain each difference, then stop the old method"],
            ]}
          />
          <p>
            Expect the first two weeks to be slower. Say so to your team in advance, and plan one more person at the
            busiest counter.
          </p>
        </GuideSection>

        <GuideSection title="Step 6: Measure five numbers">
          <p>Write these down before you start. Without the old figure you cannot show that anything improved.</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>
              <strong>Utilization:</strong> vehicles on hire divided by vehicles in the fleet. With 60 cars on hire out of
              80, that is 75%.
            </li>
            <li><strong>Days to close the month,</strong> from the last day of the month to the final figures.</li>
            <li><strong>Tolls and fines not charged</strong> to a customer, in AED.</li>
            <li><strong>Days from return to final invoice.</strong></li>
            <li><strong>Credit notes caused by your own mistakes,</strong> per month.</li>
          </ol>
          <p>Check them after one month and again after three. Share the result with the people who did the work.</p>
        </GuideSection>

        <GuideSection title="Mistakes to avoid">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Keeping the old spreadsheet going &quot;for safety&quot;. Soon you have two truths.</li>
            <li>Training everyone on everything. People remember the few screens that they use.</li>
            <li>Moving ten years of history. Move what is open, and keep the rest where you can read it.</li>
            <li>Leaving accounts out until the end. They find problems that nobody else sees.</li>
          </ul>
        </GuideSection>

        <GuideSection title="How FleetArabia fits">
          <p>
            FleetArabia is a cloud ERP for rental, leasing, transport and workshop businesses in the UAE. Vehicles,
            contracts, tolls, fines, job cards, invoices and the ledger are in one system, and you can start with one
            area and add others later. See{" "}
            <Link className={GUIDE_LINK} href="/deployment">how hosting and go-live work</Link>, look at{" "}
            <Link className={GUIDE_LINK} href="/solutions/car-rental-software">car rental in FleetArabia</Link>, or use our{" "}
            <Link className={GUIDE_LINK} href="/resources/erp-integration-checklist">checklist for choosing an ERP</Link>{" "}
            to compare suppliers.
          </p>
        </GuideSection>

        <p className="border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">
          First published July 9, 2026. Rewritten December 16, 2026. The examples use invented figures.
        </p>
      </GuidePage>
    </>
  );
}
