import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Amherst Press file types, photo restoration, document transcription, pricing, timing, and privacy."
};

export default function FAQPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer
            }
          }))
        }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Questions before you submit a project?"
        text="Here are the details most visitors need before uploading family photos, old documents, or archival materials."
      />
      <section className="bg-white py-20">
        <Container className="grid gap-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-3xl border border-ink/10 bg-paper p-5"
            >
              <summary className="cursor-pointer list-none text-lg font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-brass [&::-webkit-details-marker]:hidden">
                {faq.question}
              </summary>
              <p className="mt-3 max-w-3xl leading-7 text-ink/68">{faq.answer}</p>
            </details>
          ))}
          <div className="mt-8">
            <ButtonLink href="/submit">Submit a Project</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

