import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GuidePage, { GUIDE_LINK, GuideSection, GuideTable } from "@/components/GuidePage";
import { articleJsonLd, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

// Article 3 of docs/seo/content-plan.md. Product claims: D9 only (import, allocate, verify,
// dispute, notify). No link to any police system is claimed.
// UAE facts checked 2026-12-16 against the pages linked in the text.
const PATH = "/resources/traffic-fines-on-rental-cars-uae";
const TITLE = "Traffic Fines on Rental Cars in the UAE: Who Pays? | FleetArabia";
const HEADLINE = "Traffic fines on rental cars in the UAE: who pays, and how to charge them";
const DESCRIPTION =
  "For UAE rental companies: how to find who was driving, charge the fine and your fee correctly, deal with black points, and handle a customer who objects.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function TrafficFinesPage() {
  return (
    <>
      <JsonLd data={articleJsonLd(PATH, HEADLINE, DESCRIPTION, "2026-12-16")} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <GuidePage
        eyebrow="Guide"
        title={HEADLINE}
        intro="The fine lands on your company's traffic file. This is how to get it to the person who was driving, with proof."
      >
        <p>
          The fine is recorded against the car, so the rental company sees it first. Under a normal rental agreement the
          customer who had the car at that time pays it. Your job is to show who that was. If you can show the agreement,
          the exact hours and the fine details, the charge is hard to refuse. If you cannot, the cost stays with you.
        </p>
        <p>This guide follows one fine from the day it appears to the day it is closed.</p>

        <GuideSection title="Three amounts that often get mixed up">
          <p>Keep these apart from the start, on paper and on the invoice:</p>
          <GuideTable
            caption="What you are really charging"
            head={["Amount", "What it is", "VAT"]}
            rows={[
              ["The fine", "Set by the traffic authority", "No VAT on the fine itself"],
              ["Your handling fee", "Your own service: finding the driver, paying, the paperwork", "5% VAT"],
              ["Other costs", "For example the days a car could not be rented because it was impounded", "Ask your tax adviser"],
            ]}
          />
          <p>
            Dubai Police said when VAT was introduced that{" "}
            <a className={GUIDE_LINK} href="https://www.khaleejtimes.com/uae/do-you-have-to-pay-5-vat-on-dubai-traffic-fines" target="_blank" rel="noopener">
              traffic and radar fines do not carry VAT
            </a>
            . Your fee is different, because it is a service you sell. If you add both into one line called &quot;traffic
            fine&quot;, the customer sees a number that does not match the official one, and the VAT is wrong as well.
          </p>
        </GuideSection>

        <GuideSection title="Step 1: Put it in the agreement">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>The customer pays every fine from the time of handover to the time of return.</li>
            <li>The handling fee per fine, as an amount, not &quot;charges may apply&quot;.</li>
            <li>Fines can arrive after the return, and will still be charged.</li>
            <li>Only the drivers named in the agreement may drive. Take a copy of each license.</li>
            <li>The customer accepts that black points belong to the person who was driving.</li>
          </ul>
        </GuideSection>

        <GuideSection title="Step 2: Check for fines on a fixed day">
          <p>
            A fine that you find after one week is easy to charge. The same fine after three months, when the deposit is
            gone and the customer has left the country, is usually lost. Check your traffic file at least once a week,
            and also when a car comes back and before you release a deposit. Dubai rental companies must return the
            deposit{" "}
            <a className={GUIDE_LINK} href="https://khaleejtimes.com/uae/renting-a-car-in-dubai-new-circular-spells-out-payment-rules-banned-practices" target="_blank" rel="noopener">
              within 30 days of the car&apos;s return
            </a>
            , so that last check matters.
          </p>
        </GuideSection>

        <GuideSection title="Step 3: Find the driver by the time of the offense">
          <p>
            Use the date and time of the offense, not the day the fine appeared. Then look for the agreement that was
            open at that minute. Watch out for these cases:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Same-day return and rental.</strong> Two customers had the car on one day. Only the handover times
              tell them apart.
            </li>
            <li>
              <strong>Replacement car.</strong> The fine is on the second car, but the agreement shows the first one.
            </li>
            <li>
              <strong>Delivery or collection.</strong> Your own driver had the car. This one is yours.
            </li>
            <li>
              <strong>Corporate lease.</strong> The company is your customer, but a person was driving. Send the fine to the
              company and ask it to name the driver.
            </li>
          </ul>
          <p>
            This works only if handover and return times are recorded properly. Our{" "}
            <Link className={GUIDE_LINK} href="/resources/vehicle-handover-inspection-checklist">handover checklist</Link>{" "}
            shows what to write down.
          </p>
        </GuideSection>

        <GuideSection title="Step 4: Tell the customer straight away">
          <p>Send one clear message as soon as the fine is matched. It needs six things:</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Agreement number and plate.</li>
            <li>Date, time and place of the offense.</li>
            <li>What the offense was, and the fine number.</li>
            <li>The amount of the fine.</li>
            <li>Your handling fee and its VAT, on separate lines.</li>
            <li>How to pay, and by when to object.</li>
          </ol>
          <p>Telling people early also helps safety: a customer on a monthly rental hears about the first speeding fine before there are five.</p>
        </GuideSection>

        <GuideSection title="Step 5: Deal with black points">
          <p>
            Some offenses carry black points, and those belong on a driver&apos;s license, not on a company. Dubai Police
            lists a black points transfer among its{" "}
            <a className={GUIDE_LINK} href="https://www.dubaipolice.gov.ae/app/services/fine-payment" target="_blank" rel="noopener">
              fine services
            </a>
            , which moves the points from the vehicle&apos;s record to the driver&apos;s record so that the fine can be
            paid. The Ministry of Interior describes a{" "}
            <a className={GUIDE_LINK} href="https://moi.gov.ae/en/e-services/Transfer.Fines.to.drivers.License" target="_blank" rel="noopener">
              transfer of fines to a driver&apos;s license
            </a>{" "}
            that is open to car rental offices. It asks for the list of violations and proof of who was using the vehicle
            at that time. The steps differ between emirates, so check with the authority that issued the fine.
          </p>
          <p>The proof it asks for is your signed agreement with the hours on it. Keep it where you can find it.</p>
        </GuideSection>

        <GuideSection title="Step 6: When the customer objects">
          <p>Treat an objection as a question to answer, not a fight. Sort it first:</p>
          <GuideTable
            caption="Common objections"
            head={["The customer says", "What to check", "What to do"]}
            rows={[
              ["\"I had already returned the car\"", "Actual return time against the offense time", "If the customer is right, remove the charge the same day"],
              ["\"Someone else was driving\"", "Drivers named in the agreement", "The customer still pays you. The points go to the person who drove"],
              ["\"I was not speeding\"", "Nothing you can decide", "Point the customer to the authority's objection service, and pause your reminder"],
              ["\"The fee is too high\"", "The fee in the signed agreement", "Show the clause. If it is not there, you will find it hard to charge"],
            ]}
          />
        </GuideSection>

        <GuideSection title="Keep a list of the ones you could not charge">
          <p>
            Every company has fines without a driver. Write down the reason for each: no agreement found, wrong time
            recorded, staff driving, or customer not reachable. After two or three months you will see which reason costs
            the most, and that is the one to fix. It is usually a missing handover time.
          </p>
        </GuideSection>

        <GuideSection title="How FleetArabia does it">
          <p>
            FleetArabia imports your traffic fines from a file or a data feed and finds the agreement that had the vehicle
            at the time of the offense. From there, staff allocate the fine, verify it, record a dispute if there is one,
            and notify the customer by email. See{" "}
            <Link className={GUIDE_LINK} href="/integrations#fines">how the fine import works</Link>, or read the guide
            on{" "}
            <Link className={GUIDE_LINK} href="/resources/recover-salik-tolls-from-rental-customers">
              recovering Salik tolls
            </Link>
            , which uses the same matching.
          </p>
        </GuideSection>

        <p className="border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">
          Published December 16, 2026. Rules and services were checked on that date and can change. This is general
          information, not legal or tax advice.
        </p>
      </GuidePage>
    </>
  );
}
