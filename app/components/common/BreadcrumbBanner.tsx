import Image from "next/image";
import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

type BreadcrumbItem = {
  label: string;
  href: string;
};

export type BreadcrumbBannerData = {
  title: string;
  current: string;
  home: BreadcrumbItem;
  parent?: BreadcrumbItem;
  highlightedText?: string;
  backgroundImage?: string;
};

type BreadcrumbBannerProps = {
  breadcrumb: BreadcrumbBannerData;
};

export default function BreadcrumbBanner({ breadcrumb }: BreadcrumbBannerProps) {
  const highlightedIndex = breadcrumb.highlightedText
    ? breadcrumb.title.lastIndexOf(breadcrumb.highlightedText)
    : -1;
  const hasHighlightedTitle =
    highlightedIndex >= 0 && breadcrumb.highlightedText !== undefined;

  return (
    <section className="relative isolate overflow-hidden bg-[#e8f1ff]">
      <Image
        src={breadcrumb.backgroundImage ?? "/img11.jpg"}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 -z-0 bg-gradient-to-r from-[#edf5ff] via-[#e5efff]/55 to-[#dceaff]/25" />
      <div className="absolute inset-0 -z-0 bg-gradient-to-b from-white/10 via-transparent to-[#d8e8ff]/10" />

      <div className="relative z-10 mx-auto flex min-h-[340px] max-w-7xl items-center px-5 py-10 sm:px-8 sm:py-12 md:min-h-[385px] lg:px-10">
        <ScrollReveal variant="up" className="max-w-4xl">

          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-[#12355d] sm:text-5xl md:text-6xl">
            {hasHighlightedTitle ? (
              <>
                {breadcrumb.title.slice(0, highlightedIndex)}
                <span className="text-orange-500">
                  {breadcrumb.title.slice(highlightedIndex)}
                </span>
              </>
            ) : (
              breadcrumb.title
            )}
          </h1>

          <nav
            aria-label="Breadcrumb"
            className="mt-7 inline-flex max-w-full rounded-2xl border border-blue-100/90 bg-white/75 px-4 py-3 shadow-sm backdrop-blur-sm sm:rounded-full sm:px-6"
          >
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-semibold text-[#173c69] sm:gap-x-3 sm:text-base">
              <li className="inline-flex items-center gap-2">
                <FiHome aria-hidden="true" className="shrink-0 text-[#12477f]" size={20} />
                <Link
                  href={breadcrumb.home.href}
                  className="transition-colors hover:text-orange-600"
                >
                  {breadcrumb.home.label}
                </Link>
              </li>
              {breadcrumb.parent && (
                <li className="inline-flex items-center gap-2">
                  <FiChevronRight aria-hidden="true" className="shrink-0 text-slate-400" size={19} />
                  <Link
                    href={breadcrumb.parent.href}
                    className="transition-colors hover:text-orange-600"
                  >
                    {breadcrumb.parent.label}
                  </Link>
                </li>
              )}
              <li className="inline-flex items-center gap-2" aria-current="page">
                <FiChevronRight aria-hidden="true" className="shrink-0 text-slate-400" size={19} />
                <span className="text-orange-600">{breadcrumb.current}</span>
              </li>
            </ol>
          </nav>
        </ScrollReveal>
      </div>
    </section>
  );
}
