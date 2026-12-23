import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import OrderStatusBadge from "../components/ui/OrderStatusBadge";
import { api } from "../api/client";
import { formatPaise } from "../../shared/pricing.js";

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    api
      .getOrder(id)
      .then((data) => !cancelled && setOrder(data))
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) {
    return (
      <Container className="flex flex-col items-center gap-5 py-28 text-center">
        <h1 className="text-2xl font-bold text-slate-900">We couldn't load this order</h1>
        <p className="text-slate-500">{error}</p>
        <Button to="/products">Back to products</Button>
      </Container>
    );
  }

  if (!order) {
    return (
      <Container className="py-28 text-center text-slate-500" aria-busy="true">
        Loading your order…
      </Container>
    );
  }

  const { customer } = order;

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <FiCheckCircle className="h-8 w-8" />
          </span>
          <h1 className="text-3xl font-bold text-slate-900">Thank you, your order is placed</h1>
          <p className="text-slate-500">
            Order <span className="font-semibold text-slate-900">{order.orderNumber}</span> · We'll call{" "}
            {customer.phone} to confirm delivery.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <p className="text-sm text-slate-500">Placed on</p>
              <p className="font-semibold text-slate-900">
                {new Date(order.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
              </p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>

          <ul className="divide-y divide-slate-100">
            {order.items.map((item) => (
              <li key={item.slug} className="flex justify-between gap-4 p-5 text-sm">
                <span className="text-slate-700">
                  {item.name} <span className="text-slate-400">× {item.quantity}</span>
                </span>
                <span className="font-medium text-slate-900">{formatPaise(item.lineTotalPaise)}</span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 border-t border-slate-100 p-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Subtotal</dt>
              <dd className="text-slate-900">{formatPaise(order.subtotalPaise)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Delivery</dt>
              <dd className="text-slate-900">
                {order.shippingPaise === 0 ? "Free" : formatPaise(order.shippingPaise)}
              </dd>
            </div>
            <div className="flex justify-between pt-2 text-base">
              <dt className="font-semibold text-slate-900">Total (cash on delivery)</dt>
              <dd className="font-bold text-slate-900">{formatPaise(order.totalPaise)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-5 text-sm">
          <p className="font-semibold text-slate-900">Delivering to</p>
          <p className="mt-1 text-slate-600">
            {customer.name}
            <br />
            {customer.addressLine}, {customer.city}, {customer.state} {customer.pincode}
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <Button to="/products" variant="secondary">
            Continue shopping
          </Button>
        </div>
      </Container>
    </section>
  );
}
