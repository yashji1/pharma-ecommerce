import { useEffect, useState } from "react";
import { FiBox } from "react-icons/fi";
import { products } from "../../data/products";
import { companyInfo } from "../../data/companyInfo";

const SLIDE_DURATION = 3200;

const slides = products.filter((p) => p.image).slice(0, 5);

export default function HeroShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  if (slides.length === 0) return null;

  return (
    <div className="relative mx-auto flex h-[22rem] w-full max-w-md items-center justify-center sm:h-[26rem]">
      <div className="absolute -left-2 -top-2 h-16 w-16 animate-[spin_18s_linear_infinite] rounded-full border-2 border-dashed border-teal-300/70 sm:-left-6 sm:-top-6 sm:h-20 sm:w-20" />
      <div className="absolute -right-2 bottom-8 h-10 w-10 rounded-full border-2 border-dashed border-teal-200" />

      <div className="relative flex h-72 w-72 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 via-teal-500 to-teal-700 shadow-xl sm:h-80 sm:w-80">
        <div className="relative flex h-[82%] w-[82%] items-center justify-center overflow-hidden rounded-full bg-white/95">
          {slides.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.name}
              className={`absolute h-full w-full object-contain p-8 transition-all duration-700 ease-out ${
                index === active
                  ? "scale-100 opacity-100"
                  : "scale-90 opacity-0"
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-4 flex gap-1.5">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${slide.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === active ? "w-5 bg-white" : "w-1.5 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute -left-4 bottom-6 flex animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100 sm:-left-10">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <FiBox className="h-5 w-5" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold text-slate-900">30+ Products</p>
          <p className="text-[11px] text-slate-500">Across categories</p>
        </div>
      </div>

      <div className="absolute -right-1 top-6 flex h-24 w-24 animate-float-delayed flex-col items-center justify-center rounded-full bg-slate-900 text-center text-white shadow-lg sm:-right-4">
        <p className="text-xl font-bold leading-none">
          {companyInfo.foundedYear}
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-wide text-slate-300">
          Founded
        </p>
      </div>
    </div>
  );
}
