<script setup lang="ts">
// Загружаем все статьи блога и категории для шапки
const { data: posts } = await useFetch('/api/posts')
const { data: homeData } = await useFetch<{ categories: { id: number; name: string; slug: string }[] }>('/api/home')
</script>

<template>
  <div class="min-h-screen bg-white text-neutral-900">
    <AppHeader :categories="homeData?.categories" :transparent="false" />

    <main class="mx-auto max-w-[1680px] px-6 py-16 md:px-14">
      <h1 class="mb-12 text-3xl font-medium tracking-tight md:text-5xl">
        Blog
      </h1>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
        <article v-for="post in posts" :key="post.id" class="group">
          <NuxtLink :to="`/blog/${post.slug}`" class="block">
            <div class="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
              <img
                :src="post.image"
                :alt="post.title"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p class="mt-4 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              {{ post.excerpt }}
            </p>
            <h2 class="mt-2 text-base font-medium leading-snug text-neutral-900">
              {{ post.title }}
            </h2>
            <span class="mt-4 inline-block text-xs font-medium underline underline-offset-4">
              Read more
            </span>
          </NuxtLink>
        </article>
      </div>
    </main>
  </div>
</template>
