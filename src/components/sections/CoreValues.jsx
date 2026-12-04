import { FiHeart, FiUsers, FiActivity, FiShield } from "react-icons/fi";
import Container from "../ui/Container";
import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";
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
        <SectionHeading
          eyebrow="What Drives Us"
          title="Our Core Values"
          description="The principles that shape every decision we make and every product we deliver."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((value) => {
            const Icon = icons[value.icon];
            return (
              <Card key={value.title} className="flex flex-col gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-500">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
