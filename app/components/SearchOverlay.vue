<script setup lang="ts">
interface Product {
  id: number
  title: string
  slug: string
  price: number
  image: string
  category?: {
    name: string
    slug: string
  }
}

const { isSearchOpen } = useSearch()
const searchQuery = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

// Загружаем список товаров один раз
const { data: products } = await useFetch<Product[]>('/api/products')

// Мгновенная фильтрация по названию или категории
const filteredProducts = computed(() => {
  const list = products.value || []
  const q = searchQuery.value.trim().toLowerCase()

  if (!q) return list.slice(0, 4) // Если строка пустая — показываем 4 популярных товара

  return list.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.category?.name.toLowerCase().includes(q)
  )
})

// Автофокус на поле ввода при открытии поиска
watch(isSearchOpen, async (open) => {
  if (open) {
    await nextTick()
    inputRef.value?.focus()
  } else {
    searchQuery.value = ''
  }
})
</script>

<template>
  <div v-if="isSearchOpen" class="fixed inset-0 z-50 flex flex-col">
    <!-- Затемнение фона (клик закрывает поиск) -->
    <div
      class="fixed inset-0 bg-black/40 transition-opacity"
      @click="isSearchOpen = false"
    />

    <!-- Верхняя выезжающая панель поиска -->
    <div class="relative z-10 w-full bg-white shadow-xl">
      <div class="mx-auto max-w-[1280px] px-6 py-8 md:px-14">
        <!-- Поле ввода + кнопка закрытия -->
        <div class="flex items-center justify-between gap-4 border-b border-neutral-300 pb-4">
          <input
            ref="inputRef"
            v-model="searchQuery"
            type="text"
            placeholder="Search products (e.g. Hoodie, Jeans, Jacket)..."
            class="w-full bg-transparent text-lg text-neutral-900 placeholder-neutral-400 focus:outline-none md:text-2xl"
            @keydown.esc="isSearchOpen = false"
          />

          <button
            type="button"
            class="shrink-0 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
            @click="isSearchOpen = false"
          >
            Close ✕
          </button>
        </div>

        <!-- Подпись над результатами -->
        <div class="mt-6 flex items-center justify-between text-xs uppercase tracking-wider text-neutral-500">
          <span>
            {{ searchQuery.trim() ? `Results (${filteredProducts.length})` : 'Popular items' }}
          </span>
        </div>

        <!-- Пустой результат -->
        <div
          v-if="filteredProducts.length === 0"
          class="py-12 text-center text-sm text-neutral-500"
        >
          No products found for "{{ searchQuery }}".
        </div>

        <!-- Сетка найденных товаров -->
        <div
          v-else
          class="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          <NuxtLink
            v-for="item in filteredProducts"
            :key="item.id"
            :to="`/product/${item.slug}`"
            class="group flex flex-col bg-[#F4F4F4] p-4 transition-colors hover:bg-[#ECECEC]"
            @click="isSearchOpen = false"
          >
            <div class="flex h-36 items-center justify-center overflow-hidden">
              <img
                :src="item.image"
                :alt="item.title"
                class="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div class="mt-3 flex items-baseline justify-between gap-2">
              <span class="truncate text-xs font-medium text-neutral-900">
                {{ item.title }}
              </span>
              <span class="shrink-0 text-xs text-neutral-600">
                ${{ item.price.toFixed(2) }}
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
