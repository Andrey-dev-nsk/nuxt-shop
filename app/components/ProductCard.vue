<script setup lang="ts">
// Описываем интерфейс товара, приходящего из Prisma API
interface Product {
  id: number
  title: string
  slug: string
  price: number
  image: string
}

defineProps<{
  product: Product
}>()
</script>

<template>
  <!-- Карточка без скруглений, с фоном #F4F4F4 и разделительной линией справа, как в Figma -->
  <NuxtLink
    :to="`/product/${product.slug}`"
    class="group flex h-[430px] flex-col justify-between border-r border-neutral-200/80 bg-[#F4F4F4] p-6 transition-colors hover:bg-[#ECECEC]"
  >
    <!-- Название товара строго сверху слева -->
    <h3 class="text-sm font-normal text-neutral-900">
      {{ product.title }}
    </h3>

    <!-- Прозрачное изображение товара строго по центру -->
    <div class="my-4 flex flex-1 items-center justify-center overflow-hidden">
      <img
        :src="product.image"
        :alt="product.title"
        class="max-h-[270px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>

    <!-- Цена строго снизу справа -->
    <div class="text-right">
      <span class="text-sm font-medium text-neutral-900">
        ${{ product.price.toFixed(2) }}
      </span>
    </div>
  </NuxtLink>
</template>
