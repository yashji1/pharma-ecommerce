import { FREE_SHIPPING_THRESHOLD_PAISE, formatPaise } from "../../../shared/pricing.js";

export default function OrderSummary({ subtotalPaise, shippingPaise, totalPaise, children }) {
  const remaining = FREE_SHIPPING_THRESHOLD_PAISE - subtotalPaise;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Order summary</h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-slate-500">Subtotal</dt>
          <dd className="font-medium text-slate-900">{formatPaise(subtotalPaise)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Delivery</dt>
          <dd className="font-medium text-slate-900">
            {shippingPaise === 0 ? "Free" : formatPaise(shippingPaise)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-slate-100 pt-3 text-base">
          <dt className="font-semibold text-slate-900">Total</dt>
          <dd className="font-bold text-slate-900">{formatPaise(totalPaise)}</dd>
        </div>
      </dl>
      {remaining > 0 && subtotalPaise > 0 && (
        <p className="mt-4 rounded-lg bg-teal-50 px-3 py-2 text-xs text-teal-800">
          Add {formatPaise(remaining)} more for free delivery.
        </p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
