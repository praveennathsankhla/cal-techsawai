import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Clock3 } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AuthorByline } from "@/components/AuthorByline";
import { AuthorAvatar } from "@/components/AuthorAvatar";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/i18n/navigation";
import { guideBySlug, guides } from "@/data/guides";
import { authorBySlug } from "@/data/authors";
import { toolBySlug } from "@/data/tools";
import { SITE } from "@/config/site";
import { alternatesFor, socialImages } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function generateStaticParams() {
  return guides.map((guide) => ({ locale: "en", slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "en") return {};

  const guide = guideBySlug(slug);
  if (!guide) return {};
  const author = authorBySlug(guide.authorSlug);
  const seoTitle = guide.metaTitle ?? guide.title;

  return {
    title: seoTitle,
    description: guide.description,
    authors: author ? [{ name: author.name }] : undefined,
    alternates: alternatesFor("en", `/guides/${guide.slug}`, { allowedLocales: ["en"] }),
    openGraph: {
      type: "article",
      title: seoTitle,
      description: guide.description,
      url: `${SITE.url}/en/guides/${guide.slug}`,
      siteName: SITE.name,
      locale: "en",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      authors: author ? [author.name] : undefined,
      images: socialImages.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: guide.description,
      images: socialImages.twitter,
    },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const author = authorBySlug(guide.authorSlug);
  const reviewer = authorBySlug(guide.reviewerSlug);
  const tool = toolBySlug(guide.toolSlug);
  const pageUrl = `${SITE.url}/en/guides/${guide.slug}`;

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: "en",
    articleSection: guide.category,
    image: `${SITE.url}${SITE.ogImage}`,
    author: author
      ? {
          "@type": "Person",
          name: author.name,
          jobTitle: author.role,
          url: `${SITE.url}/en/authors/${author.slug}`,
        }
      : { "@type": "Organization", name: SITE.name, url: SITE.url },
    reviewedBy: reviewer
      ? {
          "@type": "Person",
          name: reviewer.name,
          jobTitle: reviewer.role,
          url: `${SITE.url}/en/authors/${reviewer.slug}`,
        }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png`, width: 512, height: 512 },
    },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/en` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/en/guides` },
      { "@type": "ListItem", position: 3, name: guide.title, item: pageUrl },
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <article>
        <header className="border-b border-slate-200/70 bg-gradient-to-b from-brand-50/70 to-slate-50">
          <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:pb-12">
            <Breadcrumbs items={[{ label: "Guides", href: "/guides" }, { label: guide.title }]} />
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold capitalize text-brand-800 ring-1 ring-brand-100">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                  {guide.readingMinutes} min read
                </span>
              </div>
              <h1 className="mt-4 text-balance text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                {guide.title}
              </h1>
              <p className="mt-3 text-pretty text-base leading-relaxed text-slate-600">{guide.description}</p>
              <AuthorByline
                authorSlug={guide.authorSlug}
                reviewerSlug={guide.reviewerSlug}
                published={guide.published}
                updated={guide.updated}
                readingMinutes={guide.readingMinutes}
              />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
            <div className="min-w-0">
              <section className="rounded-2xl border border-brand-200 bg-brand-50/60 p-5 sm:p-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-brand-900">Key takeaways</h2>
                <ul className="mt-3 space-y-2.5">
                  {guide.keyTakeaways.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-brand-950">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="prose-custom mt-8 max-w-none">
                {guide.sections.map((section) => (
                  <section key={section.heading} id={slugify(section.heading)} className="scroll-mt-24">
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 60)}>{paragraph}</p>
                    ))}
                    {section.list && (
                      <ul>
                        {section.list.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {section.table && (
                      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <table className="w-full border-collapse text-left text-sm">
                          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                            <tr>
                              {section.table.headers.map((header) => (
                                <th key={header} className="border-b border-slate-200 px-4 py-2.5 font-semibold">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row) => (
                              <tr key={row.join("|")} className="border-b border-slate-100 last:border-0">
                                {row.map((cell, index) => (
                                  <td
                                    key={`${cell}-${index}`}
                                    className={index === 0 ? "px-4 py-2.5 font-medium text-slate-800" : "px-4 py-2.5 text-slate-600"}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}

                <section id="faq" className="scroll-mt-24">
                  <h2>Frequently asked questions</h2>
                  <div className="not-prose mt-4 space-y-3">
                    {guide.faqs.map((faq) => (
                      <details key={faq.q} className="group rounded-xl border border-slate-200 bg-white p-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-slate-900">
                          {faq.q}
                          <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </div>

              {author && (
                <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <AuthorAvatar author={author} size="lg" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Written by</p>
                      <h2 className="mt-1 text-lg font-bold text-slate-900">{author.name}</h2>
                      <p className="text-sm font-medium text-brand-700">{author.role}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{author.shortBio}</p>
                      <Link
                        href={`/authors/${author.slug}`}
                        className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
                      >
                        More about {author.name}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                  {reviewer && (
                    <p className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-500">
                      Reviewed by{" "}
                      <Link href={`/authors/${reviewer.slug}`} className="font-semibold text-slate-700 hover:text-brand-700">
                        {reviewer.name}
                      </Link>
                      , {reviewer.role.toLowerCase()}.
                    </p>
                  )}
                </section>
              )}

              <div className="mt-8">
                <Link
                  href="/guides"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-brand-700"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  All guides
                </Link>
              </div>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24">
              <nav aria-label="On this page" className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-slate-900">On this page</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {guide.sections.map((section) => (
                    <li key={section.heading}>
                      <a href={`#${slugify(section.heading)}`} className="text-slate-600 transition hover:text-brand-700">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#faq" className="text-slate-600 transition hover:text-brand-700">
                      Frequently asked questions
                    </a>
                  </li>
                </ul>
              </nav>

              {tool && (
                <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-800">Use the calculator</p>
                  <h2 className="mt-1.5 text-base font-bold text-slate-900">{tool.name}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tool.short}</p>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Open calculator
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>

      <JsonLd data={[article, breadcrumbs, faqPage]} />
    </>
  );
}
