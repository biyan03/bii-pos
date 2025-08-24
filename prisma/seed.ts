import { PrismaClient } from '../src/generated/prisma'
import { hashPassword } from '../src/utils/hash'

const prisma = new PrismaClient()

async function main() {
  // Create default super admin user
  await prisma.user.upsert({
    where: { email: 'admin@biipos.com' },
    update: {},
    create: {
      email: 'admin@biipos.com',
      name: 'Super Admin',
      password: hashPassword('admin123'),
      role: 'SUPERADMIN',
      gender: 1,
      dob: new Date('1990-01-01'),
    },
  })

  // Create default store owner
  const storeOwner = await prisma.user.upsert({
    where: { email: 'owner@biipos.com' },
    update: {},
    create: {
      email: 'owner@biipos.com',
      name: 'Store Owner',
      password: hashPassword('owner123'),
      role: 'OWNER',
      gender: 1,
      dob: new Date('1990-01-01'),
    },
  })

  // Create default cashier user
  const cashier = await prisma.user.upsert({
    where: { email: 'cashier@biipos.com' },
    update: {},
    create: {
      email: 'cashier@biipos.com',
      name: 'Store Cashier',
      password: hashPassword('cashier123'),
      role: 'CASHIER',
      gender: 2,
      dob: new Date('1995-05-15'),
    },
  })

  // Create default store
  const store = await prisma.store.upsert({
    where: { id: 'default-store' },
    update: {},
    create: {
      id: 'default-store',
      name: 'Default Store',
      address: 'Jakarta, Indonesia',
    },
  })

  // Link store owner to store with OWNER role
  await prisma.userStore.upsert({
    where: {
      userId_storeId: {
        userId: storeOwner.id,
        storeId: store.id,
      }
    },
    update: {},
    create: {
      userId: storeOwner.id,
      storeId: store.id,
      role: 'OWNER',
    },
  })

  // Link cashier to store with CASHIER role
  await prisma.userStore.upsert({
    where: {
      userId_storeId: {
        userId: cashier.id,
        storeId: store.id,
      }
    },
    update: {},
    create: {
      userId: cashier.id,
      storeId: store.id,
      role: 'CASHIER',
    },
  })

  console.log('Seeding completed!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })