import { useCallback, useEffect, useState } from "react";
import { FiLogOut, FiRefreshCw } from "react-icons/fi";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import OrderStatusBadge from "../components/ui/OrderStatusBadge";
import { api } from "../api/client";
import { formatPaise } from "../../shared/pricing.js";

const KEY_STORAGE = "usk-admin-key";
const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(KEY_STORAGE) ?? "");
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const load = useCallback(async (key) => {
    setLoading(true);
    setError("");
    try {
      setOrders(await api.listOrders(key));
    } catch (err) {
      setError(err.message);
      if (err.status === 401) {
        sessionStorage.removeItem(KEY_STORAGE);
        setAdminKey("");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (adminKey) load(adminKey);
  }, [adminKey, load]);

  async function changeStatus(order, status) {
    if (status === "cancelled" && !window.confirm(`Cancel ${order.orderNumber}? Items go back into stock. This can't be undone.`)) {
      return;
    }
    setUpdatingId(order.id);
    setError("");
    try {
      await api.updateOrderStatus(adminKey, order.id, status);
      setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status } : o)));
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  }

  if (!adminKey) {
    return (
      <Container className="max-w-md py-24">
        <h1 className="text-2xl font-bold text-slate-900">Admin · Orders</h1>
        <p className="mt-1 text-sm text-slate-500">Enter the admin key to view orders.</p>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const key = String(new FormData(e.currentTarget).get("key") ?? "").trim();
            if (!key) return;
            sessionStorage.setItem(KEY_STORAGE, key);
            setAdminKey(key);
          }}
        >
          <Input label="Admin key" name="key" type="password" autoComplete="off" />
          <Button type="submit" className="w-full">View orders</Button>
        </form>
      </Container>
    );
  }

  return (
    <section className="py-12">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
            <p className="text-sm text-slate-500">
              {orders ? `${orders.length} most recent` : "Loading…"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => load(adminKey)} disabled={loading}>
              <FiRefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                sessionStorage.removeItem(KEY_STORAGE);
                setAdminKey("");
                setOrders(null);
              }}
            >
              <FiLogOut className="h-4 w-4" /> Sign out
            </Button>
          </div>
        </div>

        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        {orders && orders.length === 0 && (
          <p className="mt-16 text-center text-slate-500">No orders yet.</p>
        )}

        {orders && orders.length > 0 && (
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
            <table className="w-full min-w-[56rem] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Deliver to</th>
                  <th className="px-4 py-3 text-right font-semibold">Items</th>
                  <th className="px-4 py-3 text-right font-semibold">Total</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <tr key={order.id} className="align-top">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{order.orderNumber}</p>
                      <p className="text-xs text-slate-500">
                        {new Date(order.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-slate-900">{order.customer.name}</p>
                      <p className="text-xs text-slate-500">{order.customer.phone}</p>
                      <p className="text-xs text-slate-500">{order.customer.email}</p>
                    </td>
                    <td className="max-w-xs px-4 py-3 text-xs text-slate-600">
                      {order.customer.addressLine}, {order.customer.city}, {order.customer.state}{" "}
                      {order.customer.pincode}
                      {order.customer.notes && (
                        <p className="mt-1 italic text-slate-500">Note: {order.customer.notes}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-900">{order.itemCount}</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums text-slate-900">
                      {formatPaise(order.totalPaise)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <OrderStatusBadge status={order.status} />
                        {order.status !== "cancelled" && (
                          <select
                            aria-label={`Change status of ${order.orderNumber}`}
                            value={order.status}
                            disabled={updatingId === order.id}
                            onChange={(e) => changeStatus(order, e.target.value)}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 outline-none focus:border-teal-500"
                          >
                            {STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Container>
    </section>
  );
}
