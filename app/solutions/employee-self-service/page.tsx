import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import EnterprisePage from "@/components/EnterprisePage";
import { breadcrumbJsonLd, pageOpenGraph, webPageJsonLd } from "@/lib/seo";
import {
  Bell,
  CalendarCheck,
  CalendarDays,
  CheckCheck,
  Clock,
  FileText,
  GraduationCap,
  HandCoins,
  HeartPulse,
  History,
  IdCard,
  Inbox,
  Lock,
  LogOut,
  Network,
  Plane,
  ReceiptText,
  Smartphone,
  Star,
  Timer,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";

// Claims checked in the ERP code on 2026-12-16 (docs/seo/product-fact-validation.md section I):
// services/hr_self_service.py, hr_employee_requests.py, routers/hr_ess.py, hr_self.py.
const PATH = "/solutions/employee-self-service";
const TITLE = "Employee & Manager Self-Service Software | FleetArabia";
const DESCRIPTION =
  "Employees request leave, see payslips and send claims. Managers approve and see who is in today. Self-service that feeds HR and payroll in one cloud ERP.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function EmployeeSelfServicePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PATH, TITLE, DESCRIPTION)} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="Employee & Manager Self-Service"
        title="Employee and manager self-service"
        highlight="that feeds HR and payroll"
        description="Every employee has their own page for leave, payslips, claims and requests. Every manager has one list of what waits for them. The approved request goes straight to HR and payroll."
        secondaryCta={{ label: "HR & Payroll", href: "/solutions/hr-payroll" }}
        proofPoints={["Leave and Payslips", "One Approval List", "Works on a Phone"]}
        visual={{
          kind: "split",
          caption: "Two views, one request",
          options: [
            { title: "Employee", icon: IdCard, points: ["Leave and balance", "Payslips", "Claims and loans", "Own details"] },
            { title: "Manager", icon: UserCheck, points: ["Requests to approve", "Team today", "Overtime", "Reviews"] },
          ],
          footer: "Approved requests go to HR and payroll",
        }}
        sections={[
          {
            id: "employee-self-service",
            eyebrow: "Employee Self-Service",
            title: "What an employee can do alone",
            text: "Most questions to HR are about leave, pay and papers. Here the employee finds the answer or sends the request.",
            items: [
              { icon: CalendarDays, title: "Leave", text: "See the balance, ask for leave, report the return, or ask for unused leave to be paid in cash." },
              { icon: ReceiptText, title: "Payslips", text: "Open the payslip of any paid month, with each allowance and deduction." },
              { icon: Clock, title: "Attendance", text: "Clock in and out, and look back at the days of the month." },
              { icon: Timer, title: "Overtime and timesheets", text: "Enter extra hours with the times worked, and follow the approval." },
              { icon: Wallet, title: "Expense claims", text: "Send what you paid for the company. After approval, finance pays it back." },
              { icon: HandCoins, title: "Loans and advances", text: "Ask for a loan or a salary advance, and see what is still to be repaid." },
              { icon: Plane, title: "Air tickets", text: "See the ticket balance, and ask for a ticket or the cash instead." },
              { icon: HeartPulse, title: "Benefits", text: "See the medical insurance of the family, and send a claim." },
              { icon: FileText, title: "Letters and documents", text: "Ask for a salary certificate or another letter, and see which papers will expire." },
              { icon: GraduationCap, title: "Training", text: "Ask for a course, see results and certificates, and give feedback." },
              { icon: IdCard, title: "Own details", text: "Report a new phone number, address or bank account. HR checks it before it changes." },
              { icon: LogOut, title: "Resignation", text: "Send a resignation with the last working day, and follow what happens next." },
            ],
          },
          {
            id: "manager-self-service",
            eyebrow: "Manager Self-Service",
            title: "One list instead of twenty messages",
            text: "The manager sees what waits for them and what they need to know to decide.",
            variant: "dark",
            items: [
              { icon: Inbox, title: "Requests to approve", text: "Leave, overtime, claims, training and loans of the team, in one list. Approve, or reject with a reason." },
              { icon: Users, title: "The team today", text: "Who is at work, who is on leave and who has the day off." },
              { icon: CalendarCheck, title: "Attendance and timesheets", text: "Check the hours of the team before they go to payroll." },
              { icon: Star, title: "Performance reviews", text: "Set goals, write the review and follow an improvement plan." },
            ],
          },
          {
            id: "approval-rules",
            eyebrow: "How Approvals Work",
            title: "Your rules, not ours",
            text: "Who approves what is a setting. You can change it without a new version of the system.",
            items: [
              { icon: Network, title: "A route for each request", text: "For example, leave goes to the manager and then to HR, and a loan can have one more step." },
              { icon: Bell, title: "It shows who has it", text: "Employees see where their request is, so they do not have to ask." },
              { icon: History, title: "Taken back or corrected", text: "An employee can take a request back while it still waits. After approval, HR does it." },
              { icon: Lock, title: "Only your own records", text: "An employee sees only their own file. A manager sees only their own team." },
            ],
          },
          {
            id: "on-a-phone",
            eyebrow: "On a Phone",
            title: "For people who do not sit at a desk",
            text: "Drivers, technicians and counter staff are the people HR reaches last. They can use self-service from a phone.",
            variant: "dark",
            columns: 2,
            items: [
              { icon: Smartphone, title: "Employee view", text: "Clock in with the location, ask for leave, and open a payslip." },
              { icon: CheckCheck, title: "Manager view", text: "Approve or reject the requests of the team while you are out." },
            ],
          },
          {
            eyebrow: "FAQ",
            title: "Self-service: common questions",
            text: "Short answers about employee and manager self-service.",
            columns: 2,
            items: [
              { title: "Does every employee need a login?", text: "Yes, each employee who uses self-service signs in with their own account. HR can still enter a request for somebody else." },
              { title: "Can we start with leave only?", text: "Yes. You choose which pages employees see, and you can open the others later." },
              { title: "What if the manager is away?", text: "The approval route is a setting, so another person can be added to decide." },
              { title: "Does an approved request reach payroll?", text: "Yes. Approved leave, overtime, loans and claims are used in the next payroll run." },
            ],
          },
          {
            eyebrow: "Related",
            title: "What stands behind it",
            text: "Self-service is the front door of the HR system.",
            variant: "dark",
            columns: 2,
            items: [
              { icon: Users, title: "HR and payroll", text: "Employee records, salary run, gratuity and the WPS salary file.", href: "/solutions/hr-payroll", linkLabel: "HR & Payroll →" },
              { icon: Wallet, title: "Finance and accounting", text: "Expense claims and payroll reach the same ledger.", href: "/solutions/finance-accounting", linkLabel: "Finance & Accounting →" },
            ],
          },
        ]}
        finalCtaTitle="Try it as an employee and as a manager"
        finalCtaText="Book a demo and we'll send a leave request from one side and approve it on the other."
      />
    </>
  );
}
