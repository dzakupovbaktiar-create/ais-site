import "server-only";

import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import { cache } from "react";
import { typo } from "./typo";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

export type PostFrontmatter = {
  title: string;
  description: string;
  date: string;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  updated?: string;
  draft?: boolean;
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  readingMinutes: number;
};

export type Post = PostMeta & {
  body: string;
  toc: TocItem[];
};

export type TocItem = { id: string; title: string; level: 2 | 3 };

function assertFrontmatter(data: Record<string, unknown>, file: string): PostFrontmatter {
  for (const key of ["title", "description", "date"] as const) {
    if (typeof data[key] !== "string" && !(data[key] instanceof Date)) {
      throw new Error(`[blog] ${file}: в frontmatter нет поля «${key}»`);
    }
  }
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
  return {
    ...(data as PostFrontmatter),
    date,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
  };
}

/** Время чтения: ~180 слов в минуту (средняя скорость чтения на русском). */
function readingTime(text: string) {
  const words = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

/** Оглавление из заголовков ## и ###. Slug совпадает с id, который ставит rehype-slug. */
function extractToc(body: string): TocItem[] {
  const slugger = new GithubSlugger();
  const withoutCode = body.replace(/```[\s\S]*?```/g, "");
  const items: TocItem[] = [];
  for (const match of withoutCode.matchAll(/^(#{2,3})\s+(.+)$/gm)) {
    const title = match[2].replace(/[*_`]/g, "").trim();
    items.push({ id: slugger.slug(title), title, level: match[1].length as 2 | 3 });
  }
  return items;
}

const readAll = cache((): Post[] => {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const fm = assertFrontmatter(data, file);
      return {
        ...fm,
        slug: file.replace(/\.mdx$/, ""),
        body: content,
        readingMinutes: readingTime(content),
        toc: extractToc(content),
      };
    })
    .filter((p) => process.env.NODE_ENV === "development" || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
});

/** Метаданные для вывода на сайте; заголовки и описания — с русской типографикой. */
export function getAllPosts(): PostMeta[] {
  return readAll().map((p) => ({
    slug: p.slug,
    title: typo(p.title),
    description: typo(p.description),
    date: p.date,
    updated: p.updated,
    tags: p.tags,
    cover: p.cover,
    coverAlt: p.coverAlt,
    draft: p.draft,
    readingMinutes: p.readingMinutes,
  }));
}

export function getPost(slug: string): Post | undefined {
  return readAll().find((p) => p.slug === slug);
}

export function getAllTags(): string[] {
  return [...new Set(getAllPosts().flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b, "ru"));
}

/** «Читайте также»: сначала статьи с общими тегами, затем самые свежие. */
export function getRelatedPosts(slug: string, limit = 2): PostMeta[] {
  const current = getPost(slug);
  if (!current) return [];
  return getAllPosts()
    .filter((p) => p.slug !== slug)
    .map((p) => ({ post: p, score: p.tags.filter((t) => current.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || (a.post.date < b.post.date ? 1 : -1))
    .slice(0, limit)
    .map(({ post }) => post);
}

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" });

export function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00`));
}

export function pluralMinutes(n: number) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} минута`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} минуты`;
  return `${n} минут`;
}
