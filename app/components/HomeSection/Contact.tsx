import Image from "next/image";
import { FiArrowRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "../../../data";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";

const contactIcons: Record<string, IconType> = {
  phone: FiPhone,
  mail: FiMail,
  "map-pin": FiMapPin,
};

export default function Contact() {
  const data = site.contactSection;
  const email = data.contactItems.find((item) => item.iconName === "mail")?.values[0];

  return (
    <section id="contact" className="scroll-mt-24 bg-[#edf4ff] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-10">
        <ScrollReveal variant="left">
          <SectionHeading
            animate={false}
            badge={data.badge}
            title={<>{data.title.normal} <span className="text-orange-500">{data.title.highlighted}</span></>}
            description={data.description}
          />
          <div className="mt-8 space-y-5">
            {data.contactItems.map((item, index) => {
              const Icon = contactIcons[item.iconName] ?? FiMapPin;
              return (
                <ScrollReveal key={item.iconName} variant="up" delay={index * 0.1}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-white/70 hover:shadow-lg hover:shadow-blue-950/5">
                    <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#12477f] shadow-md ring-1 ring-blue-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-[#12477f] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#12477f]/25">
                      <Icon aria-hidden="true" size={26} className="transition-transform duration-300 group-hover:scale-110" />
                      <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-orange-500 opacity-0 transition-all duration-300 group-hover:opacity-100" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500 transition-colors duration-300 group-hover:text-orange-600">
                        {item.iconTitle}
                      </p>
                      <p className="mt-1 text-base font-semibold leading-7 text-[#173c69] transition-colors duration-300 group-hover:text-[#12477f] sm:text-lg">
                        {item.values.join(", ")}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </ScrollReveal>
        <ScrollReveal variant="right" delay={0.1} className="relative min-h-[440px] overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:p-10">
          <Image
            src={data.sideImage}
            alt="A welcoming modern home"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#12355d]/15" />
          <div className="relative z-10 mx-auto max-w-xl rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur sm:p-8">
            <form
              action={email ? `mailto:${email}` : data.button.href}
              method="post"
              encType="text/plain"
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-bold text-[#173c69]">
                  {data.form.nameLabel} <span className="text-orange-500">*</span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                  />
                </label>
                <label className="block text-sm font-bold text-[#173c69]">
                  {data.form.emailLabel} <span className="text-orange-500">*</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                  />
                </label>
              </div>
              <label className="block text-sm font-bold text-[#173c69]">
                {data.form.serviceLabel}
                <select
                  name="service"
                  defaultValue=""
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                >
                  <option value="">Choose a service</option>
                  {data.form.serviceOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-bold text-[#173c69]">
                {data.form.messageLabel} <span className="text-orange-500">*</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
              </label>
              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-base font-bold text-white transition hover:bg-orange-600"
              >
                {data.form.submitButtonText}<FiArrowRight aria-hidden="true" />
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
