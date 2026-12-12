import Image from 'next/image';

const ART = {
  wave: {
    src: '/images/art/wave.webp',
    // Darkest where the words sit, so white text keeps its contrast over the bright crests.
    shade: 'bg-gradient-to-r from-[#082c85]/90 via-[#0b3fb8]/75 to-[#0b3fb8]/20',
  },
  network: {
    src: '/images/art/city-network.webp',
    shade: 'bg-gradient-to-b from-ink-950/90 via-[#0b2a6b]/85 to-[#0b3fb8]/75',
  },
};

/**
 * Decorative background picture for a dark blue panel. The parent needs `relative isolate
 * overflow-hidden` and keeps its own background colour for the moment before the picture loads.
 */
export function PanelArt({ art = 'wave' }: { art?: keyof typeof ART }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image src={ART[art].src} alt="" fill sizes="100vw" className="object-cover" />
      <div className={`absolute inset-0 ${ART[art].shade}`} />
    </div>
  );
}
