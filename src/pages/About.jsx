import { FiCheckCircle } from "react-icons/fi";
import PageHero from "../components/sections/PageHero";
import CoreValues from "../components/sections/CoreValues";
import SupportBanner from "../components/sections/SupportBanner";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import { companyInfo, highlights } from "../data/companyInfo";

const commitments = [
  "Strict quality control on every batch we supply",
  "Transparent communication with healthcare partners",
  "Timely delivery across our distribution network",
  "A growing portfolio built around patient needs",
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={`About ${companyInfo.fullName}`}
        description={companyInfo.tagline}
      />

      <section className="py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal x={-24} y={0} className="flex flex-col gap-5">
            <h2 className="text-3xl font-bold text-slate-900">Our Story</h2>
            <p className="text-base leading-relaxed text-slate-600">
              {companyInfo.description}
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              From our base in Indore, Madhya Pradesh, we work to make
              dependable pharmaceutical products accessible, backed by a team
              that puts patients first in every decision.
            </p>

            <ul className="mt-2 flex flex-col gap-3">
              {commitments.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-600" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="grid grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <Reveal
                key={item.label}
                delay={index * 0.08}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-slate-50 p-8 text-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-3xl font-bold text-teal-700">{item.value}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {item.label}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CoreValues />
      <SupportBanner />
    </>
  );
}
