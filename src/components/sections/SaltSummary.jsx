import { FiInfo } from "react-icons/fi";
import Reveal from "../ui/Reveal";

export default function SaltSummary({ composition }) {
  return (
    <section className="mt-16" aria-labelledby="salts-heading">
      <Reveal>
        <h2 id="salts-heading" className="text-2xl font-bold text-slate-900">
          What's inside and how it works
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {composition.salts.length === 1
            ? "This medicine has one active ingredient (salt)."
            : `This medicine combines ${composition.salts.length} active ingredients (salts).`}
        </p>
      </Reveal>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {composition.salts.map((salt, index) => (
          <Reveal
            key={salt.name}
            delay={index * 0.06}
            className="flex flex-col gap-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900">{salt.name}</h3>
              {salt.strength && (
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                  {salt.strength}
                </span>
              )}
            </div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{salt.type}</p>
            <p className="text-sm leading-relaxed text-slate-600">{salt.does}</p>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
        <FiInfo className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
        This information is for general awareness and is not medical advice. Take medicines only as
        prescribed by your doctor, and ask a doctor or pharmacist about side effects and whether a
        medicine is right for you.
      </p>
    </section>
  );
}
