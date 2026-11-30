import { absoluteUrl } from "@/lib/links";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/site.config";

export const dynamic = "force-static";

function escape(s: string) {
  return s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);
}

export function GET() {
  const posts = getAllPosts();
  const items = posts
    .map(
      (p) => `    <item>
      <title>${escape(p.title)}</title>
      <link>${absoluteUrl(`/blog/${p.slug}`)}</link>
      <guid isPermaLink="true">${absoluteUrl(`/blog/${p.slug}`)}</guid>
      <description>${escape(p.description)}</description>
      <pubDate>${new Date(`${p.date}T09:00:00+05:00`).toUTCString()}</pubDate>
${p.tags.map((t) => `      <category>${escape(t)}</category>`).join("\n")}
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`Блог — ${siteConfig.name}, ${siteConfig.role.toLowerCase()}`)}</title>
    <link>${absoluteUrl("/blog")}</link>
    <description>Статьи о сайтах для бизнеса: цены, сроки, форматы, продвижение.</description>
    <language>ru</language>
    <atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${new Date(`${posts[0].date}T09:00:00+05:00`).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
