export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const categorySlug = query.category as string | undefined
  const onlyBestSellers = query.bestSellers === 'true'

  return await prisma.product.findMany({
    where: {
      ...(onlyBestSellers ? { isBestSeller: true } : {}),
      ...(categorySlug && categorySlug !== 'all'
        ? { category: { slug: categorySlug } }
        : {})
    },
    include: {
      category: true
    },
    orderBy: {
      id: 'asc'
    }
  })
})
