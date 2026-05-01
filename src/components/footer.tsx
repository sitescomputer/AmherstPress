import Link from "next/link";
import { Mail } from "lucide-react";
import { routes, siteConfig, submitRoute } from "@/lib/constants";
import { Container } from "@/components/container";

const legalRoutes = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" }
];

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="font-serif text-2xl font-semibold">
            Amherst Press
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/72">
            Human-led restoration and document conversion for family archives,
            historical papers, and meaningful photographs.
          </p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-parchment hover:text-white"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            {siteConfig.contactEmail}
          </a>
        </div>

        <nav aria-label="Footer navigation" className="grid gap-3 text-sm">
          <p className="font-semibold text-parchment">Explore</p>
          {[...routes, submitRoute].map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="text-white/72 hover:text-white"
            >
              {route.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Legal navigation" className="grid content-start gap-3 text-sm">
          <p className="font-semibold text-parchment">Details</p>
          {legalRoutes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="text-white/72 hover:text-white"
            >
              {route.label}
            </Link>
          ))}
          <p className="pt-4 text-white/56">
            &copy; {new Date().getFullYear()} Amherst Press. All rights reserved.
          </p>
        </nav>
      </Container>
    </footer>
  );
}

