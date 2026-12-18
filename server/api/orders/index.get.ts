export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const email = typeof query.email === 'string' ? query.email.trim() : ''

  if (!email) {
    return []
  }

  const orders = await prisma.order.findMany({
    where: {
      customerEmail: {
        equals: email,
        mode: 'insensitive',
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  })

  return orders
})
