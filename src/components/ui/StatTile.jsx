import { FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";

export default function StatTile({ label, value, delta }) {
  const isUp = typeof delta === "number" && delta >= 0;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
      {typeof delta === "number" && (
        <p
          className={`mt-2 flex items-center gap-1 text-xs font-semibold ${
            isUp ? "text-emerald-600" : "text-red-600"
          }`}
        >
          {isUp ? (
            <FiArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <FiArrowDownRight className="h-3.5 w-3.5" />
          )}
          {Math.abs(delta).toFixed(1)}% vs first month
        </p>
      )}
    </div>
  );
}
