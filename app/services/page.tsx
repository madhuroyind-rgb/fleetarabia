import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { ClipboardList, Code2, Database, FileInput, GraduationCap, LifeBuoy, Network, Rocket, Settings2, Workflow } from "lucide-react";

// Owner, 2026-12-21: the services offered are implementation, data migration, training, support,
// and setting up the Salik and traffic fine files. Later the same day (About text, "show all three"):
// also custom web and mobile application development, business process automation and enterprise
// system integration. Process wording follows /deployment, which describes the same steps.
export const metadata: Metadata = {
  title: "Implementation, Custom Development & Support | FleetArabia",
  description:
    "FleetArabia services: implementation, data migration, training, Salik and fine files, support, custom web and mobile apps, automation and integration.",
  alternates: { canonical: "/services" },
  openGraph: pageOpenGraph("/services"),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/services")} />
      <EnterprisePage
        eyebrow="Services"
        title="We set up FleetArabia for you,"
        highlight="and stay with you after go-live"
        description="FleetArabia is our product. Our team sets it up for your business, moves your data in, trains your people, connects your Salik and traffic fine files, and supports your team once you are live. We also build custom web and mobile applications, automate your processes and integrate your other systems."
        primaryCta={{ label: "Book a Demo", href: "/contact#demo-form" }}
        secondaryCta={{ label: "How go-live works", href: "/deployment" }}
        proofPoints={["Implementation", "Data Migration", "Training & Support"]}
        visual={{
          kind: "flow",
          caption: "From the first call to go-live",
          steps: [
            { label: "Map", detail: "How you work today", icon: ClipboardList },
            { label: "Set up", detail: "Companies, branches, roles and rates", icon: Settings2 },
            { label: "Move data", detail: "Vehicles, customers, contracts, balances", icon: Database },
            { label: "Go live", detail: "Training by role, then support", icon: Rocket },
          ],
        }}
        sections={[
          {
            eyebrow: "What We Do",
            title: "Eight services, all about running FleetArabia well",
            text: "You get the software and the people who set it up. The decisions about your business stay with you.",
            items: [
              { icon: Settings2, title: "Implementation", text: "We go through a real booking, lease, job card and invoice with the people who handle them today. Then we set up your companies, branches, roles, rates, charge types, VAT treatment and approval steps." },
              { icon: Database, title: "Data migration", text: "We load your vehicles, customers, open contracts and opening balances. Your team checks them against the old records before you go live." },
              { icon: GraduationCap, title: "Training", text: "Each person learns the tasks of their own job: the counter, the workshop, the fleet desk or the accounts. Not a tour of every screen." },
              { icon: FileInput, title: "Salik and traffic fine files", id: "salik-fines", href: "/integrations", linkLabel: "Integrations", text: "We set up the import of your Salik toll files and traffic fine files, so each crossing and fine is matched to the agreement that had the car, ready to invoice." },
              { icon: LifeBuoy, title: "Support", text: "After go-live your team can reach us when something is unclear or not working. We host the system and apply the updates, so nobody in your office looks after servers." },
              { icon: Code2, title: "Custom web and mobile applications", id: "custom-development", text: "We develop web and mobile applications for your own processes, connected to the same records as FleetArabia." },
              { icon: Workflow, title: "Business process automation", text: "We turn steps your team does by hand into workflows in the system, such as approval steps, so fewer tasks depend on someone remembering them." },
              { icon: Network, title: "Enterprise system integration", href: "/integrations", linkLabel: "Integrations", text: "We connect FleetArabia with your other systems through its REST APIs, planned and quoted as a project." },
            ],
          },
          {
            eyebrow: "How a Project Runs",
            look: "band",
            title: "The order matters more than the speed",
            text: "Most trouble after go-live comes from a step that was skipped before it.",
            items: [
              { tag: "01", title: "Map how you work", text: "Real transactions, walked through with the people who do them." },
              { tag: "02", title: "Set up and load data", text: "Configuration first, then your vehicles, customers, contracts and balances." },
              { tag: "03", title: "Train and go live", text: "Training by role, then a start on an agreed date with go-live support." },
              { tag: "04", title: "Add the next module", text: "Once the first area is settled, the next one starts on the same records." },
            ],
          },
          {
            eyebrow: "Your Side",
            look: "split",
            title: "What we need from you",
            items: [
              { title: "One person in charge", text: "Someone who can answer questions and make decisions. A project with three owners has none." },
              { title: "Clean lists", text: "One row per vehicle and one record per customer, with duplicates merged and old vehicles removed." },
              { title: "Open contracts and balances", text: "Which vehicles are out on the start date, with whom, at what rate, and what each customer owes." },
            ],
          },
          {
            eyebrow: "FAQ",
            look: "faq",
            title: "Services: common questions",
            items: [
              { title: "Can we start with one module?", text: "Yes. Start with the area that matters most, for example car rental or the workshop, and add the next module later on the same vehicles, customers and accounts." },
              { title: "Do we need our own servers?", text: "Only if you choose on-premise. We offer both: with a cloud subscription, FleetArabia hosts the system and each branch needs a computer with a browser and an internet connection; on-premise, it is installed on your own servers." },
              { title: "How is it priced?", text: "By subscription, or as an on-premise installation. Tell us your modules, branches and users, and we send you a quotation." },
            ],
          },
        ]}
        finalCtaTitle="Plan your start with us"
        finalCtaText="Tell us how your rental, leasing, transport or workshop operation runs today, and we will show you the modules that fit and how we would set them up."
      />
    </>
  );
}
