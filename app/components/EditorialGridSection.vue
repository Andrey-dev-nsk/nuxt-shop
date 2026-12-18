<script setup lang="ts">
interface Product {
  id: number
  title: string
  slug: string
  price: number
  image: string
}

defineProps<{
  products: Product[]
}>()
</script>

<template>
  <!-- Контейнер max-w-[1680px] сохраняет почти квадратные пропорции левого фото (840x860) без обрезки -->
  <section class="w-full bg-white py-10">
    <div class="mx-auto grid w-full max-w-[1680px] grid-cols-1 lg:grid-cols-2">
      <!-- Левая половина: баннер Paint Splash Edit -->
      <NuxtLink
        to="/category/women"
        class="group relative block min-h-[540px] w-full overflow-hidden bg-neutral-900 text-center lg:min-h-full"
      >
        <img
          src="/images/paint-splash-edit.jpg"
          alt="Paint Splash Edit"
          class="absolute inset-0 h-full w-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
        />

        <div class="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30" />

        <div class="relative z-10 flex h-full min-h-[540px] flex-col items-center justify-center px-6">
          <h2 class="text-4xl font-normal tracking-tight text-white md:text-[54px]">
            Paint Splash Edit
          </h2>

          <p class="mt-3 text-xs font-normal text-white/95 md:text-sm">
            Relaxed fleece with an artsy twist
          </p>

          <span
            class="mt-7 inline-block border border-white/85 px-7 py-3 text-xs font-normal text-white transition-colors group-hover:bg-white group-hover:text-neutral-900 md:text-sm"
          >
            Shop now
          </span>
        </div>
      </NuxtLink>

      <!-- Правая половина: плотная сетка 2x2 из 4 карточек товаров -->
      <div class="grid grid-cols-2">
        <div
          v-for="(product, index) in products"
          :key="product.id"
          :class="[
            index < 2 ? 'border-b border-neutral-200/80' : ''
          ]"
        >
          <ProductCard :product="product" />
        </div>
      </div>
    </div>
  </section>
</template>
