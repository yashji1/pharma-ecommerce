import { FiCheckCircle } from "react-icons/fi";
import Container from "../ui/Container";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { companyInfo } from "../../data/companyInfo";
import medicineBottle from "../../assets/images/site/medicine-bottle-pills.png";
import aboutImage from "../../assets/images/site/medical-desk-tech.jpg";

const points = [
  "Registered pharmaceutical supplier since 2016",
  "Based in Indore, Madhya Pradesh",
  "Wide range of tablets, capsules, syrups & suspensions",
  "Committed to quality and patient wellbeing",
];

export default function AboutPreview() {
  return (
    <section className="py-20">
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal x={-24} y={0} className="relative pb-10 pl-6 pr-4 pt-4 sm:pl-10">
          <div
            className="pointer-events-none absolute -left-2 -top-2 h-40 w-40 opacity-60 sm:h-48 sm:w-48"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgb(20 184 166 / 0.35) 1.5px, transparent 1.5px)",
              backgroundSize: "14px 14px",
            }}
          />

          <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 to-teal-50 ring-1 ring-slate-100">
            <img
              src={aboutImage}
              alt="Healthcare technology and pharmaceutical care"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-2 -right-2 w-36 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl transition-transform duration-300 hover:-translate-y-1 sm:-right-6 sm:w-48">
            <img
              src={medicineBottle}
              alt="Pharmaceutical tablets and capsules"
              className="aspect-square w-full object-contain p-3"
            />
          </div>
        </Reveal>

        <Reveal x={24} y={0} delay={0.1} className="flex flex-col items-start gap-5">
          <Badge>About {companyInfo.name}</Badge>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Dedicated to Better Health Since {companyInfo.foundedYear}
          </h2>
          <p className="text-base text-slate-600">{companyInfo.description}</p>

          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-600" />
                {point}
              </li>
            ))}
          </ul>

          <Button to="/about" variant="secondary" className="mt-2">
            Learn More About Us
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
