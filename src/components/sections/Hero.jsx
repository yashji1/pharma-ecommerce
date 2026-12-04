import { FiArrowRight, FiShield } from "react-icons/fi";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { companyInfo, highlights } from "../../data/companyInfo";
import heroDoctor from "../../assets/images/site/hero-doctor-patients.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

      <Container className="relative grid grid-cols-1 items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6 text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-teal-200">
            <FiShield className="h-4 w-4" />
            Trusted Since {companyInfo.foundedYear}
          </span>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {companyInfo.fullName}
          </h1>
          <p className="max-w-lg text-lg text-slate-200 sm:text-xl">
            {companyInfo.tagline}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button to="/products" size="lg">
              Explore Products <FiArrowRight className="h-5 w-5" />
            </Button>
            <Button to="/contact" variant="secondary" size="lg" className="!bg-white/5 !text-white !border-white/30 hover:!bg-white/10">
              Contact Us
            </Button>
          </div>

          <div className="mt-8 grid w-full grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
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
          <div className="aspect-square w-full rounded-3xl bg-white/5 p-8 backdrop-blur-sm ring-1 ring-white/10">
            <div className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden rounded-2xl bg-gradient-to-b from-white/95 to-teal-50 shadow-2xl">
              <img
                src={heroDoctor}
                alt="Doctor reviewing patient care"
                className="h-[85%] w-auto object-contain object-bottom"
              />
              <div className="w-full bg-white/95 px-6 py-5 text-center">
                <h3 className="text-xl font-bold text-slate-900">
                  Quality You Can Trust
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Pharmaceutical products manufactured under strict quality
                  control, delivered with care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
