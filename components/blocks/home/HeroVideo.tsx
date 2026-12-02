'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import { useMediaQuery } from '@/lib/hooks/use-media-query';

/**
 * Full-bleed background video.
 * - The poster is a real <Image priority>, so the hero paints instantly (good LCP) with no video bytes.
 * - The video loads only after mount, picks the mobile or desktop file by viewport,
 *   and never plays for visitors who prefer reduced motion.
 * - A visible pause button satisfies WCAG 2.2.2 (auto-playing motion longer than 5 s).
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  // null until the browser has answered, so no video bytes are requested on the server or too early.
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const mobile = useMediaQuery('(max-width: 767px)');
  const src =
    reduced === false && mobile !== null
      ? mobile
        ? '/video/hero-mobile.mp4'
        : '/video/hero-home.mp4'
      : undefined;

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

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
          ref={ref}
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
      {src && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          className="absolute right-4 top-4 z-20 grid size-10 sm:bottom-5 sm:right-8 sm:top-auto place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25 sm:right-8"
        >
          {playing ? (
            <Pause aria-hidden className="size-4" />
          ) : (
            <Play aria-hidden className="size-4" />
          )}
        </button>
      )}
    </div>
  );
}
