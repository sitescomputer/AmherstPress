import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { HeroVisual } from "@/components/hero-visual";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import {
  coreServices,
  processSteps,
  trustSignals,
  useCases
} from "@/lib/content";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Old Photo Restoration & Document to Text Services",
  description:
    "Amherst Press restores old photos, colorizes black-and-white images, and converts historical documents, letters, scans, and PDFs into clean digital text."
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Amherst Press",
          url: siteConfig.url,
          email: siteConfig.contactEmail,
          description: siteConfig.description,
          areaServed: "United States",
          makesOffer: coreServices.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary
            }
          }))
        }}
      />

      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.94fr_1.06fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-moss/20 bg-white px-4 py-2 text-sm font-semibold text-moss">
              Human-led archival repair and conversion
            </p>
            <h1 className="font-serif text-5xl font-semibold leading-[1.04] text-ink sm:text-6xl">
              Restore old photos. Convert old documents into clear digital text.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72">
              Amherst Press helps preserve family archives, historical documents,
              and aging photographs through careful document transcription, OCR
              cleanup, photo restoration, rebuilding, and colorization.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/submit">Submit a Project</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                View Services
              </ButtonLink>
            </div>
          </div>
          <HeroVisual />
        </Container>
      </section>

      <section className="bg-white py-14">
        <Container className="grid gap-4 md:grid-cols-3">
          {trustSignals.map((signal) => (
            <article
              key={signal.title}
              className="rounded-3xl border border-ink/10 bg-paper p-6"
            >
              <signal.icon aria-hidden="true" className="h-6 w-6 text-moss" />
              <h2 className="mt-4 text-lg font-semibold text-ink">{signal.title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/66">{signal.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Two careful ways to preserve what matters."
            text="Choose the path that best matches your material, or submit the project and Amherst Press will help sort out the next step."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {coreServices.map((service) => (
              <article
                key={service.title}
                className="rounded-[2rem] border border-ink/10 bg-white p-7 shadow-sm"
              >
                <service.icon aria-hidden="true" className="h-8 w-8 text-moss" />
                <h3 className="mt-5 font-serif text-3xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 leading-7 text-ink/68">{service.summary}</p>
                <ul className="mt-5 grid gap-3">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink/74">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 text-moss" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-moss hover:text-ink"
                >
                  Learn more <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="A simple submission process with a personal reply."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-3xl border border-ink/10 bg-paper p-6"
              >
                <div className="flex items-center justify-between">
                  <step.icon aria-hidden="true" className="h-7 w-7 text-moss" />
                  <span className="font-serif text-3xl text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/66">{step.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Common projects"
            title="Built for family archives, local history, and personal collections."
            text="From one cherished portrait to a batch of scanned records, the submission form is designed to collect the right details."
            invert
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {useCases.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 p-4 text-sm text-white/84"
              >
                <Check aria-hidden="true" className="h-4 w-4 text-parchment" />
                {item}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container className="text-center">
          <h2 className="font-serif text-4xl font-semibold text-ink">
            Ready to preserve something important?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-ink/68">
            Upload your files and describe the project. Amherst Press will review
            your submission and reply by email.
          </p>
          <div className="mt-8">
            <ButtonLink href="/submit">Submit Your Project</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
