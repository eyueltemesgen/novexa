const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.findUnique({
    where: { email: 'admin@novexa.com' }
  })
  if (user) {
    console.log('✅ Admin user found:', user.email)
    console.log('Password hash:', user.password)
  } else {
    console.log('❌ Admin user not found')
  }
}
main()
