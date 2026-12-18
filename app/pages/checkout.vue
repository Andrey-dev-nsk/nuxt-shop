<script setup lang="ts">
const { data: homeData } = await useFetch<{ categories: any[] }>('/api/home')
const { cart, isCartOpen, fetchCart } = useCart()
const { isSearchOpen } = useSearch()

await callOnce('fetch-cart', () => fetchCart())

const form = reactive({
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  address: '',
})

const isSubmitting = ref(false)
const errorMessage = ref('')
const createdOrder = ref<{ orderId: number; totalAmount: number } | null>(null)

// Подтягиваем сохранённые данные из профиля, если пользователь их уже вводил
onMounted(() => {
  const saved = localStorage.getItem('snazzywear_profile')
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      form.customerName = parsed.name || ''
      form.customerEmail = parsed.email || ''
      form.customerPhone = parsed.phone || ''
      form.address = parsed.address || ''
    } catch {}
  }
})

async function submitOrder() {
  if (isSubmitting.value) return
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    const res = await $fetch<{ ok: boolean; orderId: number; totalAmount: number }>('/api/orders', {
      method: 'POST',
      body: {
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        address: form.address,
      },
    })

    // Сохраняем контакты в профиль, чтобы заказ сразу отобразился в /profile
    localStorage.setItem(
      'snazzywear_profile',
      JSON.stringify({
        name: form.customerName,
        email: form.customerEmail,
        phone: form.customerPhone,
        address: form.address,
      })
    )

    // Обновляем состояние корзины (она теперь пустая)
    await fetchCart()

    createdOrder.value = {
      orderId: res.orderId,
      totalAmount: res.totalAmount,
    }
  } catch (err: any) {
    errorMessage.value = err?.data?.statusMessage || 'Не удалось оформить заказ. Проверьте поля.'
  } finally {
    isSubmitting.value = false
  }
}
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

    <main class="mx-auto max-w-[1280px] px-6 pb-24 pt-12 md:px-14">
      <div class="mb-10 border-b border-neutral-200 pb-6">
        <h1 class="text-3xl font-normal tracking-tight text-neutral-900 md:text-4xl">
          Checkout
        </h1>
      </div>

      <!-- Состояние 1: Заказ успешно оформлен -->
      <div
        v-if="createdOrder"
        class="mx-auto max-w-lg border border-neutral-200 bg-[#F4F4F4] p-10 text-center"
      >
        <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900 text-lg text-white">
          ✓
        </div>
        <h2 class="text-2xl font-normal text-neutral-900">
          Thank you for your order!
        </h2>
        <p class="mt-2 text-sm text-neutral-600">
          Order <span class="font-semibold text-neutral-900">#{{ createdOrder.orderId }}</span> has been placed.
          Total paid: <span class="font-semibold text-neutral-900">${{ createdOrder.totalAmount.toFixed(2) }}</span>.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <NuxtLink
            to="/profile"
            class="bg-neutral-900 px-6 py-3 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-neutral-800"
          >
            View in My Profile
          </NuxtLink>
          <NuxtLink
            to="/"
            class="border border-neutral-900 px-6 py-3 text-xs font-medium uppercase tracking-wider text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            Continue Shopping
          </NuxtLink>
        </div>
      </div>

      <!-- Состояние 2: Корзина пуста -->
      <div
        v-else-if="cart.items.length === 0"
        class="border border-neutral-200 p-12 text-center"
      >
        <p class="text-sm text-neutral-600">Your cart is empty. Add items before checking out.</p>
        <NuxtLink
          to="/"
          class="mt-5 inline-block bg-neutral-900 px-6 py-3 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-neutral-800"
        >
          Back to Shop
        </NuxtLink>
      </div>

      <!-- Состояние 3: Форма оформления + сводка заказа -->
      <div v-else class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <!-- Левая колонка: Данные доставки -->
        <section class="lg:col-span-7">
          <h2 class="mb-6 text-sm font-medium uppercase tracking-wider text-neutral-900">
            Delivery Details
          </h2>

          <form class="space-y-5" @submit.prevent="submitOrder">
            <div
              v-if="errorMessage"
              class="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700"
            >
              {{ errorMessage }}
            </div>

            <div>
              <label class="mb-1.5 block text-xs text-neutral-600">Full Name *</label>
              <input
                v-model="form.customerName"
                type="text"
                required
                placeholder="John Doe"
                class="w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-xs text-neutral-600">Email Address *</label>
                <input
                  v-model="form.customerEmail"
                  type="email"
                  required
                  placeholder="john@example.com"
                  class="w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                />
              </div>

              <div>
                <label class="mb-1.5 block text-xs text-neutral-600">Phone Number *</label>
                <input
                  v-model="form.customerPhone"
                  type="tel"
                  required
                  placeholder="+1 (555) 123-4567"
                  class="w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label class="mb-1.5 block text-xs text-neutral-600">Shipping Address *</label>
              <textarea
                v-model="form.address"
                rows="3"
                required
                placeholder="Street, Apartment, City, Postal Code"
                class="w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="mt-4 w-full bg-neutral-900 py-4 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-neutral-800 disabled:opacity-50"
            >
              {{ isSubmitting ? 'Placing Order...' : `Place Order · $${cart.totalPrice.toFixed(2)}` }}
            </button>
          </form>
        </section>

        <!-- Правая колонка: Состав заказа -->
        <section class="lg:col-span-5">
          <div class="bg-[#F4F4F4] p-6 md:p-8">
            <h2 class="text-sm font-medium uppercase tracking-wider text-neutral-900">
              Order Summary ({{ cart.totalCount }})
            </h2>

            <ul class="mt-6 divide-y divide-neutral-200">
              <li
                v-for="item in cart.items"
                :key="`${item.productId}-${item.size}`"
                class="flex items-center justify-between gap-4 py-4 first:pt-0"
              >
                <div class="flex items-center gap-3.5">
                  <div class="flex h-16 w-14 shrink-0 items-center justify-center bg-white p-1.5">
                    <img
                      :src="item.product.image"
                      :alt="item.product.title"
                      class="max-h-full w-auto object-contain"
                    />
                  </div>
                  <div>
                    <p class="text-sm font-medium text-neutral-900">
                      {{ item.product.title }}
                    </p>
                    <p class="text-xs text-neutral-500">
                      Size: {{ item.size }} · Qty: {{ item.quantity }}
                    </p>
                  </div>
                </div>

                <span class="text-sm font-medium text-neutral-900">
                  ${{ (item.product.price * item.quantity).toFixed(2) }}
                </span>
              </li>
            </ul>

            <div class="mt-6 space-y-2 border-t border-neutral-300 pt-4 text-sm">
              <div class="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span>${{ cart.totalPrice.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div class="flex justify-between pt-2 text-base font-semibold text-neutral-900">
                <span>Total</span>
                <span>${{ cart.totalPrice.toFixed(2) }}</span>
              </div>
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
