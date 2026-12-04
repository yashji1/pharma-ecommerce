import { FiArrowRight, FiShield } from "react-icons/fi";
import Container from "../ui/Container";
import Button from "../ui/Button";
import HeroShowcase from "./HeroShowcase";
import { companyInfo, highlights } from "../../data/companyInfo";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

      <Container className="relative grid grid-cols-1 items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6 text-white">
          <span className="inline-flex animate-fade-in-up items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-teal-200">
            <FiShield className="h-4 w-4" />
            Trusted Since {companyInfo.foundedYear}
          </span>
          <h1
            className="animate-fade-in-up text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "0.1s" }}
          >
            {companyInfo.fullName}
          </h1>
          <p
            className="max-w-lg animate-fade-in-up text-lg text-slate-200 sm:text-xl"
            style={{ animationDelay: "0.2s" }}
          >
            {companyInfo.tagline}
          </p>
          <div
            className="flex flex-wrap animate-fade-in-up gap-4 pt-2"
            style={{ animationDelay: "0.3s" }}
          >
            <Button to="/products" size="lg">
              Explore Products <FiArrowRight className="h-5 w-5" />
            </Button>
            <Button to="/contact" variant="secondary" size="lg" className="!bg-white/5 !text-white !border-white/30 hover:!bg-white/10">
              Contact Us
            </Button>
          </div>

          <div
            className="mt-8 grid w-full animate-fade-in-up grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
            style={{ animationDelay: "0.4s" }}
          >
            {highlights.map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-bold text-white">{item.value}</p>
                <p className="text-xs uppercase tracking-wide text-slate-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block">
          <HeroShowcase />
        </div>
      </Container>
    </section>
  );
}
