import { reviews } from "@/site.config";
import { Container } from "../ui/container";
import { Stagger, StaggerItem } from "../ui/motion";
import { SectionHeader } from "../ui/section-header";

/** Отзывы из site.config.ts. Пока список пуст, секция не выводится. */
export function Reviews({ index }: { index: string }) {
  if (reviews.length === 0) return null;
  return (
    <section aria-labelledby="reviews-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeader id="reviews-title" index={index} label="Отзывы" title="Что говорят клиенты" />
        <Stagger as="ul" className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <StaggerItem as="li" key={r.name + r.business}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-6 md:p-8">
                <span aria-hidden="true" className="font-display text-5xl leading-none text-accent">
                  «
                </span>
                <blockquote className="mt-2 flex-1 text-lg">{r.text}</blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <span className="block font-bold">{r.name}</span>
                  <span className="text-sm text-muted">{r.business}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
