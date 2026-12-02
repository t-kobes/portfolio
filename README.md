# Тамерлан Кобес — портфолио

[![CI](https://github.com/t-kobes/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/t-kobes/portfolio/actions/workflows/ci.yml)

**Сайт:** https://tamerlan-portfolio.vercel.app · английская версия: [/en](https://tamerlan-portfolio.vercel.app/en)

> **EN:** Personal portfolio of Tamerlan Kobes, a full-stack TypeScript developer from Almaty. Russian and English versions, statically generated with Next.js 16.

![Первый экран](docs/hero.jpg)

## Что на сайте

- **Проекты** — Табыс, CareerVerse, Snow School и Kazakhstan Travel (DC HACK 2026, топ-3 из 50), CityPulse AI, KazTeenCommunity. У каждого — живая ссылка и код.
- **Опыт, стек, образование и контакты.**
- **Две версии** — `/ru` и `/en`. Обе собираются статически, корень `/` ведёт на русскую.

## Стек

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Vercel

## Структура

```
src/
  app/[lang]/       страница и layout для каждой языковой версии
  lib/content.ts    весь текст сайта на двух языках — контент меняется только здесь
  assets/           фотографии
```

## Запуск локально

```bash
npm install
npm run dev
```

## Автор

Тамерлан Кобес — [github.com/t-kobes](https://github.com/t-kobes)
