"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiZoomIn,
} from "react-icons/fi";
import { site } from "@/data";
import BreadcrumbBanner from "../../common/BreadcrumbBanner";
import SectionHeading from "../../common/SectionHeading";
import ScrollReveal from "../../common/ScrollReveal";

export default function Gallery() {
  const data = site.gallery;
  const [selectedCategory, setSelectedCategory] = useState<string>(
    data.categories[0] ?? "All Work"
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All Work"
      ? data.items
      : data.items.filter((item) => item.category === selectedCategory);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const handlePrev = () => {
    if (filteredItems.length === 0 || lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNext = () => {
    if (filteredItems.length === 0 || lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const isBentoDefault =
    selectedCategory === "All Work" && filteredItems.length >= 7;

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

          {/* Filter Pills */}
          <ScrollReveal variant="up" delay={0.05} className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {data.categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 sm:text-sm ${
                    active
                      ? "bg-orange-500 text-white shadow-md shadow-orange-500/25"
                      : "border border-slate-200 bg-[#f4f8ff] text-[#12355d] hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </ScrollReveal>

          {/* Bento Gallery Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            {filteredItems.map((item, idx) => {
              const bentoClass = isBentoDefault
                ? idx === 0
                  ? "sm:col-span-2 lg:col-span-7 h-[280px] sm:h-[340px]"
                  : idx === 1
                    ? "lg:col-span-5 h-[280px] sm:h-[340px]"
                    : idx === 2
                      ? "lg:col-span-4 h-[260px] sm:h-[290px]"
                      : idx === 3
                        ? "lg:col-span-4 h-[260px] sm:h-[290px]"
                        : idx === 4
                          ? "lg:col-span-4 h-[260px] sm:h-[290px]"
                          : "lg:col-span-6 h-[260px] sm:h-[290px]"
                : "h-[260px] sm:h-[280px] lg:col-span-4";

              return (
                <ScrollReveal key={item.id} variant="scale" delay={(idx % 6) * 0.06} className={bentoClass}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${item.title} in full screen`}
                    className="group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-blue-950/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071b33]/85 via-[#071b33]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  {/* Top Category Pill */}
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#12355d] shadow-sm backdrop-blur-sm">
                    {item.badge}
                  </span>

                  {/* Hover Zoom Icon */}
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 flex h-10 w-10 scale-90 items-center justify-center rounded-full bg-orange-500 text-white opacity-0 shadow-lg shadow-orange-500/35 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                  >
                    <FiZoomIn size={18} />
                  </span>

                  {/* Bottom Title */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                      {item.title}
                    </p>
                  </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Next / Previous / Close Controls */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041021]/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0a2342] shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image modal"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#071b33]/85 text-white transition-colors duration-200 hover:bg-orange-500"
            >
              <FiX size={20} />
            </button>

            {/* Previous Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#071b33]/85 text-white transition-all duration-200 hover:scale-105 hover:bg-orange-500 sm:left-4"
              >
                <FiChevronLeft size={22} />
              </button>
            )}

            {/* Next Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#071b33]/85 text-white transition-all duration-200 hover:scale-105 hover:bg-orange-500 sm:right-4"
              >
                <FiChevronRight size={22} />
              </button>
            )}

            {/* Main Modal Image */}
            <div className="relative h-[320px] w-full bg-[#051529] sm:h-[460px] lg:h-[520px]">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>

            {/* Modal Footer Caption */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#071b33] px-5 py-4 text-white sm:px-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  {activeItem.badge}
                </span>
                <h3 className="text-base font-extrabold sm:text-lg">
                  {activeItem.title}
                </h3>
              </div>
              <span className="text-xs font-semibold text-blue-200/80 sm:text-sm">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}