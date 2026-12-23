import { Link } from "react-router-dom";
import { FiArrowRight, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import CategoryIcon from "../components/ui/CategoryIcon";
import QuantityStepper from "../components/ui/QuantityStepper";
import OrderSummary from "../components/ui/OrderSummary";
import { useCart } from "../context/CartContext";
import { formatPaise } from "../../shared/pricing.js";

export default function Cart() {
  const { lines, itemCount, subtotalPaise, shippingPaise, totalPaise, updateQuantity, removeItem } =
    useCart();

  if (lines.length === 0) {
    return (
      <Container className="flex flex-col items-center gap-5 py-28 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <FiShoppingBag className="h-8 w-8" />
        </span>
        <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="max-w-sm text-slate-500">Browse our range and add the medicines you need.</p>
        <Button to="/products">Browse products</Button>
      </Container>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <h1 className="text-3xl font-bold text-slate-900">Your cart</h1>
        <p className="mt-1 text-sm text-slate-500">
          {itemCount} item{itemCount === 1 ? "" : "s"}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white shadow-sm lg:col-span-2">
            {lines.map(({ slug, quantity, product, lineTotalPaise }) => (
              <li key={slug} className="flex gap-4 p-4 sm:p-5">
                <Link
                  to={`/products/${slug}`}
                  className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 to-teal-50 sm:h-24 sm:w-24"
                >
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="h-full w-full object-contain p-1" />
                  ) : (
                    <CategoryIcon category={product.category} className="h-10 w-10 text-teal-600/70" />
                  )}
                </Link>

                <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <Link to={`/products/${slug}`} className="font-semibold text-slate-900 hover:text-teal-700">
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-sm text-slate-500">
                      {formatPaise(product.pricePaise)} each
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <QuantityStepper
                      size="sm"
                      value={quantity}
                      onChange={(q) => updateQuantity(slug, q)}
                    />
                    <p className="w-20 text-right font-semibold text-slate-900">
                      {formatPaise(lineTotalPaise)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(slug)}
                      aria-label={`Remove ${product.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <OrderSummary
              subtotalPaise={subtotalPaise}
              shippingPaise={shippingPaise}
              totalPaise={totalPaise}
            >
              <Button to="/checkout" className="w-full">
                Proceed to checkout <FiArrowRight className="h-4 w-4" />
              </Button>
              <Link
                to="/products"
                className="mt-3 block text-center text-sm font-semibold text-slate-500 hover:text-teal-700"
              >
                Continue shopping
              </Link>
            </OrderSummary>
          </div>
        </div>
      </Container>
    </section>
  );
}
