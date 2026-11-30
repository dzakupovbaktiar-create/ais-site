import { getAllPosts } from "@/lib/posts";
import { PostCard } from "../blog/post-card";
import { TopicCard } from "../blog/topic-card";
import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { Stagger, StaggerItem } from "../ui/motion";
import { SectionHeader } from "../ui/section-header";

export function LatestPosts({ index }: { index: string }) {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="blog-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeader
          id="blog-title"
          index={index}
          label="Блог"
          title="Пишу о сайтах простым языком"
          lead="Цены, сроки, частые ошибки — чтобы вы принимали решения с открытыми глазами."
          action={
            <ButtonLink href="/blog" variant="outline" arrow className="self-start md:self-auto">
              Все статьи
            </ButtonLink>
          }
        />
        <Stagger as="ul" className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {posts.map((post) => (
            <StaggerItem as="li" key={post.slug}>
              <PostCard post={post} />
            </StaggerItem>
          ))}
          {posts.length < 3 ? (
            <StaggerItem as="li" className={posts.length === 2 ? "sm:col-span-2 lg:col-span-1" : undefined}>
              <TopicCard />
            </StaggerItem>
          ) : null}
        </Stagger>
      </Container>
    </section>
  );
}
