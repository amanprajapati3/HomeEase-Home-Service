import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiShield } from "react-icons/fi";
import { site } from "../../../data";
import ScrollReveal from "../common/ScrollReveal";

export default function Banner() {
  const data = site.banner[0];

  return (
    <section className="relative isolate min-h-[620px] overflow-hidden bg-[#f2f6fc] sm:min-h-[680px] lg:min-h-[calc(120svh-76px)]">
      <Image
        src={data.bgImageUrl}
        alt="A HomeEase professional providing home maintenance"
        fill
        priority
        sizes="100vw"
        className="object-cover  object-[62%_center]"
      />

      <div className="absolute inset-0 z-0 bg-white/25 md:bg-white/0 lg:bg-gradient-to-r lg:from-[#f7f9fd] lg:from-0% lg:via-[#f7f9fd]/95 lg:via-40% lg:to-transparent lg:to-55%" />

      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-12 sm:min-h-[680px] sm:px-8 lg:min-h-[calc(110svh-76px)] lg:px-10 lg:py-8">
        <div className="max-w-2xl lg:max-w-xl">
          <ScrollReveal variant="left" delay={0}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-bold text-[#17477b] shadow-sm backdrop-blur">
              <FiShield aria-hidden="true" className="text-orange-500" />
              {data.badge}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="left" delay={0.08}>
            <h1 className="max-w-xl text-4xl font-bold leading-[1.06] tracking-tight text-[#12355d] sm:text-5xl lg:text-6xl xl:text-[64px]">
              {data.title}{" "}
              <span className="text-orange-500">{data.highlightedTitle}</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="left" delay={0.16}>
            <p className="mt-5 max-w-lg text-base font-semibold leading-7 text-[#243d5c] sm:text-lg sm:leading-8 lg:text-lg">
              {data.desc}
            </p>
          </ScrollReveal>

          <div className="mt-7 flex flex-wrap gap-3">
            {data.buttons.map((button, index) => (
              <ScrollReveal key={button.label} variant="up" delay={0.22 + index * 0.08}>
                <Link
                  href={button.href}
                  className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition duration-200 hover:-translate-y-0.5 sm:text-base ${
                    button.variant === "primary"
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600"
                      : "border border-slate-200 bg-white/90 text-[#173c69] shadow-sm hover:border-blue-200 hover:bg-white"
                  }`}
                >
                  {button.label}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal variant="up" delay={0.36} className="mt-7 flex items-center gap-4">
            <div className="flex -space-x-3">
              {data.socialProof.avatarImages.map((src, index) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={42}
                  height={42}
                  className="h-10 w-10 rounded-full border-[3px] border-white object-cover shadow-sm"
                  priority={index < 3}
                />
              ))}
            </div>

            <div>
              <p className="text-lg font-extrabold leading-tight text-orange-500">
                {data.socialProof.ratingBadge}
              </p>
              <p className="text-sm font-semibold text-[#173c69]">
                {data.socialProof.label}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
