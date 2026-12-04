import { useEffect, useState } from "react";
import { FiShield, FiClock, FiCheckCircle } from "react-icons/fi";
import { products } from "../../data/products";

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
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-white/10 blur-2xl animate-blob-pulse" />

      <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/10">
        <div className="relative flex-1 bg-gradient-to-br from-slate-50 to-teal-50">
          {slides.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.name}
              className={`absolute inset-0 h-full w-full object-contain p-10 transition-all duration-700 ease-out ${
                index === active
                  ? "scale-100 opacity-100"
                  : "scale-95 opacity-0"
              }`}
            />
          ))}

          <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-teal-700 shadow-sm">
            <FiCheckCircle className="h-3.5 w-3.5" />
            Quality Assured
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-white px-6 py-5">
          <div>
            <p className="text-sm font-bold text-slate-900 transition-all duration-500">
              {slides[active].name}
            </p>
            <p className="text-xs text-slate-500">{slides[active].category}</p>
          </div>
          <div className="flex gap-1.5">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show ${slide.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === active ? "w-6 bg-teal-600" : "w-1.5 bg-slate-200"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -left-6 top-10 animate-float rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <FiShield className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="text-xs font-bold text-slate-900">GMP Certified</p>
            <p className="text-[11px] text-slate-500">Trusted Quality</p>
          </div>
        </div>
      </div>

      <div className="absolute -right-5 bottom-8 animate-float-delayed rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <FiClock className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="text-xs font-bold text-slate-900">24x7</p>
            <p className="text-[11px] text-slate-500">Support</p>
          </div>
        </div>
      </div>
    </div>
  );
}
