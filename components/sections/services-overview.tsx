import Link from "next/link";
import { services } from "@/content/services";
import { formatPrice } from "@/lib/links";
import { Container } from "../ui/container";
import { Glyph } from "../ui/glyph";
import { Stagger, StaggerItem } from "../ui/motion";
import { SectionHeader } from "../ui/section-header";
import { ButtonLink } from "../ui/button";

export function ServicesOverview({ index }: { index: string }) {
  return (
    <section aria-labelledby="services-title" className="border-t border-line bg-surface py-20 md:py-28">
      <Container>
        <SectionHeader
          id="services-title"
          index={index}
          label="Услуги"
          title="Что могу сделать для вашего бизнеса"
          lead="От одностраничника под рекламу до сайта компании с блогом. Всё — с дизайном, адаптивом и SEO."
          action={
            <ButtonLink href="/services" variant="outline" arrow className="self-start md:self-auto">
              Все услуги и цены
            </ButtonLink>
          }
        />

        <Stagger as="ul" className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
          {services.map((s) => (
            <StaggerItem as="li" key={s.slug}>
              <Link
                href={`/services#${s.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-bg p-6 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-fg md:p-8"
              >
                {/* Заливка, которая «поднимается» снизу при наведении */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-fg transition-transform duration-700 ease-out-expo group-hover:scale-y-100 motion-reduce:hidden"
                />
                <span className="relative flex items-start justify-between gap-4">
                  <Glyph name={s.glyph} size={32} className="text-accent" />
                  <span className="grid size-11 place-items-center rounded-full border border-line-strong transition-[transform,border-color,color] duration-500 ease-out-expo group-hover:rotate-[-45deg] group-hover:border-bg/40 group-hover:text-bg">
                    <Glyph name="arrow" size={18} />
                  </span>
                </span>
                <span className="relative mt-10 block font-display text-2xl font-semibold tracking-tight transition-colors duration-500 group-hover:text-bg md:text-[1.75rem]">
                  {s.title}
                </span>
                <span className="relative mt-3 block text-muted transition-colors duration-500 group-hover:text-bg/75">
                  {s.short}
                </span>
                <span className="relative mt-8 flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-5 font-mono text-sm transition-colors duration-500 group-hover:border-bg/20 group-hover:text-bg">
                  <span>
                    {formatPrice(s.priceFrom)}
                    {s.priceFrom !== null && s.priceSuffix ? ` ${s.priceSuffix}` : ""}
                  </span>
                  <span className="text-muted transition-colors duration-500 group-hover:text-bg/70">{s.timeline}</span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
