export interface CartItem {
  id: number
  productId: number
  size: string
  quantity: number
  product: {
    id: number
    title: string
    slug: string
    price: number
    image: string
  }
}

export interface CartState {
  id: number
  items: CartItem[]
  totalCount: number
  totalPrice: number
}

export function useCart() {
  const cart = useState<CartState>('cart-state', () => ({
    id: 0,
    items: [],
    totalCount: 0,
    totalPrice: 0,
  }))

  const isCartOpen = useState<boolean>('cart-drawer-open', () => false)
  const isCartLoading = useState<boolean>('cart-loading', () => false)

  async function fetchCart() {
    try {
      const data = await $fetch<CartState>('/api/cart')
      if (data) cart.value = data
    } catch (e) {
      console.error('Ошибка загрузки корзины:', e)
    }
  }

  async function addToCart(productId: number, size: string, quantity = 1) {
    isCartLoading.value = true
    try {
      const updated = await $fetch<CartState>('/api/cart', {
        method: 'POST',
        body: { productId, size, quantity, mode: 'add' },
      })
      cart.value = updated
      isCartOpen.value = true
    } finally {
      isCartLoading.value = false
    }
  }

  async function updateQuantity(productId: number, size: string, quantity: number) {
    isCartLoading.value = true
    try {
      const updated = await $fetch<CartState>('/api/cart', {
        method: 'POST',
        body: { productId, size, quantity, mode: 'set' },
      })
      cart.value = updated
    } finally {
      isCartLoading.value = false
    }
  }

  return {
    cart,
    isCartOpen,
    isCartLoading,
    fetchCart,
    addToCart,
    updateQuantity,
  }
}
