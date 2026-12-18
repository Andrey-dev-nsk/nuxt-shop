export default defineEventHandler(async (event) => {
  const body = await readBody<{
    customerName?: string
    customerEmail?: string
    customerPhone?: string
    address?: string
  }>(event)

  if (!body?.customerName || !body?.customerEmail || !body?.customerPhone || !body?.address) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Заполните все поля доставки'
    })
  }

  const cart = await getOrCreateCart(event)
  if (cart.items.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Корзина пуста'
    })
  }

  const totalAmount = Number(
    cart.items
      .reduce((sum, item) => sum + item.quantity * item.product.price, 0)
      .toFixed(2)
  )

  const order = await prisma.order.create({
    data: {
      customerName: body.customerName.trim(),
      customerEmail: body.customerEmail.trim(),
      customerPhone: body.customerPhone.trim(),
      address: body.address.trim(),
      totalAmount,
      items: {
        create: cart.items.map((item) => ({
          productId: item.productId,
          size: item.size,
          quantity: item.quantity,
          price: item.product.price
        }))
      }
    },
    include: { items: true }
  })

  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } })

  return {
    ok: true,
    orderId: order.id,
    totalAmount: order.totalAmount
  }
})
