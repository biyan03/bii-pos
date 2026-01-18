'use server';

import { prisma } from '@/lib/prisma';
import { GlobalRole } from '@/generated/prisma';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';

export type UserData = {
  name: string;
  email: string;
  password?: string;
  role: GlobalRole;
  gender: number;
  dob: Date;
  active?: boolean;
};

export async function getUsers() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return { success: true, data: users };
  } catch (error) {
    console.error('Error fetching users:', error);
    return { success: false, error: 'Failed to fetch users' };
  }
}

export async function createUser(data: UserData) {
  try {
    console.log('Creating user with data:', data);
    
    if (!data.password) {
      return { success: false, error: 'Password is required' };
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: data.role,
        gender: data.gender,
        dob: new Date(data.dob),
        active: data.active ?? true,
      },
    });

    revalidatePath('/administration/users');
    return { success: true, data: user };
  } catch (error: unknown) {
    console.error('Error creating user:', error);
    const message =
      error instanceof Error ? error.message : 'Failed to create user';
    return { success: false, error: message };
  }
}

export async function updateUser(id: string, data: Partial<UserData>) {
  try {
    const updateData: Record<string, unknown> = {
      name: data.name,
      email: data.email,
      role: data.role,
      gender: data.gender,
      active: data.active,
    };
    
    if (data.dob) {
      updateData.dob = new Date(data.dob);
    }
    
    if (data.password) {
      updateData.password = await bcrypt.hash(data.password, 10);
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        ...updateData,
        updateAt: new Date(),
      },
    });

    revalidatePath('/administration/users');
    return { success: true, data: user };
  } catch (error) {
    console.error('Error updating user:', error);
    return { success: false, error: 'Failed to update user' };
  }
}

export async function deleteUser(id: string) {
  try {
    await prisma.user.delete({
      where: { id },
    });

    revalidatePath('/administration/users');
    return { success: true };
  } catch (error) {
    console.error('Error deleting user:', error);
    return { success: false, error: 'Failed to delete user' };
  }
}
