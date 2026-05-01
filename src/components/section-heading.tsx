type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  invert?: boolean;
};

export function SectionHeading({ eyebrow, title, text, invert }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p
          className={
            invert
              ? "mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-parchment"
              : "mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-moss"
          }
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={
          invert
            ? "font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl"
            : "font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl"
        }
      >
        {title}
      </h2>
      {text ? (
        <p
          className={
            invert
              ? "mt-4 text-base leading-7 text-white/72"
              : "mt-4 text-base leading-7 text-ink/70"
          }
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}
