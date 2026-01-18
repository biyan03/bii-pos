'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';

export type StoreInput = {
  name: string;
  address?: string;
  active?: boolean;
};

type StoreOwnerInput = {
  name: string;
  email: string;
  password: string;
  gender: number;
  dob: Date;
};

type CreateStoreInput = {
  store: StoreInput;
  owner: StoreOwnerInput;
  planId: string;
};

export async function getStores() {
  try {
    const stores = await prisma.store.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        subscriptions: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
        _count: {
          select: { products: true, userStores: true }
        }
      }
    });

    const mapped = stores.map((store: typeof stores[number]) => {
      const latestSub = store.subscriptions[0];
      const storeWithActive = store as unknown as typeof store & {
        active: boolean;
      };
      return {
        id: store.id,
        name: store.name,
        address: store.address || '',
        active: storeWithActive.active,
        productCount: store._count.products,
        userCount: store._count.userStores,
        createdAt: store.createdAt,
        subscriptionId: latestSub?.id ?? null,
        subscriptionPlan: latestSub?.plan ?? null,
        subscriptionStatus: latestSub?.status ?? null,
        subscriptionPrice: latestSub?.price ?? null,
        subscriptionBillingCycle: latestSub?.billingCycle ?? null,
        subscriptionAutoRenew: latestSub?.autoRenew ?? null,
        subscriptionStartDate: latestSub?.startDate ?? null,
        subscriptionEndDate: latestSub?.endDate ?? null,
      };
    });

    return { success: true, data: mapped };
  } catch (error) {
    console.error('Error fetching stores:', error);
    return { success: false, error: 'Failed to fetch stores' };
  }
}

export async function createStore(data: CreateStoreInput) {
  try {
    if (!data.store.name) {
      return { success: false, error: 'Store name is required' };
    }

    if (!data.owner.name || !data.owner.email || !data.owner.password) {
      return { success: false, error: 'Owner name, email, and password are required' };
    }

    if (!data.planId) {
      return { success: false, error: 'Subscription plan is required' };
    }

    const hashedPassword = await bcrypt.hash(data.owner.password, 10);

    await prisma.$transaction(async (tx) => {
      const plan = await tx.subscriptionPlan.findUnique({
        where: { id: data.planId },
      });
      if (!plan || !plan.active) {
        throw new Error('Selected plan not found or inactive');
      }

      const store = await tx.store.create({
        data: {
          name: data.store.name,
          address: data.store.address,
          active: data.store.active ?? true,
        } as unknown as Parameters<typeof tx.store.create>[0]['data'],
      });

      const user = await tx.user.create({
        data: {
          name: data.owner.name,
          email: data.owner.email,
          password: hashedPassword,
          role: 'OWNER',
          gender: data.owner.gender,
          dob: data.owner.dob,
          active: true,
        },
      });

      await tx.userStore.create({
        data: {
          userId: user.id,
          storeId: store.id,
          role: 'OWNER',
        },
      });

      const start = new Date();
      const end = new Date(start);
      if (plan.billingCycle === 'MONTHLY') {
        end.setMonth(end.getMonth() + 1);
      } else {
        end.setFullYear(end.getFullYear() + 1);
      }
      await tx.subscription.create({
        data: {
          storeId: store.id,
          plan: plan.name,
          status: 'ACTIVE',
          price: plan.price,
          billingCycle: plan.billingCycle,
          autoRenew: true,
          startDate: start,
          endDate: end,
        },
      });
    });

    revalidatePath('/administration/stores');
    return { success: true };
  } catch (error) {
    console.error('Error creating store and owner:', error);
    const message =
      error instanceof Error ? error.message : 'Failed to create store and owner';
    return { success: false, error: message };
  }
}

export async function updateStore(id: string, data: StoreInput) {
  try {
    if (!data.name) {
      return { success: false, error: 'Store name is required' };
    }

    await prisma.store.update({
      where: { id },
      data: {
        name: data.name,
        address: data.address,
        active: data.active ?? true,
        updateAt: new Date(),
      } as unknown as Parameters<typeof prisma.store.update>[0]['data'],
    });

    revalidatePath('/administration/stores');
    return { success: true };
  } catch (error) {
    console.error('Error updating store:', error);
    return { success: false, error: 'Failed to update store' };
  }
}

export async function deleteStore(id: string) {
  try {
    const store = await prisma.store.findUnique({
      where: { id },
      include: {
        _count: {
          select: { products: true, userStores: true, transaction: true }
        }
      }
    });

    if (!store) {
      return { success: false, error: 'Store not found' };
    }

    if (store._count.products > 0 || store._count.transaction > 0) {
      return { 
        success: false, 
        error: 'Cannot delete store with associated products or transactions' 
      };
    }

    await prisma.$transaction(async (tx) => {
      const userStores = await tx.userStore.findMany({
        where: { storeId: id },
        select: { userId: true },
      });

      const userIds = Array.from(new Set(userStores.map((us) => us.userId)));
      const userIdsToDelete: string[] = [];

      for (const userId of userIds) {
        const count = await tx.userStore.count({ where: { userId } });
        if (count === 1) {
          userIdsToDelete.push(userId);
        }
      }

      await tx.userStore.deleteMany({
        where: { storeId: id },
      });

      if (userIdsToDelete.length > 0) {
        await tx.user.deleteMany({
          where: { id: { in: userIdsToDelete } },
        });
      }

      await tx.store.delete({
        where: { id },
      });
    });

    revalidatePath('/administration/stores');
    return { success: true };
  } catch (error) {
    console.error('Error deleting store:', error);
    return { success: false, error: 'Failed to delete store' };
  }
}
