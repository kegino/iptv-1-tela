import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={
            center
              ? "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#3D6B59]"
              : "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#3D6B59]"
          }
        >
          <span className="h-0.5 w-5 rounded-full bg-[#C25934]" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1B2620] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#5A655E] sm:text-lg">{description}</p>
      )}
    </div>
  );
}
