import type { H3Event } from 'h3'

export async function getOrCreateCart(event: H3Event) {
  let cartId = getCookie(event, 'cart_id')

  if (cartId) {
    const existingCart = await prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        items: {
          include: { product: true },
          orderBy: { id: 'asc' }
        }
      }
    })
    if (existingCart) return existingCart
  }

  const newCart = await prisma.cart.create({
    data: {},
    include: {
      items: {
        include: { product: true },
        orderBy: { id: 'asc' }
      }
    }
  })

  setCookie(event, 'cart_id', newCart.id, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30
  })

  return newCart
}
