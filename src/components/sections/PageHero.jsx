import Container from "../ui/Container";

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 py-16 sm:py-20">
      <Container className="flex flex-col items-center gap-4 text-center text-white">
        {eyebrow && (
          <span
            className="animate-fade-in-up text-sm font-semibold uppercase tracking-widest text-teal-300"
          >
            {eyebrow}
          </span>
        )}
        <h1
          className="animate-fade-in-up text-3xl font-bold sm:text-5xl"
          style={{ animationDelay: "0.1s" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="max-w-2xl animate-fade-in-up text-slate-200"
            style={{ animationDelay: "0.2s" }}
          >
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
