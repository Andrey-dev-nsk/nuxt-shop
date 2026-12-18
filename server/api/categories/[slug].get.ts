export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')

  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        include: { category: true },
        orderBy: { id: 'asc' }
      }
    }
  })

  if (!category) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Категория не найдена'
    })
  }

  return category
})
