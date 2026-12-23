import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiPhoneCall, FiTruck } from "react-icons/fi";
import Container from "../components/ui/Container";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import ProductCard from "../components/ui/ProductCard";
import CategoryIcon from "../components/ui/CategoryIcon";
import QuantityStepper from "../components/ui/QuantityStepper";
import AddToCartButton from "../components/ui/AddToCartButton";
import SaltSummary from "../components/sections/SaltSummary";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { compositionLine, getComposition } from "../data/productInfo";
import { companyInfo } from "../data/companyInfo";
import { FREE_SHIPPING_THRESHOLD_PAISE, formatPaise } from "../../shared/pricing.js";

function PurchasePanel({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const navigate = useNavigate();

  return (
    <div className="mt-2 w-full rounded-2xl border border-slate-100 bg-slate-50 p-5">
      <p className="text-3xl font-bold text-slate-900">{formatPaise(product.pricePaise)}</p>
      <p className="mt-1 text-xs text-slate-500">Inclusive of all taxes · per pack</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <AddToCartButton slug={product.slug} quantity={quantity} />
        <Button
          variant="secondary"
          onClick={() => {
            addItem(product.slug, quantity);
            navigate("/checkout");
          }}
        >
          Buy now
        </Button>
      </div>

      <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <FiTruck className="h-4 w-4 text-teal-600" />
        Free delivery on orders over {formatPaise(FREE_SHIPPING_THRESHOLD_PAISE)} · Cash on delivery
      </p>
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <Container className="flex flex-col items-center gap-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Product Not Found</h1>
        <p className="text-slate-500">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Button to="/products" variant="secondary">
          <FiArrowLeft className="h-4 w-4" /> Back to Products
        </Button>
      </Container>
    );
  }

  const composition = getComposition(product.slug);

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <section className="py-16">
      <Container>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-teal-700"
        >
          <FiArrowLeft className="h-4 w-4" /> Back to Products
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-teal-50 to-slate-100 ring-1 ring-slate-100">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-8"
              />
            ) : (
              <CategoryIcon category={product.category} className="h-28 w-28 text-teal-600/70" />
            )}
          </div>

          <div className="flex flex-col items-start gap-4">
            <Badge>{product.category}</Badge>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              {product.name}
            </h1>
            {composition ? (
              <div className="w-full space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Composition</p>
                  <p className="mt-1 text-base font-medium text-slate-800">
                    {compositionLine(product.slug)}
                  </p>
                  {composition.note && <p className="mt-0.5 text-sm text-slate-500">{composition.note}</p>}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Used for</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {composition.uses.map((use) => (
                      <li key={use} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700">
                        {use}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="text-base text-slate-600">{product.description}</p>
            )}

            <PurchasePanel key={product.slug} product={product} />

            <a
              href={`tel:${companyInfo.phone}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700"
            >
              <FiPhoneCall className="h-4 w-4" /> Questions? Call {companyInfo.phone}
            </a>
          </div>
        </div>

        {composition && <SaltSummary key={product.slug} composition={composition} />}

        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-slate-900">
              Related Products
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
