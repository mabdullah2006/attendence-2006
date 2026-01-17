const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const adminUsers = [
    { email: 'admin@local.test', password: 'Admin@123', name: 'Default Admin' },
    { email: 'jan@123', password: 'Jan@1234', name: 'Jan Admin' }
  ];

  for (const user of adminUsers) {
    const existing = await prisma.user.findUnique({ where: { email: user.email } });
    if (existing) {
      console.log('Admin already exists:', user.email);
      continue;
    }

    const passwordHash = await bcrypt.hash(user.password, 10);
    await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: passwordHash,
        role: 'ADMIN',
        salary: 0,
        joinDate: new Date(),
        isActive: true
      }
    });

    console.log('Seeded admin user:', user.email);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
