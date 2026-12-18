import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  // 1. Достаём slug из адреса запроса
  const slug = getRouterParam(event, 'slug')

  if (!slug) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Slug товара не указан',
    })
  }

  // 2. Ищем товар в базе по уникальному полю slug
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true, // Подтягиваем категорию, чтобы вывести хлебные крошки
    },
  })

  // 3. Если такого товара нет — отдаём честную 404 ошибку
  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Товар не найден',
    })
  }

  return product
})
