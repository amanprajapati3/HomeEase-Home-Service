"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowRight, FiClock, FiUser } from "react-icons/fi";
import { site } from "../../../data";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";

function getVisibleCount() {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

type BlogProps = {
  limit?: number;
  showViewAll?: boolean;
  layout?: "carousel" | "grid";
};

export default function Blog({
  limit = 4,
  showViewAll = true,
  layout = "carousel",
}: BlogProps) {
  const data = site.blog;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(4);
  const [activePage, setActivePage] = useState(0);

  const posts = data.posts.slice(0, limit);
  const total = posts.length;
  const pageCount = Math.max(1, Math.ceil(total / visible));
  const isGrid = layout === "grid";

  useEffect(() => {
    const updateVisible = () => setVisible(getVisibleCount());
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const scrollToPage = (page: number) => {
    const next = Math.min(Math.max(page, 0), pageCount - 1);
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const gap = 24;
    scroller.scrollTo({ left: next * (scroller.clientWidth + gap), behavior: "smooth" });
    setActivePage(next);
  };

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const gap = 24;
    const page = Math.round(scroller.scrollLeft / (scroller.clientWidth + gap));
    setActivePage(Math.min(Math.max(page, 0), pageCount - 1));
  };

  const safeActivePage = Math.min(activePage, pageCount - 1);

  return (
    <section id="blog" className="scroll-mt-24 bg-white py-8 md:py-12">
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
          className={
            isGrid
              ? "flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
              : "flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          {posts.map((post, index) => (
            <ScrollReveal
              as="article"
              key={post.id}
              variant="up"
              delay={(index % 4) * 0.1}
              className={
                isGrid
                  ? "w-full shrink-0 snap-start sm:w-auto sm:shrink"
                  : "w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
              }
            >
              <div className="h-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <Link
                  href={`/blog/${post.slug.split("/").pop()}`}
                  className="group block h-full"
                >
                  <div className="relative aspect-[1.65] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-orange-600 shadow-sm">
                      {post.date}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl  lg:min-h-[100px] font-bold leading-snug text-[#173c69] transition-colors group-hover:text-orange-600 sm:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
                      <span className="inline-flex font-semibold items-center gap-1.5">
                        <FiUser aria-hidden="true" className="text-orange-500 text-xl" />
                        {post.author}
                      </span>
                      <span className="inline-flex font-semibold items-center gap-1"><FiClock aria-hidden="true" className="text-orange-500 text-xl" />{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {((isGrid && visible === 1) || (!isGrid && pageCount > 1)) && pageCount > 1 && (
          <div className={`mt-8 flex items-center justify-center gap-2 ${isGrid ? "sm:hidden" : ""}`}>
            {Array.from({ length: pageCount }).map((_, page) => (
              <button
                key={page}
                type="button"
                aria-label={`Go to blog slide ${page + 1}`}
                aria-current={safeActivePage === page}
                onClick={() => scrollToPage(page)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  safeActivePage === page ? "w-7 bg-[#12477f]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
