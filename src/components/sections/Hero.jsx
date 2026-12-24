import { Link } from "react-router-dom";
import { FiMapPin, FiShield } from "react-icons/fi";
import Container from "../ui/Container";
import SplitButton from "../ui/SplitButton";
import Hero3D from "../three/Hero3D";
import { companyInfo } from "../../data/companyInfo";

// Keep in sync with SCENE_BG in three/HeroScene.jsx (not imported, so three.js stays out of this chunk).
const HERO_BG = "#e8f8f4";

export default function Hero() {
  return (
    // Pulled up under the sticky header (73px) so the header can sit transparently on the hero.
    <section className="relative -mt-[73px] overflow-hidden pt-[73px]" style={{ backgroundColor: HERO_BG }}>
      <Hero3D className="absolute inset-0" />

      {/* Fades the 3D scene out behind the text so the copy stays readable. */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[68%]"
        style={{ background: `linear-gradient(90deg, ${HERO_BG} 0%, ${HERO_BG}e6 45%, ${HERO_BG}00 100%)` }}
      />
      {/* Keeps the header's links and icons readable over the scene. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{ background: `linear-gradient(180deg, ${HERO_BG} 0%, ${HERO_BG}cc 45%, ${HERO_BG}00 100%)` }}
      />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-teal-200/40 blur-3xl lg:hidden" />

      <Container className="relative flex min-h-[34rem] items-center lg:min-h-[calc(100vh-73px)] lg:max-h-[56rem]">
        <div className="max-w-2xl py-20 lg:py-28">
          <span className="inline-flex animate-fade-in-up items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
            <FiShield className="h-4 w-4" />
            Trusted since {companyInfo.foundedYear}
          </span>

          <h1
            className="mt-6 animate-fade-in-up text-5xl font-light leading-[1.08] tracking-tight text-slate-800 sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.1s" }}
          >
            Trusted <span className="font-medium text-teal-700">Medicines</span>,
            <br />
            Healthier <span className="font-medium text-teal-700">Every</span> Day
          </h1>

          <p
            className="mt-7 max-w-xl animate-fade-in-up text-lg leading-relaxed text-slate-600 sm:text-xl"
            style={{ animationDelay: "0.2s" }}
          >
            Since {companyInfo.foundedYear}, {companyInfo.name} has supplied carefully made tablets,
            capsules, syrups and suspensions from Indore, so families and healthcare partners can rely on
            every dose.
          </p>

          <div
            className="mt-10 flex animate-fade-in-up flex-wrap items-center gap-x-8 gap-y-4"
            style={{ animationDelay: "0.3s" }}
          >
            <SplitButton to="/products">Explore Products</SplitButton>
            <Link
              to="/find-us"
              className="inline-flex items-center gap-2 text-base font-semibold text-slate-700 underline-offset-4 transition-colors hover:text-teal-700 hover:underline"
            >
              <FiMapPin className="h-4 w-4" /> Find us in Indore
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
