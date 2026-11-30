import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Advantages } from "@/components/sections/advantages";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { LatestPosts } from "@/components/sections/latest-posts";
import { Process } from "@/components/sections/process";
import { ServicesOverview } from "@/components/sections/services-overview";
import { JsonLd, homeJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${siteConfig.name} — ${siteConfig.role}. Сайты и лендинги под ключ`,
    description:
      "Делаю сайты и лендинги под ключ для малого бизнеса в Казахстане: дизайн, разработка, SEO и запуск. Один исполнитель, фиксированные сроки и цена.",
    path: "/",
  }),
  // На главной заголовок без шаблона «— Ais, веб-дизайнер».
  title: { absolute: `${siteConfig.name} — ${siteConfig.role}. Сайты и лендинги под ключ` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <Advantages />
      <ServicesOverview />
      <Process />
      <About />
      <Faq />
      <LatestPosts />
      <FinalCta />
    </>
  );
}
