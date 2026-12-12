interface Props {
  id?: string;
  as?: 'h1' | 'h2';
  eyebrow?: string;
  title: string;
  /** Closing words of the title, set in the brand gradient on their own line from tablet up. */
  highlight?: string;
  intro?: React.ReactNode;
  /** Buttons or facts shown with the intro. */
  children?: React.ReactNode;
  /** split: intro in a second column. stack: intro below. center: everything centred. */
  align?: 'split' | 'stack' | 'center';
  size?: 'md' | 'lg';
  tone?: 'light' | 'dark';
}

const SIZES = {
  md: 'text-3xl leading-[1.12] sm:text-[2.6rem]',
  lg: 'text-3xl leading-[1.1] sm:text-5xl lg:text-[3.25rem]',
};

/** The one section title block used across the site, so every heading lines up the same way. */
export function SectionHeading({
  id,
  as: Tag = 'h2',
  eyebrow,
  title,
  highlight,
  intro,
  children,
  align = 'split',
  size = 'lg',
  tone = 'light',
}: Props) {
  const dark = tone === 'dark';
  const center = align === 'center';
  const split = align === 'split' && Boolean(intro || children);
  const rule = `h-1 w-10 rounded-full bg-gradient-to-r ${dark ? 'from-white to-[#8fbcff]' : 'from-brand-600 to-[#6aa8ff]'}`;

  const head = (
    <div>
      {eyebrow && (
        <p
          className={`mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] ${center ? 'justify-center' : ''} ${dark ? 'text-white' : 'text-brand-600'}`}
        >
          <span aria-hidden className={rule} />
          {eyebrow}
          {center && <span aria-hidden className={`${rule} rotate-180`} />}
        </p>
      )}
      <Tag
        id={id}
        className={`text-balance font-extrabold tracking-tight ${SIZES[size]} ${dark ? '!text-white' : 'text-ink-950'}`}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span
              className={`bg-gradient-to-r bg-clip-text pb-1 text-transparent sm:block ${
                dark
                  ? 'from-white via-[#cfe2ff] to-[#8fbcff]'
                  : 'from-brand-700 via-brand-600 to-[#3f8cff]'
              }`}
            >
              {highlight}
            </span>
          </>
        )}
      </Tag>
    </div>
  );

  const body = (intro || children) && (
    <>
      {intro && (
        <p
          className={`text-lg leading-relaxed ${dark ? 'text-white/85' : 'text-ink-700'} ${center ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}
        >
          {intro}
        </p>
      )}
      {children && <div className={intro ? 'mt-5' : ''}>{children}</div>}
    </>
  );

  if (split) {
    return (
      <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        {head}
        <div
          className={`lg:border-l-2 lg:pb-1 lg:pl-8 ${dark ? 'lg:border-white/30' : 'lg:border-brand-600/20'}`}
        >
          {body}
        </div>
      </div>
    );
  }

  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {head}
      {body && <div className="mt-5">{body}</div>}
    </div>
  );
}

/** Soft blue wash behind a section's heading. The section needs `relative isolate`. */
export function SectionWash() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] max-h-full bg-[radial-gradient(60%_70%_at_85%_0%,rgb(63_140_255/0.22),transparent_70%),linear-gradient(180deg,rgb(220_232_255/0.75),transparent)]"
    />
  );
}
