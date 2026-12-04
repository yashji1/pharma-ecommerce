import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiPhoneCall } from "react-icons/fi";
import Container from "../components/ui/Container";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import ProductCard from "../components/ui/ProductCard";
import CategoryIcon from "../components/ui/CategoryIcon";
import { products } from "../data/products";
import { companyInfo } from "../data/companyInfo";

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
            <p className="text-base text-slate-600">{product.description}</p>

            <div className="mt-4 flex flex-wrap gap-4">
              <Button href={`tel:${companyInfo.phone}`}>
                <FiPhoneCall className="h-4 w-4" /> Enquire Now
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>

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
