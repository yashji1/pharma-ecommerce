import { FiClock, FiMail, FiMapPin, FiNavigation, FiPhone, FiTruck, FiAward, FiPackage, FiDollarSign } from "react-icons/fi";
import PageHero from "../components/sections/PageHero";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import { companyInfo } from "../data/companyInfo";
import { products } from "../data/products";
import { FREE_SHIPPING_THRESHOLD_PAISE, formatPaise } from "../../shared/pricing.js";

const query = encodeURIComponent(companyInfo.mapQuery);
const mapEmbedUrl = `https://www.google.com/maps?q=${query}&z=16&output=embed`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

const initials = companyInfo.owner.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2);

const facts = [
  { icon: FiAward, label: "Serving since", value: String(companyInfo.foundedYear) },
  { icon: FiPackage, label: "Medicines in range", value: `${products.length}+` },
  { icon: FiDollarSign, label: "Payment", value: "Cash on delivery" },
  { icon: FiTruck, label: "Free delivery", value: `Over ${formatPaise(FREE_SHIPPING_THRESHOLD_PAISE)}` },
];

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <div className="mt-1 text-sm text-slate-600">{children}</div>
      </div>
    </div>
  );
}

export default function FindUs() {
  return (
    <>
      <PageHero
        eyebrow="Visit Us"
        title="Find USK Pharma"
        description={`Our office is in ${companyInfo.address.line2}. Drop by, call, or get directions below.`}
      />

      <section className="py-16">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
              <iframe
                title={`Map showing ${companyInfo.name}, ${companyInfo.address.line2}`}
                src={mapEmbedUrl}
                className="block h-80 w-full border-0 sm:h-[26rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <FiMapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-700" />
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">{companyInfo.fullName}</span>
                    <br />
                    {companyInfo.address.line1}, {companyInfo.address.line2}
                  </p>
                </div>
                <Button href={directionsUrl} target="_blank" rel="noreferrer" size="sm" className="flex-shrink-0">
                  <FiNavigation className="h-4 w-4" /> Get directions
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4 lg:col-span-2">
            <div className="rounded-2xl bg-gradient-to-br from-teal-700 to-teal-900 p-6 text-white shadow-lg">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl font-bold ring-1 ring-white/25">
                  {initials}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">
                    {companyInfo.owner.role}
                  </p>
                  <p className="text-xl font-bold">{companyInfo.owner.name}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-teal-50">
                {companyInfo.owner.name} runs {companyInfo.name}, supplying quality medicines from
                Indore since {companyInfo.foundedYear}.
              </p>
            </div>

            <InfoCard icon={FiPhone} title="Call us">
              <a href={`tel:${companyInfo.phone}`} className="font-medium text-slate-900 hover:text-teal-700">
                {companyInfo.phone}
              </a>
            </InfoCard>

            <InfoCard icon={FiMail} title="Email">
              <a href={`mailto:${companyInfo.email}`} className="break-all font-medium text-slate-900 hover:text-teal-700">
                {companyInfo.email}
              </a>
            </InfoCard>

            <InfoCard icon={FiClock} title="Opening hours">
              <ul className="space-y-1">
                {companyInfo.hours.map((h) => (
                  <li key={h.day} className="flex flex-col sm:flex-row sm:justify-between sm:gap-4">
                    <span>{h.day}</span>
                    <span className="whitespace-nowrap font-medium text-slate-900">{h.time}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </Reveal>
        </Container>

        <Container className="mt-12">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }, index) => (
              <Reveal
                key={label}
                delay={index * 0.06}
                className="flex flex-col items-center gap-2 rounded-2xl bg-slate-50 p-6 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <Icon className="h-6 w-6 text-teal-700" />
                <p className="text-lg font-bold text-slate-900">{value}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
