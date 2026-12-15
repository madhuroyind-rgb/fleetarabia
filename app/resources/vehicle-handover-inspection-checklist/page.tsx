import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GuidePage, { GUIDE_LINK, GuideSection, GuideTable } from "@/components/GuidePage";
import { articleJsonLd, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

// Article 2 of docs/seo/content-plan.md. Product claims: D5 and D6 only.
const PATH = "/resources/vehicle-handover-inspection-checklist";
const TITLE = "Vehicle Handover Checklist for Car Rental | FleetArabia";
const HEADLINE = "Vehicle handover and return inspection checklist";
const DESCRIPTION =
  "A free handover and return checklist for car rental companies: what to check, which photos to take, and how to record damage so a charge can be explained.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function HandoverChecklistPage() {
  return (
    <>
      <JsonLd data={articleJsonLd(PATH, HEADLINE, DESCRIPTION, "2026-12-16")} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <GuidePage
        eyebrow="Checklist"
        title={HEADLINE}
        intro="The same short check when a car goes out and when it comes back. Copy it, print it, and use it at every branch."
      >
        <p>
          A good handover inspection answers one question: what did this car look like when the customer took it? Record
          the time, odometer, fuel level, existing damage and photos, and have both sides sign. Do exactly the same at
          return. If the two records do not match, you can see what changed and when.
        </p>
        <p>
          Most damage disputes are not about the damage. They are about a missing record. The checklist below takes a
          few minutes per car and gives you that record.
        </p>

        <GuideSection title="The checklist">
          <GuideTable
            caption="Before the customer arrives"
            head={["Check", "What to look for"]}
            rows={[
              ["Documents", "Registration card and insurance are valid for the whole rental, not only today"],
              ["Cleanliness", "Inside and outside clean. Dirt hides scratches"],
              ["Warning lights", "None on the dashboard after the engine starts"],
              ["Tires", "Pressure, tread, and no cuts in the side walls. Spare tire and tools in place"],
              ["Service", "The next service is not due during the rental"],
              ["Toll tag", "Salik tag is fitted and belongs to this plate"],
            ]}
          />
          <GuideTable
            caption="With the customer, out and again at return"
            head={["Record", "At handover", "At return"]}
            rows={[
              ["Date and time", "Actual time the keys are given", "Actual time the keys come back"],
              ["Odometer", "Reading and photo", "Reading and photo, then kilometers driven"],
              ["Fuel level", "Gauge and photo", "Gauge and photo, then the difference"],
              ["Outside", "All four sides, roof, glass and wheels", "Same order, compared with the first record"],
              ["Inside", "Seats, dashboard, screen, smell of smoke", "Same points, plus items left behind"],
              ["Damage", "Every existing mark on a vehicle diagram", "New marks only, each with a remark"],
              ["Equipment", "Keys, charger, child seat, warning triangle", "Each item counted back"],
              ["Signatures", "Customer and staff member", "Customer and staff member"],
            ]}
          />
        </GuideSection>

        <GuideSection title="The photos to take every time">
          <p>Use the same order for each car, so nobody forgets a side and two sets are easy to compare:</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Front, with the plate readable.</li>
            <li>Front left and front right corners.</li>
            <li>Both sides, standing far enough back to see the whole car.</li>
            <li>Rear, with the plate readable.</li>
            <li>Each wheel, close enough to see the rim.</li>
            <li>Windshield, from the outside.</li>
            <li>Dashboard with the engine on: odometer, fuel level and warning lights.</li>
            <li>Every existing mark, once from close up and once from a step back, so it is clear where it is.</li>
          </ol>
          <p>
            Take them in good light. An underground car park at night is the most common reason a photo turns out to be
            useless six weeks later.
          </p>
        </GuideSection>

        <GuideSection title="How to describe damage">
          <p>
            &quot;Scratch on door&quot; will not help you later. Write the panel, the type and the size: &quot;Rear left
            door, scratch through the paint, about 12 cm, below the handle.&quot; Anyone reading it can then tell an old
            mark from a new one without having seen the car.
          </p>
        </GuideSection>

        <GuideSection title="Agree what normal wear is">
          <p>
            Every car collects small marks. Decide in advance what you accept as normal wear and what you charge, write
            it down, and show it to the customer at handover. For example, you may accept light marks around a door
            handle and charge for anything through the paint. What matters is that every branch uses the same rule.
          </p>
        </GuideSection>

        <GuideSection title="When the customer is not there at return">
          <p>
            Key drops and hotel collections are where records go missing. Inspect the car at the moment you take it back,
            before moving it, and take the full photo set on the spot. Tell the customer the same day if you find
            something new. A message with photos one hour after collection is easy to accept. The same message three weeks
            later is not.
          </p>
        </GuideSection>

        <GuideSection title="Five mistakes that lose the argument">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>The inspection was done, but nobody signed it.</li>
            <li>The time on the form is the booked time, not the real one.</li>
            <li>Old damage was not recorded at handover, so it looks new at return.</li>
            <li>The photos are on a staff member&apos;s phone, and that person has left.</li>
            <li>A replacement car went out without its own inspection.</li>
          </ul>
        </GuideSection>

        <GuideSection title="Keep the record where you can find it">
          <p>
            An inspection is only useful if you can open it when the question comes. Store the form and the photos with
            the rental agreement, not in a folder sorted by month. The actual handover times will also help you with{" "}
            <Link className={GUIDE_LINK} href="/resources/recover-salik-tolls-from-rental-customers">
              charging Salik tolls to the right customer
            </Link>
            .
          </p>
        </GuideSection>

        <GuideSection title="How FleetArabia does it">
          <p>
            In FleetArabia the inspection is part of the agreement. Staff do it at the counter, or the driver completes it
            on a phone through a link. It holds the odometer, fuel level, photos, signature and the damage marked on a
            vehicle diagram, and produces a PDF report. Damage is marked by people. If new damage needs a claim, it
            continues as an accident case. See{" "}
            <Link className={GUIDE_LINK} href="/solutions/vehicle-inspection">vehicle inspection in FleetArabia</Link>.
          </p>
        </GuideSection>

        <p className="border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">Published December 16, 2026.</p>
      </GuidePage>
    </>
  );
}
