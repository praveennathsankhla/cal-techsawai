import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/i18n/navigation";
import { guides } from "@/data/guides";
import { authorBySlug } from "@/data/authors";
import { SITE } from "@/config/site";
import { alternatesFor, socialImages } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};

  const title = "Guides: Practical How-to Articles";
  const description =
    "Step-by-step guides for concrete, tiles, paint, lumber, fencing, yarn, PC power and candle making, each linked to a free calculator and reviewed by our editors.";

  return {
    title: { absolute: `${title} | ${SITE.name}` },
    description,
    alternates: alternatesFor("en", "/guides", { allowedLocales: ["en"] }),
    openGraph: {
      title,
      description,
      url: `${SITE.url}/en/guides`,
      siteName: SITE.name,
      locale: "en",
      type: "website",
      images: socialImages.openGraph,
    },
    twitter: { card: "summary_large_image", title, description, images: socialImages.twitter },
  };
}

export default async function GuidesPage({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "TechSawai Guides",
    description:
      "Practical how-to guides for construction estimating and hobby projects, each linked to a free calculator.",
    url: `${SITE.url}/en/guides`,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
    hasPart: guides.map((guide) => ({
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      url: `${SITE.url}/en/guides/${guide.slug}`,
      datePublished: guide.published,
      dateModified: guide.updated,
    })),
  };

  return (
    <>
      <PageHeader
        title="Guides"
        description="Practical, reviewed articles that explain the maths behind the calculators — and the ordering decisions that go with it."
        breadcrumb="Guides"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-8 flex items-center gap-2 text-sm text-slate-500">
          <BookOpen className="h-4 w-4 text-brand-600" aria-hidden="true" />
          {guides.length} in-depth guides, written and reviewed by the TechSawai team.
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => {
            const author = authorBySlug(guide.authorSlug);
            return (
              <article
                key={guide.slug}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-brand-300 hover:shadow-sm"
              >
                <span className="w-fit rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold capitalize text-brand-800">
                  {guide.category}
                </span>
                <h2 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-900">
                  <Link href={`/guides/${guide.slug}`} className="transition group-hover:text-brand-800">
                    {guide.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{guide.excerpt}</p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span className="truncate">{author ? `By ${author.name}` : "TechSawai"}</span>
                  <span className="inline-flex shrink-0 items-center gap-1">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {guide.readingMinutes} min
                  </span>
                </div>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 transition group-hover:text-brand-800"
                >
                  Read guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>

      <JsonLd data={collection} />
    </>
  );
}
