<script setup lang="ts">
const { cart, isCartOpen, isCartLoading, updateQuantity } = useCart()
</script>

<template>
  <!-- Затемнение фона + сама панель -->
  <div v-if="isCartOpen" class="fixed inset-0 z-50 flex justify-end">
    <!-- Полупрозрачный оверлей (клик закрывает корзину) -->
    <div
      class="fixed inset-0 bg-black/40 transition-opacity"
      @click="isCartOpen = false"
    />

    <!-- Выезжающая правая панель -->
    <aside class="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
      <!-- Шапка корзины -->
      <div class="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
        <h2 class="text-base font-medium uppercase tracking-wider text-neutral-900">
          Cart ({{ cart.totalCount }})
        </h2>
        <button
          type="button"
          class="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
          @click="isCartOpen = false"
        >
          Close ✕
        </button>
      </div>

      <!-- Список товаров -->
      <div class="flex-1 overflow-y-auto px-6 py-6">
        <div
          v-if="cart.items.length === 0"
          class="flex h-full flex-col items-center justify-center text-center"
        >
          <p class="text-sm text-neutral-500">Your cart is currently empty.</p>
          <button
            type="button"
            class="mt-4 border border-neutral-900 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
            @click="isCartOpen = false"
          >
            Continue Shopping
          </button>
        </div>

        <ul v-else class="divide-y divide-neutral-200">
          <li
            v-for="item in cart.items"
            :key="`${item.productId}-${item.size}`"
            class="flex gap-4 py-5 first:pt-0"
          >
            <!-- Миниатюра товара на фоне #F4F4F4 -->
            <NuxtLink
              :to="`/product/${item.product.slug}`"
              class="flex h-24 w-20 shrink-0 items-center justify-center bg-[#F4F4F4] p-2"
              @click="isCartOpen = false"
            >
              <img
                :src="item.product.image"
                :alt="item.product.title"
                class="max-h-full w-auto object-contain"
              />
            </NuxtLink>

            <!-- Детали позиции -->
            <div class="flex flex-1 flex-col justify-between">
              <div>
                <div class="flex items-start justify-between gap-2">
                  <NuxtLink
                    :to="`/product/${item.product.slug}`"
                    class="text-sm font-medium text-neutral-900 hover:underline"
                    @click="isCartOpen = false"
                  >
                    {{ item.product.title }}
                  </NuxtLink>
                  <span class="text-sm font-medium text-neutral-900">
                    ${{ (item.product.price * item.quantity).toFixed(2) }}
                  </span>
                </div>
                <p class="mt-1 text-xs text-neutral-500">Size: {{ item.size }}</p>
              </div>

              <!-- Кнопки - / + и Remove -->
              <div class="mt-3 flex items-center justify-between">
                <div class="inline-flex items-center border border-neutral-300">
                  <button
                    type="button"
                    :disabled="isCartLoading"
                    class="px-2.5 py-1 text-xs text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
                    @click="updateQuantity(item.productId, item.size, item.quantity - 1)"
                  >
                    −
                  </button>
                  <span class="px-3 text-xs font-medium text-neutral-900">
                    {{ item.quantity }}
                  </span>
                  <button
                    type="button"
                    :disabled="isCartLoading"
                    class="px-2.5 py-1 text-xs text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
                    @click="updateQuantity(item.productId, item.size, item.quantity + 1)"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  :disabled="isCartLoading"
                  class="text-xs text-neutral-400 underline hover:text-neutral-900 disabled:opacity-40"
                  @click="updateQuantity(item.productId, item.size, 0)"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>

      <!-- Итого и кнопка оформления заказа -->
      <div
        v-if="cart.items.length > 0"
        class="border-t border-neutral-200 bg-neutral-50 px-6 py-6"
      >
        <div class="flex items-center justify-between text-base font-medium text-neutral-900">
          <span>Subtotal</span>
          <span>${{ cart.totalPrice.toFixed(2) }}</span>
        </div>
        <p class="mt-1 text-xs text-neutral-500">
          Shipping and taxes calculated at checkout.
        </p>

        <NuxtLink
          to="/checkout"
          class="mt-5 block w-full bg-neutral-900 py-3.5 text-center text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-neutral-800"
          @click="isCartOpen = false"
        >
          Proceed to Checkout
        </NuxtLink>
      </div>
    </aside>
  </div>
</template>
