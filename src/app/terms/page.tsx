import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review Amherst Press service terms for project submissions, uploaded files, client responsibilities, estimates, and service limitations."
};

const terms = [
  {
    title: "Project review",
    text: "Submitting a project request does not create an obligation for Amherst Press to accept the work. Amherst Press may ask follow-up questions, decline a project, or provide an estimate before work begins."
  },
  {
    title: "Client responsibilities",
    text: "You are responsible for confirming that you have the right to submit files for restoration, transcription, conversion, or related services."
  },
  {
    title: "Estimates and timing",
    text: "Pricing and timelines vary by project condition, complexity, file quality, and requested output. Any estimate should be confirmed by email before work begins."
  },
  {
    title: "Service limitations",
    text: "Restoration, reconstruction, OCR cleanup, and transcription quality depends on the source material. Amherst Press cannot guarantee perfect recovery of missing details, illegible handwriting, or heavily damaged areas."
  },
  {
    title: "Files and privacy",
    text: "Uploaded files are reviewed for the purpose of responding to and fulfilling the project request. Client-submitted work is not used publicly without explicit permission."
  },
  {
    title: "No automated processing promise",
    text: "The MVP submission flow is built for manual review and fulfillment. It does not include automated quotes, automated OCR delivery, customer accounts, or a client dashboard."
  }
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms of Service"
        title="Clear expectations for project requests and manual review."
        text="These terms describe how Amherst Press handles submissions, estimates, limitations, and client responsibilities."
      />
      <section className="bg-white py-20">
        <Container className="grid gap-6">
          {terms.map((term) => (
            <article
              key={term.title}
              className="rounded-3xl border border-ink/10 bg-paper p-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                {term.title}
              </h2>
              <p className="mt-3 leading-7 text-ink/68">{term.text}</p>
            </article>
          ))}
          <div className="rounded-3xl bg-ink p-6 text-white">
            <h2 className="font-serif text-2xl font-semibold">Questions</h2>
            <p className="mt-3 leading-7 text-white/72">
              For questions about a project or these terms, email{" "}
              <a
                className="font-semibold text-parchment hover:text-white"
                href={`mailto:${siteConfig.contactEmail}`}
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
