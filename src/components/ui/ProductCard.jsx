import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Badge from "./Badge";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <Badge>{product.category}</Badge>
        <FiArrowUpRight className="h-5 w-5 text-slate-300 transition-colors group-hover:text-teal-600" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">
        {product.name}
      </h3>
      <p className="mt-2 text-sm text-slate-500">{product.description}</p>
    </Link>
  );
}
