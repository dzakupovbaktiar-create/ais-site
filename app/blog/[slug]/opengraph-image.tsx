import { getAllPosts, getPost } from "@/lib/posts";
import { ogSize, renderOg } from "@/lib/og";
import { siteConfig } from "@/site.config";

export const alt = "Обложка статьи";
export const size = ogSize;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOg({
    eyebrow: `Блог · ${post?.tags[0] ?? "статья"}`,
    title: post?.title ?? "Статья",
    footer: `${siteConfig.role}, ${siteConfig.city}`,
  });
}
