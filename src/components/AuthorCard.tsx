import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import type { Author } from "@/data/authors";
import { AuthorAvatar } from "@/components/AuthorAvatar";

export function AuthorCard({ author }: { author: Author }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-center gap-3">
        <AuthorAvatar author={author} size="md" />
        <div>
          <h3 className="text-base font-semibold text-slate-900">{author.name}</h3>
          <p className="text-xs font-medium text-brand-700">{author.role}</p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{author.shortBio}</p>
      <Link
        href={`/authors/${author.slug}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 transition hover:text-brand-800"
      >
        Read profile
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
