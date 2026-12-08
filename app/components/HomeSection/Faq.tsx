"use client";

import Image from "next/image";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { site } from "../../../data";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";

export default function Faq() {
  const data = site.faq;
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 overflow-x-clip bg-white py-8 sm:py-12"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] lg:items-stretch lg:gap-14 lg:px-10">
        <ScrollReveal variant="left" className="flex flex-col">
          <SectionHeading
            animate={false}
            badge={data.badge}
            title={
              <>
                {data.title.normal}{" "}
                <span className="text-orange-500">
                  {data.title.highlighted}
                </span>
              </>
            }
            description={data.description}
          />
          <div className="relative mt-8 min-h-[280px] flex-1 overflow-hidden rounded-3xl shadow-lg shadow-blue-950/5">
            <Image
              src={data.image}
              alt="Home service support"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12355d]/25 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="space-y-3 md:mt-16">
          {data.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={faq.question} variant="right" delay={index * 0.06}>
                <div
                  className={`group overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 ${
                    isOpen
                      ? "border-orange-500 bg-[#fffaf5] shadow-md"
                      : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-orange-500/40 hover:bg-[#fffaf5]/60 hover:shadow-md"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className={`flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-300 sm:px-6 ${
                      isOpen ? "bg-orange-500 text-white" : "bg-transparent"
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 text-sm font-bold transition-colors duration-300 ${
                          isOpen ? "text-white/90" : "text-orange-500"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={`text-base font-extrabold leading-7 transition-colors duration-300 sm:text-lg ${
                          isOpen
                            ? "text-white"
                            : "text-[#173c69] group-hover:text-orange-600"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-white text-orange-500"
                          : "bg-[#edf4ff] text-[#12477f] group-hover:bg-orange-500 group-hover:text-white"
                      }`}
                    >
                      <FiPlus
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        size={18}
                      />
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${index}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pt-4 pl-12 text-base leading-7 text-slate-600 sm:px-6 sm:pl-13">
                        {faq.answer || "Please contact our team for more information."}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
