import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { site } from "@/data";
import BreadcrumbBanner from "@/app/components/common/BreadcrumbBanner";
import Process from "@/app/components/HomeSection/Process";
import ScrollReveal from "@/app/components/common/ScrollReveal";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

function getService(slug: string) {
  return site.service.services.find((service) => service.slug === slug);
}

function getServiceDetail(slug: string) {
  return site.service.serviceDetails.find((detail) => detail.slug === slug);
}

export function generateStaticParams() {
  return site.service.serviceDetails.map((detail) => ({ slug: detail.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  const detail = getServiceDetail(slug);

  return {
    title: service ? `${service.title} | HomeEase` : "Services | HomeEase",
    description: detail?.description,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  const detail = getServiceDetail(slug);

  if (!service || !detail) notFound();

  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: service.title,
          current: "Details",
          parent: { label: "Services", href: "/service" },
          home: { label: "Home", href: "/" },
          backgroundImage: "/img14.jpg",
        }}
      />

      <main className="bg-white pt-8 md:pt-12">
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <ScrollReveal variant="left" className="relative mx-auto w-full max-w-[560px] pb-9 pr-8 sm:pb-10 sm:pr-10">
            <div className="relative aspect-[1.08] overflow-hidden rounded-[1.75rem] bg-[#edf4ff] shadow-[0_20px_50px_-25px_rgba(18,53,93,0.3)] sm:rounded-[2rem]">
              <Image
                src={detail.mainImage}
                alt={detail.mainImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-cover"
              />
            </div>

            <div className="absolute right-0 top-5 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-white bg-white text-center shadow-[0_12px_30px_-10px_rgba(18,53,93,0.3)] sm:right-1 sm:top-7 sm:h-28 sm:w-28">
              <span className="text-2xl font-black leading-none text-orange-500 sm:text-3xl">
                {detail.yearsExpertise}
              </span>
              <span className="mt-1 max-w-16 text-[10px] font-extrabold leading-3 text-[#173c69] sm:text-xs">
                {detail.yearsLabel}
              </span>
            </div>

            <div className="absolute bottom-0 right-0 flex h-36 w-40 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#edf4ff] shadow-xl sm:h-44 sm:w-48">
              <Image
                src={detail.technicianImage}
                alt={detail.technicianImageAlt}
                fill
                sizes="(max-width: 640px) 160px, 192px"
                className="object-contain"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={0.1} className="max-w-2xl">
            <span className="inline-flex rounded-full border border-blue-100 bg-[#f1f6ff] px-3 py-1.5 text-xs font-bold text-[#12477f]">
              {detail.badge}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#12355d] sm:text-4xl lg:text-[2.75rem]">
              {detail.title.normal}{" "}
              <span className="text-orange-500">{detail.title.highlighted}</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              {detail.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {detail.features.map((feature, index) => (
                <ScrollReveal
                  as="li"
                  key={feature}
                  variant="up"
                  delay={index * 0.06}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#173c69] sm:text-base"
                >
                  <FiCheckCircle
                    aria-hidden="true"
                    className="shrink-0 text-orange-500"
                    size={19}
                  />
                  {feature}
                </ScrollReveal>
              ))}
            </ul>

            <Link
              href={detail.button.href}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600 sm:text-base"
            >
              {detail.button.label}
              <FiArrowRight aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </section>
      </main>
      <Process/>
    </>
  );
}
