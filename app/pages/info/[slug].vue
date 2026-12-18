<script setup lang="ts">
interface InfoSection {
  heading: string
  text: string
}

interface InfoPageData {
  slug: string
  title: string
  subtitle: string
  sections: InfoSection[]
}

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { data: homeData } = await useFetch<{ categories: any[] }>('/api/home')
const { cart, isCartOpen, fetchCart } = useCart()
const { isSearchOpen } = useSearch()

await callOnce('fetch-cart', () => fetchCart())

const infoPages: Record<string, InfoPageData> = {
  faq: {
    slug: 'faq',
    title: 'FAQ',
    subtitle: 'Frequently asked questions about sizing, shipping, and orders.',
    sections: [
      {
        heading: 'How do I choose the right size?',
        text: 'All snazzywear garments follow a relaxed contemporary fit. Check the size selector on each product page (S, M, L, XL). If you prefer a closer fit, we recommend sizing down.',
      },
      {
        heading: 'How long does shipping take?',
        text: 'Standard delivery takes 3–5 business days. Orders placed before 2:00 PM are dispatched on the same business day.',
      },
      {
        heading: 'Can I modify or cancel my order?',
        text: 'You can track your orders anytime in your Profile using the email address entered at checkout.',
      },
    ],
  },
  returns: {
    slug: 'returns',
    title: 'Returns & Refunds',
    subtitle: 'Simple 30-day return policy on all unworn items.',
    sections: [
      {
        heading: '30-Day Return Window',
        text: 'Items can be returned within 30 days of delivery provided they are unworn, unwashed, and have all original tags attached.',
      },
      {
        heading: 'Refund Processing',
        text: 'Once we receive and inspect your return, your refund is processed back to the original payment method within 3–5 business days.',
      },
      {
        heading: 'Exchanges',
        text: 'Need a different size? Simply place a new order for the desired size and return the original item for a full refund.',
      },
    ],
  },
  payments: {
    slug: 'payments',
    title: 'Payments',
    subtitle: 'Secure and flexible payment options at checkout.',
    sections: [
      {
        heading: 'Accepted Payment Methods',
        text: 'We accept all major credit and debit cards (Visa, Mastercard, American Express), as well as Apple Pay and Google Pay.',
      },
      {
        heading: 'Payment Security',
        text: 'All transactions are encrypted using industry-standard SSL technology. We never store your raw card details on our servers.',
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'How we collect, use, and protect your personal information.',
    sections: [
      {
        heading: 'Data We Collect',
        text: 'We only collect information required to fulfill your orders and improve your shopping experience, including your name, email address, phone number, and shipping address.',
      },
      {
        heading: 'Newsletter Communications',
        text: 'If you subscribe to our newsletter, your email is used solely for product drops and store updates. You can unsubscribe at any time.',
      },
    ],
  },
  regulations: {
    slug: 'regulations',
    title: 'Regulations',
    subtitle: 'Terms of service and store regulations for snazzywear™.',
    sections: [
      {
        heading: 'General Terms',
        text: 'By accessing and placing an order with snazzywear™, you confirm that you agree to the terms and conditions outlined on this website.',
      },
      {
        heading: 'Pricing & Availability',
        text: 'All prices are listed in USD. We reserve the right to update product availability and pricing without prior notice.',
      },
    ],
  },
}

const currentPage = computed(() => infoPages[slug.value])

if (!currentPage.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Information page not found',
    fatal: true,
  })
}

const navLinks = Object.values(infoPages)
</script>

<template>
  <div class="min-h-screen bg-white text-neutral-900">
    <!-- Шапка сайта -->
    <AppHeader
      :categories="homeData?.categories"
      :cart-count="cart.totalCount"
      :transparent="false"
      @open-search="isSearchOpen = true"
      @open-cart="isCartOpen = true"
    />

    <main v-if="currentPage" class="mx-auto max-w-[1280px] px-6 pb-24 pt-12 md:px-14">
      <!-- Хлебные крошки -->
      <nav class="mb-8 flex items-center gap-2 text-xs text-neutral-500">
        <NuxtLink to="/" class="hover:text-neutral-900">Home</NuxtLink>
        <span>/</span>
        <span>Information</span>
        <span>/</span>
        <span class="font-medium text-neutral-900">{{ currentPage.title }}</span>
      </nav>

      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <!-- Левое меню навигации по разделам Information -->
        <aside class="lg:col-span-4">
          <div class="bg-[#F4F4F4] p-6">
            <h2 class="text-xs font-medium uppercase tracking-wider text-neutral-500">
              Information
            </h2>
            <ul class="mt-4 space-y-2">
              <li v-for="item in navLinks" :key="item.slug">
                <NuxtLink
                  :to="`/info/${item.slug}`"
                  :class="[
                    'block px-3 py-2 text-sm transition-colors',
                    item.slug === currentPage.slug
                      ? 'bg-neutral-900 font-medium text-white'
                      : 'text-neutral-700 hover:bg-neutral-200/70 hover:text-neutral-900',
                  ]"
                >
                  {{ item.title }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </aside>

        <!-- Правая колонка: Текст выбранного раздела -->
        <section class="lg:col-span-8">
          <div class="border-b border-neutral-200 pb-6">
            <h1 class="text-3xl font-normal tracking-tight text-neutral-900 md:text-4xl">
              {{ currentPage.title }}
            </h1>
            <p class="mt-2 text-sm text-neutral-500">
              {{ currentPage.subtitle }}
            </p>
          </div>

          <div class="mt-8 space-y-8">
            <div v-for="(sec, idx) in currentPage.sections" :key="idx">
              <h2 class="text-base font-medium text-neutral-900">
                {{ sec.heading }}
              </h2>
              <p class="mt-2 text-sm leading-relaxed text-neutral-600">
                {{ sec.text }}
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>

    <!-- Футер -->
    <AppFooter :categories="homeData?.categories" />

    <!-- Корзина и поиск -->
    <CartDrawer />
    <SearchOverlay />
  </div>
</template>
