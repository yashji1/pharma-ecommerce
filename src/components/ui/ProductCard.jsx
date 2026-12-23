import { Link } from "react-router-dom";
import Badge from "./Badge";
import CategoryIcon from "./CategoryIcon";
import AddToCartButton from "./AddToCartButton";
import { formatPaise } from "../../../shared/pricing.js";

export default function ProductCard({ product }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link
        to={`/products/${product.slug}`}
        className="relative flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-teal-50"
      >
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
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Badge className="self-start">{product.category}</Badge>
        <Link
          to={`/products/${product.slug}`}
          className="mt-3 text-base font-semibold text-slate-900 transition-colors hover:text-teal-700"
        >
          {product.name}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="text-lg font-bold text-slate-900">{formatPaise(product.pricePaise)}</p>
          <AddToCartButton slug={product.slug} size="sm" />
        </div>
      </div>
    </div>
  );
}
