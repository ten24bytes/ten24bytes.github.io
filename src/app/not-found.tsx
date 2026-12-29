import { buttonVariants } from "@/components/ui/button";
import { Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl tracking-tight font-semibold">Page not found</h1>
      <p className="text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link href="/" className={buttonVariants({ variant: "outline" })}>
        <Home aria-hidden="true" className="size-4" />
        Go to home
      </Link>
    </main>
  );
}
