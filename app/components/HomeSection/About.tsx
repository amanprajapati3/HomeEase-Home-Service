import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiClock, FiHeart, FiShield, FiUsers } from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "../../../data";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";

const valueIcons: Record<string, IconType> = {
  "shield-check": FiShield,
  clock: FiClock,
  users: FiUsers,
  heart: FiHeart,
};

type AboutProps = {
  showButton?: boolean;
};

export default function About({ showButton = true }: AboutProps) {
  const data = site.aboutPage;

  return (
    <section id="about" className="scroll-mt-24 bg-white py-8 md:py-12">
      <div className="mx-auto grid max-w-7xl  gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <ScrollReveal variant="left" className="relative mx-auto w-full max-w-xl pb-8 pr-8">
          <div className="relative aspect-[1.08] overflow-hidden rounded-[2rem] shadow-xl shadow-blue-950/10">
            <Image
              src={data.sideImages.mainLeft}
              alt="Comfortable living room in a well-maintained home"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover hover:scale-105 transition-all duration-500"
            />
          </div>
          <div className="absolute bottom-0 right-0 h-40 w-44 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-52 sm:w-56">
            <Image
              src={data.sideImages.subRight}
              alt="HomeEase technician at work"
              fill
              sizes="224px"
              className="object-cover hover:scale-105 transition-all duration-500"
            />
          </div>
          <div className="absolute right-2 top-7 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl sm:-right-2 sm:px-5 sm:py-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-white sm:h-14 sm:w-14">
              <FiShield aria-hidden="true" size={28} />
            </span>
            <span>
              <span className="block text-2xl font-extrabold leading-none text-[#12355d] sm:text-3xl">
                {data.badge.number}{data.badge.suffix}
              </span>
              <span className="mt-1 block max-w-24 text-xs font-semibold leading-4 text-slate-600 sm:text-sm">
                {data.badge.label}
              </span>
            </span>
          </div>
        </ScrollReveal>
        <div>
          <SectionHeading
            badge={data.subTitle}
            title={<>{data.title} <span className="text-orange-500">{data.highlightedTitle}</span></>}
            description={data.desc}
          />
          <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-5">
            {data.values.map((value, index) => {
              const Icon = valueIcons[value.iconName] ?? FiShield;

              return (
                <ScrollReveal key={value.id} variant="up" delay={index * 0.08}>
                  <div className="group flex items-center sm:gap-4 gap-2 rounded-2xl border border-slate-100 bg-white p-2 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#12477f] transition-colors duration-200 group-hover:bg-[#12477f] group-hover:text-white sm:h-16 sm:w-16">
                      <Icon aria-hidden="true" size={34} />
                    </span>
                    <span className="text-sm font-bold leading-6 text-[#12355d] sm:text-lg">
                      {value.title} <span className="text-orange-500">{value.highlightedTitle}</span>
                    </span>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
          {showButton && (
            <ScrollReveal variant="up" delay={0.2}>
              <Link
                href={data.button.href}
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full  px-6 py-3 text-base font-bold bg-orange-500 text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600"
              >
                {data.button.label}<FiArrowRight aria-hidden="true" />
              </Link>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}