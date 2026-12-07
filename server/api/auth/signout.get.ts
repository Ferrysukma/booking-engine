export default defineEventHandler(async (event) => {
  deleteCookie(event, 'userId')
  deleteCookie(event, 'token')
  return {
    success: true,
    message: 'You have been logged out successfully.'
  }
})