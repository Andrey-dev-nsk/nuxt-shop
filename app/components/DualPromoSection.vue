<template>
  <!-- Контейнер max-w-[1920px] с квадратными карточками aspect-square сохраняет точные пропорции кадра из Figma -->
  <section class="w-full bg-white px-6 md:px-14">
    <div class="mx-auto grid w-full max-w-[1920px] grid-cols-1 md:grid-cols-2">
      <!-- Левая карточка: City Chill -->
      <NuxtLink
        to="/category/women"
        class="group relative block aspect-square w-full overflow-hidden bg-neutral-900 text-center"
      >
        <img
          src="/images/city-chill.jpg"
          alt="City Chill"
          class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        <div class="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />

        <div class="absolute inset-0 z-10 flex flex-col items-center justify-center px-6">
          <h2 class="text-4xl font-normal tracking-tight text-white md:text-[54px]">
            City Chill
          </h2>

          <p class="mt-3 text-xs font-normal text-white/95 md:text-sm">
            Relaxed winter layers for everyday streets.
          </p>

          <span
            class="mt-7 inline-block border border-white/85 px-7 py-3 text-xs font-normal text-white transition-colors group-hover:bg-white group-hover:text-neutral-900 md:text-sm"
          >
            Shop now
          </span>
        </div>
      </NuxtLink>

      <!-- Правая карточка: Rooftop Skate Club -->
      <NuxtLink
        to="/category/men"
        class="group relative block aspect-square w-full overflow-hidden bg-neutral-900 text-center"
      >
        <img
          src="/images/rooftop-skate-club.jpg"
          alt="Rooftop Skate Club"
          class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        <div class="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />

        <div class="absolute inset-0 z-10 flex flex-col items-center justify-center px-6">
          <h2 class="text-4xl font-normal leading-[1.05] tracking-tight text-white md:text-[54px]">
            Rooftop<br />
            Skate Club
          </h2>

          <p class="mt-4 text-xs font-normal text-white/95 md:text-sm">
            Warm layers for cold concrete sessions.
          </p>

          <span
            class="mt-7 inline-block border border-white/85 px-7 py-3 text-xs font-normal text-white transition-colors group-hover:bg-white group-hover:text-neutral-900 md:text-sm"
          >
            Shop now
          </span>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>
