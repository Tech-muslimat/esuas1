import Link from "next/link";
import { ShieldAlert, ArrowLeft, Home, BookOpen, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
        <ShieldAlert className="h-7 w-7" />
      </div>
      <h2 className="font-display text-2xl font-bold">Page Not Found</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-md">
        The እሷስ page you requested could not be found. Choose where you would like to go next.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        <Button asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/learning-path">
            <BookOpen className="h-4 w-4" />
            Learning Path
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/help-support">
            <LifeBuoy className="h-4 w-4" />
            Help &amp; Support
          </Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/">
            <Home className="h-4 w-4" />
            Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
