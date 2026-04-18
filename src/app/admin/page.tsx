"use client";

import { useState, useEffect } from "react";
import {
  Package, ShoppingBag, DollarSign, AlertTriangle,
  LogOut, RefreshCw, Eye, Trash2, ChevronLeft, ChevronRight,
  TrendingUp, Users
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency, formatDate } from "@/lib/utils";

type Tab = "overview" | "orders" | "inventory" | "messages";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-700 border-blue-200",
  shipped: "bg-purple-100 text-purple-700 border-purple-200",
  delivered: "bg-green-100 text-green-700 border-green-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

const PAGE_SIZE = 8;

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("overview");
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");

  // Data
  const [orders, setOrders] = useState<Record<string, unknown>[]>([]);
  const [crops, setCrops] = useState<Record<string, unknown>[]>([]);
  const [messages, setMessages] = useState<Record<string, unknown>[]>([]);
  const [dataLoading, setDataLoading] = useState(false);

  // Pagination
  const [ordersPage, setOrdersPage] = useState(0);
  const [inventoryPage, setInventoryPage] = useState(0);

  // Check auth on mount
  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      setUser(data.user ? { email: data.user.email } : null);
      setLoading(false);
    };
    checkAuth();
  }, []);

  // Fetch data when authenticated
  useEffect(() => {
    if (user) fetchAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchAllData = async () => {
    setDataLoading(true);
    const supabase = createClient();
    const [ordersRes, cropsRes, messagesRes] = await Promise.all([
      supabase.from("orders").select("*, crops(name)").order("created_at", { ascending: false }),
      supabase.from("crops").select("*").order("name"),
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
    ]);
    setOrders(ordersRes.data || []);
    setCrops(cropsRes.data || []);
    setMessages(messagesRes.data || []);
    setDataLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword(loginForm);
    if (error) {
      setLoginError(error.message);
    } else {
      setUser({ email: data.user?.email });
    }
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
  };

  const handleDeleteOrder = async (id: string) => {
    if (!confirm("Delete this order?")) return;
    const supabase = createClient();
    await supabase.from("orders").delete().eq("id", id);
    setOrders((o) => o.filter((x) => x.id !== id));
  };

  const handleMarkRead = async (id: string) => {
    const supabase = createClient();
    await supabase.from("contact_messages").update({ is_read: true }).eq("id", id);
    setMessages((m) => m.map((x) => (x.id === id ? { ...x, is_read: true } : x)));
  };

  // Computed stats
  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0);
  const lowStockCrops = crops.filter((c) => Number(c.stock_quantity) <= 10);
  const unreadMessages = messages.filter((m) => !m.is_read).length;

  // Paginated data
  const paginatedOrders = orders.slice(
    ordersPage * PAGE_SIZE,
    (ordersPage + 1) * PAGE_SIZE
  );
  const paginatedCrops = crops.slice(
    inventoryPage * PAGE_SIZE,
    (inventoryPage + 1) * PAGE_SIZE
  );

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-3" style={{ borderColor: "var(--teal)", borderTopColor: "transparent" }} />
          <p className="text-gray-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Login form
  if (!user) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%)" }}
      >
        <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
          <div className="text-center mb-6">
            <div className="text-4xl mb-3">🌱</div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--navy)" }}>
              Admin Dashboard
            </h1>
            <p className="text-gray-500 text-sm mt-1">GreenRoots Nursery</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
                placeholder="admin@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
                placeholder="••••••••"
              />
            </div>
            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm border border-red-200">
                {loginError}
              </div>
            )}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: "var(--navy)" }}
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard
  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "orders", label: "Orders", count: orders.length },
    { id: "inventory", label: "Inventory", count: crops.length },
    { id: "messages", label: "Messages", count: unreadMessages || undefined },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16" style={{ backgroundColor: "var(--gray-bg)" }}>
      {/* Header */}
      <div
        className="py-6 text-white mb-6"
        style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-blue-200 text-sm mt-0.5">{user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchAllData}
              disabled={dataLoading}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-all"
            >
              <RefreshCw className={`w-4 h-4 ${dataLoading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            {
              icon: ShoppingBag,
              label: "Total Orders",
              value: orders.length,
              sub: `${orders.filter((o) => o.status === "pending").length} pending`,
              color: "var(--navy)",
            },
            {
              icon: DollarSign,
              label: "Total Revenue",
              value: formatCurrency(totalRevenue),
              sub: "Excluding cancelled",
              color: "var(--teal)",
            },
            {
              icon: Package,
              label: "Products",
              value: crops.length,
              sub: `${lowStockCrops.length} low stock`,
              color: "#7c3aed",
            },
            {
              icon: Users,
              label: "Messages",
              value: messages.length,
              sub: `${unreadMessages} unread`,
              color: "#d97706",
            },
          ].map(({ icon: Icon, label, value, sub, color }) => (
            <div key={label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-500">{label}</span>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${color}15` }}
                >
                  <Icon className="w-4.5 h-4.5" style={{ color }} />
                </div>
              </div>
              <div className="text-2xl font-bold mb-1" style={{ color: "var(--navy)" }}>
                {value}
              </div>
              <div className="text-xs text-gray-400">{sub}</div>
            </div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 bg-white rounded-2xl border border-gray-100 p-1 shadow-sm mb-6 w-fit">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                tab === t.id ? "text-white" : "text-gray-600 hover:bg-gray-50"
              }`}
              style={tab === t.id ? { backgroundColor: "var(--navy)" } : {}}
            >
              {t.label}
              {t.count !== undefined && (
                <span
                  className="text-xs font-bold px-1.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor:
                      tab === t.id ? "rgba(255,255,255,0.2)" : "var(--gray-bg)",
                    color: tab === t.id ? "white" : "var(--navy)",
                  }}
                >
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === "overview" && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold" style={{ color: "var(--navy)" }}>Recent Orders</h3>
                <button onClick={() => setTab("orders")} className="text-sm font-medium" style={{ color: "var(--teal)" }}>
                  View all →
                </button>
              </div>
              <div className="divide-y divide-gray-50">
                {orders.slice(0, 5).map((order) => (
                  <div key={String(order.id)} className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm text-gray-800">{String(order.customer_name)}</div>
                      <div className="text-xs text-gray-400">{formatDate(String(order.created_at))}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-sm" style={{ color: "var(--navy)" }}>
                        {formatCurrency(Number(order.total_amount))}
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[String(order.status)] || ""}`}>
                        {String(order.status)}
                      </span>
                    </div>
                  </div>
                ))}
                {orders.length === 0 && (
                  <div className="p-8 text-center text-gray-400 text-sm">No orders yet</div>
                )}
              </div>
            </div>

            {/* Low Stock Alert */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="p-5 border-b border-gray-100 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold" style={{ color: "var(--navy)" }}>
                  Low Stock Alerts
                </h3>
              </div>
              <div className="divide-y divide-gray-50">
                {lowStockCrops.length === 0 ? (
                  <div className="p-8 text-center">
                    <div className="text-3xl mb-2">✅</div>
                    <p className="text-gray-400 text-sm">All products are well-stocked</p>
                  </div>
                ) : (
                  lowStockCrops.map((crop) => (
                    <div key={String(crop.id)} className="p-4 flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm text-gray-800">{String(crop.name)}</div>
                        <div className="text-xs text-gray-400 capitalize">{String(crop.category)}</div>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${
                        Number(crop.stock_quantity) === 0
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}>
                        {Number(crop.stock_quantity) === 0 ? "Out of stock" : `${crop.stock_quantity} left`}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-bold" style={{ color: "var(--navy)" }}>All Orders</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Customer</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Crop</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Qty</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Amount</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginatedOrders.map((order) => (
                    <tr key={String(order.id)} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-800">{String(order.customer_name)}</div>
                        <div className="text-xs text-gray-400">{String(order.customer_email)}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {/* @ts-expect-error - nested relation */}
                        {order.crops?.name || "—"}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{String(order.quantity)}</td>
                      <td className="px-4 py-3 font-semibold" style={{ color: "var(--navy)" }}>
                        {formatCurrency(Number(order.total_amount))}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${statusColors[String(order.status)] || ""}`}>
                          {String(order.status)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">
                        {formatDate(String(order.created_at))}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors"
                            aria-label="View order"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteOrder(String(order.id))}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                            aria-label="Delete order"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {orders.length > PAGE_SIZE && (
              <div className="p-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Page {ordersPage + 1} of {Math.ceil(orders.length / PAGE_SIZE)}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setOrdersPage((p) => Math.max(0, p - 1))}
                    disabled={ordersPage === 0}
                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 hover:bg-gray-50 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setOrdersPage((p) => Math.min(Math.ceil(orders.length / PAGE_SIZE) - 1, p + 1))}
                    disabled={ordersPage >= Math.ceil(orders.length / PAGE_SIZE) - 1}
                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 hover:bg-gray-50 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "inventory" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold" style={{ color: "var(--navy)" }}>Inventory</h3>
              {lowStockCrops.length > 0 && (
                <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {lowStockCrops.length} items low
                </span>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Crop</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Price</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Stock</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Featured</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginatedCrops.map((crop) => {
                    const qty = Number(crop.stock_quantity);
                    const isLow = qty <= 10;
                    return (
                      <tr
                        key={String(crop.id)}
                        className={`hover:bg-gray-50 transition-colors ${isLow ? "bg-amber-50/40" : ""}`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {isLow && <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />}
                            <span className="font-medium text-gray-800">{String(crop.name)}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="capitalize text-gray-500">{String(crop.category)}</span>
                        </td>
                        <td className="px-4 py-3 font-semibold" style={{ color: "var(--teal)" }}>
                          ₹{Number(crop.price).toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${Math.min((qty / 200) * 100, 100)}%`,
                                  backgroundColor: qty === 0 ? "#ef4444" : qty <= 10 ? "#f59e0b" : "var(--teal)",
                                }}
                              />
                            </div>
                            <span className="text-gray-600">{qty}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                            qty === 0
                              ? "bg-red-50 text-red-700 border-red-200"
                              : qty <= 10
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-green-50 text-green-700 border-green-200"
                          }`}>
                            {qty === 0 ? "Out of Stock" : qty <= 10 ? "Low Stock" : "In Stock"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {crop.is_featured ? (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 border border-yellow-200 font-medium">
                              ⭐ Yes
                            </span>
                          ) : (
                            <span className="text-xs text-gray-400">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {crops.length > PAGE_SIZE && (
              <div className="p-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Page {inventoryPage + 1} of {Math.ceil(crops.length / PAGE_SIZE)}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setInventoryPage((p) => Math.max(0, p - 1))}
                    disabled={inventoryPage === 0}
                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 hover:bg-gray-50 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setInventoryPage((p) => Math.min(Math.ceil(crops.length / PAGE_SIZE) - 1, p + 1))}
                    disabled={inventoryPage >= Math.ceil(crops.length / PAGE_SIZE) - 1}
                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 hover:bg-gray-50 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="px-4 py-2 border-t border-gray-50 text-xs text-gray-400 text-right">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
        )}

        {tab === "messages" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-bold" style={{ color: "var(--navy)" }}>
                Contact Messages
                {unreadMessages > 0 && (
                  <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 border border-blue-200">
                    {unreadMessages} new
                  </span>
                )}
              </h3>
            </div>
            <div className="divide-y divide-gray-50">
              {messages.length === 0 ? (
                <div className="p-12 text-center text-gray-400">No messages yet</div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={String(msg.id)}
                    className={`p-5 ${!msg.is_read ? "bg-blue-50/30" : ""}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {!msg.is_read && (
                            <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                          )}
                          <span className="font-semibold text-sm text-gray-800">
                            {String(msg.name)}
                          </span>
                          <span className="text-xs text-gray-400">·</span>
                          <span className="text-xs text-gray-400">
                            {formatDate(String(msg.created_at))}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mb-2">
                          {String(msg.email)}
                          {msg.phone ? ` · ${msg.phone}` : ""}
                          {msg.subject ? ` · ${msg.subject}` : ""}
                        </div>
                        <p className="text-sm text-gray-700 line-clamp-2">{String(msg.message)}</p>
                      </div>
                      {!msg.is_read && (
                        <button
                          onClick={() => handleMarkRead(String(msg.id))}
                          className="flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Revenue indicator (overview) */}
      {tab === "overview" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: "var(--teal)" }} />
              <h3 className="font-bold" style={{ color: "var(--navy)" }}>
                Order Status Breakdown
              </h3>
            </div>
            <div className="flex flex-wrap gap-4">
              {["pending", "confirmed", "shipped", "delivered", "cancelled"].map((status) => {
                const count = orders.filter((o) => o.status === status).length;
                const pct = orders.length ? Math.round((count / orders.length) * 100) : 0;
                return (
                  <div key={status} className="flex items-center gap-2">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusColors[status]}`}>
                      {status}
                    </span>
                    <span className="text-sm font-semibold text-gray-800">{count}</span>
                    <span className="text-xs text-gray-400">({pct}%)</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
