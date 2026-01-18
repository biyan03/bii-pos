'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export type SubscriptionPlanInput = {
  code: string;
  name: string;
  description?: string;
  price: number;
  billingCycle: 'MONTHLY' | 'YEARLY';
  active?: boolean;
  maxUsers?: number;
};

export async function getSubscriptionPlans() {
  try {
    const plans = await prisma.subscriptionPlan.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return { success: true, data: plans };
  } catch (error) {
    console.error('Error fetching plans:', error);
    return { success: false, error: 'Failed to fetch subscription plans' };
  }
}

export async function createSubscriptionPlan(input: SubscriptionPlanInput) {
  try {
    if (!input.code || !input.name) {
      return { success: false, error: 'Code and name are required' };
    }
    await prisma.subscriptionPlan.create({
      data: {
        code: input.code,
        name: input.name,
        description: input.description,
        price: input.price,
        billingCycle: input.billingCycle,
        active: input.active ?? true,
        maxUsers: input.maxUsers,
      },
    });
    revalidatePath('/administration/subscriptions/plans');
    return { success: true };
  } catch (error) {
    console.error('Error creating plan:', error);

    const knownError = error as { code?: string; message?: string };
    if (knownError && knownError.code === 'P2002') {
      return {
        success: false,
        error: 'Code sudah digunakan, silakan pakai kode lain',
      };
    }

    if (knownError && typeof knownError.message === 'string') {
      return { success: false, error: knownError.message };
    }

    return { success: false, error: 'Failed to create subscription plan' };
  }
}

export async function updateSubscriptionPlan(
  id: string,
  input: Partial<SubscriptionPlanInput>
) {
  try {
    await prisma.subscriptionPlan.update({
      where: { id },
      data: {
        code: input.code,
        name: input.name,
        description: input.description,
        price: input.price,
        billingCycle: input.billingCycle,
        active: input.active,
        maxUsers: input.maxUsers,
        updateAt: new Date(),
      },
    });
    revalidatePath('/administration/subscriptions/plans');
    return { success: true };
  } catch (error) {
    console.error('Error updating plan:', error);
    return { success: false, error: 'Failed to update subscription plan' };
  }
}

export async function deleteSubscriptionPlan(id: string) {
  try {
    await prisma.subscriptionPlan.delete({
      where: { id },
    });
    revalidatePath('/administration/subscriptions/plans');
    return { success: true };
  } catch (error) {
    console.error('Error deleting plan:', error);
    return { success: false, error: 'Failed to delete subscription plan' };
  }
}
