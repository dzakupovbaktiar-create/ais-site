import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  /** Для статей: тип og "article" и дата. */
  article?: { publishedTime: string; modifiedTime?: string; tags?: string[] };
};

/**
 * Единая сборка metadata: canonical, Open Graph и Twitter для каждой страницы.
 * OG-картинка подтягивается из файлов opengraph-image.tsx автоматически.
 */
export function pageMetadata({ title, description, path, article }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: `${siteConfig.name} — ${siteConfig.role}`,
      locale: "ru_RU",
      type: article ? "article" : "website",
      ...(article
        ? {
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: [siteConfig.fullName],
            tags: article.tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
