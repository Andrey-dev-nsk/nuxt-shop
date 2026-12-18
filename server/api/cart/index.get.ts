export default defineEventHandler(async (event) => {
  const cart = await getOrCreateCart(event)
  const totalCount = cart.items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  )

  return {
    id: cart.id,
    items: cart.items,
    totalCount,
    totalPrice: Number(totalPrice.toFixed(2))
  }
})
