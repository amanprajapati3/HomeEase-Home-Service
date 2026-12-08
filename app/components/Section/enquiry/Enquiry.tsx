"use client";

import { useState } from "react";
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "@/data";
import type { HomeServiceEnquiryPageData } from "@/data";
import SectionHeading from "../../common/SectionHeading";
import ScrollReveal from "../../common/ScrollReveal";

const highlightIcons: Record<string, IconType> = {
  clock: FiClock,
  shield: FiShield,
  "check-circle": FiCheckCircle,
};

const contactIcons: Record<string, IconType> = {
  phone: FiPhone,
  mail: FiMail,
  "map-pin": FiMapPin,
};

type EnquiryProps = {
  data?: HomeServiceEnquiryPageData;
};

export default function Enquiry({ data = site.enquiryPage }: EnquiryProps) {
  const contact = site.contactSection;
  const email = contact.contactItems.find((item) => item.iconName === "mail")?.values[0];
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "");
    const phone = String(fd.get("phone") || "");
    const userEmail = String(fd.get("email") || "");
    const service = String(fd.get("service") || "");
    const address = String(fd.get("address") || "");
    const date = String(fd.get("preferredDate") || "");
    const time = String(fd.get("preferredTime") || "");
    const message = String(fd.get("message") || "");

    const subject = encodeURIComponent(`${data.form.subjectPrefix}${service ? " - " + service : ""}`);
    const body = encodeURIComponent(
      `${data.form.nameLabel}: ${name}\n${data.form.phoneLabel}: ${phone}\n${data.form.emailLabel}: ${userEmail}\n${data.form.serviceLabel}: ${service}\n${data.form.addressLabel}: ${address}\n${data.form.dateLabel}: ${date}\n${data.form.timeLabel}: ${time}\n\n${data.form.messageLabel}:\n${message}`
    );
    window.location.href = `mailto:${email || ""}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    form.reset();
  };

  return (
    <section className="bg-[#f7f9fd] py-10 md:py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-10">
        <ScrollReveal variant="left">
          <SectionHeading
            animate={false}
            badge={data.badge}
            title={
              <>
                {data.title.normal}{" "}
                <span className="text-orange-500">{data.title.highlighted}</span>
              </>
            }
            description={data.description}
          />

          <div className="mt-8 space-y-4">
            {data.highlights.map((item, index) => {
              const Icon = highlightIcons[item.iconName] ?? FiCheckCircle;
              return (
                <ScrollReveal key={item.title} variant="up" delay={index * 0.08}>
                  <div className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-md">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                      <Icon aria-hidden="true" size={24} />
                    </span>
                    <div>
                      <p className="text-base font-bold text-[#12355d]">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-[#12477f] p-6 text-white shadow-lg shadow-blue-950/10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-300">
              {data.helpCard.eyebrow}
            </p>
            <p className="mt-2 text-xl font-bold leading-8">{data.helpCard.title}</p>
            <div className="mt-5 space-y-3">
              {contact.contactItems.map((item, index) => {
                const Icon = contactIcons[item.iconName] ?? FiMapPin;
                return (
                  <ScrollReveal key={item.iconName} variant="up" delay={index * 0.06} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-orange-300">
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-100/90">
                        {item.iconTitle}
                      </p>
                      <p className="mt-0.5 text-sm font-medium leading-6 text-white/95">
                        {item.values.join(", ")}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="right" className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-500">
            {data.form.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#12355d] sm:text-3xl">
            {data.form.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            {data.form.description}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-bold text-[#173c69]">
                {data.form.nameLabel} <span className="text-orange-500">*</span>
                <input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={data.form.namePlaceholder}
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
              </label>
              <label className="block text-sm font-bold text-[#173c69]">
                {data.form.phoneLabel} <span className="text-orange-500">*</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder={data.form.phonePlaceholder}
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-bold text-[#173c69]">
                {data.form.emailLabel} <span className="text-orange-500">*</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={data.form.emailPlaceholder}
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
              </label>
              <label className="block text-sm font-bold text-[#173c69]">
                {data.form.serviceLabel} <span className="text-orange-500">*</span>
                <select
                  name="service"
                  required
                  defaultValue=""
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                >
                  <option value="" disabled>
                    {data.form.servicePlaceholder}
                  </option>
                  {contact.form.serviceOptions.map((option) => (
                    <option key={option.value} value={option.label}>
                      {option.label}
                    </option>
                  ))}
                  <option value={data.form.otherServiceLabel}>{data.form.otherServiceLabel}</option>
                </select>
              </label>
            </div>

            <label className="block text-sm font-bold text-[#173c69]">
              {data.form.addressLabel} <span className="text-orange-500">*</span>
              <input
                name="address"
                required
                autoComplete="street-address"
                placeholder={data.form.addressPlaceholder}
                className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-bold text-[#173c69]">
                <span className="inline-flex items-center gap-2">
                  <FiCalendar aria-hidden="true" className="text-orange-500" />
                  {data.form.dateLabel}
                </span>
                <input
                  name="preferredDate"
                  type="date"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
              </label>
              <label className="block text-sm font-bold text-[#173c69]">
                <span className="inline-flex items-center gap-2">
                  <FiClock aria-hidden="true" className="text-orange-500" />
                  {data.form.timeLabel}
                </span>
                <select
                  name="preferredTime"
                  defaultValue=""
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                >
                  <option value="">{data.form.timePlaceholder}</option>
                  {data.form.timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-sm font-bold text-[#173c69]">
              {data.form.messageLabel} <span className="text-orange-500">*</span>
              <textarea
                name="message"
                required
                rows={4}
                placeholder={data.form.messagePlaceholder}
                className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-normal outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-base font-bold text-white transition hover:bg-orange-600"
            >
              {data.form.submitLabel}
              <FiArrowRight aria-hidden="true" />
            </button>

            {submitted && (
              <p className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700" role="status">
                {data.form.successMessage}
              </p>
            )}

            <p className="text-xs leading-5 text-slate-500">{data.form.note}</p>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
