import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiArrowRight, FiGlobe } from "react-icons/fi";
import type { IconType } from "react-icons";
import { site } from "../../../../data";

const socialIcons: Record<string, IconType> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
};

const sectionHeadingClassName = "text-lg leading-7 font-bold text-white";

export default function Footer() {
  const data = site.footer;
  const email = site.contactSection.contactItems.find((item) => item.iconName === "mail")?.values[0];
  const legalColumn = data.columns.find((column) => column.title === "Legal");
  const linkColumns = data.columns.filter((column) => column.title !== "Legal");

  return (
    <footer className="bg-[#102f53] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-[1.4fr_0.9fr_1.1fr_1.5fr] lg:gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" aria-label="HomeEase home" className="inline-flex">
              <Image
                src={data.logoImage}
                alt="HomeEase"
                width={452}
                height={115}
                className="h-10 w-auto object-contain object-left sm:h-11"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-blue-100">{data.desc}</p>
            <nav aria-label="Social media" className="mt-6 flex gap-3">
              {data.socialLinks.map((social) => {
                const Icon = socialIcons[social.label] ?? FiGlobe;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`HomeEase on ${social.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:-translate-y-1 hover:scale-110 hover:border-orange-400 hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/40"
                  >
                    <Icon aria-hidden="true" size={16} />
                  </a>
                );
              })}
            </nav>
          </div>

          {linkColumns.map((column) => (
            <div key={column.title}>
              <h2 className={`${sectionHeadingClassName} mb-5`}>{column.title}</h2>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group relative inline-flex text-sm font-medium text-blue-100 transition-all duration-300 hover:-translate-y-0.5 hover:text-orange-300"
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-orange-400 transition-all duration-300 group-hover:w-full"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h2 className={sectionHeadingClassName}>{data.newsletter.title}</h2>
            <p className="mt-3 text-sm leading-6 text-blue-100">{data.newsletter.desc}</p>
            <form
              action={email ? `mailto:${email}` : "#"}
              method="post"
              encType="text/plain"
              className="mt-5 flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row"
            >
              <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder={data.newsletter.placeholder}
                className="h-14 w-full min-w-0 flex-none rounded-xl border border-white/20 bg-white px-4 text-base text-[#173c69] outline-none placeholder:text-slate-500 focus:ring-4 focus:ring-orange-400/30 sm:flex-1 lg:flex-none xl:flex-1"
              />
              <button
                type="submit"
                className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30"
              >
                {data.newsletter.buttonLabel}<FiArrowRight aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/20 pt-6 text-sm text-blue-100 md:flex-row md:items-center md:justify-between">
          {legalColumn && (
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
              {legalColumn.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative inline-flex text-sm transition-all duration-300 hover:-translate-y-0.5 hover:text-orange-300"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-orange-400 transition-all duration-300 group-hover:w-full"
                  />
                </Link>
              ))}
            </nav>
          )}
          <p className="mt-2 border-t border-white/10 pt-4 md:mt-0 md:border-t-0 md:pt-0">
            {data.copyright} Powered by{" "}
            <a
              href={data.poweredBy.href}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-orange-500 transition-colors duration-300 hover:text-orange-300"
            >
              {data.poweredBy.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
