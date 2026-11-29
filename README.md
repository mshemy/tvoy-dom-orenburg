# Веб-сервис риелторского агентства г. Оренбург «Твой дом»

**Тема проекта:** «Разработка веб-сервиса и интерактивной системы поиска и фильтрации объектов недвижимости для риелторского агентства города Оренбург "Твой дом"».

---

## 1. Архитектура и файловая структура проекта

Проект разработан на **React 18 + Vite** (Frontend) и **Node.js + Express + SQLite** (Backend REST API):

- `src/pages/` — 11 страниц приложения (`Home`, `Catalog`, `PropertyDetails`, `About`, `Contacts`, `Login`, `Register`, `UserDashboard`, `RealtorDashboard`, `AddProperty`, `NotFound` — 404).
- `src/components/` — переиспользуемые компоненты (`Header`, `Footer`, `Layout`, `PropertyCard`, `SearchFilters`, `YandexMap`).
- `src/hooks/` — кастомные React-хуки (`useAppData.js`, `useLocalStorage.js`) для работы с REST API, состояниями `loading`, `error` и локальным кэшем.
- `src/utils/` — вспомогательные утилиты форматирования (`formatters.js`) и HTTP-клиент (`api.js`).
- `src/data/` — стартовые данные объектов недвижимости г. Оренбурга (`propertiesData.js`).
- `server/` — серверная часть на **Express** (`server/index.js`) и реляционная база данных **SQLite** (`server/db.js`, `server/tvoydom.sqlite`).

---

## 2. Запуск проекта

```bash
# 1. Установка зависимостей
npm install

# 2. Запуск Backend-сервера (Express + SQLite на порту 3001)
npm run server

# 3. Запуск Frontend-сервера разработки (Vite на порту 5173)
npm run dev

# 4. Production-сборка
npm run build
```

---


## 3. Безопасность и API

- Пароли хранятся в SQLite в виде хешей **bcrypt**; клиенту пароль никогда не возвращается.
- Авторизация по **JWT** (заголовок `Authorization: Bearer <token>`, срок 7 дней). Секрет задаётся переменной `JWT_SECRET`.
- Роли проверяются **на сервере**: создание, изменение, удаление объектов и смена их статусов — только `realtor`; клиент видит только свои заявки и может лишь отменить собственную заявку.
- Проверка API: `npm run server`, затем `npm run test:api` (23 проверки: 401/403/400, ролевой доступ, CRUD).

## 4. Метрики производительности

Таблица заполнена **реальными замерами**. Размеры бандла взяты из вывода `npm run build`, показатели **FCP / LCP / TBT / CLS** — из **Google Lighthouse** (Chrome DevTools, режим Navigation, Desktop) на опубликованной версии `https://tvoy-dom-orenburg.vercel.app/`.

| Этап разработки | JS (raw / gzip) | CSS (raw / gzip) | FCP | LCP | Performance (Lighthouse) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Все страницы + карта + кабинеты (до упрощения UI) | 337.50 kB / 97.94 kB | 76.11 kB / 12.48 kB | — | — | — |
| После упрощения интерфейса | 311.56 kB / 90.78 kB | 67.26 kB / 11.26 kB | — | — | — |
| + REST API, SQLite, hooks, 404 | 316.64 kB / 92.13 kB | 68.65 kB / 11.50 kB | — | — | — |
| + JWT, loading/error, DataState | 297.18 kB / 86.61 kB | 69.26 kB / 11.64 kB | — | — | — |
| **Финал (+ Квиз, метка паводка, загрузка фото, Vercel)** | **329.03 kB / 96.52 kB** | **77.29 kB / 12.99 kB** | **0.8 s** | **1.7 s** | **92 / 100** |

### Итоговые баллы Google Lighthouse (`https://tvoy-dom-orenburg.vercel.app/`, Desktop):
- **Performance:** `92 / 100` (FCP: `0.8 s`, LCP: `1.7 s`, TBT: `60 ms`, CLS: `0.01`, Speed Index: `0.8 s`)
- **Accessibility:** `90 / 100`
- **Best Practices:** `96 / 100`
- **SEO:** `92 / 100`

---

## 5. Инфраструктура (Docker) и CI/CD

- **Docker:** проект упакован в два контейнера (`Dockerfile.frontend` на `node:22-alpine` + `nginx:alpine` и `Dockerfile.backend` на `node:22-alpine` с `node:sqlite`) и запускается одной командой `docker compose up --build` (фронт на `http://localhost:8080`, бэк на `http://localhost:3001`).
- **CI/CD:** настроен пайплайн `.github/workflows/ci.yml` (GitHub Actions), который при пуше в `main` автоматически запускает ESLint (`npm run lint`), сборку (`npm run build`), 23 API-теста (`npm run test:api`) и деплой на Vercel.
