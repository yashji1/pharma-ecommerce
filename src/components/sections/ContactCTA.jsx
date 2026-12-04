import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

export default function ContactCTA() {
  return (
    <section className="bg-slate-900 py-20">
      <Container>
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-xl text-3xl font-bold text-white sm:text-4xl">
            Have a question about our products?
          </h2>
          <p className="max-w-lg text-slate-300">
            Reach out to our team and we'll get back to you as soon as
            possible.
          </p>
          <Button to="/contact" size="lg" className="hover:scale-105">
            Get In Touch
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
