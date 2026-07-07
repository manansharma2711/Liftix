import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const NotFoundPage = () => (
  <section className="flex min-h-[calc(100vh-9rem)] flex-col items-center justify-center gap-4 text-center">
    <p className="text-sm font-semibold text-primary">404</p>
    <h1 className="text-4xl font-black">Page not found</h1>
    <p className="max-w-md text-muted-foreground">The page you are looking for does not exist in Phase 1.</p>
    <Button asChild>
      <Link to="/">Go home</Link>
    </Button>
  </section>
);
