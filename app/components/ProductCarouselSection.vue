<script setup lang="ts">
interface Product {
  id: number
  title: string
  slug: string
  price: number
  image: string
}

// Теперь компонент универсальный: заголовок и ссылка передаются снаружи
withDefaults(
  defineProps<{
    title: string
    products: Product[]
    viewAllLink?: string
  }>(),
  {
    viewAllLink: '/category/men'
  }
)

const carouselRef = ref<HTMLElement | null>(null)

// Плавная прокрутка карусели по клику на стрелочки < и >
function scrollCarousel(direction: 'left' | 'right') {
  if (!carouselRef.value) return
  const step = 360
  carouselRef.value.scrollBy({
    left: direction === 'right' ? step : -step,
    behavior: 'smooth'
  })
}
</script>

<template>
  <section class="w-full py-20">
    <!-- Верхняя панель блока: динамический заголовок слева, VIEW ALL и стрелки справа -->
    <div class="mb-10 flex items-center justify-between px-6 md:px-14">
      <h2 class="text-3xl font-normal tracking-tight text-neutral-900 md:text-[40px]">
        {{ title }}
      </h2>

      <div class="flex items-center gap-6">
        <NuxtLink
          :to="viewAllLink"
          class="text-xs font-medium uppercase tracking-wider text-neutral-900 underline decoration-1 underline-offset-4 transition-opacity hover:opacity-60"
        >
          VIEW ALL
        </NuxtLink>

        <div class="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous products"
            class="p-1.5 text-neutral-400 transition-colors hover:text-neutral-900"
            @click="scrollCarousel('left')"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next products"
            class="p-1.5 text-neutral-900 transition-opacity hover:opacity-60"
            @click="scrollCarousel('right')"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Горизонтальная лента карточек -->
    <div
      ref="carouselRef"
      class="flex overflow-x-auto pl-6 md:pl-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div
        v-for="product in products"
        :key="product.id"
        class="w-[280px] shrink-0 sm:w-[320px] lg:w-[23.5%]"
      >
        <ProductCard :product="product" />
      </div>
    </div>
  </section>
</template>
