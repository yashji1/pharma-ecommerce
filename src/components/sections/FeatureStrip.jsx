import { FiShield, FiTruck, FiHeadphones } from "react-icons/fi";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

const features = [
  {
    icon: FiShield,
    title: "Quality Assurance",
    description: "Every batch manufactured under strict quality control standards.",
  },
  {
    icon: FiTruck,
    title: "Nationwide Delivery",
    description: "Reliable distribution to healthcare partners across the region.",
  },
  {
    icon: FiHeadphones,
    title: "24x7 Support",
    description: "Round-the-clock assistance whenever you need to reach us.",
  },
];

export default function FeatureStrip() {
  return (
    <section className="relative z-10 -mt-12 sm:-mt-16">
      <Container>
        <Reveal className="grid grid-cols-1 gap-4 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-100 sm:grid-cols-3 sm:gap-2 sm:p-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-slate-50 sm:px-6 ${
                index < features.length - 1
                  ? "sm:border-r sm:border-slate-100"
                  : ""
              }`}
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-transform duration-300 group-hover:scale-110">
                <feature.icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
