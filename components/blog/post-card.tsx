import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate, pluralMinutes } from "@/lib/posts";
import { cn } from "@/lib/cn";

type Props = {
  post: Pick<PostMeta, "slug" | "title" | "description" | "date" | "tags" | "cover" | "coverAlt" | "readingMinutes">;
  headingLevel?: "h2" | "h3";
  className?: string;
  /** Карточки на первом экране грузим сразу, без lazy. */
  priority?: boolean;
};

export function PostCard({ post, headingLevel: Heading = "h3", className, priority }: Props) {
  return (
    <article className={cn("group relative flex h-full flex-col", className)}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-2">
        {post.cover ? (
          <Image
            src={post.cover}
            alt={post.coverAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            loading={priority ? "eager" : "lazy"}
            unoptimized={post.cover.endsWith(".svg")}
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
          />
        ) : null}
      </div>
      <div className="eyebrow mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{pluralMinutes(post.readingMinutes)} чтения</span>
      </div>
      <Heading className="mt-3 text-h3 font-bold transition-colors group-hover:text-accent">
        {/* Растянутая ссылка: кликабельна вся карточка, но в доступном дереве одна ссылка */}
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {post.title}
        </Link>
      </Heading>
      <p className="mt-2 line-clamp-3 text-muted">{post.description}</p>
      {post.tags.length > 0 ? (
        <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Теги">
          {post.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
