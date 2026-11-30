"use client";

import type { ReactNode } from "react";
import { siteConfig } from "@/site.config";

const pagespeed = (url: string) =>
  `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}&form_factor=mobile`;

/**
 * Ссылка на проверку этого сайта в Google PageSpeed. Адрес берётся из текущей
 * страницы в момент клика, поэтому работает на любом домене (Vercel, свой домен).
 */
export function PageSpeedLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href={pagespeed(siteConfig.url)}
      onClick={(e) => {
        e.currentTarget.href = pagespeed(window.location.origin);
      }}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
