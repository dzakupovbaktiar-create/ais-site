import { ogSize, renderOg } from "@/lib/og";
import { siteConfig } from "@/site.config";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: siteConfig.role,
    title: "Сайты и лендинги под ключ, которые приводят клиентов",
    footer: `${siteConfig.city} · ${siteConfig.workArea}`,
  });
}
