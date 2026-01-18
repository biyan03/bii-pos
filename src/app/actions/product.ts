'use server';

import { prisma } from '@/lib/prisma';

export type ProductInput = {
  name: string;
  sku: string;
  price: number;
  quantity: number;
};

export async function getProducts() {
  try {
    const products = await prisma.product.findMany({
      where: { storeId: 'default-store' },
      include: { stock: true },
      orderBy: { createdAt: 'desc' },
    });

    const mapped = products.map((p) => ({
      id: p.id,
      name: p.name,
      sku: p.sku,
      price: p.price,
      quantity: p.stock ? p.stock.quantity : 0,
      createdAt: p.createdAt,
    }));

    return { success: true, data: mapped };
  } catch (error) {
    console.error('Error fetching products', error);
    return { success: false, error: 'Failed to fetch products' };
  }
}

export async function createProduct(input: ProductInput) {
  try {
    const product = await prisma.product.create({
      data: {
        storeId: 'default-store',
        name: input.name,
        sku: input.sku,
        price: input.price,
        stock: {
          create: {
            quantity: input.quantity,
          },
        },
      },
    });

    return { success: true, data: product };
  } catch (error) {
    console.error('Error creating product', error);
    const message =
      error instanceof Error ? error.message : 'Failed to create product';
    return { success: false, error: message };
  }
}

export async function updateProduct(
  id: string,
  input: Partial<ProductInput>
) {
  try {
    const updated = await prisma.product.update({
      where: { id },
      data: {
        name: input.name,
        sku: input.sku,
        price: input.price,
        stock: input.quantity !== undefined
          ? {
              upsert: {
                where: { productId: id },
                update: { quantity: input.quantity },
                create: { quantity: input.quantity },
              },
            }
          : undefined,
      },
    });

    return { success: true, data: updated };
  } catch (error) {
    console.error('Error updating product', error);
    const message =
      error instanceof Error ? error.message : 'Failed to update product';
    return { success: false, error: message };
  }
}

export async function deleteProduct(id: string) {
  try {
    await prisma.stock.deleteMany({
      where: { productId: id },
    });

    await prisma.product.delete({
      where: { id },
    });

    return { success: true };
  } catch (error) {
    console.error('Error deleting product', error);
    const message =
      error instanceof Error ? error.message : 'Failed to delete product';
    return { success: false, error: message };
  }
}

