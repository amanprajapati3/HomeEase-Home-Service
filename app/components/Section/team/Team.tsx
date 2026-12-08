"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "@/data";
import BreadcrumbBanner from "../../common/BreadcrumbBanner";
import SectionHeading from "../../common/SectionHeading";
import ScrollReveal from "../../common/ScrollReveal";

const socialIcons: Record<string, IconType> = {
  phone: FiPhone,
  facebook: FaFacebookF,
  email: FiMail,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
};

type TeamSkill = {
  name: string;
  percentage: number;
};

export function TeamSkills({ skills }: { skills: TeamSkill[] }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let startTime: number | undefined;
    let frame = 0;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 3000;

    const animate = (time: number) => {
      startTime ??= time;
      const elapsed =
        duration === 0 ? 1 : Math.min((time - startTime) / duration, 1);
      setProgress(1 - (1 - elapsed) ** 3);

      if (elapsed < 1) frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="space-y-5">
      {skills.map((skill) => {
        const value = Math.round(skill.percentage * progress);
        return (
          <div key={skill.name}>
            <div className="mb-2 flex items-center justify-between gap-3 text-sm font-bold text-[#173c69]">
              <span>{skill.name}</span>
              <span>{value}%</span>
            </div>
            <div
              className="h-2.5 overflow-hidden rounded-full bg-[#e8eff8]"
              role="progressbar"
              aria-label={skill.name}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={value}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-orange-400"
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Team() {
  const data = site.team;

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

          {/* 3-Column Team Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {data.members.map((member, index) => (
              <ScrollReveal
                as="article"
                key={member.id}
                variant="scale"
                delay={(index % 3) * 0.1}
                className="group overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-[0_12px_30px_-12px_rgba(18,53,93,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-200 hover:shadow-[0_20px_40px_-14px_rgba(18,53,93,0.18)]"
              >
                {/* Portrait Frame with Slide-Up Social Overlay on Hover */}
                <div className="relative h-64 w-full overflow-hidden bg-[#eef5ff] sm:h-72">
                  <Image
                    src={member.image}
                    alt={member.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Hidden by default; slides up smoothly over bottom of image on hover */}
                  <div className="pointer-events-auto absolute inset-x-0 bottom-0 flex translate-y-0 items-center justify-center gap-3 bg-gradient-to-t from-[#071f3d]/95 via-[#0a2a52]/80 to-transparent px-4 pb-4 pt-10 opacity-100 transition-all duration-300 ease-out md:pointer-events-none md:translate-y-full md:opacity-0 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    {member.socials.map((social) => {
                      const Icon = socialIcons[social.platform] ?? FiPhone;
                      const isExternal = social.href.startsWith("http");

                      return (
                        <a
                          key={social.platform}
                          href={social.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          aria-label={`${member.name} ${social.platform}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#12355d] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-500 hover:text-white"
                        >
                          <Icon size={15} />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Only Name & Designation */}
                <div className="p-5 text-center sm:p-6">
                  <Link href={member.href} className="group/name inline-block">
                    <h3 className="text-lg font-extrabold tracking-tight text-[#12355d] transition-colors duration-200 group-hover/name:text-orange-500 sm:text-xl">
                      {member.name}
                    </h3>
                  </Link>
                  <p className="mt-1 text-sm font-medium text-slate-600">
                    {member.designation}
                  </p>
                  <Link
                    href={member.href}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#12477f] transition-colors hover:text-orange-600"
                  >
                    View Profile <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}