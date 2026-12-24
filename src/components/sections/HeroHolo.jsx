import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMapPin, FiShield, FiTruck, FiPackage, FiAward } from "react-icons/fi";
import Container from "../ui/Container";
import HoloHeart from "./HoloHeart";
import { companyInfo } from "../../data/companyInfo";
import { products } from "../../data/products";

const trust = [
  { icon: FiAward, label: `Since ${companyInfo.foundedYear}` },
  { icon: FiPackage, label: `${products.length}+ medicines` },
  { icon: FiTruck, label: "Cash on delivery" },
];

export default function HeroHolo() {
  return (
    // Pulled up under the sticky header (73px) so the header sits on the dark hero.
    <section className="relative -mt-[73px] overflow-hidden bg-[radial-gradient(ellipse_at_70%_45%,#0b3b44_0%,#06212b_45%,#030f15_100%)] pt-[73px] text-white">
      <HoloHeart />
      {/* Keeps the copy readable where it overlaps the grid and ECG line */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[linear-gradient(90deg,#030f15e6_0%,#030f15b3_40%,transparent_70%)] lg:w-[70%]" />

      <Container className="relative flex items-center lg:min-h-[44rem]">
        <div className="max-w-2xl pb-28 pt-12 lg:pb-32 lg:pt-14">
          <span className="inline-flex animate-fade-in-up items-center gap-2 rounded-full border border-teal-300/25 bg-teal-300/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-200 backdrop-blur">
            <FiShield className="h-3.5 w-3.5" />
            Trusted since {companyInfo.foundedYear}
          </span>

          <h1
            className="mt-6 animate-fade-in-up text-5xl font-light leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.1s" }}
          >
            Trusted <span className="bg-gradient-to-r from-teal-200 to-cyan-300 bg-clip-text font-medium text-transparent">Medicines</span>,
            <br />
            Healthier <span className="bg-gradient-to-r from-teal-200 to-cyan-300 bg-clip-text font-medium text-transparent">Every</span> Day
          </h1>

          <p
            className="mt-7 max-w-xl animate-fade-in-up text-lg leading-relaxed text-slate-300 sm:text-xl"
            style={{ animationDelay: "0.2s" }}
          >
            Since {companyInfo.foundedYear}, {companyInfo.name} has supplied carefully made tablets,
            capsules, syrups and suspensions from Indore, so families and healthcare partners can rely on
            every dose.
          </p>

          <div className="mt-10 flex animate-fade-in-up flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: "0.3s" }}>
            <Link to="/products" className="group inline-flex items-stretch gap-0.5">
              <span className="flex items-center rounded-l-xl bg-teal-400 px-6 py-4 text-base font-semibold text-slate-950 transition-colors group-hover:bg-teal-300">
                Explore Products
              </span>
              <span className="flex w-14 items-center justify-center rounded-r-xl bg-teal-400 text-slate-950 transition-colors group-hover:bg-teal-300">
                <FiArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
            <Link
              to="/find-us"
              className="inline-flex items-center gap-2 text-base font-semibold text-slate-200 underline-offset-4 transition-colors hover:text-teal-200 hover:underline"
            >
              <FiMapPin className="h-4 w-4" /> Find us in Indore
            </Link>
          </div>

          <ul
            className="mt-12 flex animate-fade-in-up flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-300"
            style={{ animationDelay: "0.4s" }}
          >
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 text-teal-300" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
