import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { acceptedFileTypes, siteConfig } from "@/lib/constants";
import { detailedServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services | Photo Restoration, Colorization & Document Transcription",
  description:
    "Explore Amherst Press services for old photo restoration, black-and-white photo colorization, OCR cleanup, handwritten transcription, and searchable PDF creation."
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          provider: {
            "@type": "LocalBusiness",
            name: "Amherst Press",
            url: siteConfig.url
          },
          serviceType: "Photo restoration and document transcription",
          areaServed: "United States"
        }}
      />
      <PageHero
        eyebrow="Services"
        title="Careful restoration and document conversion for meaningful materials."
        text="Whether you have a box of family letters, a damaged portrait, faded records, or scanned historical documents, Amherst Press helps make them clearer, more readable, and easier to preserve."
      />

      <section className="bg-white py-20">
        <Container className="grid gap-8">
          {detailedServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-28 rounded-[2rem] border border-ink/10 bg-paper p-7 md:p-9"
            >
              <service.icon aria-hidden="true" className="h-9 w-9 text-moss" />
              <h2 className="mt-5 font-serif text-3xl font-semibold text-ink">
                {service.title}
              </h2>
              <p className="mt-4 max-w-3xl leading-7 text-ink/70">
                {service.intro}
              </p>
              <div className="mt-7 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
                <ul className="grid gap-3">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-ink/76">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 text-moss"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="rounded-3xl bg-white p-5 text-sm leading-6 text-ink/68">
                  <p className="font-semibold text-ink">Quality guideline</p>
                  <p className="mt-2">{service.guidelines}</p>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Files and pricing"
            title="Submit the best files you have. Pricing follows review."
            text="Every project is reviewed individually. After you submit files and describe the work, Amherst Press replies with availability, questions, and an estimated price when applicable."
          />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-ink/10 bg-white p-6">
              <h3 className="text-lg font-semibold text-ink">Accepted file types</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {acceptedFileTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full bg-paper px-3 py-1.5 text-sm font-semibold text-ink/74"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-ink/10 bg-white p-6">
              <h3 className="text-lg font-semibold text-ink">Best upload quality</h3>
              <p className="mt-3 text-sm leading-6 text-ink/68">
                Use original scans or high-resolution photos. Avoid screenshots,
                heavy cropping, glare, and shadows when possible.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 text-white">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl font-semibold">
              Ready for Amherst Press to review your files?
            </h2>
            <p className="mt-3 max-w-2xl text-white/72">
              Send the materials, describe the work, and receive a personal reply.
            </p>
          </div>
          <ButtonLink href="/submit" variant="secondary">
            Submit a Project
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}

