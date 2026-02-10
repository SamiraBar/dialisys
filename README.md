# Система управления сеансами гемодиализа

Полнофункциональное веб-приложение для управления сеансами гемодиализа с backend на NestJS и frontend на Vue 3.

## 📋 Содержание

- [Технологии](#технологии)
- [Структура проекта](#структура-проекта)
- [Установка и запуск](#установка-и-запуск)
- [Функциональность](#функциональность)
- [API Documentation](#api-documentation)

## 🛠 Технологии

### Backend
- **NestJS 10** - прогрессивный фреймворк для Node.js
- **TypeORM** - ORM для TypeScript и JavaScript
- **PostgreSQL 16** - база данных
- **TypeScript** - язык программирования

### Frontend
- **Vue 3** - прогрессивный JavaScript фреймворк
- **TypeScript** - для типобезопасности
- **Pinia** - state management
- **Ant Design Vue** - UI библиотека
- **Vite** - сборщик

### Infrastructure
- **Docker & Docker Compose** - контейнеризация
- **Nginx** - reverse proxy

## 📁 Структура проекта

```
dialysis-app/
├── backend/               # NestJS приложение
│   ├── src/
│   │   ├── config/       # Конфигурация
│   │   ├── database/     # Entities, Seeds
│   │   ├── dictionaries/ # Модуль справочников
│   │   ├── sessions/     # Модуль сеансов
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
│
├── frontend/             # Vue 3 приложение
│   ├── src/
│   │   ├── api/         # API клиенты
│   │   ├── components/  # Vue компоненты
│   │   ├── stores/      # Pinia stores
│   │   ├── types/       # TypeScript типы
│   │   ├── views/       # Страницы
│   │   └── main.ts
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── docker-compose.yml    # Docker композиция
└── package.json         # Root package.json
```

## 🚀 Установка и запуск

### Вариант 1: Docker (рекомендуется)

```bash
# Клонировать репозиторий
git clone <repository-url>
cd dialysis-app

# Запустить все сервисы
docker-compose up --build

# Приложение будет доступно на:
# Frontend: http://localhost:80
# Backend API: http://localhost:3000/api
```

### Вариант 2: Локальная разработка

#### Предварительные требования
- Node.js 20+
- PostgreSQL 16+
- npm или pnpm

#### Backend

```bash
cd backend

# Установить зависимости
npm install

# Настроить .env
cp .env.example .env
# Отредактировать .env с вашими параметрами БД

# Запустить в dev режиме
npm run start:dev

# Заполнить БД тестовыми данными
npm run seed
```

#### Frontend

```bash
cd frontend

# Установить зависимости
npm install

# Настроить .env
cp .env.example .env

# Запустить в dev режиме
npm run dev
```

Приложение будет доступно на `http://localhost:5173`

## 💡 Функциональность

### Реализовано

#### Backend
- ✅ REST API для всех справочников
- ✅ CRUD операции для сеансов гемодиализа
- ✅ Универсальный сервис для управления справочниками
- ✅ TypeORM entities для всех сущностей
- ✅ Seed скрипты для тестовых данных
- ✅ Валидация входных данных (class-validator)
- ✅ CORS настройка
- ✅ PostgreSQL интеграция

#### Frontend
- ✅ Форма создания сеанса гемодиализа
- ✅ Универсальное модальное окно для справочников
- ✅ Pinia stores для state management
- ✅ API интеграция с backend
- ✅ Компоненты на Ant Design Vue
- ✅ TypeScript типизация

### Справочники

Система включает следующие справочники:
- **Диализаторы** - типы диализаторов
- **Концентраторы** - растворы для диализа
- **Иглы** - венозные и артериальные иглы
- **Типы игл** - классификация игл
- **Катетеры** - типы катетеров
- **Типы катетеров** - классификация катетеров
- **Препараты** - лекарственные средства
- **Единицы дозировки** - мг, мл, мг/кг и т.д.
- **Пути приёма** - перорально, подкожно и т.д.
- **Кратность приёма** - 1 раз в день, 2 раза и т.д.

### Основные возможности формы

1. **Назначения сеанса**
   - Выбор программы аппарата (HD/HDF/UF)
   - Выбор диализатора и концентратора
   - Настройка типа инъекции (игла/катетер)
   - Параметры бикарбоната и антикоагуляции
   - Указание сухого веса пациента

2. **Назначения после сеанса** (планируется)
   - Препараты с привязкой к номерам сеансов
   - Дозировка и путь приёма
   - Период назначения

3. **Лечение на дому** (планируется)
   - Препараты с кратностью приёма
   - Дозировка и путь приёма
   - Период приёма

## 📡 API Documentation

### Справочники

```
GET    /api/dict/:name        # Получить список
GET    /api/dict/:name?q=     # Поиск
GET    /api/dict/:name/:id    # Получить один элемент
POST   /api/dict/:name        # Создать
PUT    /api/dict/:name/:id    # Обновить
DELETE /api/dict/:name/:id    # Удалить
```

Доступные справочники:
- `dialyzers`, `concentrators`
- `needles`, `needle-types`
- `catheters`, `catheter-types`
- `drugs`, `dose-units`
- `intake-routes`, `frequencies`

### Сеансы

```
GET    /api/sessions          # Все сеансы
GET    /api/sessions/:id      # Один сеанс
POST   /api/sessions          # Создать
PUT    /api/sessions/:id      # Обновить
DELETE /api/sessions/:id      # Удалить
```

#### Пример создания сеанса

```json
{
  "sessionNumber": 1,
  "program": "HD",
  "dialyzerId": "uuid",
  "concentratorId": "uuid",
  "concentratorVolume": 10.5,
  "injectionType": "needle",
  "needleId": "uuid",
  "needleTypeId": "uuid",
  "bicarbonateValue": 35,
  "bicarbonateUnit": "ммоль/л",
  "dryWeight": 70.5,
  "anticoagulation": "Гепарин",
  "anticoagulationVolume": 5000
}
```

## 🔧 Разработка

### Полезные команды

```bash
# Установить все зависимости
npm run install:all

# Запустить backend и frontend одновременно
npm run dev

# Собрать проекты
npm run build

# Docker команды
npm run docker:up
npm run docker:down
```

### Переменные окружения

#### Backend (.env)
```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=dialysis
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## 📝 TODO

- [ ] Добавить блок "Назначения после сеанса"
- [ ] Добавить блок "Лечение на дому"
- [ ] Реализовать таблицы с назначениями
- [ ] Добавить валидацию на frontend
- [ ] Добавить обработку ошибок
- [ ] Улучшить адаптивность для мобильных устройств
- [ ] Добавить тесты (unit, e2e)
- [ ] Добавить аутентификацию
- [ ] Создать админ панель

## 👥 Авторы

Проект создан для системы управления сеансами гемодиализа.

## 📄 Лицензия

MIT
