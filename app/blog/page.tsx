import type { Metadata } from "next";
import { PostCard } from "@/components/blog/post-card";
import { PostsFilter } from "@/components/blog/posts-filter";
import { TopicCard } from "@/components/blog/topic-card";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { Container } from "@/components/ui/container";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Блог о сайтах для бизнеса",
  description:
    "Сколько стоит сайт, что выбрать — лендинг или многостраничник, как не переплатить. Статьи о сайтах простым языком для предпринимателей.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <>
      <PageIntro
        label="Блог"
        title="О сайтах — без воды и терминов"
        lead="Разбираю вопросы, которые задают клиенты перед заказом сайта: цены, сроки, форматы, продвижение."
      />
      <section aria-label="Статьи" className="pb-20 md:pb-28">
        <Container>
          {posts.length > 0 ? (
            <PostsFilter
              tags={tags}
              extra={<TopicCard />}
              items={posts.map((post, i) => ({
                slug: post.slug,
                tags: post.tags,
                card: <PostCard post={post} headingLevel="h2" priority={i < 2} />,
              }))}
            />
          ) : (
            <p className="text-muted">Скоро здесь появятся статьи.</p>
          )}
        </Container>
      </section>
      <FinalCta />
    </>
  );
}
