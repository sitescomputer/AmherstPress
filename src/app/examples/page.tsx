import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { examples } from "@/lib/content";
import { imageAssets, imageCredits } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Examples",
  description:
    "View sample Amherst Press project types for old photo restoration, portrait cleanup, document transcription, and archival repair."
};

export default function ExamplesPage() {
  return (
    <>
      <PageHero
        eyebrow="Examples"
        title="Sample project types for restoration and document conversion."
        text="These examples show the kinds of materials Amherst Press can review. Client-submitted work is not used publicly without explicit permission."
      />
      <section className="bg-white py-20">
        <Container className="grid gap-6 md:grid-cols-3">
          {examples.map((example) => (
            <article
              key={example.title}
              className="overflow-hidden rounded-[2rem] border border-ink/10 bg-paper shadow-sm"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={imageAssets[example.image]}
                  alt={`${example.title} sample`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
                  {example.type}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">
                  {example.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink/68">
                  {example.text}
                </p>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-paper py-16">
        <Container>
          <h2 className="font-serif text-3xl font-semibold text-ink">
            Image source notes
          </h2>
          <ul className="mt-5 grid gap-3 text-sm text-ink/68">
            {imageCredits.map((credit) => (
              <li key={credit.href}>
                <a className="content-link" href={credit.href}>
                  {credit.title}
                </a>
                : {credit.note}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink href="/submit">Submit Your Own Project</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

