import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Advantages } from "@/components/sections/advantages";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { LatestPosts } from "@/components/sections/latest-posts";
import { Process } from "@/components/sections/process";
import { Proof } from "@/components/sections/proof";
import { Reviews } from "@/components/sections/reviews";
import { Works } from "@/components/sections/works";
import { ServicesOverview } from "@/components/sections/services-overview";
import { JsonLd, homeJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { reviews, siteConfig, works } from "@/site.config";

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
  // Номера разделов считаются по порядку: секции без контента (работы, отзывы) не занимают номер.
  let n = 0;
  const next = () => String(++n).padStart(2, "0");
  const i = {
    advantages: next(),
    services: next(),
    works: works.length ? next() : "",
    proof: next(),
    process: next(),
    reviews: reviews.length ? next() : "",
    about: next(),
    faq: next(),
    blog: next(),
  };

  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <Advantages index={i.advantages} />
      <ServicesOverview index={i.services} />
      <Works index={i.works} />
      <Proof index={i.proof} />
      <Process index={i.process} />
      <Reviews index={i.reviews} />
      <About index={i.about} />
      <Faq index={i.faq} />
      <LatestPosts index={i.blog} />
      <FinalCta />
    </>
  );
}
