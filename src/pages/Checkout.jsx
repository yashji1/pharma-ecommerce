import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { FiAlertCircle, FiArrowLeft, FiLock } from "react-icons/fi";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import OrderSummary from "../components/ui/OrderSummary";
import { useCart } from "../context/CartContext";
import { api } from "../api/client";
import { formatPaise } from "../../shared/pricing.js";

const FIELDS = ["name", "email", "phone", "addressLine", "city", "state", "pincode", "notes"];

export default function Checkout() {
  const cart = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  if (cart.lines.length === 0 && !submitting) {
    return <Navigate to="/cart" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const customer = Object.fromEntries(FIELDS.map((f) => [f, String(form.get(f) ?? "")]));

    setSubmitting(true);
    setFormError("");
    setFieldErrors({});

    try {
      const order = await api.createOrder({
        customer,
        items: cart.lines.map(({ slug, quantity }) => ({ slug, quantity })),
      });
      cart.clearCart();
      navigate(`/order/${order.id}`, { replace: true });
    } catch (err) {
      setSubmitting(false);
      setFormError(err.message);
      if (Array.isArray(err.details)) {
        const byField = {};
        for (const d of err.details) {
          const key = d.field?.replace(/^customer\./, "");
          if (key && !byField[key]) byField[key] = d.message;
        }
        setFieldErrors(byField);
      } else if (err.details?.outOfStock) {
        setFormError(
          `${err.message} ${err.details.outOfStock
            .map((i) => `${i.name}: only ${i.available} left`)
            .join("; ")}. Please update your cart.`
        );
      }
    }
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-teal-700"
        >
          <FiArrowLeft className="h-4 w-4" /> Back to cart
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">Checkout</h1>

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            {formError && (
              <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <FiAlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <p>{formError}</p>
              </div>
            )}

            <fieldset className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <legend className="px-1 text-lg font-bold text-slate-900">Contact details</legend>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input label="Full name" name="name" autoComplete="name" error={fieldErrors.name} />
                <Input label="Mobile number" name="phone" type="tel" autoComplete="tel" placeholder="98765 43210" error={fieldErrors.phone} />
                <div className="sm:col-span-2">
                  <Input label="Email" name="email" type="email" autoComplete="email" error={fieldErrors.email} />
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <legend className="px-1 text-lg font-bold text-slate-900">Delivery address</legend>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="sm:col-span-3">
                  <Input label="Address" name="addressLine" autoComplete="street-address" placeholder="House no., street, area" error={fieldErrors.addressLine} />
                </div>
                <Input label="City" name="city" autoComplete="address-level2" error={fieldErrors.city} />
                <Input label="State" name="state" autoComplete="address-level1" error={fieldErrors.state} />
                <Input label="Pincode" name="pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} error={fieldErrors.pincode} />
                <div className="sm:col-span-3">
                  <Input label="Delivery notes (optional)" name="notes" textarea rows={3} required={false} error={fieldErrors.notes} />
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <legend className="px-1 text-lg font-bold text-slate-900">Payment</legend>
              <label className="mt-4 flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4">
                <input type="radio" name="payment" defaultChecked readOnly className="accent-teal-700" />
                <span>
                  <span className="block text-sm font-semibold text-slate-900">Cash on delivery</span>
                  <span className="block text-xs text-slate-500">Pay when your order arrives.</span>
                </span>
              </label>
            </fieldset>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <OrderSummary
              subtotalPaise={cart.subtotalPaise}
              shippingPaise={cart.shippingPaise}
              totalPaise={cart.totalPaise}
            >
              <ul className="mb-5 space-y-2 border-b border-slate-100 pb-5 text-sm">
                {cart.lines.map(({ slug, quantity, product, lineTotalPaise }) => (
                  <li key={slug} className="flex justify-between gap-3">
                    <span className="text-slate-600">
                      {product.name} <span className="text-slate-400">× {quantity}</span>
                    </span>
                    <span className="font-medium text-slate-900">{formatPaise(lineTotalPaise)}</span>
                  </li>
                ))}
              </ul>
              <Button type="submit" className="w-full" disabled={submitting}>
                <FiLock className="h-4 w-4" />
                {submitting ? "Placing order…" : `Place order · ${formatPaise(cart.totalPaise)}`}
              </Button>
            </OrderSummary>
          </div>
        </form>
      </Container>
    </section>
  );
}
