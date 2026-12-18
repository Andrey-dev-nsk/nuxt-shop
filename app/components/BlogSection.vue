<script setup lang="ts">
interface Post {
  id: number
  title: string
  slug: string
  excerpt: string
  image: string
}

defineProps<{
  posts: Post[]
}>()

const blogCarouselRef = ref<HTMLElement | null>(null)

// Плавная прокрутка карточек блога по стрелкам < и >
function scrollBlog(direction: 'left' | 'right') {
  if (!blogCarouselRef.value) return
  const step = 460
  blogCarouselRef.value.scrollBy({
    left: direction === 'right' ? step : -step,
    behavior: 'smooth'
  })
}
</script>

<template>
  <!-- Ограничиваем ширину контейнера max-w-[1680px], чтобы пропорции фото блога совпадали с макетом 1440px -->
  <section class="w-full py-20">
    <div class="mx-auto max-w-[1680px]">
      <!-- Верхняя панель: более плотный заголовок Blog слева, VIEW ALL и стрелки справа -->
      <div class="mb-10 flex items-center justify-between px-6 md:px-14">
        <h2 class="text-3xl font-medium tracking-tight text-neutral-900 md:text-[42px]">
          Blog
        </h2>

        <div class="flex items-center gap-6">
          <NuxtLink
            to="/blog"
            class="text-xs font-semibold uppercase tracking-wider text-neutral-900 underline decoration-1 underline-offset-4 transition-opacity hover:opacity-60"
          >
            VIEW ALL
          </NuxtLink>

          <div class="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous posts"
              class="p-1.5 text-neutral-400 transition-colors hover:text-neutral-900"
              @click="scrollBlog('left')"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Next posts"
              class="p-1.5 text-neutral-900 transition-opacity hover:opacity-60"
              @click="scrollBlog('right')"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Ряд из 3 компактных статей блога -->
      <div
        ref="blogCarouselRef"
        class="flex gap-4 overflow-x-auto px-6 md:px-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <article
          v-for="post in posts"
          :key="post.id"
          class="group w-[300px] shrink-0 sm:w-[360px] lg:w-[32.5%]"
        >
          <NuxtLink :to="`/blog/${post.slug}`" class="block">
            <!-- Компактная прямоугольная фотография статьи -->
            <div class="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
              <img
                :src="post.image"
                :alt="post.title"
                class="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <!-- Дата более плотным начертанием -->
            <p class="mt-4 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              {{ post.excerpt }}
            </p>

            <!-- Заголовок статьи плотным шрифтом font-medium -->
            <h3 class="mt-2 max-w-sm text-sm font-medium leading-snug text-neutral-900 md:text-base">
              {{ post.title }}
            </h3>

            <!-- Подчёркнутая ссылка Read more -->
            <span class="mt-4 inline-block text-xs font-medium text-neutral-900 underline decoration-1 underline-offset-4 transition-opacity group-hover:opacity-60">
              Read more
            </span>
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>
