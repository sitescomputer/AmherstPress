import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  text: string;
  className?: string;
};

export function PageHero({ eyebrow, title, text, className }: PageHeroProps) {
  return (
    <section className={cn("bg-paper py-16 sm:py-20", className)}>
      <Container>
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-moss">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/72">{text}</p>
        </div>
      </Container>
    </section>
  );
}

