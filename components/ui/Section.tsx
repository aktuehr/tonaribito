import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export const container = "mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative scroll-mt-24 py-20 sm:py-28 lg:py-36 ${className}`}
    >
      <div className={container}>{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  id: string;
  en: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
};

export function SectionHeading({ id, en, title, lead, className = "" }: SectionHeadingProps) {
  return (
    <Reveal className={`measure-wide ${className}`}>
      <p className="flex items-center gap-3 font-en text-[0.7rem] font-medium tracking-[0.22em] text-brand-700 uppercase">
        <span
          aria-hidden="true"
          className="inline-block size-2.5 rounded-full border border-brand-400/70 bg-brand-100"
        />
        {en}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-5 text-[1.75rem] leading-[1.5] font-bold text-ink sm:text-4xl sm:leading-[1.45] lg:text-[2.6rem]"
      >
        {title}
      </h2>
      {lead ? (
        <div className="mt-6 text-[1.02rem] text-ink-soft sm:text-[1.06rem]">{lead}</div>
      ) : null}
    </Reveal>
  );
}
