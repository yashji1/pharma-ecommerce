import { FiCheckCircle } from "react-icons/fi";
import Container from "../ui/Container";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { companyInfo } from "../../data/companyInfo";
import medicineBottle from "../../assets/images/site/medicine-bottle-pills.png";

const points = [
  "Registered pharmaceutical supplier since 2016",
  "Based in Indore, Madhya Pradesh",
  "Wide range of tablets, capsules, syrups & suspensions",
  "Committed to quality and patient wellbeing",
];

export default function AboutPreview() {
  return (
    <section className="py-20">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-teal-50 to-slate-100 p-8 ring-1 ring-slate-100">
            <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-teal-200 p-4 text-center">
              <img
                src={medicineBottle}
                alt="Pharmaceutical tablets and capsules"
                className="h-32 w-auto object-contain sm:h-40"
              />
              <p className="px-6 text-sm text-slate-500">
                Serving patients and healthcare partners with reliable
                pharmaceutical products.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-5">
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
        </div>
      </Container>
    </section>
  );
}
