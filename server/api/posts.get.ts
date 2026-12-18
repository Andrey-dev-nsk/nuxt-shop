export default defineEventHandler(async () => {
  return await prisma.post.findMany({
    orderBy: { id: 'asc' }
  })
})
