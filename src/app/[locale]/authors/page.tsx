import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { AuthorCard } from "@/components/AuthorCard";
import { JsonLd } from "@/components/JsonLd";
import { authors } from "@/data/authors";
import { SITE } from "@/config/site";
import { alternatesFor, socialImages } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};

  const title = "Our Team and Editorial Standards";
  const description =
    "Meet the people who build and review TechSawai calculators and guides, and read the standards we use for formulas, corrections and updates.";

  return {
    title: { absolute: `${title} | ${SITE.name}` },
    description,
    alternates: alternatesFor("en", "/authors", { allowedLocales: ["en"] }),
    openGraph: {
      title,
      description,
      url: `${SITE.url}/en/authors`,
      siteName: SITE.name,
      locale: "en",
      type: "website",
      images: socialImages.openGraph,
    },
    twitter: { card: "summary_large_image", title, description, images: socialImages.twitter },
  };
}

export default async function AuthorsPage({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "TechSawai Team",
    description: "The people who build and review TechSawai calculators and guides.",
    url: `${SITE.url}/en/authors`,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
    hasPart: authors.map((author) => ({
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      url: `${SITE.url}/en/authors/${author.slug}`,
    })),
  };

  return (
    <>
      <PageHeader
        title="Our team"
        description="TechSawai is built and reviewed by a small team. These are the people responsible for the calculators, the guides and the corrections."
        breadcrumb="Our team"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid gap-6 sm:grid-cols-2">
          {authors.map((author) => (
            <AuthorCard key={author.slug} author={author} />
          ))}
        </div>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-brand-700" aria-hidden="true" />
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Editorial standards</h2>
          </div>
          <div className="prose-custom mt-4 max-w-none">
            <p>
              Every calculator on TechSawai uses a published formula, and every result is rounded only at the point of
              display. Guides are written by a named author, reviewed by a second member of the team, and dated with the
              day they were published or last changed.
            </p>
            <p>
              We separate planning estimates from professional advice. Construction quantities are affected by local
              codes, site conditions and the products you buy, so the guides explain the assumptions rather than
              pretending a single number is always correct.
            </p>
            <p>
              If you find an error, email{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the page URL and the number you expected. We
              reproduce the calculation by hand, correct the page if needed, and update the date so readers can see that
              it changed.
            </p>
          </div>
          <ul className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            {[
              "Named authors and reviewers on every guide",
              "Formulas shown in full, with a worked example",
              "Published and updated dates kept accurate",
              "Reader corrections checked by hand",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <JsonLd data={collection} />
    </>
  );
}
