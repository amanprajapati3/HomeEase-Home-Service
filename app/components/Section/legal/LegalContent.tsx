import type { IconType } from "react-icons";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiClock,
  FiCreditCard,
  FiFileText,
  FiGlobe,
  FiLock,
  FiMail,
  FiRefreshCw,
  FiShield,
  FiUserCheck,
} from "react-icons/fi";
import type { HomeServiceLegalPageData } from "@/data";
import SectionHeading from "../../common/SectionHeading";
import ScrollReveal from "../../common/ScrollReveal";

const defaultIcons: IconType[] = [
  FiFileText,
  FiShield,
  FiUserCheck,
  FiLock,
  FiGlobe,
  FiCreditCard,
  FiRefreshCw,
  FiClock,
  FiAlertCircle,
];

type LegalContentProps = {
  page: HomeServiceLegalPageData["pages"][keyof HomeServiceLegalPageData["pages"]];
  ui: HomeServiceLegalPageData;
};

export default function LegalContent({ page, ui }: LegalContentProps) {
  return (
    <section className="bg-[#f7f9fd] py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            badge={page.badge}
            title={
              <>
                {page.title}{" "}
                <span className="text-orange-500">{page.highlighted}</span>
              </>
            }
            description={page.description}
          />
          <ScrollReveal variant="fade" delay={0.1}>
            <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-[#173c69] shadow-sm md:self-auto">
              <FiClock aria-hidden="true" className="text-orange-500" />
              {ui.updatedLabel}: {page.updated}
            </p>
          </ScrollReveal>
        </div>

        <ul className="mt-10 divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          {page.points.map((point, index) => {
            const Icon = defaultIcons[index % defaultIcons.length];
            const number = String(index + 1).padStart(2, "0");

            return (
              <ScrollReveal as="li" key={point.title} variant="up" delay={Math.min(index * 0.04, 0.35)} className="group relative transition-colors duration-300 ease-out hover:bg-[#f4f8ff]">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 origin-center scale-y-0 bg-gradient-to-b from-[#12477f] to-orange-500 transition-transform duration-300 ease-out group-hover:scale-y-100"
                />

                <div className="flex flex-col gap-4 px-5 py-5 transition-transform duration-300 ease-out group-hover:translate-x-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:px-7 sm:py-6">
                  <div className="flex min-w-0 flex-1 items-start gap-4 sm:gap-5">
                    <span className="mt-0.5 shrink-0 font-mono text-xs font-bold tracking-wider text-slate-400 transition-colors duration-300 group-hover:text-orange-500 sm:text-sm">
                      {number}
                    </span>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4ff] text-[#12477f] ring-1 ring-blue-100/90 transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-[#12477f] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#12477f]/20">
                      <Icon aria-hidden="true" size={20} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold leading-snug text-[#12355d] transition-colors duration-300 group-hover:text-[#12477f] sm:text-lg">
                        {point.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-700 sm:text-[15px]">
                        {point.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 pl-9 text-xs font-semibold text-[#12477f] opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 sm:-translate-x-2 sm:pl-0 sm:pt-1">
                    <FiCheckCircle aria-hidden="true" className="text-sm text-orange-500" />
                    <span>{ui.commitmentLabel}</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </ul>

        <ScrollReveal variant="up" delay={0.05} className="mt-10 flex flex-col gap-3 rounded-2xl border border-blue-100 bg-white px-5 py-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <FiMail aria-hidden="true" size={18} />
            </span>
            <p className="text-sm leading-6 text-slate-600 sm:text-[15px]">
              <span className="font-semibold text-[#12355d]">{ui.questionTitle}</span>{" "}
              {ui.questionDescription}{" "}
              <span className="font-semibold text-[#12477f]">{ui.email}</span>
            </p>
          </div>
          <a
            href={ui.contactCta.href}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[#12477f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0c345e]"
          >
            {ui.contactCta.label}
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
