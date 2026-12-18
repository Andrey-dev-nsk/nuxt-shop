<script setup lang="ts">
interface OrderItem {
  id: number
  size: string
  quantity: number
  price: number
  product: {
    id: number
    title: string
    slug: string
    image: string
  }
}

interface Order {
  id: number
  customerName: string
  customerEmail: string
  customerPhone: string
  address: string
  totalAmount: number
  createdAt: string
  items: OrderItem[]
}

const { data: homeData } = await useFetch<{ categories: any[] }>('/api/home')
const { cart, isCartOpen, fetchCart } = useCart()
const { isSearchOpen } = useSearch()

await callOnce('fetch-cart', () => fetchCart())

// Данные профиля (сохраняем в localStorage, чтобы не вводить заново при обновлении страницы)
const profile = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
})

const orders = ref<Order[]>([])
const isLoadingOrders = ref(false)
const isSaved = ref(false)

// Загружаем сохранённый профиль при открытии страницы в браузере
onMounted(async () => {
  const saved = localStorage.getItem('snazzywear_profile')
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      Object.assign(profile, parsed)
      if (profile.email) {
        await loadOrders()
      }
    } catch {}
  }
})

// Загрузить историю заказов по email из базы данных
async function loadOrders() {
  if (!profile.email.trim()) {
    orders.value = []
    return
  }

  isLoadingOrders.value = true
  try {
    orders.value = await $fetch<Order[]>('/api/orders', {
      query: { email: profile.email.trim() },
    })
  } catch (e) {
    console.error('Ошибка загрузки заказов:', e)
  } finally {
    isLoadingOrders.value = false
  }
}

// Сохранить контактные данные и обновить список заказов
async function saveProfile() {
  localStorage.setItem('snazzywear_profile', JSON.stringify(profile))
  isSaved.value = true
  setTimeout(() => {
    isSaved.value = false
  }, 2000)

  await loadOrders()
}

function clearProfile() {
  localStorage.removeItem('snazzywear_profile')
  profile.name = ''
  profile.email = ''
  profile.phone = ''
  profile.address = ''
  orders.value = []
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
          My Profile
        </h1>
        <p class="mt-2 text-sm text-neutral-500">
          Manage your delivery details and view your order history.
        </p>
      </div>

      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <!-- Левая колонка: Контактные данные и адрес доставки -->
        <section class="lg:col-span-5">
          <div class="bg-[#F4F4F4] p-6 md:p-8">
            <h2 class="text-sm font-medium uppercase tracking-wider text-neutral-900">
              Personal & Delivery Info
            </h2>

            <form class="mt-6 space-y-4" @submit.prevent="saveProfile">
              <div>
                <label class="mb-1.5 block text-xs text-neutral-600">Full Name</label>
                <input
                  v-model="profile.name"
                  type="text"
                  placeholder="Alex Johnson"
                  class="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                />
              </div>

              <div>
                <label class="mb-1.5 block text-xs text-neutral-600">
                  Email Address (used to find your orders)
                </label>
                <input
                  v-model="profile.email"
                  type="email"
                  required
                  placeholder="alex@example.com"
                  class="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                />
              </div>

              <div>
                <label class="mb-1.5 block text-xs text-neutral-600">Phone Number</label>
                <input
                  v-model="profile.phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  class="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                />
              </div>

              <div>
                <label class="mb-1.5 block text-xs text-neutral-600">Shipping Address</label>
                <textarea
                  v-model="profile.address"
                  rows="3"
                  placeholder="Street, Apartment, City, ZIP"
                  class="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                :class="[
                  'mt-2 w-full py-3.5 text-xs font-medium uppercase tracking-wider text-white transition-colors',
                  isSaved ? 'bg-emerald-600' : 'bg-neutral-900 hover:bg-neutral-800',
                ]"
              >
                {{ isSaved ? 'Saved & Synced ✓' : 'Save Profile & Load Orders' }}
              </button>

                            <button
                v-if="profile.name || profile.email || profile.phone || profile.address"
                type="button"
                class="w-full border border-neutral-300 bg-transparent py-3 text-xs font-medium uppercase tracking-wider text-neutral-600 transition-colors hover:border-red-600 hover:text-red-600"
                @click="clearProfile"
              >
                Clear Profile
              </button>

            </form>
          </div>
        </section>

        <!-- Правая колонка: История заказов из БД -->
        <section class="lg:col-span-7">
          <h2 class="mb-6 text-sm font-medium uppercase tracking-wider text-neutral-900">
            Order History ({{ orders.length }})
          </h2>

          <div v-if="isLoadingOrders" class="py-12 text-sm text-neutral-500">
            Loading your orders...
          </div>

          <div
            v-else-if="orders.length === 0"
            class="border border-neutral-200 p-10 text-center"
          >
            <p class="text-sm text-neutral-600">
              {{
                profile.email
                  ? `No orders found for ${profile.email}.`
                  : 'Enter your email on the left and click Save to view your past orders.'
              }}
            </p>
            <NuxtLink
              to="/"
              class="mt-4 inline-block border border-neutral-900 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
            >
              Start Shopping
            </NuxtLink>
          </div>

          <div v-else class="space-y-6">
            <article
              v-for="order in orders"
              :key="order.id"
              class="border border-neutral-200 p-6"
            >
              <!-- Шапка заказа -->
              <div class="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
                <div>
                  <span class="text-sm font-medium text-neutral-900">
                    Order #{{ order.id }}
                  </span>
                  <span class="ml-3 text-xs text-neutral-500">
                    {{ new Date(order.createdAt).toLocaleDateString() }}
                  </span>
                </div>
                <span class="text-sm font-semibold text-neutral-900">
                  Total: ${{ order.totalAmount.toFixed(2) }}
                </span>
              </div>

              <!-- Товары внутри заказа -->
              <ul class="divide-y divide-neutral-100 py-2">
                <li
                  v-for="item in order.items"
                  :key="item.id"
                  class="flex items-center justify-between gap-4 py-3"
                >
                  <div class="flex items-center gap-4">
                    <div class="flex h-14 w-12 shrink-0 items-center justify-center bg-[#F4F4F4] p-1.5">
                      <img
                        :src="item.product.image"
                        :alt="item.product.title"
                        class="max-h-full w-auto object-contain"
                      />
                    </div>
                    <div>
                      <NuxtLink
                        :to="`/product/${item.product.slug}`"
                        class="text-sm font-medium text-neutral-900 hover:underline"
                      >
                        {{ item.product.title }}
                      </NuxtLink>
                      <p class="text-xs text-neutral-500">
                        Size: {{ item.size }} · Qty: {{ item.quantity }}
                      </p>
                    </div>
                  </div>

                  <span class="text-sm text-neutral-900">
                    ${{ (item.price * item.quantity).toFixed(2) }}
                  </span>
                </li>
              </ul>

              <div class="mt-2 border-t border-neutral-100 pt-3 text-xs text-neutral-500">
                Delivery to: {{ order.address }}
              </div>
            </article>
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
