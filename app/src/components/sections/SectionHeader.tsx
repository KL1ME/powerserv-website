import type { ReactNode } from 'react';

type SectionHeaderProps = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  aside?: ReactNode;
  /** Heading level; use h1 when the header opens a page. */
  level?: 'h1' | 'h2';
};

/** Small muted label, a large light title and an optional intro. */
export default function SectionHeader({ label, title, intro, id, aside, level = 'h2' }: SectionHeaderProps) {
  const Heading = level;
  return (
    <header className="reveal mb-14 md:mb-20">
      <p className="text-label text-[var(--ink-3)] mb-6">{label}</p>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 lg:gap-12 items-end">
        <div className="max-w-3xl">
          <Heading id={id} className="text-h1 text-[var(--ink)] mb-6">{title}</Heading>
          {intro && <p className="text-[17px] font-light text-[var(--ink-2)] max-w-2xl">{intro}</p>}
        </div>
        {aside}
      </div>
    </header>
  );
}
