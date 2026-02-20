import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 pt-24">
      <div className="text-center">
        <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">404 Error</p>
        <h1 className="font-serif text-8xl font-bold text-navy mb-4">404</h1>
        <p className="font-display italic text-2xl text-foreground/60 mb-8">Page Not Found</p>
        <p className="text-foreground/50 mb-8 max-w-md mx-auto text-sm">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-gold">
          Return to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
