import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Amherst Press about old photo restoration, document OCR cleanup, transcription, colorization, and archival repair services."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Reach Amherst Press about a restoration or document project."
        text="The fastest way to start is to submit files through the project form. For general questions, email Amherst Press directly."
      />
      <section className="bg-white py-20">
        <Container className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[2rem] border border-ink/10 bg-paper p-7">
            <Mail aria-hidden="true" className="h-8 w-8 text-moss" />
            <h2 className="mt-4 font-serif text-3xl font-semibold text-ink">
              Email
            </h2>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-4 inline-block text-lg font-semibold text-moss hover:text-ink"
            >
              {siteConfig.contactEmail}
            </a>
            <p className="mt-4 leading-7 text-ink/68">
              Include a brief note about the materials and what you are hoping to
              preserve or convert.
            </p>
          </div>
          <div className="rounded-[2rem] border border-ink/10 bg-ink p-7 text-white">
            <h2 className="font-serif text-3xl font-semibold">
              Have files ready?
            </h2>
            <p className="mt-4 leading-7 text-white/72">
              Use the submission form to upload photos, scans, PDFs, or a ZIP
              file. Amherst Press will review the materials and reply by email.
            </p>
            <div className="mt-7">
              <ButtonLink href="/submit" variant="secondary">
                Submit a Project
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
