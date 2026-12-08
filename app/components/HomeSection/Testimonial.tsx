"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiStar } from "react-icons/fi";
import { site } from "../../../data";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";

function getVisibleCount() {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

type TestimonialProps = {
  limit?: number;
  showViewAll?: boolean;
  layout?: "carousel" | "grid";
};

export default function Testimonial({
  limit,
  showViewAll = true,
  layout = "carousel",
}: TestimonialProps) {
  const data = site.testimonial;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(4);
  const items = limit ? data.testimonialItems.slice(0, limit) : data.testimonialItems;
  const total = items.length;
  const isGrid = layout === "grid";
  const pageCount = Math.max(1, Math.ceil(total / visible));

  useEffect(() => {
    const updateVisible = () => setVisible(getVisibleCount());
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const scrollToIndex = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const next = Math.min(Math.max(index, 0), total - 1);
    scroller.scrollTo({ left: next * scroller.clientWidth, behavior: "smooth" });
    setActive(next);
  };

  const scrollToPage = (page: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const gap = 24;
    const next = Math.min(Math.max(page, 0), pageCount - 1);
    scroller.scrollTo({ left: next * (scroller.clientWidth + gap), behavior: "smooth" });
    setActive(next);
  };

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    if (isGrid) {
      const gap = 24;
      const page = Math.round(scroller.scrollLeft / (scroller.clientWidth + gap));
      setActive(Math.min(Math.max(page, 0), pageCount - 1));
      return;
    }
    const index = Math.round(scroller.scrollLeft / scroller.clientWidth);
    setActive(Math.min(Math.max(index, 0), total - 1));
  };

  const safeActive = Math.min(active, (isGrid ? pageCount : total) - 1);

  if (isGrid) {
    return (
      <section id="testimonials" className="scroll-mt-24 bg-[#edf4ff] py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              badge={data.badge}
              title={<>{data.title.normal} <span className="text-orange-500">{data.title.highlighted}</span></>}
              description={data.description}
            />
            {showViewAll && (
              <Link
                href={data.button.href}
                className="inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-full  px-6 py-3 text-base font-bold bg-orange-500 text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 sm:self-auto"
              >
                {data.button.label}<FiArrowRight aria-hidden="true" />
              </Link>
            )}
          </div>

          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
          >
            {items.map((item, index) => (
              <ScrollReveal
                as="article"
                key={item.id}
                variant="up"
                delay={(index % 4) * 0.1}
                className="w-full shrink-0 snap-start sm:w-auto sm:shrink"
              >
                <div className="flex h-full flex-col rounded-2xl border border-white bg-white p-5 shadow-lg shadow-blue-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
                  <span className="font-serif text-5xl font-bold leading-none text-orange-500" aria-hidden="true">
                    &ldquo;
                  </span>
                  <p className="-mt-2 flex-1 text-sm leading-7 text-[#243d5c] sm:text-[15px]">
                    {item.quote}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={48}
                        height={48}
                        className="h-11 w-11 shrink-0 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-[#173c69]">{item.name}</p>
                        <p className="mt-0.5 truncate text-xs text-slate-500">{item.role}</p>
                      </div>
                    </div>
                    <span className="flex shrink-0 items-center gap-0.5 text-orange-500" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }, (_, index) => (
                        <FiStar key={index} aria-hidden="true" fill="currentColor" size={14} />
                      ))}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {pageCount > 1 && visible === 1 && (
            <div className="mt-8 flex items-center justify-center gap-2 sm:hidden">
              {Array.from({ length: pageCount }).map((_, page) => (
                <button
                  key={page}
                  type="button"
                  aria-label={`Go to testimonial slide ${page + 1}`}
                  aria-current={safeActive === page}
                  onClick={() => scrollToPage(page)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    safeActive === page ? "w-7 bg-[#12477f]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 overflow-x-hidden bg-[#edf4ff] py-8 sm:py-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
        <ScrollReveal variant="left" className="min-w-0">
          <div className="flex items-start justify-between gap-4">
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
            <div className="hidden shrink-0 items-center gap-3 pt-2 sm:flex">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => scrollToIndex(safeActive - 1)}
                disabled={safeActive === 0}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#12477f]/20 bg-white text-[#12477f] transition hover:bg-[#12477f] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#12477f]"
              >
                <FiArrowLeft aria-hidden="true" size={20} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => scrollToIndex(safeActive + 1)}
                disabled={safeActive === total - 1}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#12477f]/20 bg-white text-[#12477f] transition hover:bg-[#12477f] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#12477f]"
              >
                <FiArrowRight aria-hidden="true" size={20} />
              </button>
            </div>
          </div>
          {showViewAll && (
            <Link
              href={data.button.href}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#12477f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0c345e] sm:mt-7 sm:min-h-12 sm:px-6 sm:py-3 sm:text-base"
            >
              {data.button.label}
              <FiArrowRight aria-hidden="true" />
            </Link>
          )}
        </ScrollReveal>

        <ScrollReveal variant="right" delay={0.1} className="min-w-0 w-full">
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => (
              <figure
                key={item.id}
                className="w-full min-w-full shrink-0 snap-start px-0.5 sm:px-1"
              >
                <div className="rounded-2xl border border-white bg-white p-5 shadow-lg shadow-blue-950/5 sm:rounded-3xl sm:p-9">
                  <span
                    className="font-serif text-5xl font-bold leading-none text-orange-500 sm:text-6xl"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="-mt-2 text-base leading-7 text-[#243d5c] sm:text-xl sm:leading-9">
                    &ldquo; {item.quote} &rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:mt-7 sm:gap-5 sm:border-none sm:pt-0">
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={56}
                        height={56}
                        className="h-11 w-11 shrink-0 rounded-full object-cover sm:h-14 sm:w-14"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-[#173c69] sm:text-lg">
                          {item.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-slate-500 sm:mt-1 sm:text-sm">
                          {item.role}
                        </p>
                      </div>
                    </div>
                    <span
                      className="flex shrink-0 items-center gap-1 text-orange-500"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }, (_, index) => (
                        <FiStar
                          key={index}
                          aria-hidden="true"
                          fill="currentColor"
                          size={16}
                        />
                      ))}
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          {total > 1 && (
            <div className="mt-5 flex items-center justify-center gap-4 sm:mt-6 sm:justify-center">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={safeActive === index}
                    onClick={() => scrollToIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      safeActive === index
                        ? "w-7 bg-[#12477f]"
                        : "w-2.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
