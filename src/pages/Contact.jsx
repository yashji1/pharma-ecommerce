import { useState } from "react";
import { FiMail, FiMapPin, FiPhone, FiClock, FiCheckCircle } from "react-icons/fi";
import PageHero from "../components/sections/PageHero";
import Container from "../components/ui/Container";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import { companyInfo } from "../data/companyInfo";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        description="We'd love to hear from you. Reach out with any questions about our products or services."
      />

      <section className="py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <Reveal x={-24} y={0} className="flex flex-col gap-6 lg:col-span-1">
            <Card className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <FiMapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Address</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {companyInfo.address.line1}
                  <br />
                  {companyInfo.address.line2}
                </p>
              </div>
            </Card>

            <Card className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <FiPhone className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Phone</h3>
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="mt-1 block text-sm text-slate-500 hover:text-teal-700"
                >
                  {companyInfo.phone}
                </a>
              </div>
            </Card>

            <Card className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <FiMail className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Email</h3>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="mt-1 block text-sm text-slate-500 hover:text-teal-700"
                >
                  {companyInfo.email}
                </a>
              </div>
            </Card>

            <Card className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <FiClock className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Working Hours</h3>
                <ul className="mt-1 space-y-1 text-sm text-slate-500">
                  {companyInfo.hours.map((item) => (
                    <li key={item.day}>
                      {item.day}: {item.time}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Reveal>

          <Reveal x={24} y={0} delay={0.1} as="div" className="lg:col-span-2">
          <Card hover={false}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                  <FiCheckCircle className="h-8 w-8" />
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  Thank you for reaching out!
                </h3>
                <p className="max-w-sm text-sm text-slate-500">
                  Your message has been received. Our team will get back to
                  you shortly.
                </p>
                <Button variant="secondary" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <h3 className="text-xl font-bold text-slate-900">
                  Send Us a Message
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Input label="Full Name" name="name" placeholder="Your name" />
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>
                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+91 00000 00000"
                  required={false}
                />
                <Input
                  label="Message"
                  name="message"
                  textarea
                  placeholder="How can we help you?"
                />
                <Button type="submit" className="self-start">
                  Send Message
                </Button>
              </form>
            )}
          </Card>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
