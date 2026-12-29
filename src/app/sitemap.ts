import type { MetadataRoute } from "next";
import { categoryIds, tools } from "@/data/tools";
import { guides } from "@/data/guides";
import { authors } from "@/data/authors";
import { SITE } from "@/config/site";
import { canonicalUrl, languageAlternates } from "@/lib/seo";
import { localizedContent, toolHreflangLocales } from "@/data/content/localized";

const CONTENT_LOCALES = ["en", ...Object.keys(localizedContent)] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultModified = new Date(`${SITE.contentUpdated}T00:00:00Z`);

  // Hub pages: only publish locales that actually carry reviewed localized tool content.
  const hubPaths: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/tools", changeFrequency: "weekly", priority: 0.9 },
    ...categoryIds.map((category) => ({
      path: `/category/${category}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  const hubEntries: MetadataRoute.Sitemap = hubPaths.flatMap((entry) =>
    CONTENT_LOCALES.map((locale) => ({
      url: canonicalUrl(locale, entry.path),
      lastModified: defaultModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      alternates: { languages: languageAlternates(entry.path, CONTENT_LOCALES) },
    })),
  );

  // Tool pages: only publish English plus locales with real translated tool prose.
  const toolEntries: MetadataRoute.Sitemap = tools.flatMap((tool) => {
    const path = `/tools/${tool.slug}`;
    const allowedLocales = toolHreflangLocales(tool.slug);
    return allowedLocales.map((locale) => ({
      url: canonicalUrl(locale, path),
      lastModified: defaultModified,
      changeFrequency: "monthly" as const,
      priority: tool.popular ? 0.9 : 0.8,
      alternates: { languages: languageAlternates(path, allowedLocales) },
    }));
  });

  // Guides and authors exist as reviewed English-only pages.
  const guideEntries: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl("en", "/guides"),
      lastModified: defaultModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...guides.map((guide) => ({
      url: canonicalUrl("en", `/guides/${guide.slug}`),
      lastModified: new Date(`${guide.updated}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: canonicalUrl("en", "/authors"),
      lastModified: defaultModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...authors.map((author) => ({
      url: canonicalUrl("en", `/authors/${author.slug}`),
      lastModified: defaultModified,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];

  // Trust & legal pages: submit canonical English URLs to avoid 18× duplicate boilerplate.
  const legalEntries: MetadataRoute.Sitemap = [
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.5 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms-and-conditions", priority: 0.3 },
    { path: "/disclaimer", priority: 0.3 },
  ].map(({ path, priority }) => ({
    url: canonicalUrl("en", path),
    lastModified: defaultModified,
    changeFrequency: "yearly" as const,
    priority,
  }));

  return [...hubEntries, ...toolEntries, ...guideEntries, ...legalEntries];
}
