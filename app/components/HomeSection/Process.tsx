"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiUser,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "../../../data";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";

const stepIcons: Record<string, IconType> = {
  calendar: FiCalendar,
  clock: FiClock,
  user: FiUser,
  "check-circle": FiCheckCircle,
};

export default function Process() {
  const data = site.howWeWork;

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-[#edf4ff] px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[0.85fr_1.5fr] lg:items-center lg:px-12 lg:py-14">
        <ScrollReveal variant="left">
          <SectionHeading
            animate={false}
            badge={data.badge}
            title={
              <>
                {data.title.normal}{" "}
                <span className="text-orange-500">{data.title.highlighted}</span>
              </>
            }
            description={data.desc}
          />
          <Link
            href={data.button.href}
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-base font-bold text-white transition hover:bg-orange-600"
          >
            {data.button.label}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <ol className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 sm:gap-6">
          {data.steps.map((step, index) => {
            const Icon = stepIcons[step.iconName] ?? FiCheckCircle;
            return (
              <ScrollReveal as="li" key={step.id} variant="up" delay={index * 0.12} className="relative flex flex-col items-center text-center">
                <div className="relative mb-5">
                  <span className="absolute -right-2 -top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-base font-extrabold text-white shadow-md ring-4 ring-[#edf4ff]">
                    {step.number}
                  </span>
                  <motion.span
                    whileHover={{ y: -4, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full border-[5px] border-white bg-[#dceaff] text-[#12477f] shadow-lg sm:h-24 sm:w-24"
                  >
                    <Icon aria-hidden="true" className="h-9 w-9 sm:h-10 sm:w-10" />
                  </motion.span>
                </div>

                <span className="max-w-40 text-lg font-extrabold leading-6 text-[#173c69] sm:text-xl sm:leading-7">
                  {step.title}
                </span>

                {index < data.steps.length - 1 && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute -right-4 top-10 hidden text-[#17477b] sm:flex sm:items-center"
                    animate={{ x: [0, 8, 0], opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.15 }}
                  >
                    <span className="h-0.5 w-6 rounded-full bg-[#8fb0da]" />
                    <FiArrowRight size={22} className="-ml-1" />
                  </motion.span>
                )}
              </ScrollReveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}