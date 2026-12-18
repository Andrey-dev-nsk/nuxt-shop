export default defineEventHandler(() => {
  return {
    message: 'Привет! Сервер Nitro в Nuxt работает!',
    time: new Date().toLocaleTimeString()
  }
})
