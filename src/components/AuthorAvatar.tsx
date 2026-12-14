import { cn } from "@/lib/utils";
import type { Author } from "@/data/authors";

const sizes = {
  sm: "h-8 w-8 text-[0.65rem]",
  md: "h-11 w-11 text-sm",
  lg: "h-16 w-16 text-lg",
} as const;

export function AuthorAvatar({
  author,
  size = "md",
  className,
}: {
  author: Author;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-bold text-white shadow-sm ring-2 ring-white",
        author.accent,
        sizes[size],
        className,
      )}
    >
      {author.initials}
    </span>
  );
}
