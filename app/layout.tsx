import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Providers } from "@/components/layout/providers";
import { StickyCta } from "@/components/layout/sticky-cta";
import { siteConfig } from "@/site.config";
import "./globals.css";

// subsets управляет только предзагрузкой: сайт на русском, поэтому заранее
// грузим кириллицу, а латиница («WhatsApp», «SEO») подтянется по unicode-range.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["cyrillic"],
  weight: "600",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} — ${siteConfig.role}. Сайты и лендинги под ключ`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: defaultTitle, template: `%s — ${siteConfig.name}, веб-дизайнер` },
  description:
    "Делаю сайты и лендинги под ключ для малого бизнеса в Казахстане: дизайн, разработка, SEO и запуск. Один исполнитель, фиксированные сроки и цена.",
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
  creator: siteConfig.fullName,
  formatDetection: { telephone: false },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: "Блог — RSS" }] },
  },
  openGraph: { locale: "ru_RU", type: "website", siteName: `${siteConfig.name} — ${siteConfig.role}` },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes ставит класс темы на <html> до гидрации.
    <html lang="ru" className={`${manrope.variable} ${unbounded.variable}`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only rounded-full bg-fg px-5 py-3 font-semibold text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
          >
            Перейти к содержимому
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <StickyCta />
        </Providers>
      </body>
    </html>
  );
}
