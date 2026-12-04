import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../ui/ProductCard";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { featuredProducts } from "../../data/products";

export default function FeaturedProducts() {
  return (
    <section className="py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Range"
              title="Featured Products"
              description="A glimpse of our quality-assured pharmaceutical formulations."
            />
            <Button to="/products" variant="secondary">
              View All Products
            </Button>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
