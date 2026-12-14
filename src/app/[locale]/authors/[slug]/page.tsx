import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3, MapPin } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AuthorAvatar } from "@/components/AuthorAvatar";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/i18n/navigation";
import { authorBySlug, authors } from "@/data/authors";
import { guidesByAuthor } from "@/data/guides";
import { SITE } from "@/config/site";
import { alternatesFor, socialImages } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return authors.map((author) => ({ locale: "en", slug: author.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "en") return {};

  const author = authorBySlug(slug);
  if (!author) return {};

  const title = `${author.name} — ${author.role}`;
  return {
    title,
    description: author.shortBio,
    alternates: alternatesFor("en", `/authors/${author.slug}`, { allowedLocales: ["en"] }),
    openGraph: {
      title,
      description: author.shortBio,
      url: `${SITE.url}/en/authors/${author.slug}`,
      siteName: SITE.name,
      locale: "en",
      type: "profile",
      images: socialImages.openGraph,
    },
    twitter: { card: "summary_large_image", title, description: author.shortBio, images: socialImages.twitter },
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  const author = authorBySlug(slug);
  if (!author) notFound();

  const authored = guidesByAuthor(author.slug);
  const pageUrl = `${SITE.url}/en/authors/${author.slug}`;

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role,
    description: author.shortBio,
    url: pageUrl,
    worksFor: { "@type": "Organization", name: SITE.name, url: SITE.url },
    knowsAbout: author.expertise,
    address: { "@type": "PostalAddress", addressLocality: author.location },
  };

  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: person,
    url: pageUrl,
    inLanguage: "en",
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/en` },
      { "@type": "ListItem", position: 2, name: "Our team", item: `${SITE.url}/en/authors` },
      { "@type": "ListItem", position: 3, name: author.name, item: pageUrl },
    ],
  };

  return (
    <>
      <section className="border-b border-slate-200/70 bg-gradient-to-b from-brand-50/70 to-slate-50">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:pb-12">
          <Breadcrumbs items={[{ label: "Our team", href: "/authors" }, { label: author.name }]} />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <AuthorAvatar author={author} size="lg" className="h-20 w-20 text-xl" />
            <div>
              <h1 className="text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                {author.name}
              </h1>
              <p className="mt-1 text-base font-semibold text-brand-700">{author.role}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {author.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  With TechSawai since {author.joined}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <div>
            <div className="prose-custom max-w-none">
              {author.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 60)}>{paragraph}</p>
              ))}
            </div>

            <section className="mt-8">
              <h2 className="text-lg font-bold tracking-tight text-slate-900">Areas of expertise</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {author.expertise.map((item) => (
                  <li key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <h2 className="text-lg font-bold tracking-tight text-slate-900">Guides by {author.name}</h2>
              {authored.length === 0 ? (
                <p className="mt-3 text-sm text-slate-600">No guides published yet.</p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {authored.map((guide) => (
                    <li key={guide.slug} className="rounded-xl border border-slate-200 bg-white p-4">
                      <Link href={`/guides/${guide.slug}`} className="font-semibold text-slate-900 hover:text-brand-700">
                        {guide.title}
                      </Link>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{guide.excerpt}</p>
                      <p className="mt-2 text-xs text-slate-500">
                        {guide.readingMinutes} min read · Updated {guide.updated}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <div className="mt-8">
              <Link
                href="/authors"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-brand-700"
              >
                <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />
                Back to the team
              </Link>
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900">Contact</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Corrections and questions about a guide can be sent to the TechSawai team.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-3 inline-flex break-all text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              {SITE.email}
            </a>
          </aside>
        </div>
      </div>

      <JsonLd data={[person, profile, breadcrumbs]} />
    </>
  );
}
