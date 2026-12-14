import { Link } from "@/i18n/navigation";
import { authorBySlug } from "@/data/authors";
import { AuthorAvatar } from "@/components/AuthorAvatar";

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function AuthorByline({
  authorSlug,
  reviewerSlug,
  published,
  updated,
  readingMinutes,
}: {
  authorSlug: string;
  reviewerSlug?: string;
  published: string;
  updated: string;
  readingMinutes: number;
}) {
  const author = authorBySlug(authorSlug);
  const reviewer = reviewerSlug ? authorBySlug(reviewerSlug) : undefined;
  if (!author) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-500">
      <div className="flex items-center gap-2.5">
        <AuthorAvatar author={author} size="sm" />
        <span>
          By{" "}
          <Link
            href={`/authors/${author.slug}`}
            className="font-semibold text-slate-800 transition hover:text-brand-700"
          >
            {author.name}
          </Link>
          {reviewer && (
            <>
              {" · Reviewed by "}
              <Link
                href={`/authors/${reviewer.slug}`}
                className="font-semibold text-slate-800 transition hover:text-brand-700"
              >
                {reviewer.name}
              </Link>
            </>
          )}
        </span>
      </div>
      <span aria-hidden="true" className="text-slate-300">
        |
      </span>
      <span>Published {formatDate(published)}</span>
      <span aria-hidden="true" className="text-slate-300">
        |
      </span>
      <span>{readingMinutes} min read</span>
      {updated !== published && (
        <>
          <span aria-hidden="true" className="text-slate-300">
            |
          </span>
          <span>Updated {formatDate(updated)}</span>
        </>
      )}
    </div>
  );
}
