import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-[100dvh] bg-background">
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-md items-center px-5 py-8">
        <div className="w-full rounded-2xl border border-border bg-card p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Error</p>
          <h1 className="mt-2 text-4xl font-bold text-foreground">404</h1>
          <p className="mt-2 text-sm text-muted-foreground">The page you requested does not exist.</p>
          <Link to="/" className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
