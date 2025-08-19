import { getServerSession, User } from "next-auth";
import { authOptions } from "@/app/api/auth/route";
import prisma from "@/lib/prisma";

export async function getCurrentUser(): Promise<User | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  return user as User | null;
}

export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Authentication required");
  }
  return user as User;
}

export async function requireAdmin(): Promise<User> {
  const user = await requireAuth();
  // @ts-ignore - role property exists on our User model but not in next-auth User type
  if (user.role !== "SUPER_ADMIN") {
    throw new Error("Admin access required");
  }
  return user as User;
}