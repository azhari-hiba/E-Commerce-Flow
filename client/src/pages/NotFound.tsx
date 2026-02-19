import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center text-primary">
          <AlertTriangle className="h-10 w-10" />
        </div>
        <h1 className="text-4xl font-heading font-bold text-foreground">404 Page Not Found</h1>
        <p className="text-muted-foreground mb-4">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/">
          <Button variant="default" size="lg" className="rounded-full px-8">
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
