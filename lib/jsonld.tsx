import { absoluteUrl } from "@/lib/links";
import type { PostMeta } from "@/lib/posts";
import { services } from "@/content/services";
import { siteConfig } from "@/site.config";

const personId = absoluteUrl("/#person");
const businessId = absoluteUrl("/#business");

function sameAs() {
  const { contacts, social } = siteConfig;
  return [
    contacts.telegram ? `https://t.me/${contacts.telegram}` : null,
    social.instagram || null,
    social.github || null,
  ].filter((v): v is string => Boolean(v));
}

export function homeJsonLd() {
  const { contacts } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.fullName,
        jobTitle: siteConfig.role,
        url: absoluteUrl("/"),
        telephone: contacts.phone,
        ...(contacts.email ? { email: contacts.email } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressRegion: siteConfig.region,
          addressCountry: siteConfig.country,
        },
        knowsAbout: ["Веб-дизайн", "Веб-разработка", "Лендинги", "SEO", "Next.js"],
        sameAs: sameAs(),
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: `${siteConfig.name} — ${siteConfig.role}`,
        description: "Разработка сайтов и лендингов под ключ: дизайн, вёрстка, SEO и поддержка.",
        url: absoluteUrl("/"),
        telephone: contacts.phone,
        priceRange: "₸₸",
        founder: { "@id": personId },
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressRegion: siteConfig.region,
          addressCountry: siteConfig.country,
        },
        areaServed: { "@type": "Country", name: "Казахстан" },
        openingHours: siteConfig.schedule.map((s) => s.schema).filter(Boolean),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Услуги",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.short },
            ...(s.priceFrom !== null
              ? {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: s.priceFrom,
                    priceCurrency: "KZT",
                  },
                }
              : {}),
          })),
        },
      },
    ],
  };
}

export function postJsonLd(post: PostMeta) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "ru-RU",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: absoluteUrl(`/blog/${post.slug}/opengraph-image`),
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: siteConfig.fullName, url: absoluteUrl("/") },
    publisher: { "@type": "Person", name: siteConfig.fullName, url: absoluteUrl("/") },
  };
}

/** Безопасная вставка JSON-LD: экранируем «<», чтобы нельзя было закрыть <script>. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
