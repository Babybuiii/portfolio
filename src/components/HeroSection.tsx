'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { WORKSHOP_OWNER } from '@/data/workshopData';
import { KineticGridArtifact } from './KineticGridArtifact';
import { useWorkshop } from './WorkshopProvider';

const HEADLINE_LINES = ['I MAKE THE INTERNET', 'A LITTLE MORE', 'INTERESTING.'];

export function HeroSection() {
  const { reduceMotion, navigateWithCurtain } = useWorkshop();
  const rootRef = useRef<HTMLElement>(null);
  const sealRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-line]', {
        y: 26,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
      });
      gsap.from('[data-hero-meta]', {
        y: 14,
        duration: 0.55,
        delay: 0.18,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform',
      });
      if (sealRef.current) {
        gsap.to(sealRef.current, {
          rotation: 240,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
          },
        });
      }
    }, rootRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      id="hero"
      ref={rootRef}
      tabIndex={-1}
      className="border-b border-[var(--rule)] pt-5 pb-0 sm:pt-8 lg:pt-10"
    >
      <div className="workshop-container">
        {/* Top Metadata Strip */}
        <div
          data-hero-meta
          className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 font-mono text-xs font-medium tracking-wider text-[var(--muted-ink)] uppercase"
        >
          <span className="flex items-center gap-2 text-[var(--ink)]">
            <span className="font-bold text-[var(--signal-ink)] tabular">ISSUE 14</span>
            <span>//</span>
            <span>{WORKSHOP_OWNER.brand}</span>
          </span>
          <span className="hidden sm:inline">AN INDEPENDENT DEVELOPER&apos;S PORTFOLIO / 2026</span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 font-bold text-[var(--ink)] no-underline hover:text-[var(--signal-ink)]"
          >
            <span>{WORKSHOP_OWNER.location}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        {/* Main 12-Column Asymmetric Hero Grid */}
        <div className="grid grid-cols-1 items-start gap-8 pb-8 lg:grid-cols-12 lg:gap-10 lg:pb-12">
          <div className="min-w-0 lg:col-span-8">
            <p
              data-hero-meta
              className="mb-3 text-lg text-[var(--signal-ink)] italic sm:text-xl"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {WORKSHOP_OWNER.tagline}
            </p>

            <h1
              id="page-heading"
              tabIndex={-1}
              className="font-bold tracking-[-0.035em] text-[var(--ink)] uppercase"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-hero)',
                lineHeight: 0.94,
              }}
            >
              {HEADLINE_LINES.map((line) => (
                <span key={line} className="block overflow-hidden">
                  <span data-hero-line className="block">
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              data-hero-meta
              className="mt-4 max-w-xl text-[var(--muted-ink)]"
              style={{ fontSize: 'var(--text-body)', lineHeight: 1.6 }}
            >
              Full-stack developer building thoughtful digital products, relational PostgreSQL/MERN
              architectures, and kinetic web systems from Chittagong, Bangladesh.
            </p>

            <div data-hero-meta className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                id="hero-primary-cta"
                href="#work"
                className="group btn-workshop btn-workshop-primary"
              >
                <span>View Selected Work</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <Link
                href="/resume"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithCurtain('/resume', 'CV', 'CURRICULUM VITAE', 'PRINTABLE DOSSIER');
                }}
                className="group btn-workshop btn-workshop-outline"
              >
                <span>Download Resume</span>
                <ArrowDown
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </Link>

              <svg
                ref={sealRef}
                viewBox="0 0 64 64"
                className="hidden h-11 w-11 shrink-0 text-[var(--ink)] transition-transform duration-500 hover:rotate-90 sm:block"
                aria-hidden="true"
              >
                <circle
                  cx="32"
                  cy="32"
                  r="27"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <circle cx="32" cy="32" r="4" fill="#F04432" />
                <path d="M32 2V12M32 52V62M2 32H12M52 32H62" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4" data-hero-meta>
            <KineticGridArtifact />
          </div>
        </div>

        {/* Bottom Architectural Fact Strip */}
        <div
          data-hero-meta
          className="grid grid-cols-1 border-t border-[var(--rule)] font-mono text-xs md:grid-cols-3"
        >
          <div className="border-b border-[var(--rule)] py-4 md:border-r md:border-b-0 md:pr-4">
            <span className="block text-[var(--muted-ink)] uppercase">LOCATION</span>
            <strong className="mt-0.5 block font-bold text-[var(--ink)] uppercase">
              Based in {WORKSHOP_OWNER.country} ({WORKSHOP_OWNER.location})
            </strong>
          </div>

          <div className="border-b border-[var(--rule)] py-4 md:border-r md:border-b-0 md:px-6">
            <span className="block text-[var(--muted-ink)] uppercase">CURRENTLY BUILDING</span>
            <strong className="mt-0.5 block font-bold text-[var(--ink)] uppercase">
              {WORKSHOP_OWNER.currentlyBuilding}
            </strong>
          </div>

          <div className="flex items-center justify-between py-4 md:pl-6">
            <div>
              <span className="block text-[var(--muted-ink)] uppercase">DISCIPLINES</span>
              <strong className="mt-0.5 block font-bold text-[var(--ink)] uppercase">
                Development · Systems · Motion
              </strong>
            </div>
            <a
              href="#work"
              className="inline-flex items-center gap-1 font-bold text-[var(--signal-ink)] no-underline uppercase hover:underline"
            >
              <span>Scroll</span>
              <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
