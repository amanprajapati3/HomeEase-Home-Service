import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FiArrowRight, FiClock, FiUser } from "react-icons/fi";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { site } from "@/data";
import BreadcrumbBanner from "@/app/components/common/BreadcrumbBanner";
import ScrollReveal from "@/app/components/common/ScrollReveal";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

function getBlogDetail(slug: string) {
  return site.blog.blogDetails.find((detail) => detail.slug.endsWith(`/${slug}`));
}

function getBlogCard(slug: string) {
  return site.blog.posts.find((post) => post.slug.endsWith(`/${slug}`));
}

export function generateStaticParams() {
  return site.blog.blogDetails.map((detail) => ({
    slug: detail.slug.split("/").pop() ?? detail.slug,
  }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogCard(slug);

  return {
    title: post ? `${post.title} | HomeEase` : "Blog | HomeEase",
    description: post?.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const detail = getBlogDetail(slug);
  const post = getBlogCard(slug);

  if (!detail || !post) notFound();

  const relatedPosts = site.blog.posts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);
  const highlightedIndex = post.title.lastIndexOf(detail.highlightedText);
  const articlePath = `/blog/${slug}`;
  const shareUrl = encodeURIComponent(articlePath);
  const shareText = encodeURIComponent(post.title);

  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: post.title,
          current: "Details",
          parent: { label: "Blog", href: "/blog" },
          home: { label: "Home", href: "/" },
          backgroundImage: site.team.breadcrumb.backgroundImage,
        }}
      />

      <main className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10 lg:px-10">
          <article className="min-w-0">
            <ScrollReveal variant="up">
              <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <FiUser aria-hidden="true" className="text-[#12477f]" />
                  By {post.author}
                </span>
                <span>{detail.publishedAt}</span>
                <span className="inline-flex items-center gap-2">
                  <FiClock aria-hidden="true" className="text-[#12477f]" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="mb-6 max-w-3xl text-2xl font-extrabold leading-tight text-[#12355d] sm:text-3xl">
                {highlightedIndex >= 0 ? (
                  <>
                    {post.title.slice(0, highlightedIndex)}
                    <span className="text-orange-500">
                      {post.title.slice(highlightedIndex)}
                    </span>
                  </>
                ) : (
                  post.title
                )}
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="scale" delay={0.05} className="relative mb-7 aspect-[1.75] overflow-hidden rounded-2xl bg-[#edf4ff] shadow-sm sm:rounded-3xl">
              <Image
                src={post.image}
                alt={detail.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 780px"
                className="object-cover"
              />
            </ScrollReveal>

            <div className="space-y-7">
              {detail.sections.map((section, index) => (
                <ScrollReveal
                  as="section"
                  key={section.heading}
                  id={`section-${index + 1}`}
                  variant="up"
                  className="scroll-mt-24"
                >
                  <h2 className="text-xl font-extrabold leading-snug text-[#12355d] sm:text-2xl">
                    {section.heading}
                  </h2>
                  <p className="mt-2 leading-7 text-slate-600">{section.content}</p>
                  <ol className="mt-4 space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <ScrollReveal as="li" key={item} variant="up" delay={itemIndex * 0.05} className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8f1ff] text-sm font-extrabold text-[#12477f]">
                          {itemIndex + 1}
                        </span>
                        <span className="pt-0.5 text-sm leading-6 text-slate-700 sm:text-base">
                          {item}
                        </span>
                      </ScrollReveal>
                    ))}
                  </ol>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal variant="up" className="relative isolate mt-9 overflow-hidden rounded-2xl border border-blue-100 bg-[#edf4ff] p-6 shadow-sm sm:rounded-3xl sm:p-8">
              <Image
                src={site.ctaBanner.bgImageUrl}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1024px) 100vw, 780px"
                className="object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-[#dceaff]/70" />
              <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-extrabold text-[#12355d]">
                    {detail.professionalHelp.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {detail.professionalHelp.description}
                  </p>
                </div>
                <Link
                  href={detail.professionalHelp.href}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600"
                >
                  {detail.professionalHelp.buttonLabel}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <h2 className="text-base font-extrabold text-[#12355d]">
                  {detail.shareLabel}
                </h2>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf4ff] text-[#12355d] transition-colors hover:bg-orange-500 hover:text-white"
                  >
                    <FaFacebookF size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf4ff] text-[#12355d] transition-colors hover:bg-orange-500 hover:text-white"
                  >
                    <FaXTwitter size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf4ff] text-[#12355d] transition-colors hover:bg-orange-500 hover:text-white"
                  >
                    <FaLinkedinIn size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on WhatsApp"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf4ff] text-[#12355d] transition-colors hover:bg-orange-500 hover:text-white"
                  >
                    <FaWhatsapp size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>

          <aside className="space-y-7">
            <ScrollReveal as="section" variant="right" className="rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_12px_30px_-18px_rgba(18,53,93,0.25)] sm:p-6">
              <h2 className="text-lg font-extrabold text-[#12355d]">
                {detail.tableOfContentsLabel}
              </h2>
              <ol className="mt-4 space-y-2">
                {detail.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}`}
                      className="flex items-start gap-2 rounded-lg bg-[#f3f7fd] px-3 py-2.5 text-sm font-semibold leading-5 text-[#173c69] transition-colors hover:bg-[#e6effc] hover:text-orange-600"
                    >
                      <span className="text-orange-500">{index + 1}.</span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </ScrollReveal>

            <ScrollReveal as="section" variant="right" delay={0.1} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="border-b border-orange-200 pb-3 text-lg font-extrabold text-[#12355d]">
                {detail.relatedArticlesLabel}
              </h2>
              <div className="mt-4 space-y-4">
                {relatedPosts.map((related, index) => (
                  <ScrollReveal key={related.id} variant="up" delay={index * 0.06}>
                    <Link
                      href={`/blog/${related.slug.split("/").pop()}`}
                      className="group flex items-center gap-3"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#edf4ff]">
                        <Image
                          src={related.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold leading-5 text-[#173c69] transition-colors group-hover:text-orange-600">
                          {related.title}
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {related.date}
                        </span>
                      </span>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </main>
    </>
  );
}
