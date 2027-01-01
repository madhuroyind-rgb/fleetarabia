import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import hrPayroll from "@/app/_photos/hr-payroll.jpg";
import selfServicePhone from "@/app/_photos/self-service-phone.webp";
import EnterprisePage from "@/components/EnterprisePage";
import { breadcrumbJsonLd, pageOpenGraph, webPageJsonLd } from "@/lib/seo";
import {
  Banknote,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  ClipboardCheck,
  Clock,
  FileClock,
  FileText,
  GraduationCap,
  HandCoins,
  HeartPulse,
  IdCard,
  Landmark,
  Network,
  Plane,
  Scale,
  ShieldCheck,
  Star,
  Target,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

// Claims checked in the ERP code on 2026-12-16 (docs/seo/product-fact-validation.md section I).
const PATH = "/solutions/hr-payroll";
const TITLE = "HR & Payroll Software for UAE Companies | FleetArabia";
const DESCRIPTION =
  "Employee records, recruitment, leave, attendance, UAE payroll, gratuity, WPS salary file, training and performance, in the same cloud ERP as your accounts.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function HrPayrollPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PATH, TITLE, DESCRIPTION)} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="HR & Payroll"
        title="HR and payroll made for the UAE,"
        highlight="from hiring to final settlement"
        description="Keep employees, documents, leave, attendance and payroll in one system. Salaries are worked out from approved records, the WPS salary file is prepared for your bank, and the entry goes to the ledger."
        secondaryCta={{ label: "Employee Self-Service", href: "/solutions/employee-self-service" }}
        proofPoints={["UAE Gratuity Rules", "WPS Salary File", "Posts to the Ledger"]}
        photo={{ src: hrPayroll, alt: "FleetArabia HR and payroll on a laptop, and employee self-service on a phone", full: true }}
        visual={{
          kind: "flow",
          caption: "One pay month",
          steps: [
            { label: "Attendance and leave", icon: Clock },
            { label: "Overtime, loans, claims", icon: HandCoins },
            { label: "Check before payroll", icon: ClipboardCheck },
            { label: "Payroll run and approval", icon: UserCheck },
            { label: "WPS salary file", icon: Landmark },
            { label: "Ledger entry", icon: BookOpen },
          ],
          footer: "Payslips reach employees through self-service",
        }}
        sections={[
          {
            id: "employees",
            eyebrow: "Employees",
            title: "One complete file for each person",
            text: "What HR keeps in folders and spreadsheets, in one record with a history.",
            items: [
              { icon: IdCard, title: "Employee master", text: "Contract, job, manager, salary, bank account, family, qualifications and emergency contact." },
              { icon: FileClock, title: "Documents that expire", text: "Visa, Emirates ID, labor card, passport and insurance, with the ones that end soon." },
              { icon: Network, title: "Organization chart", text: "Company, division, department and section, drawn from the employees' own managers." },
              { icon: FileText, title: "Personnel actions", text: "Promotion, transfer and salary change are requests with an approval and a start date." },
            ],
          },
          {
            id: "leave-attendance",
            eyebrow: "Leave and Attendance",
            title: "Days worked, days off and overtime",
            text: "Payroll is only as good as these records, so they are checked before the salary run starts.",
            items: [
              { icon: CalendarDays, title: "Leave", text: "Leave types, balances, carry-over, half days, return from leave and leave paid in cash." },
              { icon: Clock, title: "Attendance", text: "Shifts, clock-in and clock-out, late minutes and missing days." },
              { icon: CalendarCheck, title: "Overtime and timesheets", text: "Entered with their times, approved by the manager, and paid with the next salary." },
              { icon: Plane, title: "Air tickets", text: "The balance each employee has earned, used as a ticket, for family, or paid in cash." },
            ],
          },
          {
            id: "payroll",
            eyebrow: "Payroll",
            title: "A salary run that explains itself",
            text: "Compare each employee with last month and see why the amount changed, before anybody approves it.",
            items: [
              { icon: Wallet, title: "Payroll run", text: "Basic pay, allowances, overtime, deductions and unpaid days, for a whole group in one run." },
              { icon: HandCoins, title: "Loans and advances", text: "Request, approval, monthly deductions and the amount that is left. A deduction can be held for a month." },
              { icon: Landmark, title: "WPS salary file", text: "Prepares the file for the UAE Wages Protection System, and lists the employees who cannot be in it and why." },
              { icon: Scale, title: "Gratuity and settlement", text: "Monthly provision for gratuity, leave and tickets, and a final settlement on the last working day." },
            ],
          },
          {
            id: "on-a-phone",
            eyebrow: "On a Phone",
            look: "split",
            title: "HR for people who do not sit at a desk",
            text: "Drivers, technicians and counter staff use self-service from a phone, and the approved request goes straight to HR and payroll.",
            phone: { src: selfServicePhone, alt: "The FleetArabia self-service home screen on a phone, with leave, attendance, expenses and payslips" },
            items: [
              { icon: Clock, title: "Employees", text: "Clock in with the location, ask for leave, and open a payslip." },
              { icon: UserCheck, title: "Managers", text: "Approve or reject the requests of the team while you are out.", href: "/solutions/employee-self-service", linkLabel: "Self-Service" },
            ],
          },
          {
            id: "recruitment-training",
            eyebrow: "Hiring and Growing",
            title: "Recruitment, training and performance",
            text: "Each of these is a flow with clear steps, not a set of forms.",
            items: [
              { icon: UserPlus, title: "Recruitment", text: "Staff request, vacancy, candidates, interviews and offer. An accepted offer becomes the new employee." },
              { icon: GraduationCap, title: "Training", text: "Who needs which course, sessions, results and certificates, and an agreement for costly training." },
              { icon: Star, title: "Performance", text: "Goals, skills, self-review, manager review and approval, with improvement plans where needed." },
              { icon: Target, title: "Talent and headcount", text: "Who can follow whom in a key job, and a headcount plan for the year." },
            ],
          },
          {
            id: "benefits-safety",
            eyebrow: "Benefits and Safety",
            look: "split",
            title: "Insurance, claims and safe work",
            text: "The parts of HR that people ask about most often.",
            items: [
              { icon: HeartPulse, title: "Medical insurance", text: "Cover for the employee and the family, the employee's share, and claims paid with the salary." },
              { icon: ShieldCheck, title: "Safety and checkups", text: "Incidents at work with what was done about them, and medical checkups with their next date." },
            ],
          },
          {
            id: "hr-reports",
            eyebrow: "Reports",
            title: "HR reports, ready for Excel",
            text: "One screen for all HR reports. Pay reports have their own permission.",
            look: "ticks",
            items: [
              { title: "Employee List & Headcount" },
              { title: "Joiners and Leavers" },
              { title: "Document Expiry" },
              { title: "Leave Balances" },
              { title: "Attendance & Overtime" },
              { title: "Payroll Against Last Month" },
              { title: "End of Service Owed" },
              { title: "Training & Reviews" },
            ],
          },
          {
            eyebrow: "FAQ",
            look: "faq",
            title: "HR and payroll: common questions",
            text: "Short answers for HR and finance teams in the UAE.",
            items: [
              { title: "How is gratuity worked out?", text: "By the UAE rule: 21 days of basic pay a year for the first five years, 30 days a year after that, with the legal limit of two years' pay." },
              { title: "Does payroll post to the accounts?", text: "Yes. The approved run and the monthly accruals become journals in the same ledger, with the accounts you choose." },
              { title: "Who approves a request?", text: "You decide. Each HR document has its own route, for example the manager first and HR second." },
              { title: "Can we check it against our present payroll?", text: "Yes, and you should. Run one month beside your current system and compare the results employee by employee." },
            ],
          },
          {
            eyebrow: "Related",
            look: "split",
            title: "Where HR connects",
            text: "HR work that reaches employees and accounts.",
            items: [
              { icon: Users, title: "Employee and manager self-service", text: "Leave, payslips, claims and approvals, without a form on paper.", href: "/solutions/employee-self-service", linkLabel: "Self-Service" },
              { icon: Banknote, title: "Finance and accounting", text: "Ledger, bank payments, budgets and cost centers.", href: "/solutions/finance-accounting", linkLabel: "Finance & Accounting" },
            ],
          },
        ]}
        finalCtaTitle="See a full pay month"
        finalCtaText="Tell us how many employees you have and how you pay them today, and we'll walk through a pay month with you."
      />
    </>
  );
}
