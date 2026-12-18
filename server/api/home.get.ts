export default defineEventHandler(async () => {
  const [categories, bestSellers, recommended, paintSplashProducts, posts] = await Promise.all([
    prisma.category.findMany({ orderBy: { id: 'asc' } }),
    prisma.product.findMany({
      where: { isBestSeller: true },
      include: { category: true },
      orderBy: { id: 'asc' }
    }),
    prisma.product.findMany({
      where: {
        image: {
          in: ['/product/crew.png', '/product/jacket.png', '/product/socks.png', '/product/hoodie.png', '/product/jeans01.png']
        }
      },
      include: { category: true },
      orderBy: { id: 'asc' }
    }),
    prisma.product.findMany({
      where: {
        image: {
          in: ['/product/sweatshirt.png', '/product/pants.png', '/product/joggers-01.png', '/product/beanie.png']
        }
      },
      include: { category: true },
      orderBy: { id: 'asc' },
      take: 4
    }),
    prisma.post.findMany({
      orderBy: { id: 'asc' }
    })
  ])

  return {
    categories,
    bestSellers,
    recommended,
    paintSplashProducts,
    posts
  }
})
