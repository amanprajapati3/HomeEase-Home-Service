import {
  FiCheck,
  FiCompass,
  FiEye,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { site, type HomeServiceMissionVisionData } from "@/data";
import SectionHeading from "../../common/SectionHeading";
import ScrollReveal from "../../common/ScrollReveal";

const cardIcons: Record<string, IconType> = {
  compass: FiCompass,
  eye: FiEye,
};

export default function MissionVision() {
  const data: HomeServiceMissionVisionData = site.missionVision;

  return (
    <>
      <section className="overflow-hidden bg-white py-8 md:py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          {/* Section Header */}
          <SectionHeading
            align="center"
            badge={data.badge}
            title={
              <>
                {data.title.normal}{" "}
                <span className="text-orange-500">{data.title.highlighted}</span>
              </>
            }
          />

          {/* Mission & Vision Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:mt-12 lg:gap-8">
            {data.cards.map((card, index) => {
              const Icon = cardIcons[card.iconName] ?? FiCompass;
              const isDark = card.theme === "dark";

              return (
                <ScrollReveal
                  as="article"
                  key={card.id}
                  variant={index % 2 === 0 ? "left" : "right"}
                  delay={index * 0.1}
                  className={`group relative overflow-hidden rounded-[26px] border p-7 transition-all duration-300 ease-out hover:-translate-y-1.5 sm:p-9 lg:p-10 ${
                    isDark
                      ? "border-[#123663] bg-gradient-to-br from-[#0a274c] via-[#072040] to-[#051830] text-white shadow-[0_22px_50px_-15px_rgba(7,32,64,0.45)] hover:shadow-[0_28px_60px_-15px_rgba(7,32,64,0.6)]"
                      : "border-slate-200/80 bg-white text-[#111827] shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)] hover:border-orange-200 hover:shadow-[0_26px_60px_-15px_rgba(249,115,22,0.16)]"
                  }`}
                >
                  {/* Top Accent Strip */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-2 ${
                      isDark
                        ? "bg-gradient-to-r from-[#2b88d6] via-[#38bdf8] to-orange-500"
                        : "bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500"
                    }`}
                  />

                  {/* Header Row: Icon Box + Large Watermark Number */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-105 ${
                        isDark
                          ? "bg-gradient-to-br from-[#7dd3fc] via-[#e0f2fe] to-[#fdba74] text-[#072040] shadow-sky-400/20"
                          : "bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-orange-500/30"
                      }`}
                    >
                      <Icon aria-hidden="true" size={26} strokeWidth={2.2} />
                    </div>

                    <span
                      aria-hidden="true"
                      className={`select-none text-5xl font-extrabold leading-none tracking-tight sm:text-6xl ${
                        isDark ? "text-white/10" : "text-orange-500/15"
                      }`}
                    >
                      {card.number}
                    </span>
                  </div>

                  {/* Card Eyebrow Label */}
                  <p
                    className={`mt-6 text-sm font-extrabold tracking-wide sm:text-[15px] ${
                      isDark ? "text-[#5bb2f8]" : "text-[#111827]"
                    }`}
                  >
                    {card.label}
                  </p>

                  {/* Card Main Heading */}
                  <h3
                    className={`mt-2 text-2xl font-extrabold leading-snug tracking-tight sm:text-[1.7rem] ${
                      isDark ? "text-white" : "text-[#111827]"
                    }`}
                  >
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p
                    className={`mt-3.5 text-sm leading-6 sm:text-[15px] sm:leading-7 ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {card.description}
                  </p>

                  {/* Bullet Checklist */}
                  <ul className="mt-6 space-y-3.5">
                    {card.points.map((point, pointIndex) => (
                      <ScrollReveal as="li" key={point} variant="up" delay={pointIndex * 0.07} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isDark
                              ? "bg-orange-500 text-white"
                              : "bg-orange-100 text-orange-600"
                          }`}
                        >
                          <FiCheck aria-hidden="true" size={12} strokeWidth={3} />
                        </span>
                        <span
                          className={`text-sm font-medium leading-6 sm:text-[15px] ${
                            isDark ? "text-slate-100" : "text-slate-800"
                          }`}
                        >
                          {point}
                        </span>
                      </ScrollReveal>
                    ))}
                  </ul>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}