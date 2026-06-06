"use client";

import { useState } from "react";
import { markOrderCompleted, updateSettings } from "@/app/actions";
import { CheckCircle2, Save, Loader2 } from "lucide-react";

type Order = {
  id: string;
  customerName: string;
  phone: string;
  serviceSelected: string;
  details: string | null;
  status: string;
  createdAt: Date;
};

type Settings = {
  phone: string;
  whatsapp: string;
  email: string;
};

export default function AdminDashboard({ 
  initialOrders, 
  settings 
}: { 
  initialOrders: Order[], 
  settings: Settings 
}) {
  const [activeTab, setActiveTab] = useState<"pending" | "completed" | "settings">("pending");
  const [loadingOrderId, setLoadingOrderId] = useState<string | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  const pendingOrders = initialOrders.filter(o => o.status === "PENDING");
  const completedOrders = initialOrders.filter(o => o.status === "COMPLETED");

  const handleMarkCompleted = async (id: string) => {
    setLoadingOrderId(id);
    await markOrderCompleted(id);
    setLoadingOrderId(null);
  };

  const handleSaveSettings = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavingSettings(true);
    const formData = new FormData(e.currentTarget);
    await updateSettings(formData);
    setSavingSettings(false);
    alert("Settings saved successfully!");
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl overflow-hidden">
      
      {/* Tabs */}
      <div className="flex border-b border-white/10 overflow-x-auto">
        <button 
          onClick={() => setActiveTab("pending")}
          className={`flex-1 min-w-[120px] py-4 px-6 text-sm font-semibold transition-colors border-b-2 ${activeTab === "pending" ? "border-indigo-500 text-white bg-white/5" : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5"}`}
        >
          Pending Orders ({pendingOrders.length})
        </button>
        <button 
          onClick={() => setActiveTab("completed")}
          className={`flex-1 min-w-[120px] py-4 px-6 text-sm font-semibold transition-colors border-b-2 ${activeTab === "completed" ? "border-indigo-500 text-white bg-white/5" : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5"}`}
        >
          Completed Works
        </button>
        <button 
          onClick={() => setActiveTab("settings")}
          className={`flex-1 min-w-[120px] py-4 px-6 text-sm font-semibold transition-colors border-b-2 ${activeTab === "settings" ? "border-indigo-500 text-white bg-white/5" : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5"}`}
        >
          Contact Settings
        </button>
      </div>

      <div className="p-6">
        {activeTab === "pending" && (
          <OrderTable orders={pendingOrders} onMarkCompleted={handleMarkCompleted} loadingOrderId={loadingOrderId} showActions={true} />
        )}

        {activeTab === "completed" && (
          <OrderTable orders={completedOrders} showActions={false} />
        )}

        {activeTab === "settings" && (
          <form onSubmit={handleSaveSettings} className="max-w-xl mx-auto space-y-6 py-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-300 ml-1">Phone Number</label>
              <input required name="phone" type="text" defaultValue={settings.phone} className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-300 ml-1">WhatsApp Number</label>
              <input required name="whatsapp" type="text" defaultValue={settings.whatsapp} className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-300 ml-1">Email Address (Optional)</label>
              <input name="email" type="email" defaultValue={settings.email} className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
            </div>
            <button 
              type="submit" 
              disabled={savingSettings}
              className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold rounded-xl px-4 py-3 transition-all flex items-center justify-center gap-2"
            >
              {savingSettings ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-4 h-4" /> Save Settings</>}
            </button>
          </form>
        )}
      </div>

    </div>
  );
}

function OrderTable({ orders, onMarkCompleted, loadingOrderId, showActions }: any) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="bg-slate-800/50 text-slate-200 font-semibold uppercase text-xs tracking-wider border-b border-white/10">
          <tr>
            <th className="px-6 py-4">ID / Date</th>
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Contact</th>
            <th className="px-6 py-4">Service</th>
            <th className="px-6 py-4">Details</th>
            {showActions && <th className="px-6 py-4 text-right">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {orders.length === 0 ? (
            <tr>
              <td colSpan={showActions ? 6 : 5} className="px-6 py-12 text-center text-slate-500 font-medium">
                No orders found.
              </td>
            </tr>
          ) : (
            orders.map((order: any) => (
              <tr key={order.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-xs font-mono text-slate-500 mb-1">{order.id.slice(-6)}</div>
                  <div className="font-medium text-slate-300">{new Date(order.createdAt).toLocaleDateString()}</div>
                </td>
                <td className="px-6 py-4 font-bold text-white">{order.customerName}</td>
                <td className="px-6 py-4 text-slate-400 font-mono text-xs">{order.phone}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {order.serviceSelected}
                  </span>
                </td>
                <td className="px-6 py-4 max-w-[200px] truncate text-slate-400" title={order.details || "None"}>
                  {order.details || <span className="italic opacity-50">No details</span>}
                </td>
                {showActions && (
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onMarkCompleted(order.id)}
                      disabled={loadingOrderId === order.id}
                      className="px-3 py-1.5 bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 rounded-lg text-xs font-medium text-green-400 transition-all flex items-center gap-1.5 ml-auto"
                    >
                      {loadingOrderId === order.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                      Mark Done
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
