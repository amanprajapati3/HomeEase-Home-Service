import Image from "next/image";
import {
  FiAward,
  FiClock,
  FiDollarSign,
  FiTool,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "@/data";
import SectionHeading from "../../common/SectionHeading";
import ScrollReveal from "../../common/ScrollReveal";

const featureIcons: Record<string, IconType> = {
  award: FiAward,
  clock: FiClock,
  tool: FiTool,
  "dollar-sign": FiDollarSign,
};

export default function ChooseUs() {
  const data = site.chooseUs;

  return (
    <>
      <section className="overflow-hidden bg-white pt-8 md:pt-12">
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

          <div className="mt-12 grid items-center gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-[0.85fr_1.5fr_0.9fr] lg:gap-x-8">
          <ScrollReveal variant="left" className="order-2 mx-auto w-full max-w-[300px] md:order-2 lg:order-1">
            <div className="relative mx-auto aspect-[0.8] w-full">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[48%] bg-[#2b88d6] [clip-path:polygon(0_0,100%_0,74%_12%,74%_72%,100%_88%,100%_100%,0_100%)]"
              />
              <div className="absolute inset-y-2 left-3 right-3 overflow-hidden rounded-[48%_48%_43%_43%] border-[6px] border-white shadow-xl shadow-blue-950/10">
                <Image
                  src={data.serviceImage}
                  alt={data.serviceImageAlt}
                  fill
                  sizes="(max-width: 768px) 75vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </ScrollReveal>

          <div className="order-1 md:col-span-2 md:order-1 lg:col-span-1 lg:order-2">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {data.features.map((feature, index) => {
                const Icon = featureIcons[feature.iconName] ?? FiAward;

                return (
                  <ScrollReveal
                    as="li"
                    key={feature.id}
                    variant="up"
                    delay={index * 0.08}
                    className="group relative flex h-full w-full items-start gap-3.5 overflow-hidden rounded-xl border border-slate-200/75 bg-white p-4 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:border-sky-200 hover:bg-gradient-to-br hover:from-sky-50/90 hover:via-white hover:to-orange-50/40 hover:shadow-[0_14px_30px_-10px_rgba(43,136,214,0.22)]"
                  >
                    {/* Left hover accent bar */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1 rounded-l-xl bg-gradient-to-b from-[#2b88d6] to-orange-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-500 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2b88d6] group-hover:text-white group-hover:shadow-md group-hover:shadow-sky-500/25">
                      <Icon
                        aria-hidden="true"
                        size={20}
                        className="transition-transform duration-300 group-hover:rotate-6"
                      />
                    </span>

                    <span>
                      <span className="block text-base font-bold leading-6 text-[#111827] transition-colors duration-300 group-hover:text-[#12355d] sm:text-lg">
                        {feature.title}
                      </span>
                      <span className="mt-1 block text-sm leading-5 text-slate-600 sm:text-[15px]">
                        {feature.description}
                      </span>
                    </span>
                  </ScrollReveal>
                );
              })}
            </ul>
          </div>

          <ScrollReveal variant="right" delay={0.1} className="order-3 mx-auto hidden w-full max-w-[340px] md:order-3 md:block lg:max-w-none">
            <div className="relative mx-auto h-[260px] w-full overflow-hidden sm:h-[320px]">
              <Image
                src={data.personImage}
                alt={data.personImageAlt}
                width={600}
                height={400}
                sizes="28vw"
                className="absolute bottom-0 left-1/2 h-auto w-[360px] max-w-none -translate-x-[57%] object-contain sm:w-[410px] lg:-translate-x-[58%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent"
              />
            </div>
          </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}