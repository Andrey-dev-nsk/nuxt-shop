<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data: product, pending, error } = await useFetch(`/api/products/${slug}`)
const { data: homeData } = await useFetch<{ categories: any[] }>('/api/home')

const { cart, isCartOpen, isCartLoading, fetchCart, addToCart } = useCart()

await callOnce('fetch-cart', () => fetchCart())

if (error.value) {
  throw createError({
    statusCode: error.value.statusCode || 404,
    statusMessage: error.value.statusMessage || 'Товар не найден',
    fatal: true,
  })
}

const selectedSize = ref<string>(product.value?.sizes?.[0] || 'M')
const isAdded = ref(false)

async function handleAddToCart() {
  if (!product.value || isCartLoading.value) return

  await addToCart(product.value.id, selectedSize.value, 1)

  isAdded.value = true
  setTimeout(() => {
    isAdded.value = false
  }, 2000)
}
</script>

<template>
  <div class="min-h-screen bg-white text-neutral-900">
    <!-- Шапка сайта -->
    <AppHeader
      :categories="homeData?.categories"
      :cart-count="cart.totalCount"
      :transparent="false"
      @open-cart="isCartOpen = true"
    />

    <!-- Основной контент страницы товара -->
    <main class="mx-auto max-w-[1280px] px-6 pb-20 pt-12 md:px-14">
      <div v-if="pending" class="py-20 text-center text-sm text-neutral-500">
        Загрузка товара...
      </div>

      <div v-else-if="product">
        <!-- Хлебные крошки -->
        <nav class="mb-8 flex items-center gap-2 text-xs text-neutral-500">
          <NuxtLink to="/" class="hover:text-neutral-900">Home</NuxtLink>
          <span>/</span>
          <NuxtLink
            v-if="product.category"
            :to="`/category/${product.category.slug}`"
            class="hover:text-neutral-900"
          >
            {{ product.category.name }}
          </NuxtLink>
          <span v-if="product.category">/</span>
          <span class="font-medium text-neutral-900">{{ product.title }}</span>
        </nav>

        <!-- Сетка товара: фото слева, описание и выбор размера справа -->
        <div class="grid grid-cols-1 items-start gap-12 md:grid-cols-2 lg:gap-16">
          <!-- Левая колонка: Фото в стиле Figma -->
          <div class="flex aspect-[4/5] w-full items-center justify-center bg-[#F4F4F4] p-10">
            <img
              :src="product.image"
              :alt="product.title"
              class="max-h-[460px] w-auto object-contain"
            />
          </div>

          <!-- Правая колонка: Инфо и выбор размера -->
          <div class="flex flex-col pt-2">
            <span
              v-if="product.isBestSeller"
              class="mb-3 self-start rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white"
            >
              Best Seller
            </span>

            <h1 class="text-3xl font-normal tracking-tight text-neutral-900 md:text-4xl">
              {{ product.title }}
            </h1>

            <div class="mt-3 flex items-center gap-3">
              <span class="text-2xl font-medium text-neutral-900">
                ${{ product.price.toFixed(2) }}
              </span>
              <span
                v-if="product.oldPrice"
                class="text-lg text-neutral-400 line-through"
              >
                ${{ product.oldPrice.toFixed(2) }}
              </span>
            </div>

            <p class="mt-6 max-w-md text-sm leading-relaxed text-neutral-600">
              {{ product.description }}
            </p>

            <!-- Выбор размера -->
            <div class="mt-8 max-w-xs">
              <div class="mb-3 flex items-center justify-between text-xs font-medium">
                <span class="uppercase tracking-wider text-neutral-900">Select Size</span>
                <span class="text-neutral-500">Selected: {{ selectedSize }}</span>
              </div>

              <div class="flex gap-3">
                <button
                  v-for="size in product.sizes"
                  :key="size"
                  type="button"
                  @click="selectedSize = size"
                  :class="[
                    'flex h-11 w-14 items-center justify-center rounded-lg border text-sm font-medium transition-colors',
                    selectedSize === size
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-300 bg-white text-neutral-900 hover:border-neutral-900',
                  ]"
                >
                  {{ size }}
                </button>
              </div>
            </div>

            <!-- Кнопка добавления в корзину -->
            <button
              type="button"
              :disabled="isCartLoading"
              @click="handleAddToCart"
              :class="[
                'mt-8 h-12 w-full max-w-xs rounded-lg text-sm font-medium uppercase tracking-wider text-white transition-colors',
                isAdded
                  ? 'bg-emerald-600'
                  : 'bg-neutral-900 hover:bg-neutral-800 disabled:opacity-50',
              ]"
            >
              {{ isCartLoading ? 'Adding...' : isAdded ? 'Added to Cart ✓' : 'Add to Cart' }}
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Футер -->
    <AppFooter :categories="homeData?.categories" />

    <!-- Выезжающая шторка корзины -->
    <CartDrawer />
  </div>
</template>
