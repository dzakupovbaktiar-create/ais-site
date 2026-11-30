import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { whatsappHref } from "@/lib/links";

export const metadata: Metadata = {
  title: "Страница не найдена",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="py-16 md:py-28">
      <Container className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">Ошибка 404</p>
          <p
            aria-hidden="true"
            className="mt-4 font-display text-[clamp(7rem,4rem+18vw,16rem)] leading-[0.85] font-semibold tracking-[-0.06em]"
          >
            4<span className="text-accent">0</span>4
          </p>
        </div>
        <div className="lg:col-span-5">
          <h1 className="font-display text-h2 font-semibold">Такой страницы нет</h1>
          <p className="mt-5 text-lead text-muted">
            Возможно, ссылка устарела или в адресе опечатка. Зато сайт, на котором всё находится с первого раза, я
            сделать могу.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <ButtonLink href="/" arrow>
              На главную
            </ButtonLink>
            <ButtonLink href={whatsappHref()} variant="outline" icon="whatsapp">
              Написать
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
