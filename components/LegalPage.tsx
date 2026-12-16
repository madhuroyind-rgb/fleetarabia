import TextPageHeader from "@/components/TextPageHeader";
import { WRAP } from "@/components/ui";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
};

export default function LegalPage({ eyebrow, title, lastUpdated, children }: LegalPageProps) {
  return (
    <main className="bg-white text-slate-950">
      <TextPageHeader eyebrow={eyebrow} title={title}>
        <p className="mt-4 text-[15px] text-cyan-50">Last updated: {lastUpdated}</p>
      </TextPageHeader>

      <div className="px-5 py-9 sm:px-6 md:py-14">
        <div className={WRAP}>
          <div className="max-w-3xl space-y-6 text-base leading-7 text-slate-800">{children}</div>
        </div>
      </div>
    </main>
  );
}
