import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "@/data";
import BreadcrumbBanner from "@/app/components/common/BreadcrumbBanner";
import ScrollReveal from "@/app/components/common/ScrollReveal";
import { TeamSkills } from "@/app/components/Section/team/Team";

type TeamPageProps = {
  params: Promise<{ slug: string }>;
};

const socialIcons: Record<string, IconType> = {
  phone: FiPhone,
  facebook: FaFacebookF,
  email: FiMail,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
};

function getMember(slug: string) {
  return site.team.members.find((member) => member.slug === slug);
}

export function generateStaticParams() {
  return site.team.members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: TeamPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getMember(slug);

  return {
    title: member ? `${member.name} | HomeEase Team` : "Our Team | HomeEase",
    description: member
      ? `${member.name}, ${member.designation} at HomeEase.`
      : site.team.description,
  };
}

export default async function TeamMemberPage({ params }: TeamPageProps) {
  const { slug } = await params;
  const member = getMember(slug);
  const detail = site.team.teamDetails.find((item) => item.slug === slug);

  if (!member || !detail) notFound();

  const otherMembers = site.team.members.filter((item) => item.slug !== slug);

  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: member.name,
          current: "Details",
          parent: { label: "Team", href: "/team" },
          home: { label: "Home", href: "/" },
          backgroundImage: site.team.breadcrumb.backgroundImage,
        }}
      />

      <main className="bg-white py-8 sm:py-10 lg:py-12">
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(280px,0.85fr)_1.15fr] md:gap-10 lg:gap-14 lg:px-10">
          <ScrollReveal variant="left" className="relative mx-auto aspect-[0.86] w-full max-w-[440px] overflow-hidden rounded-3xl bg-[#eaf1fb] shadow-[0_18px_45px_-22px_rgba(18,53,93,0.35)]">
            <Image
              src={member.image}
              alt={member.alt}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 440px"
              className="object-cover object-top"
            />
          </ScrollReveal>

          <ScrollReveal variant="right" delay={0.1} className="min-w-0">
            <span className="inline-flex rounded-full bg-[#edf4ff] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#12477f]">
              {detail.specialty}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#12355d] sm:text-4xl">
              {member.name}
            </h2>
            <p className="mt-1 text-lg font-semibold text-orange-500">
              {member.designation}
            </p>
            <p className="mt-4 leading-7 text-slate-600">{detail.bio}</p>
            <p className="mt-4 text-sm font-bold text-[#173c69]">
              <span className="text-orange-500">{detail.experience}</span> of
              professional experience
            </p>

            <div className="mt-6">
              <TeamSkills skills={detail.skills} />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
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
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf4ff] text-[#12355d] transition-colors hover:bg-orange-500 hover:text-white"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </ScrollReveal>
        </section>

        <section className="mx-auto mt-12 max-w-7xl px-5 sm:px-8 lg:mt-16 lg:px-10">
          <ScrollReveal variant="up" className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-orange-500">
              Certified specialists
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#12355d] sm:text-3xl">
              More of Our Team
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Meet the people ready to help with your home service needs.
            </p>
          </ScrollReveal>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {otherMembers.slice(0, 5).map((other, index) => (
              <ScrollReveal key={other.slug} variant="up" delay={index * 0.08}>
                <Link
                  href={other.href}
                  className="group block overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[1.15] overflow-hidden bg-[#edf4ff]">
                    <Image
                      src={other.image}
                      alt={other.alt}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 text-center sm:p-4">
                    <h3 className="text-sm font-extrabold text-[#12355d] transition-colors group-hover:text-orange-600 sm:text-base">
                      {other.name}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {other.designation}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
