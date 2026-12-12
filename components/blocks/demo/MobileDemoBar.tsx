'use client';

import { useEffect, useState } from 'react';

/** On phones, once the form has scrolled away, one button brings it back. */
export function MobileDemoBar({ target }: { target: string }) {
  const [away, setAway] = useState(false);

  useEffect(() => {
    const form = document.getElementById(target);
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => {
      setAway(!entry!.isIntersecting && entry!.boundingClientRect.top < 0);
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, [target]);

  if (!away) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 p-3 backdrop-blur lg:hidden">
      <a
        href={`#${target}`}
        className="flex min-h-12 items-center justify-center rounded-xl bg-brand-600 font-bold text-white"
      >
        Book a demo
      </a>
    </div>
  );
}
