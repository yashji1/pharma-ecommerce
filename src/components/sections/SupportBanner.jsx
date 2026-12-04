import { FiClock, FiPhoneCall } from "react-icons/fi";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { companyInfo } from "../../data/companyInfo";

export default function SupportBanner() {
  return (
    <section className="bg-teal-700 py-16">
      <Container>
        <Reveal className="flex flex-col items-center justify-between gap-8 text-white lg:flex-row">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white/15 transition-transform duration-300 hover:scale-110 hover:rotate-6">
              <FiClock className="h-7 w-7" />
            </span>
            <div>
              <h3 className="text-xl font-bold">24x7 Support</h3>
              <p className="mt-1 max-w-md text-sm text-teal-100">
                Round-the-clock support assistance, so you can keep helping
                others.
              </p>
            </div>
          </div>

          <Button
            href={`tel:${companyInfo.phone}`}
            variant="secondary"
            size="lg"
            className="!bg-white !text-teal-700 !border-white hover:!scale-105"
          >
            <FiPhoneCall className="h-5 w-5" />
            {companyInfo.phone}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
