import { mainNav } from "@/content/navigation";
import { phoneHref, whatsappHref } from "@/lib/links";
import { siteConfig } from "@/site.config";
import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { Glyph } from "../ui/glyph";
import { ThemeToggle } from "../ui/theme-toggle";
import { HeaderShell } from "./header-shell";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

export function Header() {
  return (
    <HeaderShell>
      <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
        <Logo />

        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={phoneHref}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-semibold tabular-nums sm:text-[0.9375rem]"
          >
            <Glyph name="phone" size={18} className="text-accent transition-transform group-hover:-rotate-12" />
            <span className="link-underline hidden min-[400px]:inline">{siteConfig.contacts.phoneDisplay}</span>
            <span className="sr-only min-[400px]:hidden">Позвонить: {siteConfig.contacts.phoneDisplay}</span>
          </a>
          <ThemeToggle className="hidden sm:grid" />
          <ButtonLink href={whatsappHref()} variant="primary" className="hidden lg:inline-flex" icon="whatsapp">
            WhatsApp
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </HeaderShell>
  );
}
