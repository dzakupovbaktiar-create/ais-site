import type { NextConfig } from "next";

/**
 * Cache Components выключены сознательно: сайт целиком статический
 * (SSG через generateStaticParams), а включённый флаг заставил бы оборачивать
 * в "use cache" даже `new Date()` в футере и сохранял бы состояние старых
 * страниц (открытое меню, раскрытый FAQ) при навигации через <Activity>.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
