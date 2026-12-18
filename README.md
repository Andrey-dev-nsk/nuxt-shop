# snazzywear™ — Full-Stack E-Commerce Storefront

Минималистичный интернет-магазин современной одежды и аксессуаров, построенный на базе **Nuxt 4**, **TypeScript**, **Tailwind CSS** и **Prisma ORM**. Проект включает полный цикл покупки: от просмотра каталога и поиска до управления корзиной, оформления заказа и синхронизации истории покупок в профиле пользователя.

![Nuxt](https://shields.io)
![Vue.js](https://shields.io)
![TypeScript](https://shields.io)
![Tailwind CSS](https://shields.io)
![Prisma](https://shields.io)

---

## ✨ Основной функционал

* **Главная витрина (`/`):** Hero-секция, интерактивные горизонтальные карусели товаров (*Our best sellers*, *Recommended*), асимметричный промо-блок *Paint Splash Edit* и превью блога.
* **Каталог и категории (`/category/[slug]`):** Динамическая фильтрация товаров по разделам (*Men*, *Women*, *Kids*, *Accessories*).
* **Страница товара (`/product/[slug]`):** Детальная карточка товара с хлебными крошками, выбором размера (`S`, `M`, `L`, `XL`) и добавлением в корзину.
* **Живой поиск (`SearchOverlay`):** Мгновенный поиск по названию товара и категории в выезжающей верхней панели с автофокусом.
* **Корзина (`CartDrawer`):** Выезжающая боковая шторка с серверным хранением состояния (`GET/POST /api/cart`), изменением количества позиций, удалением товаров и автоматическим пересчётом суммы.
* **Оформление заказа (`/checkout`):** Валидация контактных данных и адреса доставки, создание заказа в БД (`POST /api/orders`), очистка корзины и автоподстановка данных из профиля.
* **Личный кабинет (`/profile`):** Сохранение данных покупателя в `localStorage` и автоматическая подгрузка реальной истории заказов из базы данных по Email (`GET /api/orders`).
* **Блог и информационные разделы (`/blog`, `/info/[slug]`):** Статьи о стиле, страницы FAQ, возвратов, оплаты, политики конфиденциальности и правил магазина, а также рабочая форма подписки на рассылку (`POST /api/newsletter`).

---

## 🛠 Технологический стек

* **Frontend:** Nuxt 4, Vue 3 (Composition API, `<script setup>`), TypeScript, Tailwind CSS
* **Backend:** Nuxt Server Routes (Nitro / H3 API endpoints)
* **Database & ORM:** Prisma ORM, PostgreSQL (с миграциями и сидированием `prisma/seed.mjs`)
* **State Management:** Nuxt `useState` composables (`useCart`, `useSearch`)

---

## 📁 Структура проекта

```text
nuxt-shop/
├── app/
│   ├── components/          # UI-компоненты (Header, Footer, CartDrawer, SearchOverlay, ProductCard и др.)
│   ├── composables/         # Глобальная реактивная логика (useCart.ts, useSearch.ts)
│   └── pages/               # Файловая маршрутизация Nuxt
│       ├── blog/            # Список статей и страница публикации (/blog/[slug])
│       ├── category/        # Страницы категорий (/category/[slug])
│       ├── info/            # Информационные страницы (/info/[slug])
│       ├── product/         # Карточка товара (/product/[slug])
│       ├── checkout.vue     # Оформление заказа
│       ├── index.vue        # Главная страница
│       └── profile.vue      # Профиль и история заказов
├── prisma/
│   ├── migrations/          # Миграции базы данных
│   ├── schema.prisma        # Схема моделей (Product, Category, Cart, Order, Post, Subscriber)
│   └── seed.mjs             # Наполнение БД тестовыми товарами и статьями
├── public/                  # Статические изображения товаров и баннеров
└── server/
    ├── api/                 # REST API эндпоинты (home, products, categories, cart, orders, newsletter)
    └── utils/               # Утилиты для работы с Prisma и сессией корзины
```

---

## 🚀 Локальный запуск проекта

1. **Клонируйте репозиторий:**
   ```bash
   git clone <URL_вашего_репозитория>
   cd nuxt-shop
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Настройте переменные окружения:**
   Создайте файл `.env` в корне проекта и укажите строку подключения к вашей базе данных:
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/nuxt_shop?schema=public"
   ```

4. **Примените миграции и заполните базу начальными данными:**
   ```bash
   npx prisma migrate dev
   node prisma/seed.mjs
   ```

5. **Запустите сервер для разработки:**
   ```bash
   npm run dev
   ```
   Приложение будет доступно по адресу: `http://localhost:3000`
