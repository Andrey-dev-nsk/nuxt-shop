<template>
  <!-- Внешний фон в тон фотографии, чтобы на 3440px кадр не растягивался и не мылился -->
  <section class="relative w-full bg-[#1F1B18]">
    <!-- Внутренний контейнер сохраняет родные пропорции 16:9 без растягивания пикселей -->
    <div class="relative mx-auto h-[680px] w-full max-w-[1720px] overflow-hidden md:h-[860px]">
      <img
        src="/images/img-home.jpg"
        alt="Urban Denim Edit"
        class="h-full w-full object-cover object-top"
      />

      <!-- Мягкое затемнение + плавный переход по бокам для ультрашироких экранов -->
      <div class="absolute inset-0 bg-gradient-to-r from-[#1F1B18] via-black/15 to-[#1F1B18]" />

      <!-- Контент выровнен по левому отступу -->
      <div class="absolute inset-0 flex w-full flex-col justify-center px-6 pt-16 md:px-14">
        <h1 class="text-5xl font-normal leading-[1.02] tracking-tight text-white sm:text-7xl md:text-[100px]">
          Urban<br />
          Denim Edit
        </h1>

        <p class="mt-6 max-w-xl text-sm font-normal text-white/95 md:text-base">
          Laid-back layers, bucket hats and washed denim for everyday city fits
        </p>

        <div class="mt-9">
          <NuxtLink
            to="/category/men"
            class="inline-block bg-white px-8 py-3.5 text-xs font-medium text-neutral-900 transition hover:bg-neutral-200 md:text-sm"
          >
            Shop now
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
