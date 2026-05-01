import Link from "next/link";
import { Menu } from "lucide-react";
import { routes, submitRoute } from "@/lib/constants";
import { Container } from "@/components/container";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <Container className="flex min-h-20 items-center justify-between gap-4">
        <Link href="/" className="font-serif text-2xl font-semibold text-ink">
          Amherst Press
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="text-sm font-medium text-ink/72 hover:text-ink"
            >
              {route.label}
            </Link>
          ))}
          <Link
            href={submitRoute.href}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-moss px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-ink focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-paper"
          >
            {submitRoute.label}
          </Link>
        </nav>

        <details className="group relative md:hidden">
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-ink/15 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brass [&::-webkit-details-marker]:hidden">
            <Menu aria-hidden="true" className="h-5 w-5" />
            <span className="sr-only">Open navigation</span>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 mt-3 grid w-64 gap-2 rounded-2xl border border-ink/10 bg-white p-3 text-sm shadow-soft"
          >
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="rounded-xl px-3 py-2 font-medium text-ink/76 hover:bg-paper hover:text-ink"
              >
                {route.label}
              </Link>
            ))}
            <Link
              href={submitRoute.href}
              className="rounded-xl bg-moss px-3 py-2 font-semibold text-white hover:bg-ink"
            >
              {submitRoute.label}
            </Link>
          </nav>
        </details>
      </Container>
    </header>
  );
}

