import { FiBox } from "react-icons/fi";
import { companyInfo } from "../../data/companyInfo";
import doctorPortrait from "../../assets/images/site/doctor-portrait.jpg";

export default function HeroShowcase() {
  return (
    <div className="relative mx-auto flex h-[22rem] w-full max-w-md items-center justify-center sm:h-[26rem]">
      <div className="absolute -left-2 -top-2 h-16 w-16 animate-[spin_18s_linear_infinite] rounded-full border-2 border-dashed border-teal-300/70 sm:-left-6 sm:-top-6 sm:h-20 sm:w-20" />
      <div className="absolute -right-2 bottom-8 h-10 w-10 rounded-full border-2 border-dashed border-teal-200" />

      <div className="relative flex h-72 w-72 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 via-teal-500 to-teal-700 shadow-xl sm:h-80 sm:w-80">
        <div className="relative h-[86%] w-[86%] overflow-hidden rounded-full bg-white/95">
          <img
            src={doctorPortrait}
            alt="Friendly doctor in a white coat"
            className="h-full w-full animate-slow-zoom object-cover"
          />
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
