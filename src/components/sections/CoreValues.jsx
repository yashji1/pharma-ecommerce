import { FiHeart, FiUsers, FiActivity, FiShield } from "react-icons/fi";
import Container from "../ui/Container";
import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { coreValues } from "../../data/companyInfo";

const icons = {
  "heart-pulse": FiHeart,
  users: FiUsers,
  flask: FiActivity,
  "shield-check": FiShield,
};

export default function CoreValues() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What Drives Us"
            title="Our Core Values"
            description="The principles that shape every decision we make and every product we deliver."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((value, index) => {
            const Icon = icons[value.icon];
            return (
              <Reveal key={value.title} delay={index * 0.08}>
                <Card className="group flex h-full flex-col gap-4 transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-transform duration-300 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {value.title}
                  </h3>
                  <p className="text-sm text-slate-500">{value.description}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
