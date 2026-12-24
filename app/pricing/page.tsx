import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { Building2, Cloud, Layers, Receipt, Server, Users, Wrench } from "lucide-react";

// Owner, 2026-12-21: FleetArabia is sold by subscription (hosted by FleetArabia) or on-premise.
// No prices are published. What a quotation depends on (modules, branches, users) is the wording
// /deployment already used. Owner, 2026-12-21: subscription plus a ONE-TIME implementation cost,
// the same for on-premise. NOT stated, because the owner has not said: minimum contract period,
// per-user or per-branch rates, what on-premise updates include.
export const metadata: Metadata = {
  title: "Pricing: Subscription or On-Premise | FleetArabia",
  description:
    "How FleetArabia is priced: a subscription hosted by us, or on-premise, each with a one-time implementation cost. Quoted for your modules, branches and users.",
  alternates: { canonical: "/pricing" },
  openGraph: pageOpenGraph("/pricing"),
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/pricing")} />
      <EnterprisePage
        eyebrow="Pricing"
        title="How FleetArabia is priced:"
        highlight="subscription or on-premise"
        description="Choose how you run FleetArabia: as a subscription that we host, or on-premise on your own servers. Every business needs different modules, branches and users, so we do not publish one price list. Both ways have a one-time implementation cost to set the system up for you. You get a written quotation for your business after a short call."
        primaryCta={{ label: "Ask for a quotation", href: "/contact#demo-form" }}
        secondaryCta={{ label: "See the modules", href: "/solutions" }}
        proofPoints={["Subscription", "On-Premise", "Quotation for Your Business"]}
        visual={{
          kind: "facts",
          caption: "Pricing at a glance",
          facts: [
            { label: "Ways to buy", detail: "Subscription or on-premise", icon: Receipt },
            { label: "The price depends on", detail: "Modules, branches and users", icon: Layers },
            { label: "Implementation", detail: "A one-time cost, for both ways to buy", icon: Wrench },
            { label: "Start", detail: "With one module, add others later", icon: Building2 },
          ],
        }}
        sections={[
          {
            eyebrow: "Two Ways to Buy",
            look: "split",
            title: "Subscription or on-premise",
            text: "The modules are the same either way, and both have a one-time implementation cost. The difference is who runs the servers.",
            items: [
              { title: "Subscription, hosted by FleetArabia", text: "We host the system and apply the updates. Your branches sign in from a browser. You pay the one-time implementation cost, then the subscription. Nobody in your office looks after servers." },
              { title: "On-premise, on your own servers", text: "FleetArabia is installed on servers your company owns or rents, and your IT team looks after them. You pay a one-time implementation cost, which includes the installation on your servers." },
            ],
          },
          {
            eyebrow: "What the Price Depends On",
            title: "Three things decide your quotation",
            text: "Tell us these, and we can send you a quotation.",
            items: [
              { icon: Layers, title: "Modules", text: "Which modules you need, for example car rental, leasing, workshop, finance or HR and payroll. Start with one and add others later.", href: "/solutions", linkLabel: "All modules" },
              { icon: Building2, title: "Companies and branches", text: "How many companies, branches and locations will work in the system." },
              { icon: Users, title: "Users", text: "How many people sign in: counter staff, workshop, fleet desk, accounts and managers." },
            ],
          },
          {
            eyebrow: "Setup and Support",
            look: "band",
            title: "What your quotation also covers",
            text: "The services your project needs are listed in the same quotation, so you see the whole cost before you decide.",
            items: [
              { title: "Implementation (one-time)", text: "Paid once, at the start. Companies, branches, roles, rates, charge types, VAT and approval steps set up for you." },
              { title: "Data migration", text: "Vehicles, customers, open contracts and opening balances loaded and checked." },
              { title: "Training", text: "Each person trained on the tasks of their own job." },
              { title: "Support", text: "Help for your team after go-live." },
            ],
          },
          {
            eyebrow: "Next Steps",
            title: "How to get your quotation",
            items: [
              { icon: Receipt, title: "1. Tell us about your business", text: "The modules, branches and users you need, and whether you prefer subscription or on-premise.", href: "/contact#demo-form", linkLabel: "Contact form" },
              { icon: Cloud, title: "2. See it working", text: "A demo of the modules that fit your operation, with no obligation to buy." },
              { icon: Server, title: "3. Get a written quotation", text: "For the software and the setup services, so you can compare it with any other offer." },
            ],
          },
          {
            eyebrow: "FAQ",
            look: "faq",
            title: "Pricing: common questions",
            items: [
              { title: "Why is there no price list on the website?", text: "Because two businesses rarely need the same modules, branches and users. A quotation for your own setup is more useful than a price that fits nobody." },
              { title: "Can we start small?", text: "Yes. Start with the module that matters most, for example car rental or the workshop, and add the next one later on the same vehicles, customers and accounts." },
              { title: "Is there a setup cost?", text: "Yes. Subscription and on-premise both have a one-time implementation cost. It covers setting the system up for your business and is shown in your quotation." },
              { title: "Is the demo free?", text: "Yes. The demo is free and there is no obligation to buy." },
              { title: "Which is better for us, subscription or on-premise?", text: "Both are offered on equal terms. A subscription suits a business that wants no servers to buy or look after. On-premise suits a business that wants the system on its own servers and has an IT team to run them." },
            ],
          },
        ]}
        finalCtaTitle="Ask for your quotation"
        finalCtaText="Tell us your modules, branches and users, and whether you prefer subscription or on-premise. We reply with a demo and a written quotation."
      />
    </>
  );
}
