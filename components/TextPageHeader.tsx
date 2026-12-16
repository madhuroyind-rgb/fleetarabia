import { WRAP } from "@/components/ui";

// The teal heading of pages that are mostly text: guides, legal pages and the sitemap.
export default function TextPageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="bg-[#065f5e] px-5 py-9 text-white sm:px-6 md:py-12">
      <div className={WRAP}>
        {eyebrow && <p className="text-[15px] font-semibold text-cyan-100">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-[1.875rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.5rem]">
          {title}
        </h1>
        {children}
      </div>
    </header>
  );
}
