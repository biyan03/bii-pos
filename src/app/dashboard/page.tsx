import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/route'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <p className="text-center text-red-600">Access Denied</p>;
  }

  return (
    <div className="text-center mt-12">
      <h1 className="text-2xl font-bold">Welcome, {session.user?.email}</h1>
    </div>
  );
}