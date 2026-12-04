import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
        404 Error
      </p>
      <h1 className="text-4xl font-bold text-slate-900">Page Not Found</h1>
      <p className="max-w-md text-slate-500">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Button to="/">Back to Home</Button>
    </Container>
  );
}
