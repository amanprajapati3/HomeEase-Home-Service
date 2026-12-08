import Link from "next/link";
import { FiArrowRight, FiCheck, FiHome, FiPhone } from "react-icons/fi";
import { site } from "@/data";
import type { HomeServiceThankYouPageData } from "@/data";

type ThankYouStyles = {
  readonly [key: string]: string;
};

type ThankYouProps = {
  data?: HomeServiceThankYouPageData;
  styles: ThankYouStyles;
};

export default function ThankYou({ data = site.thankYouPage, styles }: ThankYouProps) {
  const phone = site.contactSection.contactItems.find((item) => item.iconName === "phone")?.values[0];

  return (
    <main className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden bg-[#f4f8ff] px-5 py-16 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-blue-200/50 blur-3xl" />
        <div className="absolute left-1/2 top-10 h-40 w-40 -translate-x-1/2 rounded-full bg-white/70 blur-2xl" />
      </div>

      <div className="relative mx-auto w-full max-w-2xl text-center">
        <div className={`${styles.pop} mx-auto mb-8 flex h-24 w-24 items-center justify-center`}>
          <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-xl shadow-orange-500/30">
            <span aria-hidden="true" className={`${styles.ring} absolute inset-0 rounded-full border-4 border-orange-300`} />
            <FiCheck aria-hidden="true" size={44} strokeWidth={2.6} />
          </span>
        </div>

        <p className={`${styles.fadeUp} inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-orange-600 shadow-sm backdrop-blur`}>
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
          {data.badge}
        </p>

        <h1 className={`${styles.fadeUpDelay1} mt-5 text-4xl font-bold tracking-tight text-[#12355d] sm:text-5xl md:text-6xl`}>
          {data.title.replace(data.highlighted, "")}
          <span className="text-orange-500">{data.highlighted}</span>
        </h1>

        <p className={`${styles.fadeUpDelay2} mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg`}>
          {data.description}
        </p>

        <div className={`${styles.fadeUpDelay3} mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row`}>
          <Link
            href={data.primaryCta.href}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#12477f] px-7 py-3 text-base font-bold text-white shadow-md shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-[#0c345e] sm:w-auto"
          >
            <FiHome aria-hidden="true" />
            {data.primaryCta.label}
          </Link>
          <Link
            href={data.secondaryCta.href}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-7 py-3 text-base font-bold text-orange-600 transition hover:-translate-y-0.5 hover:border-orange-300 hover:bg-orange-50 sm:w-auto"
          >
            {data.secondaryCta.label}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>

        {phone && (
          <p className={`${styles.fadeUpDelay3} mt-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500`}>
            <span className={`${styles.float} inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-orange-500 shadow-sm ring-1 ring-orange-100`}>
              <FiPhone aria-hidden="true" size={14} />
            </span>
            <span>{data.note}</span>
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-[#12477f] transition hover:text-orange-600">
              {phone}
            </a>
          </p>
        )}
      </div>
    </main>
  );
}
