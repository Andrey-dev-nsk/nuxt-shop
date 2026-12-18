export default defineEventHandler(async (event) => {
  const body = await readBody<{
    productId?: number
    size?: string
    quantity?: number
    mode?: 'add' | 'set'
  }>(event)

  const productId = Number(body?.productId)
  const size = body?.size || 'M'
  const quantity = Number(body?.quantity ?? 1)
  const mode = body?.mode || 'add'

  if (!productId) {
    throw createError({ statusCode: 400, statusMessage: 'Не указан товар' })
  }

  const cart = await getOrCreateCart(event)

  if (mode === 'set' && quantity <= 0) {
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id, productId, size }
    })
  } else if (mode === 'set') {
    await prisma.cartItem.upsert({
      where: { cartId_productId_size: { cartId: cart.id, productId, size } },
      update: { quantity },
      create: { cartId: cart.id, productId, size, quantity }
    })
  } else {
    await prisma.cartItem.upsert({
      where: { cartId_productId_size: { cartId: cart.id, productId, size } },
      update: { quantity: { increment: quantity } },
      create: { cartId: cart.id, productId, size, quantity }
    })
  }

  const updated = await getOrCreateCart(event)
  const totalCount = updated.items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = updated.items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  )

  return {
    id: updated.id,
    items: updated.items,
    totalCount,
    totalPrice: Number(totalPrice.toFixed(2))
  }
})
