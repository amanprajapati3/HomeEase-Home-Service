import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiPhone } from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "../../../data";
import ScrollReveal from "../common/ScrollReveal";

const ctaIcons: Record<string, IconType> = {
  "arrow-right": FiArrowRight,
  phone: FiPhone,
};

export default function CtaBanner() {
  const data = site.ctaBanner;

  return (
    <section id="cta" className="scroll-mt-24 bg-white py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal variant="scale" className="relative isolate overflow-hidden rounded-[2rem] px-6 py-8 text-center shadow-xl shadow-blue-950/10 sm:px-10 sm:py-10 lg:px-16 lg:py-12">
          <Image
            src={data.bgImageUrl}
            alt="HomeEase professional at work"
            fill
            sizes="(max-width: 1280px) 100vw, 80vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c345e]/92 via-[#12477f]/85 to-[#12355d]/70" />

          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              {data.badge}
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {data.title.normal}{" "}
              <span className="text-orange-500">{data.title.highlighted}</span>
            </h2>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {data.buttons.map((button, index) => {
                const Icon = ctaIcons[button.icon] ?? FiArrowRight;
                return (
                  <ScrollReveal key={button.label} variant="up" delay={0.1 + index * 0.08}>
                    <Link
                      href={button.href}
                      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition duration-200 hover:-translate-y-0.5 sm:text-base ${
                        button.variant === "primary"
                          ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600"
                          : "border border-white/60 bg-white/10 text-white backdrop-blur hover:border-white hover:bg-white hover:text-[#12477f]"
                      }`}
                    >
                      {button.label}
                      <Icon aria-hidden="true" />
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
