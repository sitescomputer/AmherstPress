import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <section className="bg-paper py-24">
      <Container>
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-moss">
            Page not found
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-ink">
            This page is not in the archive.
          </h1>
          <p className="mt-4 text-ink/70">
            Return home or submit a project if you need help with old photos,
            documents, or family materials.
          </p>
          <div className="mt-8">
            <ButtonLink href="/">Return Home</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
