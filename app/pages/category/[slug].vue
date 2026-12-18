<script setup lang="ts">
// Получаем параметр [slug] из текущего URL (например: men, women, kids, accessories)
const route = useRoute()
const slug = computed(() => route.params.slug as string)

// Запрашиваем категорию и её товары с нашего бэкенда
const { data: category, error } = await useFetch(() => `/api/categories/${slug.value}`)

// Загружаем список всех категорий для навигации в шапке
const { data: homeData } = await useFetch<{ categories: { id: number; name: string; slug: string }[] }>('/api/home')
</script>

<template>
  <div class="min-h-screen bg-white text-neutral-900">
    <!-- Белая непрозрачная шапка для внутренних страниц -->
    <AppHeader :categories="homeData?.categories" :transparent="false" />

    <main class="mx-auto max-w-[1440px] px-6 py-12 md:px-14">
      <div v-if="error" class="py-20 text-center text-neutral-500">
        Категория не найдена
      </div>

      <template v-else-if="category">
        <!-- Заголовок категории и счётчик товаров -->
        <div class="mb-10 flex items-baseline justify-between border-b border-neutral-200 pb-6">
          <h1 class="text-3xl font-medium tracking-tight md:text-5xl">
            {{ category.name }}
          </h1>
          <span class="text-sm text-neutral-500">
            {{ category.products.length }} items
          </span>
        </div>

        <!-- Сетка товаров выбранной категории -->
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard
            v-for="product in category.products"
            :key="product.id"
            :product="product"
          />
        </div>
      </template>
    </main>
  </div>
</template>
