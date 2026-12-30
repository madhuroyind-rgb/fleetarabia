import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | FleetArabia",
  description:
    "What this website collects through its contact form, chat and optional Google Analytics cookies, how it is used and shared, and how to access or delete it.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/privacy" },
  openGraph: pageOpenGraph("/privacy"),
};

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" lastUpdated="30 December 2026">
      <p>
        This Privacy Policy explains how FleetArabia Technology LLC (&quot;FleetArabia&quot;,
        &quot;we&quot;, &quot;us&quot;) collects,
        uses, shares and protects information in connection with this website
        (fleetarabia.com). It does not cover data handled inside the FleetArabia product
        itself once a customer is onboarded — that is governed by the customer&apos;s
        commercial agreement with us.
      </p>

      <div>
        <h2 className="text-base font-black text-slate-900">Information We Collect</h2>
        <p className="mt-2">
          When you submit our contact form, we collect your name, company name, email
          address, phone number (if provided), the area you&apos;re inquiring about, and the
          message you send us.
        </p>
        <p className="mt-2">
          When you use the &quot;Talk to FleetArabia&quot; chat, we collect your name, email
          address, mobile number, what you are looking for, anything else you write in the
          chat, and the page you were on. Your answers are also kept in your own browser
          until you close the tab, so the chat does not start again on every page.
        </p>
        <p className="mt-2">
          If you email us a CV or a job application, we use it only to consider you for work
          with us.
        </p>
        <p className="mt-2">
          If you accept analytics cookies, we also collect standard usage data when you
          browse the site — pages viewed, approximate location (city/country level), device
          and browser type, and the site that referred you — via Google Analytics 4. To stop
          misuse of our forms, the site briefly checks how many requests come from the same
          IP address.
        </p>
      </div>

      <div>
        <h2 className="text-base font-black text-slate-900">How We Use Information</h2>
        <p className="mt-2">
          Contact form and chat details are used to respond to your inquiry and to follow it
          up by email, phone or WhatsApp. They are saved as a sales inquiry or a support
          request in our own customer system, the FleetArabia CRM. Usage data
          from analytics is used in aggregate to understand how visitors use the site and to
          improve its content and performance. We do not use your information for automated
          decision-making, and we do not send marketing emails to anyone who has not
          contacted us first.
        </p>
      </div>

      <div>
        <h2 className="text-base font-black text-slate-900">Cookies &amp; Analytics</h2>
        <p className="mt-2">
          This site uses Google Analytics 4 to collect anonymized, aggregated usage
          statistics. Analytics cookies are only set if you choose &quot;Accept&quot; on the
          cookie notice; if you decline, no analytics cookies are set. You can change your
          choice at any time using the &quot;Cookie Settings&quot; link in the footer of
          any page.
        </p>
      </div>

      <div>
        <h2 className="text-base font-black text-slate-900">Data Sharing</h2>
        <p className="mt-2">
          We use these service providers: Resend delivers contact form and chat details to
          our inbox, Hostinger hosts this website, and Google processes analytics data if you
          accept analytics cookies. We do not sell your personal information to third
          parties.
        </p>
        <p className="mt-2">
          If you choose to message us on WhatsApp, the conversation takes place in WhatsApp
          and its own privacy policy applies.
        </p>
      </div>

      <div>
        <h2 className="text-base font-black text-slate-900">Data Retention</h2>
        <p className="mt-2">
          We retain contact form and chat details for as long as reasonably necessary to respond
          to and follow up on your inquiry. Analytics data is retained according to Google
          Analytics&apos; standard retention settings.
        </p>
      </div>

      <div>
        <h2 className="text-base font-black text-slate-900">Your Rights</h2>
        <p className="mt-2">
          You can request access to, correction of, or deletion of any personal information
          you&apos;ve submitted to us by emailing{" "}
          <a href="mailto:sales@fleetarabia.com" className="font-bold text-[#087674]">
            sales@fleetarabia.com
          </a>
          .
        </p>
      </div>

      <div>
        <h2 className="text-base font-black text-slate-900">Changes to This Policy</h2>
        <p className="mt-2">
          We may update this Privacy Policy from time to time. Changes will be posted on
          this page with an updated &quot;last updated&quot; date.
        </p>
      </div>

      <div>
        <h2 className="text-base font-black text-slate-900">Contact</h2>
        <p className="mt-2">
          Questions about this policy can be sent to{" "}
          <a href="mailto:sales@fleetarabia.com" className="font-bold text-[#087674]">
            sales@fleetarabia.com
          </a>
          .
        </p>
      </div>
    </LegalPage>
  );
}
