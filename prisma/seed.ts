import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@novexa.com';
  const hashedPassword = await bcrypt.hash('Admin123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashedPassword,
      name: 'Super Admin',
      role: Role.SUPER_ADMIN,
      isEmailVerified: true,
    },
  });

  console.log(`Admin user created: ${admin.email}`);

  await prisma.setting.upsert({
    where: { key: 'default_currency' },
    update: { value: 'USD' },
    create: { key: 'default_currency', value: 'USD' },
  });

  console.log('Default settings created.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
