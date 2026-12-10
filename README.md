# Family Finances

Семейное PWA для учёта общих доходов и расходов.
Один баланс, общие категории, синхронизация в реальном времени — без таблиц в мессенджере.

> Приложение: **Семейные финансы** · мобильный UX + установка на домашний экран.

---

## Demo

|           |                                                   |
| --------- | ------------------------------------------------- |
| **Live**  | _добавь ссылку на Railway / прод_                 |
| **Video** | _скоро — 30–60 сек: установка + добавление траты_ |

<!-- После записи видео можно так:
https://youtu.be/VIDEO_ID
или вставить скриншоты ниже.
-->

<!--
## Screenshots

| Home | Add transaction | Analytics |
| --- | --- | --- |
| ![Home](./docs/screenshots/home.png) | ![Add](./docs/screenshots/add.png) | ![Analytics](./docs/screenshots/analytics.png) |
-->

---

## Problem

В семье траты живут в чатах и заметках: непонятно, сколько осталось до конца месяца, кто что уже записал, и нет общего «источника правды».

**Family Finances** — общее пространство для пары/семьи: внес трату на телефоне → у партнёра она появляется сразу.

---

## Features

- **Auth** — регистрация и вход (email + пароль), защищённые роуты
- **Семья** — создание семьи и приглашение по коду
- **Транзакции** — расходы/доходы, категории, баланс за период
- **Realtime** — изменения у всех участников семьи без перезагрузки
- **Optimistic UI** — интерфейс обновляется сразу, с откатом при ошибке
- **Бюджеты** — лимиты по категориям на месяц
- **Аналитика** — структура расходов (donut chart)
- **Активность** — лента операций
- **PWA** — `standalone`, иконки, установка на iPhone/Android
- **Адаптив** — телефон в приоритете, есть вид для планшета и десктопа

---

## Stack

| Слой           | Технологии                                                    |
| -------------- | ------------------------------------------------------------- |
| Frontend       | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Backend / data | Supabase — Auth, Postgres, Row Level Security, Realtime       |
| PWA            | Serwist (`@serwist/next`)                                     |
| Charts / UI    | Recharts, Lucide, Base UI / shadcn-подобные компоненты        |
| Validation     | Zod                                                           |

Ключевые инженерные решения:

- **RLS** — пользователь видит только данные своей `family_id`
- **Auth session** — `@supabase/ssr` + `src/proxy.ts` (Next.js 16)
- **Realtime + optimistic updates** — быстрый UX без гонок и «двойных» записей
- **PWA** — манифест и service worker для установки на домашний экран

---

## Getting started

### Requirements

- Node.js LTS
- Проект в [Supabase](https://supabase.com) (Auth + Postgres + Realtime)

### Setup

```bash
git clone <repo-url>
cd family-finances
npm install
```
