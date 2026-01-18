'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export type SubscriptionInput = {
  storeId: string;
  plan: string;
  price: number;
  billingCycle: 'MONTHLY' | 'YEARLY';
  status?: 'TRIAL' | 'ACTIVE' | 'EXPIRED' | 'CANCELED';
  autoRenew?: boolean;
  startDate?: Date;
  endDate?: Date;
};

export async function getSubscriptions() {
  try {
    const subs = await prisma.subscription.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        store: {
          select: { id: true, name: true }
        }
      }
    });

    const mapped = subs.map((s) => ({
      id: s.id,
      storeId: s.storeId,
      storeName: s.store?.name ?? '',
      plan: s.plan,
      status: s.status,
      price: s.price,
      billingCycle: s.billingCycle,
      autoRenew: s.autoRenew,
      startDate: s.startDate,
      endDate: s.endDate,
      createdAt: s.createdAt,
    }));

    return { success: true, data: mapped };
  } catch (error) {
    console.error('Error fetching subscriptions:', error);
    return { success: false, error: 'Failed to fetch subscriptions' };
  }
}

export async function getStoreSubscriptions(storeId: string) {
  try {
    const subs = await prisma.subscription.findMany({
      where: { storeId },
      orderBy: { createdAt: 'desc' },
    });
    return { success: true, data: subs };
  } catch (error) {
    console.error('Error fetching store subscriptions:', error);
    return { success: false, error: 'Failed to fetch store subscriptions' };
  }
}

export async function createSubscription(input: SubscriptionInput) {
  try {
    if (!input.storeId || !input.plan || !input.price || !input.billingCycle) {
      return { success: false, error: 'storeId, plan, price, billingCycle are required' };
    }

    const now = new Date();
    const start = input.startDate ?? now;
    const end = input.endDate ?? new Date(start);
    if (!input.endDate) {
      if (input.billingCycle === 'MONTHLY') {
        end.setMonth(end.getMonth() + 1);
      } else {
        end.setFullYear(end.getFullYear() + 1);
      }
    }

    await prisma.subscription.create({
      data: {
        storeId: input.storeId,
        plan: input.plan,
        price: input.price,
        billingCycle: input.billingCycle,
        status: input.status ?? 'ACTIVE',
        autoRenew: input.autoRenew ?? true,
        startDate: start,
        endDate: end,
      },
    });

    revalidatePath('/administration/subscriptions');
    return { success: true };
  } catch (error) {
    console.error('Error creating subscription:', error);
    return { success: false, error: 'Failed to create subscription' };
  }
}

export async function updateSubscription(
  id: string,
  input: Partial<SubscriptionInput>
) {
  try {
    await prisma.subscription.update({
      where: { id },
      data: {
        plan: input.plan,
        price: input.price,
        billingCycle: input.billingCycle,
        status: input.status,
        autoRenew: input.autoRenew,
        startDate: input.startDate,
        endDate: input.endDate,
        updateAt: new Date(),
      },
    });

    revalidatePath('/administration/subscriptions');
    return { success: true };
  } catch (error) {
    console.error('Error updating subscription:', error);
    return { success: false, error: 'Failed to update subscription' };
  }
}

export async function cancelSubscription(id: string) {
  try {
    await prisma.subscription.update({
      where: { id },
      data: {
        status: 'CANCELED',
        autoRenew: false,
        endDate: new Date(),
        updateAt: new Date(),
      },
    });
    revalidatePath('/administration/subscriptions');
    return { success: true };
  } catch (error) {
    console.error('Error canceling subscription:', error);
    return { success: false, error: 'Failed to cancel subscription' };
  }
}

export async function renewSubscription(id: string) {
  try {
    const sub = await prisma.subscription.findUnique({ where: { id } });
    if (!sub) return { success: false, error: 'Subscription not found' };

    const start = sub.endDate && sub.endDate > new Date() ? sub.endDate : new Date();
    const end = new Date(start);
    if (sub.billingCycle === 'MONTHLY') {
      end.setMonth(end.getMonth() + 1);
    } else {
      end.setFullYear(end.getFullYear() + 1);
    }

    await prisma.subscription.update({
      where: { id },
      data: {
        status: 'ACTIVE',
        autoRenew: sub.autoRenew,
        startDate: start,
        endDate: end,
        updateAt: new Date(),
      },
    });
    revalidatePath('/administration/subscriptions');
    return { success: true };
  } catch (error) {
    console.error('Error renewing subscription:', error);
    return { success: false, error: 'Failed to renew subscription' };
  }
}

export async function processAutoRenewSubscriptions() {
  try {
    const now = new Date();
    const subs = await prisma.subscription.findMany({
      where: {
        autoRenew: true,
        status: {
          in: ['ACTIVE', 'TRIAL', 'EXPIRED'],
        },
        endDate: {
          lte: now,
        },
      },
    });

    if (subs.length === 0) {
      return { success: true };
    }

    await prisma.$transaction(
      subs.map((sub) => {
        const start = sub.endDate && sub.endDate > now ? sub.endDate : now;
        const end = new Date(start);
        if (sub.billingCycle === 'MONTHLY') {
          end.setMonth(end.getMonth() + 1);
        } else {
          end.setFullYear(end.getFullYear() + 1);
        }
        return prisma.subscription.update({
          where: { id: sub.id },
          data: {
            status: 'ACTIVE',
            startDate: start,
            endDate: end,
            updateAt: new Date(),
          },
        });
      })
    );

    revalidatePath('/administration/subscriptions');
    return { success: true };
  } catch (error) {
    console.error('Error processing auto renew subscriptions:', error);
    return { success: false, error: 'Failed to process auto renew subscriptions' };
  }
}
