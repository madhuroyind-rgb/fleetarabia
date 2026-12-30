import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import puneOffice from "@/app/_photos/pune-office.jpg";
import { Building2, CalendarDays, Cloud, Code2, Eye, Layers, MapPin, Target, Wrench } from "lucide-react";

// Owner, 2026-12-21: "we are one mobility solution provider and full ERP", a software company,
// not a car rental company. About text, vision, mission and core focus: the owner's own text of
// 2026-12-21, with "trusted" and "intelligent software" left
// out under the site rules. Location and date from the license and
// certificate of formation (Sharjah Media City, December 29, 2026). Product facts: product-fact-validation.md D.
export const metadata: Metadata = {
  title: "About FleetArabia | Mobility Solutions & Cloud ERP Provider",
  description:
    "FleetArabia Technology LLC builds one system for rental, leasing, chauffeur, car sales, workshop and fleet businesses, with a complete cloud ERP behind it.",
  alternates: { canonical: "/company" },
  openGraph: pageOpenGraph("/company"),
};

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/company")} />
      <EnterprisePage
        eyebrow="Company"
        title="One mobility solution provider."
        highlight="One cloud ERP."
        description="FleetArabia Technology LLC builds FleetArabia: one system for car rental, leasing, chauffeur and limousine, car sales, workshops and company fleets, with a complete cloud ERP behind it for finance, CRM, purchasing, HR and payroll. We are a software company: rental, leasing and fleet businesses run their operation on FleetArabia."
        primaryCta={{ label: "Book a Demo", href: "/contact#demo-form" }}
        secondaryCta={{ label: "See the modules", href: "/solutions" }}
        proofPoints={["Powering Mobility", "Connecting Business", "Driving Innovation"]}
        visual={{
          kind: "facts",
          caption: "FleetArabia at a glance",
          facts: [
            { label: "Company", detail: "FleetArabia Technology LLC", icon: Building2 },
            { label: "Established", detail: "December 29, 2026, Sharjah", icon: CalendarDays },
            { label: "Offices", detail: "Sharjah, UAE · Pune and Patna, India", icon: MapPin },
            { label: "Product", detail: "16 modules on one cloud ERP", icon: Layers },
          ],
        }}
        sections={[
          {
            eyebrow: "About Us",
            look: "split",
            title: "About FleetArabia Technology LLC",
            text: "Established on December 29, 2026 in Sharjah Media City, Sharjah, United Arab Emirates, FleetArabia Technology LLC is a software and technology company. We develop integrated cloud ERP solutions for the mobility and automotive industries.",
            picture: {
              src: puneOffice,
              alt: "Amanora Ascent Avenue, a glass office building with a rounded corner, in Hadapsar, Pune",
              caption: "Our Pune office is in this building: Amanora Ascent Avenue, Hadapsar (building illustration).",
            },
            items: [
              { title: "Our flagship platform", text: "FleetArabia is designed to simplify and connect business operations across car rental, vehicle leasing, chauffeur services, limousine operations, car sales, automotive workshops and corporate fleet management." },
              { title: "More than fleet software", text: "FleetArabia brings operational management and enterprise business functions together in one platform, in the cloud or on-premise, with modules for Finance & Accounting, CRM, Sales, Purchasing, Inventory, Human Resources and Payroll." },
              { title: "One platform, not many systems", text: "We believe businesses should not have to depend on several disconnected systems. One scalable platform improves efficiency, gives a clear view of the business, supports better decisions and helps organizations grow." },
              { title: "A technology company", text: "We focus on continuous innovation, customization, system integration and software development that follows the needs of mobility businesses." },
            ],
          },
          {
            eyebrow: "Vision and Mission",
            title: "Where we are going",
            items: [
              { icon: Eye, title: "Our vision", text: "To become the technology partner of choice for the mobility and automotive industries worldwide, through innovative, integrated and scalable cloud ERP solutions." },
              { icon: Target, title: "Our mission", text: "To simplify complex business operations through well-built software, connected technology and complete cloud ERP solutions." },
            ],
          },
          {
            eyebrow: "Core Focus",
            look: "ticks",
            title: "Our core focus",
            items: [
              { title: "Cloud ERP Solutions" },
              { title: "Mobility & Fleet Management Software" },
              { title: "Car Rental & Leasing Management" },
              { title: "Chauffeur & Limousine Management" },
              { title: "Automotive Sales & Workshop Management" },
              { title: "Custom Web & Mobile Application Development" },
              { title: "Business Process Automation" },
              { title: "Enterprise System Integration" },
            ],
          },
          {
            eyebrow: "What We Do",
            title: "We build the system, host it and set it up",
            text: "Four things, and all of them are about software.",
            items: [
              { icon: Layers, title: "We build the product", href: "/platform", linkLabel: "Cloud ERP", text: "Mobility operations and a complete cloud ERP in one system: the counter, the workshop, the fleet desk and the accounts work on the same car, contract and customer." },
              { icon: Cloud, title: "We host it, or install it on yours", href: "/pricing", linkLabel: "Subscription or on-premise", text: "With a subscription we host the system and apply the updates. On-premise, it runs on your own servers. Your branches sign in from a browser, and field staff use the Android app." },
              { icon: Wrench, title: "We set it up for you", href: "/services", linkLabel: "Services", text: "Implementation, data migration, training, Salik and traffic fine files, and support after go-live." },
              { icon: Code2, title: "We build around it", href: "/services#custom-development", linkLabel: "Development services", text: "Custom web and mobile applications, business process automation, and integration with your other systems." },
            ],
          },
          {
            eyebrow: "What You Get",
            look: "band",
            title: "Mobility operations and a cloud ERP, in one system",
            text: "Most fleet businesses run one program for rentals, another for the workshop and a third for the accounts. FleetArabia puts them together.",
            items: [
              { title: "Mobility operations", text: "Car rental, leasing, chauffeur and limousine, car sales, vehicle inspection, workshop and fleet management." },
              { title: "A complete cloud ERP", text: "Finance and accounting with UAE VAT, fixed assets, billing, CRM and sales, procurement and inventory, HR and payroll, and self-service." },
              { title: "For your customers and drivers", text: "A portal for business customers, online booking for private customers, and an Android app for staff and drivers." },
              { title: "UAE built in", text: "Salik, traffic fines, parking charges, fuel-card statements, UAE VAT and AED billing." },
            ],
          },
          {
            eyebrow: "How We Work",
            look: "split",
            title: "What you can expect from us",
            items: [
              { title: "One record, entered once", text: "A booking becomes the agreement, the agreement becomes the invoice, and the invoice reaches the ledger. Nobody types the same number twice." },
              { title: "Honest about what is ready", text: "Our pages say what the product does today. Where something is not ready yet, such as sending e-invoices or an iPhone app, we say so." },
              { title: "Your data, your access", text: "Role-based access, multi-factor sign-in, approvals and an audit trail are part of the product." },
            ],
          },
          {
            eyebrow: "FAQ",
            look: "faq",
            title: "About FleetArabia: common questions",
            items: [
              { title: "Is FleetArabia a car rental company?", text: "No. FleetArabia is a software company. We provide the system; car rental, leasing, transport and fleet companies use it to run their business." },
              { title: "Who is FleetArabia for?", text: "Car rental and leasing companies, chauffeur and limousine services, car dealers, workshops, company fleets, and groups that run several of these businesses." },
              { title: "Where is the team?", text: "Our offices are in Sharjah, UAE, and in Pune and Patna, India. Write to sales@fleetarabia.com or book a demo." },
              { title: "How is FleetArabia priced?", text: "By subscription, or as an on-premise installation. Tell us your modules, branches and users, and we send you a quotation." },
            ],
          },
        ]}
        finalCtaTitle="Talk to the team"
        finalCtaText="Tell us how your business runs today. We show you the modules that fit, and how we would set them up."
      />
    </>
  );
}
