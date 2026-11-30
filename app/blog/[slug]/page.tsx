import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/blog/mdx-components";
import { PostCard } from "@/components/blog/post-card";
import { Toc } from "@/components/blog/toc";
import { FinalCta } from "@/components/sections/final-cta";
import { Container } from "@/components/ui/container";
import { Glyph } from "@/components/ui/glyph";
import { JsonLd, postJsonLd } from "@/lib/jsonld";
import { formatDate, getAllPosts, getPost, getRelatedPosts, pluralMinutes } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { typo } from "@/lib/typo";
import { siteConfig } from "@/site.config";

/** Все статьи собираются на этапе сборки, неизвестный slug — сразу 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    article: { publishedTime: post.date, modifiedTime: post.updated, tags: post.tags },
  });
}

const prettyCode: PrettyCodeOptions = {
  theme: { light: "github-light-high-contrast", dark: "github-dark-dimmed" },
  keepBackground: false,
  defaultLang: "plaintext",
};

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.body,
    components: mdxComponents,
    options: {
      mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCode]] },
    },
  });

  const related = getRelatedPosts(slug, 2);

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <article>
        <header className="pt-10 pb-10 md:pt-16 md:pb-14">
          <Container>
            <nav aria-label="Хлебные крошки" className="eyebrow">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="link-underline">
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="link-underline">
                    Блог
                  </Link>
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 max-w-[22ch] font-display text-[clamp(1.5rem,1rem+3.2vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.03em] hyphens-manual">
              {typo(post.title)}
            </h1>
            <p className="mt-6 max-w-2xl text-lead text-muted">{typo(post.description)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
              <span className="font-semibold text-fg">{siteConfig.fullName}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{pluralMinutes(post.readingMinutes)} чтения</span>
            </div>
          </Container>
        </header>

        {post.cover ? (
          <Container className="mb-12 md:mb-16">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-2 md:aspect-[21/9]">
              <Image
                src={post.cover}
                alt={post.coverAlt ?? ""}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1200px) 1120px, 100vw"
                unoptimized={post.cover.endsWith(".svg")}
                className="object-cover"
              />
            </div>
          </Container>
        ) : null}

        <Container className="grid gap-12 pb-16 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:order-2 lg:col-span-3 lg:col-start-10">
            {/* На телефоне оглавление свёрнуто, чтобы не отодвигать текст статьи */}
            <details className="group rounded-2xl border border-line lg:hidden">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 font-semibold [&::-webkit-details-marker]:hidden">
                Содержание статьи
                <Glyph name="plus" size={20} className="transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <div className="px-5 pb-5">
                <Toc items={post.toc} hideLabel />
              </div>
            </details>
            <div className="hidden lg:sticky lg:top-28 lg:block">
              <Toc items={post.toc} />
            </div>
          </aside>
          <div className="prose-article min-w-0 lg:order-1 lg:col-span-8 lg:col-start-1">{content}</div>
        </Container>

        <Container>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-8 lg:w-2/3">
            <span className="eyebrow mr-2">Теги</span>
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className="rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-fg hover:text-fg"
              >
                {tag}
              </Link>
            ))}
          </div>
        </Container>
      </article>

      <FinalCta
        title="Нужен сайт, который работает?"
        text="Если после статьи остались вопросы — напишите. Разберу вашу ситуацию и подскажу, с чего начать, даже если пока только присматриваетесь."
        message={`Здравствуйте! Прочитал статью «${post.title}», хочу обсудить сайт`}
      />

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="border-t border-line py-16 md:py-24">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-title" className="font-display text-h2 font-semibold">
                Читайте также
              </h2>
              <Link href="/blog" className="group hidden items-center gap-2 font-semibold sm:inline-flex">
                <span className="link-underline">Все статьи</span>
                <Glyph name="arrow" size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </>
  );
}
