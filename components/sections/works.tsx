import Image from "next/image";
import { works } from "@/site.config";
import { Container } from "../ui/container";
import { Glyph } from "../ui/glyph";
import { Stagger, StaggerItem } from "../ui/motion";
import { SectionHeader } from "../ui/section-header";

/** Работы из site.config.ts. Пока список пуст, секция не выводится. */
export function Works({ index }: { index: string }) {
  if (works.length === 0) return null;
  return (
    <section aria-labelledby="works-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeader id="works-title" index={index} label="Работы" title="Проекты, которые уже работают" />
        <Stagger as="ul" className="mt-12 grid gap-x-6 gap-y-14 md:mt-16 md:grid-cols-2">
          {works.map((w) => (
            <StaggerItem as="li" key={w.title}>
              <article className="group relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-2">
                  <Image
                    src={w.image}
                    alt={`Скриншот проекта «${w.title}»`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-h3 font-bold">
                      {w.url ? (
                        <a
                          href={w.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="after:absolute after:inset-0"
                        >
                          {w.title}
                        </a>
                      ) : (
                        w.title
                      )}
                    </h3>
                    <p className="mt-2 text-muted">{w.text}</p>
                    {w.result ? <p className="eyebrow mt-3 text-accent">{w.result}</p> : null}
                  </div>
                  {w.url ? (
                    <Glyph name="arrowUpRight" className="mt-1 shrink-0 text-muted group-hover:text-fg" />
                  ) : null}
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
