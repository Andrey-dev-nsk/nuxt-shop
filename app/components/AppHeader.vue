<script setup lang="ts">
interface Category {
  id: number
  name: string
  slug: string
}

withDefaults(
  defineProps<{
    categories?: Category[]
    cartCount?: number
    transparent?: boolean
  }>(),
  {
    categories: () => [],
    cartCount: 0,
    transparent: false
  }
)

defineEmits<{
  openSearch: []
  openCart: []
}>()
</script>

<template>
  <header
    :class="[
      'z-30 w-full transition-colors',
      transparent
        ? 'absolute inset-x-0 top-0 text-white'
        : 'border-b border-neutral-200 bg-white text-neutral-900'
    ]"
  >
    <!-- Выравниваем по всей ширине окна с ровными отступами по краям, как в Figma -->
    <div class="grid w-full grid-cols-3 items-center px-6 py-7 md:px-14">
      <!-- Левое меню -->
      <nav class="flex items-center gap-6 md:gap-10">
        <NuxtLink
          v-for="cat in categories"
          :key="cat.id"
          :to="`/category/${cat.slug}`"
          class="text-xs font-normal tracking-normal transition-opacity hover:opacity-70 md:text-[15px]"
        >
          {{ cat.name }}
        </NuxtLink>
      </nav>

      <!-- Логотип строго по центру -->
      <div class="text-center">
        <NuxtLink
          to="/"
          class="inline-flex items-start text-2xl font-semibold tracking-tighter md:text-[28px]"
        >
          <span>snazzywear</span>
          <span class="ml-0.5 text-[10px] font-medium leading-none">™</span>
        </NuxtLink>
      </div>

      <!-- Правое меню -->
      <div class="flex items-center justify-end gap-6 md:gap-10">
        <button
          type="button"
          class="text-xs font-normal tracking-normal transition-opacity hover:opacity-70 md:text-[15px]"
          @click="$emit('openSearch')"
        >
          Search
        </button>

        <NuxtLink
          to="/profile"
          class="hidden text-xs font-normal tracking-normal transition-opacity hover:opacity-70 sm:inline md:text-[15px]"
        >
          Profile
        </NuxtLink>

        <button
          type="button"
          class="text-xs font-normal tracking-normal underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70 md:text-[15px]"
          @click="$emit('openCart')"
        >
          Cart ({{ cartCount }})
        </button>
      </div>
    </div>
  </header>
</template>
