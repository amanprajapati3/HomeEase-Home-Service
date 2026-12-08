"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FiArrowRight,
  FiDroplet,
  FiHome,
  FiShield,
  FiTool,
  FiWind,
  FiZap,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "../../../data";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";

const serviceIcons: Record<string, IconType> = {
  "air-conditioner": FiWind,
  faucet: FiDroplet,
  plug: FiZap,
  "spray-bottle": FiDroplet,
  "paint-roller": FiHome,
  tools: FiTool,
  wrench: FiTool,
  shield: FiShield,
};

function getVisibleCount() {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

type ServicesProps = {
  limit?: number;
  showViewAll?: boolean;
  layout?: "carousel" | "grid";
};

export default function Services({
  limit = 4,
  showViewAll = true,
  layout = "carousel",
}: ServicesProps) {
  const data = site.service;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(4);
  const [activePage, setActivePage] = useState(0);

  const services = data.services.slice(0, limit);
  const total = services.length;
  const pageCount = Math.max(1, Math.ceil(total / visible));
  const isGrid = layout === "grid";

  useEffect(() => {
    const updateVisible = () => setVisible(getVisibleCount());
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const scrollToPage = (page: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const gap = 20;
    const next = Math.min(Math.max(page, 0), pageCount - 1);
    scroller.scrollTo({
      left: next * (scroller.clientWidth + gap),
      behavior: "smooth",
    });
    setActivePage(next);
  };

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const gap = 20;
    const page = Math.round(scroller.scrollLeft / (scroller.clientWidth + gap));
    setActivePage(Math.min(Math.max(page, 0), pageCount - 1));
  };

  const safeActivePage = Math.min(activePage, pageCount - 1);

  return (
    <section id="services" className="scroll-mt-24 bg-[#f7f9fd] py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          align="center"
          badge={data.badge}
          title={<>{data.title.normal} <span className="text-orange-500">{data.title.highlighted}</span></>}
          description={data.description}
        />
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className={
            isGrid
              ? "mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
              : "mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          {services.map((service, index) => {
            const Icon = serviceIcons[service.iconName] ?? FiTool;

            return (
              <ScrollReveal
                as="article"
                key={service.id}
                variant="up"
                delay={(index % 4) * 0.1}
                className={
                  isGrid
                    ? "group w-full shrink-0 snap-start sm:w-auto sm:shrink"
                    : "group w-full shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]"
                }
              >
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 ease-out hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl">
                  <div className="relative">
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      {service.image ? (
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-[#12477f]">
                          <Icon aria-hidden="true" size={44} />
                        </span>
                      )}
                    </div>
                    <span className="absolute bottom-0 left-1/2 flex h-16 w-16 border-4 border-white -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-[#12477f] text-white  transition-transform duration-700 ease-out group-hover:rotate-[360deg]">
                      <Icon aria-hidden="true" size={34} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-6 pt-14 text-center">
                    <h3 className="text-lg font-bold leading-6 text-[#12355d] sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-800">
                      {service.desc}
                    </p>
                    <Link
                      href={service.href}
                      className="mx-auto mt-2 inline-flex min-h-11 items-center gap-2 rounded-full  px-5 py-2.5 text-sm font-bold bg-orange-500 text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600"
                    >
                      {service.label}<FiArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {((isGrid && visible === 1) || (!isGrid && pageCount > 1)) && pageCount > 1 && (
          <div className={`mt-8 flex items-center justify-center gap-2 ${isGrid ? "sm:hidden" : ""}`}>
            {Array.from({ length: pageCount }).map((_, page) => (
              <button
                key={page}
                type="button"
                aria-label={`Go to slide ${page + 1}`}
                aria-current={safeActivePage === page}
                onClick={() => scrollToPage(page)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  safeActivePage === page
                    ? "w-7 bg-[#12477f]"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        )}

        {showViewAll && (
          <div className="mt-9 text-center">
            <Link
              href={data.button.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-base font-bold text-white transition bg-orange-500  shadow-lg shadow-orange-500/25 hover:bg-orange-600"
            >
              {data.button.label}<FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
