'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useMediaQuery } from '@/lib/hooks/use-media-query';

/**
 * Full-bleed background video.
 * - The poster is a real <Image priority>, so the hero paints instantly (good LCP) with no video bytes.
 * - The video loads only after mount, picks the mobile or desktop file by viewport,
 *   and never plays for visitors who prefer reduced motion.
 */
export function HeroVideo() {
  const [ready, setReady] = useState(false);
  // null until the browser has answered, so no video bytes are requested on the server or too early.
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const mobile = useMediaQuery('(max-width: 767px)');
  const src =
    reduced === false && mobile !== null
      ? mobile
        ? '/video/hero-mobile.mp4'
        : '/video/hero-home.mp4'
      : undefined;

  return (
    <div aria-hidden={!src} className="absolute inset-0">
      <Image
        src="/video/hero-home-poster.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hidden object-cover md:block"
      />
      <Image
        src="/video/hero-mobile-poster.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover md:hidden"
      />
      {src && (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
          onCanPlay={() => setReady(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}
