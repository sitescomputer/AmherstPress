import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { SubmitProjectForm } from "@/components/submit-project-form";

export const metadata: Metadata = {
  title: "Submit a Project",
  description:
    "Upload old photos, documents, PDFs, scans, or ZIP files and send Amherst Press a restoration or document conversion request."
};

export default function SubmitPage() {
  return (
    <>
      <PageHero
        eyebrow="Submit a Project"
        title="Upload your files and describe what you need preserved."
        text="Amherst Press will review your materials personally and reply by email with next steps, questions, timing, and pricing when applicable."
      />
      <section className="bg-paper pb-20">
        <Container className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="rounded-[2rem] border border-ink/10 bg-white p-6 shadow-sm lg:sticky lg:top-28 lg:self-start">
            <ShieldCheck aria-hidden="true" className="h-8 w-8 text-moss" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
              Privacy and care
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink/68">
              Your files are reviewed only for the purpose of responding to your
              project request. Amherst Press treats submitted family photos,
              documents, and archival materials with care and discretion.
            </p>
            <div className="mt-6 rounded-2xl bg-paper p-4 text-sm leading-6 text-ink/70">
              Large files are uploaded to storage first. The owner email receives
              file links instead of bulky attachments.
            </div>
          </aside>
          <SubmitProjectForm />
        </Container>
      </section>
    </>
  );
}

