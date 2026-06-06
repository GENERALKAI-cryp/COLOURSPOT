import { PrismaClient } from "@prisma/client";
import LogoutButton from "@/components/LogoutButton";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function AdminPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' }
  });

  let settings = await prisma.settings.findUnique({
    where: { id: "default" }
  });

  if (!settings) {
    settings = await prisma.settings.create({
      data: { id: "default", phone: "+91 9562258658", whatsapp: "+91 9562258658", email: "" }
    });
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Admin Dashboard</h1>
            <p className="text-slate-400 mt-1">Manage orders and shop settings</p>
          </div>
          <LogoutButton />
        </div>
        
        <AdminDashboard initialOrders={orders} settings={settings} />
      </div>
    </div>
  );
}
