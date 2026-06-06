import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-section-gap text-center">
      <p className="font-display-xl text-7xl font-extrabold text-secondary">404</p>
      <h1 className="mt-4 font-headline-lg text-2xl font-bold text-on-surface md:text-headline-lg">
        This role has been filled.
      </h1>
      <p className="mt-3 max-w-md text-on-surface-variant">
        The page you&apos;re looking for can&apos;t be found. Explore our open executive opportunities instead.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button href="/">Back to Home</Button>
        <Button href="/jobs" variant="outline">View Opportunities</Button>
      </div>
      <Link href="/contact" className="mt-6 font-bold text-secondary hover:underline">
        Contact our team
      </Link>
    </Container>
  );
}
