import Link from "next/link";
import { mainNav } from "@/content/navigation";
import { services } from "@/content/services";
import { emailHref, phoneHref, telegramHref, whatsappHref } from "@/lib/links";
import { siteConfig } from "@/site.config";
import { Container } from "../ui/container";
import { Logo } from "./logo";

export function Footer() {
  const year = new Date().getFullYear();
  const { contacts } = siteConfig;

  return (
    <footer className="border-t border-line pt-16 pb-28 lg:pb-12">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm text-muted">
              {siteConfig.role}. Сайты и лендинги под ключ для малого и среднего бизнеса — {siteConfig.workArea}.
            </p>
          </div>

          <FooterCol title="Разделы" className="md:col-span-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Услуги" className="md:col-span-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="link-underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Связь" className="col-span-2 md:col-span-3">
            <li>
              <a href={phoneHref} className="link-underline tabular-nums">
                {contacts.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="link-underline">
                WhatsApp
              </a>
            </li>
            {telegramHref ? (
              <li>
                <a href={telegramHref} target="_blank" rel="noopener noreferrer" className="link-underline">
                  Telegram @{contacts.telegram}
                </a>
              </li>
            ) : null}
            {emailHref ? (
              <li>
                <a href={emailHref} className="link-underline">
                  {contacts.email}
                </a>
              </li>
            ) : null}
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.fullName}. {siteConfig.city}, Казахстан
          </p>
          <p>
            <Link href="/rss.xml" className="link-underline">
              RSS блога
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="eyebrow">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}
