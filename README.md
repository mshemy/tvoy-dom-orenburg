# Веб-сервис риелторского агентства г. Оренбург «Твой дом»

**Тема проекта:** «Разработка веб-сервиса и интерактивной системы поиска и фильтрации объектов недвижимости для риелторского агентства города Оренбург "Твой дом"».

---

## 1. Архитектура и файловая структура проекта

Проект разработан на **React 18 + Vite** (Frontend) и **Node.js + Express + SQLite** (Backend REST API):

- `src/pages/` — 11 страниц приложения (`Home`, `Catalog`, `PropertyDetails`, `About`, `Contacts`, `Login`, `Register`, `UserDashboard`, `RealtorDashboard`, `AddProperty`, `NotFound` — 404).
- `src/components/` — переиспользуемые компоненты (`Header`, `Footer`, `Layout`, `PropertyCard`, `SearchFilters`, `YandexMap`, `PropertyQuiz`, `DataState`).
- `src/hooks/` — кастомные React-хуки (`useAppData.js`, `useLocalStorage.js`) для работы с REST API, состояниями `loading`, `error` и локальным кэшем.
- `src/utils/` — вспомогательные утилиты форматирования (`formatters.js`) и HTTP-клиент (`api.js`).
- `src/data/` — справочники и стартовые данные объектов недвижимости г. Оренбурга (`propertiesData.js`).
- `server/` — серверная часть на **Express** (`server/index.js`), модуль безопасности (`server/auth.js`), реляционная база данных **SQLite** (`server/db.js`, `server/tvoydom.sqlite`) и хранилище фотографий (`server/uploads/`).

---

## 2. Запуск проекта

### Локальный запуск (Node.js 22+)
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

### Запуск через Docker
```bash
# Сборка и запуск обоих контейнеров (Frontend: http://localhost:8080, Backend: http://localhost:3001)
docker compose up --build

# Остановка контейнеров
docker compose down
```

---

## 3. Показатели производительности

Размеры бандла взяты из реальных сборок `npm run build`, а показатели **Google Lighthouse** измерены на опубликованной версии `https://tvoy-dom-orenburg.vercel.app/` (Chrome DevTools, режим Navigation, Desktop).

### Динамика размера бандла по этапам разработки

| Этап разработки | JS (raw) | JS (gzip) | CSS (raw) | CSS (gzip) | Изменение JS |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 1. Все страницы + карта + кабинеты (до упрощения UI) | 337.50 kB | 97.94 kB | 76.11 kB | 12.48 kB | базовый |
| 2. После упрощения интерфейса | 311.56 kB | 90.78 kB | 67.26 kB | 11.26 kB | −7.7% |
| 3. + REST API, SQLite, hooks, 404 | 316.64 kB | 92.13 kB | 68.65 kB | 11.50 kB | −6.2% |
| 4. + JWT, loading/error, DataState | 297.18 kB | 86.61 kB | 69.26 kB | 11.64 kB | −11.9% |
| **5. Финал (+ Квиз, метка паводка, загрузка фото, Vercel)** | **329.03 kB** | **96.52 kB** | **77.29 kB** | **12.99 kB** | **−2.5%** |

### Итоговые баллы Google Lighthouse (`https://tvoy-dom-orenburg.vercel.app/`, Desktop)

| Метрика | Значение | Норма Google |
| :--- | :---: | :---: |
| **Performance** | **92 / 100** | 90–100 |
| **Accessibility** | **90 / 100** | 90–100 |
| **Best Practices** | **96 / 100** | 90–100 |
| **SEO** | **92 / 100** | 90–100 |
| **FCP (First Contentful Paint)** | **0.8 s** | ≤ 1.8 s |
| **LCP (Largest Contentful Paint)** | **1.7 s** | ≤ 2.5 s |
| **TBT (Total Blocking Time)** | **60 ms** | ≤ 200 ms |
| **CLS (Cumulative Layout Shift)** | **0.01** | ≤ 0.1 |
| **Speed Index** | **0.8 s** | ≤ 3.4 s |
