const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function ping() {
  try {
    await prisma.$queryRaw`SELECT 1`
    console.log('✅ DB alive at', new Date().toISOString())
  } catch (e) {
    console.log('❌ DB error', e.message)
  }
  setTimeout(ping, 60000)
}
ping()
