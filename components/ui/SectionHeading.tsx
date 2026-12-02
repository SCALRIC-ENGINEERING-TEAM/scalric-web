interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  id?: string;
}

/** Section title block. Always an h2: the page's single h1 lives in the hero. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'light',
  id,
}: Props) {
  const dark = tone === 'dark';
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-bold uppercase tracking-[0.14em] ${dark ? 'text-brand-100' : 'text-brand-600'}`}
        >
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`text-3xl sm:text-4xl ${dark ? '!text-white' : ''}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-white/80' : 'text-ink-500'}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
