<script setup lang="ts">
const route = useRoute()
const { data: posts } = await useFetch<any[]>('/api/posts')
const { data: homeData } = await useFetch<{ categories: { id: number; name: string; slug: string }[] }>('/api/home')

// Находим текущую статью по параметру [slug] из адресной строки
const post = computed(() => posts.value?.find((p) => p.slug === route.params.slug))
</script>

<template>
  <div class="min-h-screen bg-white text-neutral-900">
    <AppHeader :categories="homeData?.categories" :transparent="false" />

    <main v-if="post" class="mx-auto max-w-4xl px-6 py-16 md:px-14">
      <p class="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        {{ post.excerpt }}
      </p>
      <h1 class="mt-3 text-3xl font-medium tracking-tight md:text-5xl">
        {{ post.title }}
      </h1>

      <div class="my-8 aspect-[16/10] w-full overflow-hidden bg-neutral-100">
        <img :src="post.image" :alt="post.title" class="h-full w-full object-cover" />
      </div>

      <p class="text-base leading-relaxed text-neutral-700">
        {{ post.content }}
      </p>
    </main>
  </div>
</template>
