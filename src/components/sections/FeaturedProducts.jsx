import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../ui/ProductCard";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { featuredProducts, products } from "../../data/products";

const SHOWN = 8;

// Products with a photo first, so each tab leads with its best-looking cards.
const withPhotosFirst = (list) => [...list.filter((p) => p.image), ...list.filter((p) => !p.image)];

const TABS = [
  { label: "Popular", items: featuredProducts, category: null },
  ...["Tablet", "Capsule", "Syrup", "Suspension"].map((category) => ({
    label: `${category}s`,
    category,
    items: withPhotosFirst(products.filter((p) => p.category === category)),
  })),
];

export default function FeaturedProducts() {
  const [active, setActive] = useState(TABS[0].label);
  const tab = TABS.find((t) => t.label === active);

  return (
    <section className="py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Range"
              title="Our medicines"
              description="Quality-assured tablets, capsules, syrups and suspensions, ready to order with cash on delivery."
            />
            <Button to="/products" variant="secondary" className="flex-shrink-0">
              View all {products.length} products <FiArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div role="tablist" aria-label="Medicine categories" className="mt-8 flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                aria-selected={t.label === active}
                onClick={() => setActive(t.label)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                  t.label === active
                    ? "bg-teal-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {t.label}
                <span
                  className={`rounded-full px-1.5 text-xs ${
                    t.label === active ? "bg-white/20 text-white" : "bg-white text-slate-500"
                  }`}
                >
                  {t.items.length}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <div role="tabpanel" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tab.items.slice(0, SHOWN).map((product, index) => (
            <Reveal key={`${active}-${product.id}`} delay={(index % 4) * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        {tab.items.length > SHOWN && (
          <div className="mt-10 text-center">
            <Button to={tab.category ? `/products?category=${tab.category}` : "/products"} variant="ghost">
              See all {tab.items.length} {tab.label.toLowerCase()} <FiArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
