import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/links";

export default function robots(): MetadataRoute.Robots {
  // На превью-деплоях Vercel запрещаем индексацию, чтобы не было дублей.
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  return {
    rules: isProduction ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
