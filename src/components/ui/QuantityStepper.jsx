import { FiMinus, FiPlus } from "react-icons/fi";
import { MAX_QUANTITY_PER_ITEM } from "../../../shared/pricing.js";

export default function QuantityStepper({ value, onChange, size = "md" }) {
  const btn =
    size === "sm"
      ? "h-8 w-8"
      : "h-10 w-10";

  return (
    <div className="inline-flex items-center rounded-full border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className={`${btn} flex items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <FiMinus className="h-4 w-4" />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold tabular-nums text-slate-900" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY_PER_ITEM}
        aria-label="Increase quantity"
        className={`${btn} flex items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <FiPlus className="h-4 w-4" />
      </button>
    </div>
  );
}
