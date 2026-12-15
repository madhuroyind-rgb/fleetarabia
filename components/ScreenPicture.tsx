import { SCREENS, screenUrl, type ScreenKey } from "@/lib/screens";

// A framed picture of a product screen. It opens full size, because the text in it is too
// small to read on a phone. Plain <img>: the files are already sized and compressed.
export default function ScreenPicture({ screen, sizes }: { screen: ScreenKey; sizes: string }) {
  const item = SCREENS[screen];

  return (
    <a
      href={screenUrl(item, 1920)}
      target="_blank"
      rel="noopener"
      aria-label={`${item.name}: open the picture full size`}
      className="block overflow-hidden rounded-xl border border-slate-200 bg-[#0f1f22] shadow-xl shadow-black/15 transition duration-300 hover:shadow-2xl hover:shadow-black/25"
    >
      <span className="flex items-center gap-1.5 px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="ml-2 truncate text-[11px] font-semibold text-white/80">{item.name}</span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={screenUrl(item, 960)}
        srcSet={`${screenUrl(item, 960)} 960w, ${screenUrl(item, 1920)} 1920w`}
        sizes={sizes}
        width={1920}
        height={1200}
        loading="lazy"
        decoding="async"
        alt={item.alt}
        className="block h-auto w-full"
      />
    </a>
  );
}
