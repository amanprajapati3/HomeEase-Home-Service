import Link from "next/link";
import {
  FiAward,
  FiCheck,
  FiShield,
  FiTool,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "@/data";
import BreadcrumbBanner from "../../common/BreadcrumbBanner";
import SectionHeading from "../../common/SectionHeading";
import ScrollReveal from "../../common/ScrollReveal";

const planIcons: Record<string, IconType> = {
  tool: FiTool,
  shield: FiShield,
  award: FiAward,
};

export default function PricePlan() {
  const data = site.pricePlan;

  return (
    <>
      <BreadcrumbBanner breadcrumb={data.breadcrumb} />

      <section className="overflow-hidden bg-white py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            align="center"
            badge={data.badge}
            title={
              <>
                {data.title.normal}{" "}
                <span className="text-orange-500">{data.title.highlighted}</span>
              </>
            }
            description={data.description}
          />

          {/* 3-Tier Cards: Hovering any card applies the centered featured navy & orange design */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3 lg:gap-8">
            {data.plans.map((plan, index) => {
              const Icon = planIcons[plan.iconName] ?? FiShield;

              return (
                <ScrollReveal
                  as="article"
                  key={plan.id}
                  variant="up"
                  delay={index * 0.12}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-slate-200/85 bg-white p-7 text-[#111827] shadow-[0_14px_35px_-14px_rgba(18,53,93,0.1)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#123663] hover:bg-gradient-to-br hover:from-[#0a274c] hover:via-[#072040] hover:to-[#051830] hover:text-white hover:shadow-[0_26px_60px_-15px_rgba(7,32,64,0.55)] sm:p-8"
                >
                  {/* Top Accent Strip (Sky -> Orange on Hover) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-sky-300 via-[#2b88d6] to-sky-400 transition-all duration-300 group-hover:from-[#2b88d6] group-hover:via-[#38bdf8] group-hover:to-orange-500"
                  />

                  <div>
                    {/* Top Icon & Optional Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef5ff] text-[#2b88d6] transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#7dd3fc] group-hover:via-[#e0f2fe] group-hover:to-[#fdba74] group-hover:text-[#072040] group-hover:shadow-lg group-hover:shadow-sky-400/20">
                        <Icon size={22} />
                      </div>

                      {plan.badgeText && (
                        <span className="rounded-full bg-[#fff5eb] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white">
                          {plan.badgeText}
                        </span>
                      )}
                    </div>

                    {/* Title & Tier */}
                    <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#12355d] transition-colors duration-300 group-hover:text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-400 transition-colors duration-300 group-hover:text-sky-300">
                      {plan.tier}
                    </p>

                    {/* Price */}
                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="text-4xl font-black tracking-tight text-[#12355d] transition-colors duration-300 group-hover:text-white sm:text-[2.75rem]">
                        {plan.price}
                      </span>
                      <span className="text-sm font-semibold text-slate-500 transition-colors duration-300 group-hover:text-blue-200">
                        {plan.period}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-blue-100/85">
                      {plan.summary}
                    </p>

                    {/* CTA Button */}
                    <Link
                      href={plan.ctaHref}
                      className="mt-6 flex w-full items-center justify-center rounded-xl border border-orange-300 bg-[#fff5eb] px-5 py-3 text-sm font-extrabold text-orange-600 transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-500/30"
                    >
                      {plan.ctaLabel} →
                    </Link>

                    {/* Features List */}
                    <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6 transition-colors duration-300 group-hover:border-white/10">
                      {plan.features.map((feature, featureIndex) => (
                        <ScrollReveal
                          as="li"
                          key={feature}
                          variant="up"
                          delay={featureIndex * 0.05}
                          className="flex items-start gap-2.5 text-sm leading-5 text-slate-700 transition-colors duration-300 group-hover:text-blue-50/95"
                        >
                          <FiCheck
                            aria-hidden="true"
                            size={16}
                            className="mt-0.5 shrink-0 text-orange-500 transition-colors duration-300 group-hover:text-orange-400"
                          />
                          <span>{feature}</span>
                        </ScrollReveal>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}