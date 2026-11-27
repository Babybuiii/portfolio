'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useWorkshop } from './WorkshopProvider';

gsap.registerPlugin(ScrollTrigger);

export function ScrollTickerBand() {
  const { reduceMotion } = useWorkshop();
  const trackRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion || !trackRef.current || !bandRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { xPercent: 0 },
        {
          xPercent: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: bandRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.45,
          },
        }
      );
    }, bandRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div
      ref={bandRef}
      aria-hidden="true"
      className="overflow-hidden border-b border-[var(--rule)] bg-[var(--ink)] py-3.5 text-[var(--paper)]"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 font-mono text-xs font-medium tracking-[0.14em] whitespace-nowrap uppercase"
      >
        {Array.from({ length: 4 }).map((_, idx) => (
          <span key={idx} className="flex items-center gap-8">
            <span className="text-[var(--signal-on-dark)]">●</span>
            <span>001 KNAF // POSTGRESQL ACID ERP</span>
            <span className="text-[var(--signal-on-dark)]">●</span>
            <span>002 UHC // LEAFLET FIELD REGISTRY</span>
            <span className="text-[var(--signal-on-dark)]">●</span>
            <span>003 CUET-E-BAZAR // NEXT 16 COMMERCE</span>
            <span className="text-[var(--signal-on-dark)]">●</span>
            <span>004 UNIEATS HUB // MERN ORDER ENGINE</span>
          </span>
        ))}
      </div>
    </div>
  );
}
