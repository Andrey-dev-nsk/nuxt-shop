<script setup lang="ts">
interface Category {
  id: number
  name: string
  slug: string
}

interface Product {
  id: number
  title: string
  slug: string
  price: number
  image: string
  category: Category
}

interface Post {
  id: number
  title: string
  slug: string
  excerpt: string
  image: string
}

interface HomeResponse {
  categories: Category[]
  bestSellers: Product[]
  recommended: Product[]
  paintSplashProducts: Product[]
  posts: Post[]
}

const { data } = await useFetch<HomeResponse>('/api/home')

// Подключаем общую корзину и поиск
const { cart, isCartOpen, fetchCart } = useCart()
const { isSearchOpen } = useSearch()

await callOnce('fetch-cart', () => fetchCart())
</script>

<template>
  <div class="relative min-h-screen bg-white text-neutral-900">
    <!-- 1. Шапка -->
    <AppHeader
      :categories="data?.categories"
      :cart-count="cart.totalCount"
      :transparent="true"
      @open-search="isSearchOpen = true"
      @open-cart="isCartOpen = true"
    />

    <!-- 2. Первый экран Urban Denim Edit -->
    <HeroSection />

    <main v-if="data">
      <!-- 3. Карусель Our best sellers -->
      <ProductCarouselSection
        title="Our best sellers"
        :products="data.bestSellers"
        view-all-link="/category/men"
      />

      <!-- 4. Двойной промо-блок City Chill & Rooftop Skate Club -->
      <DualPromoSection />

      <!-- 5. Карусель Recommended -->
      <ProductCarouselSection
        title="Recommended"
        :products="data.recommended"
        view-all-link="/category/accessories"
      />

      <!-- 6. Асимметричный блок Paint Splash Edit + сетка 2x2 -->
      <EditorialGridSection :products="data.paintSplashProducts" />

      <!-- 7. Секция Blog -->
      <BlogSection :posts="data.posts" />
    </main>

    <!-- 8. Чёрный футер -->
    <AppFooter :categories="data?.categories" />

    <!-- Модальные окна корзины и поиска -->
    <CartDrawer />
    <SearchOverlay />
  </div>
</template>
