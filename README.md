# ais — сайт-визитка дизайнера и веб-разработчика

Личный сайт: лендинги и сайты под ключ. Главная цель — сообщение в WhatsApp или звонок.

**Стек:** Next.js 16 (App Router, Turbopack) · TypeScript strict · Tailwind CSS 4 · MDX (next-mdx-remote) ·
rehype-pretty-code · Motion (Framer Motion) · next-themes · ESLint + Prettier.

## Быстрый старт

```bash
npm install
npm run dev            # http://localhost:3000
npm run check:config   # что ещё не заполнено в site.config.ts
```

| Команда                | Что делает                     |
| ---------------------- | ------------------------------ |
| `npm run build`        | продакшен-сборка (вся статика) |
| `npm run lint`         | ESLint                         |
| `npm run typecheck`    | проверка типов                 |
| `npm run format`       | Prettier + сортировка классов  |
| `npm run check:config` | список заглушек в конфиге      |

## Где что менять

| Что                                   | Где                                    |
| ------------------------------------- | -------------------------------------- |
| Имя, контакты, цены, график, фото     | `site.config.ts`                       |
| Работы и отзывы (блоки появятся сами) | `works` и `reviews` в `site.config.ts` |
| Оценки Lighthouse и гарантии          | `content/proof.ts`                     |
| Услуги (состав, сроки, тексты кнопок) | `content/services.ts`                  |
| Преимущества, процесс, FAQ            | `content/home.ts`                      |
| Пункты меню                           | `content/navigation.ts`                |
| Статьи блога                          | `content/blog/*.mdx`                   |
| Цвета, шрифты, типографическая шкала  | `app/globals.css` (токены)             |

## Структура

```
app/                    маршруты, metadata, sitemap, robots, rss.xml, OG-картинки
components/
  ui/                   Button, Container, SectionHeader, Accordion, ThemeToggle, Glyph, Reveal/Stagger
  layout/               Header, MobileMenu, Footer, StickyCta, Providers
  sections/             секции страниц: Hero, Advantages, Process, Faq, FinalCta…
  blog/                 PostCard, PostsFilter, Toc, MDX-компоненты
content/                тексты и данные отдельно от разметки
lib/                    posts (чтение MDX), links (wa.me/tel), seo, jsonld, og
assets/                 шрифты для OG-картинок, исходники обложек (SVG)
```

## Блог

Статья — файл `content/blog/<slug>.mdx`:

```mdx
---
title: "Заголовок"
description: "Описание для карточки и поисковиков (до ~160 символов)"
date: "2026-12-01"
tags: ["Для бизнеса"]
cover: "/blog/my-cover.png" # файл в public/blog, лучше 1600×1000
coverAlt: "Что изображено на обложке"
draft: true # необязательно: черновик виден только в dev
---
```

Внутри статьи доступны `<Callout title="...">` и `<WhatsAppButton message="...">Текст</WhatsAppButton>`,
таблицы (GFM) и блоки кода с подсветкой (` ```ts title="file.ts" {2-3} `).

**Почему next-mdx-remote, а не @next/mdx.** Статьи — это контент, а не страницы-модули: для списка, фильтра по
тегам, RSS, sitemap и OG-картинок нужен frontmatter всех статей без импорта и рендера каждой. Здесь файлы читаются
через `gray-matter` и компилируются в RSC на этапе сборки (`generateStaticParams`, `dynamicParams = false`), так что
результат — та же статика, что и у `@next/mdx`.

## Решения, о которых стоит знать

- **Cache Components выключены** (`next.config.ts`). Сайт полностью статический; флаг потребовал бы `"use cache"`
  даже для года в футере и сохранял бы состояние старых страниц (открытое меню) при навигации.
- **Анимации:** `LazyMotion` + `m`-компоненты (только нужные фичи), `MotionConfig reducedMotion="user"` и CSS-фолбэк
  для `prefers-reduced-motion`. Заголовок hero и первый заход на сайт не анимируются, чтобы не ухудшать LCP.
- **Тема:** next-themes с классом `.dark`, светлая по умолчанию, скрипт в `<head>` — без мигания.
- **Шрифты:** Unbounded (заголовки) + Manrope (текст), предзагружается только кириллица.
- **SEO:** canonical и OG/Twitter на каждой странице (`lib/seo.ts`), JSON-LD Person + ProfessionalService на главной,
  BlogPosting в статьях, динамические OG-картинки через `next/og`, RSS `/rss.xml`.
  На превью-деплоях Vercel `robots.txt` запрещает индексацию.

## Деплой на Vercel

1. Залейте репозиторий на GitHub и импортируйте его в Vercel (фреймворк определится сам).
2. В Settings → Environment Variables добавьте `NEXT_PUBLIC_SITE_URL=https://ваш-домен.kz`
   (или пропишите домен в `site.config.ts`).
3. Подключите домен в Settings → Domains.
