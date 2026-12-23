import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiZap } from "react-icons/fi";
import CategoryIcon from "./CategoryIcon";
import QuantityStepper from "./QuantityStepper";
import { useCart } from "../../context/CartContext";
import { formatPaise } from "../../../shared/pricing.js";
import { compositionLine } from "../../data/productInfo";

const FORM_WORDS = /\s+(cough syrup|dry syrup|tablets?|capsules?|syrup|suspension|sachet|drops)$/i;

function brandName(name) {
  return name.replace(FORM_WORDS, "");
}

// Mirrors the studio backdrop of the real product photos, so photo and placeholder cards match.
function PackPlaceholder({ product }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,#ffffff_0%,#f1f4fe_55%,#e4e9fb_100%)]">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition-transform duration-300 group-hover:scale-110">
        <CategoryIcon category={product.category} className="h-9 w-9 text-teal-600" />
      </span>
      <span className="text-sm font-bold tracking-wide text-slate-700">{brandName(product.name)}</span>
    </div>
  );
}

function CardActions({ product }) {
  const { lines, addItem, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();
  const inCart = lines.find((l) => l.slug === product.slug);

  function buyNow() {
    if (!inCart) addItem(product.slug, 1);
    navigate("/checkout");
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {inCart ? (
        <QuantityStepper
          size="sm"
          min={0}
          value={inCart.quantity}
          className="h-10 w-full"
          onChange={(q) => (q <= 0 ? removeItem(product.slug) : updateQuantity(product.slug, q))}
        />
      ) : (
        <button
          type="button"
          onClick={() => addItem(product.slug, 1)}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-teal-700 bg-white text-sm font-semibold text-teal-700 transition-all duration-200 hover:bg-teal-50 active:scale-95"
        >
          <FiShoppingCart className="h-4 w-4" />
          Add to cart
        </button>
      )}
      <button
        type="button"
        onClick={buyNow}
        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-teal-700 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-800 hover:shadow-md active:scale-95"
      >
        <FiZap className="h-4 w-4" />
        Buy now
      </button>
    </div>
  );
}

export default function ProductCard({ product }) {
  const salts = compositionLine(product.slug, { withStrength: false });

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5">
      <Link
        to={`/products/${product.slug}`}
        className="relative block aspect-[3/2] overflow-hidden"
        aria-label={product.name}
      >
        {product.image ? (
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <PackPlaceholder product={product} />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-teal-800 shadow-sm backdrop-blur">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div>
          <Link
            to={`/products/${product.slug}`}
            className="line-clamp-1 text-[15px] font-semibold text-slate-900 transition-colors hover:text-teal-700"
          >
            {product.name}
          </Link>
          <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-4 text-slate-500" title={salts}>
            {salts}
          </p>
        </div>

        <div className="mt-auto space-y-3">
          <p className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-slate-900">{formatPaise(product.pricePaise)}</span>
            <span className="text-xs text-slate-500">per pack</span>
          </p>
          <CardActions product={product} />
        </div>
      </div>
    </article>
  );
}
