import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { Clock, Code2, FileText, Handshake, Headset, Mail, MapPin, Settings2, Smartphone, UserCheck } from "lucide-react";

// Owner, 2026-12-30: "add career page". No open positions, benefits, salaries or team size were given,
// so none are claimed. When there is a real opening, add it here with its place and closing date
// (and JobPosting structured data, which Google accepts only for real, open jobs).
const APPLY = `mailto:sales@fleetarabia.com?subject=${encodeURIComponent("Careers: job application")}`;

export const metadata: Metadata = {
  title: "Careers at FleetArabia | Work on Mobility & Cloud ERP",
  description:
    "Work with FleetArabia on software for rental, leasing, transport and workshop businesses. See the kinds of work we do, where we are, and how to send your CV.",
  alternates: { canonical: "/careers" },
  openGraph: pageOpenGraph("/careers"),
};

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/careers")} />
      <EnterprisePage
        eyebrow="Careers"
        title="Build the software that mobility businesses run on"
        description="FleetArabia makes one system for car rental, leasing, transport and workshops, with a complete cloud ERP behind it. If you like software that people use all day at a counter, in a workshop or on the road, we would like to hear from you."
        primaryCta={{ label: "Send Your CV", href: APPLY }}
        secondaryCta={{ label: "About FleetArabia", href: "/company" }}
        proofPoints={["Software Company", "UAE & India", "Apply by Email"]}
        visual={{
          kind: "facts",
          caption: "Working with us at a glance",
          facts: [
            { label: "What we make", detail: "A mobility platform and cloud ERP", icon: Code2 },
            { label: "Where we are", detail: "Sharjah, UAE · Pune and Patna, India", icon: MapPin },
            { label: "Open positions", detail: "None listed today. CVs are welcome", icon: Clock },
            { label: "How to apply", detail: "Email sales@fleetarabia.com", icon: Mail },
          ],
        }}
        sections={[
          {
            eyebrow: "Kinds of Work",
            title: "The work behind FleetArabia",
            text: "These are the areas we work in. They are not a list of open positions.",
            items: [
              { icon: Code2, title: "Software development", text: "The ERP itself: rental, leasing, workshop, billing, finance and HR, on one set of records." },
              { icon: Smartphone, title: "Mobile and web applications", text: "The Android app for drivers and field staff, the customer portal and online booking." },
              { icon: Settings2, title: "Implementation", text: "Setting up companies, branches, rates and approvals, and moving a business's data in." },
              { icon: Headset, title: "Training and support", text: "Helping counter, workshop and accounts teams learn their tasks, and answering them after go-live." },
              { icon: UserCheck, title: "Business and process knowledge", text: "People who have worked in rental, leasing, a workshop or accounts, and know how the day really goes." },
              { icon: Handshake, title: "Sales", text: "Understanding how a fleet business works today, and showing it the modules that fit." },
            ],
          },
          {
            eyebrow: "What We Look For",
            look: "split",
            title: "What matters to us",
            items: [
              { title: "You care about the person using it", text: "A counter agent with a customer waiting, or a technician with oil on their hands, has no time for a confusing screen." },
              { title: "You are honest about what is ready", text: "We say what the product does today and what it does not do yet. We expect the same from each other." },
              { title: "You finish things", text: "A small feature that works from start to end is worth more than a large one that almost works." },
            ],
          },
          {
            eyebrow: "How to Apply",
            title: "Three steps, by email",
            items: [
              { icon: Mail, title: "1. Write to us", text: "Send your CV to sales@fleetarabia.com with \"Careers\" in the subject.", href: APPLY, linkLabel: "Send Your CV" },
              { icon: FileText, title: "2. Tell us what you do", text: "The kind of work you want, the city you are in, and one thing you built, ran or fixed that you are proud of." },
              { icon: UserCheck, title: "3. We read it", text: "If your experience fits work we have, we contact you to arrange a conversation." },
            ],
          },
          {
            eyebrow: "Questions",
            look: "faq",
            title: "Careers: common questions",
            items: [
              { title: "Do you have open positions now?", text: "We have none listed today. When we do, they will be on this page. You can send your CV at any time." },
              { title: "Where would I work?", text: "Our offices are in Sharjah, UAE, and in Pune and Patna, India. The place of work depends on the role." },
              { title: "What happens to my CV?", text: "We use it only to consider you for work with us. Write to us if you want it deleted." },
              { title: "Do you charge applicants?", text: "No. We never ask for money for an application, an interview or a job. If somebody does so in our name, it is not us." },
            ],
          },
        ]}
        finalCtaTitle="Want to see what we build?"
        finalCtaText="Look at the modules, or book a demo if you run a rental, leasing, transport or workshop business."
      />
    </>
  );
}
