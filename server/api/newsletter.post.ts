export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: string }>(event)
  const email = body?.email?.trim().toLowerCase()

  if (!email || !email.includes('@')) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Введите корректный email'
    })
  }

  const existing = await prisma.subscriber.findUnique({ where: { email } })
  if (existing) {
    return { ok: true, message: 'Вы уже подписаны на рассылку' }
  }

  await prisma.subscriber.create({ data: { email } })
  return { ok: true, message: 'Спасибо за подписку!' }
})
