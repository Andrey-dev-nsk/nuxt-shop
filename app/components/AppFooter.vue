<script setup lang="ts">
interface Category {
  id: number
  name: string
  slug: string
}

withDefaults(
  defineProps<{
    categories?: Category[]
  }>(),
  {
    categories: () => []
  }
)

const email = ref('')
const statusMessage = ref('')
const isLoading = ref(false)

async function handleSubscribe() {
  if (!email.value.trim() || isLoading.value) return
  isLoading.value = true
  statusMessage.value = ''

  try {
    const res = await $fetch<{ ok: boolean; message: string }>('/api/newsletter', {
      method: 'POST',
      body: { email: email.value }
    })
    statusMessage.value = res.message
    email.value = ''
  } catch (err: any) {
    statusMessage.value = err?.data?.statusMessage || 'Ошибка при подписке'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <footer class="w-full bg-[#080808] pt-24 text-white">
    <!-- Верхний блок: форма подписки по центру -->
    <div class="mx-auto flex max-w-md flex-col items-center px-6 pb-20 text-center">
      <h2 class="text-2xl font-normal tracking-tight text-white md:text-[32px]">
        Sign up for the newsletter
      </h2>

      <form
        class="mt-8 flex w-full items-center border border-neutral-700 bg-transparent px-4 py-3 transition-colors focus-within:border-white"
        @submit.prevent="handleSubscribe"
      >
        <input
          v-model="email"
          type="email"
          required
          placeholder="Your email adress"
          class="w-full bg-transparent text-xs text-white placeholder-neutral-400 focus:outline-none md:text-sm"
        />
        <button
          type="submit"
          :disabled="isLoading"
          aria-label="Subscribe"
          class="ml-3 text-neutral-300 transition hover:translate-x-0.5 hover:text-white disabled:opacity-50"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </form>

      <p v-if="statusMessage" class="mt-3 text-xs text-emerald-400">
        {{ statusMessage }}
      </p>

      <p class="mt-4 max-w-xs text-[11px] leading-relaxed text-neutral-400">
        By subscribing to our newsletter you agree to our privacy policy and will get commercial communication.
      </p>
    </div>

    <!-- Горизонтальный разделитель -->
    <div class="mx-auto max-w-[1680px] px-6 md:px-14">
      <div class="border-t border-neutral-800/90" />
    </div>

    <!-- Средняя сетка: слоган + соцсети слева, 3 колонки меню справа -->
    <div class="mx-auto flex max-w-[1680px] flex-col justify-between gap-12 px-6 py-16 md:flex-row md:px-14">
      <!-- Левая колонка: слоган и 3 иконки соцсетей -->
      <div>
        <p class="max-w-[220px] text-lg font-normal leading-snug text-white md:text-xl">
          Browse, shop and upgrade your style
        </p>

        <div class="mt-6 flex items-center gap-4 text-white">
          <a href="#" aria-label="Facebook" class="transition-opacity hover:opacity-70">
            <svg class="h-4 w-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
            </svg>
          </a>

          <a href="#" aria-label="Instagram" class="transition-opacity hover:opacity-70">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <rect width="18" height="18" x="3" y="3" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>

          <a href="#" aria-label="X" class="transition-opacity hover:opacity-70">
            <svg class="h-4 w-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Правые 3 колонки навигации -->
      <div class="grid grid-cols-3 gap-10 sm:gap-20 md:gap-28">
        <!-- Колонка Shop -->
        <div>
          <h3 class="text-xs font-medium text-white">Shop</h3>
          <ul class="mt-4 space-y-3 text-xs text-neutral-400">
            <li v-for="cat in categories" :key="cat.id">
              <NuxtLink :to="`/category/${cat.slug}`" class="transition-colors hover:text-white">
                {{ cat.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Колонка Service -->
        <div>
          <h3 class="text-xs font-medium text-white">Service</h3>
          <ul class="mt-4 space-y-3 text-xs text-neutral-400">
            <li>
              <NuxtLink to="/profile" class="transition-colors hover:text-white">
                Contact Us
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/blog" class="transition-colors hover:text-white">
                Blog
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Колонка Information -->
        <div>
          <h3 class="text-xs font-medium text-white">Information</h3>
          <ul class="mt-4 space-y-3 text-xs text-neutral-400">
            <li>
              <NuxtLink to="/info/faq" class="transition-colors hover:text-white">
                FAQ
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/info/returns" class="transition-colors hover:text-white">
                Returns &amp; Refunds
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/info/payments" class="transition-colors hover:text-white">
                Payments
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/info/privacy" class="transition-colors hover:text-white">
                Privacy Policy
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/info/regulations" class="transition-colors hover:text-white">
                Regulations
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Огромный логотип snazzywear во всю ширину экрана в самом низу -->
    <div class="mx-auto max-w-[1680px] overflow-hidden px-6 pt-6 pb-4 md:px-14">
      <div class="flex select-none items-start justify-center leading-none">
        <span class="text-[14.2vw] font-medium leading-[0.82] tracking-tighter text-[#262626] 2xl:text-[235px]">
          snazzywear
        </span>
        <span class="ml-1 mt-2 text-lg font-medium text-[#262626] md:text-3xl">
          TM
        </span>
      </div>
    </div>
  </footer>
</template>
