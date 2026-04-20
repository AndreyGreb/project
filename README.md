# Панель управления учениками

## Технологии

- **React 19** + **TypeScript** + **Vite**
- **Material UI** — интерфейс и адаптивная вёрстка
- **Redux Toolkit / RTK Query** — асинхронные запросы, кэш, инвалидация тегов
- **React Router** — маршруты и query-параметры для фильтров списка
- **react-hook-form** + **Zod** — валидация форм
- **json-server** — mock REST API (`db.json`)

## Запуск

1. Установить зависимости:

```bash
npm install
```

2. Запустить **одновременно** клиент и API (рекомендуется):

```bash
npm run dev
```

- интерфейс: http://localhost:5173  
- API: http://localhost:3001

Отдельно, если нужно только API или только клиент:

```bash
npm run server   # json-server
npm run client   # Vite
```

Сборка:

```bash
npm run build
npm run preview
```

## Структура и решения

- **FSD архитектура** 
- **`src/features/students/api/studentsApi.ts`** — все запросы к `/students` через RTK Query (`getStudents` с параметрами `_sort`, `_order`, `name_like`, `status`).
- **`src/app/store.ts`** — подключение API reducer и middleware.
- **Страницы**: список (`/`), создание (`/students/new`), карточка (`/students/:id`).
- **Фильтры в URL** `q` — поиск по имени (с debounce), `status` — активный/исключён/все, `order` — порядок сортировки по дате регистрации.

## Что можно улучшить

- E2E-тесты (Playwright), unit-тесты (Vitest).
- Вынести Routes в отдельный файл.
