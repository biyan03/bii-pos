'use server';

import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export type PosProduct = {
  id: string;
  name: string;
  sku: string;
  price: number;
  stockQuantity: number | null;
};

export type PosCartItemInput = {
  productId: string;
  quantity: number;
};

export async function getPosProducts(): Promise<{ success: boolean; data?: PosProduct[]; error?: string }> {
  try {
    const products = await prisma.product.findMany({
      where: { storeId: 'default-store' },
      include: { stock: true },
      orderBy: { name: 'asc' },
    });

    const mapped: PosProduct[] = products.map((p) => ({
      id: p.id,
      name: p.name,
      sku: p.sku,
      price: p.price,
      stockQuantity: p.stock ? p.stock.quantity : null,
    }));

    return { success: true, data: mapped };
  } catch (error) {
    console.error('Error fetching POS products', error);
    return { success: false, error: 'Failed to fetch products' };
  }
}

export async function createPosTransaction(
  items: PosCartItemInput[]
): Promise<{ success: boolean; error?: string }> {
  if (!items || items.length === 0) {
    return { success: false, error: 'Cart is empty' };
  }

  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return { success: false, error: 'Unauthorized' };
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return { success: false, error: 'User not found' };
  }

  const store = await prisma.store.findUnique({
    where: { id: 'default-store' },
  });

  if (!store) {
    return { success: false, error: 'Default store not found' };
  }

  const productIds = Array.from(new Set(items.map((i) => i.productId)));

  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
  });

  if (products.length !== productIds.length) {
    return { success: false, error: 'Some products not found' };
  }

  const productMap = new Map(products.map((p) => [p.id, p]));

  const lineTotals = items.map((i) => {
    const product = productMap.get(i.productId);
    if (!product) {
      throw new Error('Product not found while calculating totals');
    }
    return product.price * i.quantity;
  });

  const total = lineTotals.reduce((sum, v) => sum + v, 0);

  try {
    await prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.create({
        data: {
          storeId: store.id,
          userId: user.id,
          total,
        },
      });

      for (const item of items) {
        const product = productMap.get(item.productId);
        if (!product) {
          continue;
        }

        await tx.transactionDetail.create({
          data: {
            transactionId: transaction.id,
            productId: product.id,
            quantity: item.quantity,
            price: product.price,
          },
        });

        await tx.stock.upsert({
          where: { productId: product.id },
          update: {
            quantity: {
              decrement: item.quantity,
            },
          },
          create: {
            productId: product.id,
            quantity: 0 - item.quantity,
          },
        });
      }
    });

    return { success: true };
  } catch (error) {
    console.error('Error creating POS transaction', error);
    return { success: false, error: 'Failed to create transaction' };
  }
}

