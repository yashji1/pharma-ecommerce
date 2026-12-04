import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Badge from "./Badge";
import CategoryIcon from "./CategoryIcon";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-teal-50">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <CategoryIcon category={product.category} className="h-16 w-16 text-teal-600/70" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <Badge>{product.category}</Badge>
          <FiArrowUpRight className="h-5 w-5 flex-shrink-0 text-slate-300 transition-colors group-hover:text-teal-600" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-slate-500">{product.description}</p>
      </div>
    </Link>
  );
}
