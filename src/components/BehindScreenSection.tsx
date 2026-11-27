'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { WORKSHOP_OWNER } from '@/data/workshopData';
import { useWorkshop } from './WorkshopProvider';

gsap.registerPlugin(ScrollTrigger);

export function BehindScreenSection() {
  const { reduceMotion, navigateWithCurtain } = useWorkshop();
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !portraitRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        portraitRef.current,
        { y: 20 },
        {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      if (stampRef.current) {
        gsap.fromTo(
          stampRef.current,
          { rotation: -8 },
          {
            rotation: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      tabIndex={-1}
      className="border-b border-[var(--rule)] py-20 sm:py-28 lg:py-36"
    >
      <div className="workshop-container">
        <header className="mb-12 border-b border-[var(--rule)] pb-8">
          <h2
            className="max-w-4xl font-bold tracking-tight uppercase"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-section)',
              lineHeight: 0.96,
            }}
          >
            <span className="mr-3 text-[var(--signal-ink)] tabular">03 /</span>
            NOT JUST A PERSON WHO WRITES CODE.
          </h2>
        </header>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Natural Full-Color Portrait Specimen Column with Scroll Parallax */}
          <div className="relative min-w-0 lg:col-span-5" ref={portraitRef}>
            <figure className="portrait-frame relative border border-[var(--rule-strong)] bg-[var(--paper-raised)]">
              <div className="flex items-center justify-between border-b border-[var(--rule)] px-3.5 py-2 font-mono text-xs text-[var(--muted-ink)]">
                <span className="font-bold text-[var(--ink)]">FIG.02 // SADMAN SHARIARE</span>
                <span className="tabular font-bold text-[var(--signal-ink)]">CUET CSE &rsquo;22</span>
              </div>
              <div className="relative overflow-hidden border-b border-[var(--rule)] bg-[var(--concrete)]">
                <img
                  src={WORKSHOP_OWNER.portraitSrc}
                  alt="Sadman Shariare outdoors wearing a black suit, white shirt, and crimson tie"
                  width={720}
                  height={820}
                  className="workshop-portrait aspect-[4/4.3] w-full object-cover object-[center_20%]"
                />
                <span
                  ref={stampRef}
                  className="pointer-events-none absolute right-3 bottom-3 border border-[var(--paper)] bg-[var(--ink)] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[var(--paper)] uppercase shadow-md"
                >
                  CUET CSE &rsquo;22
                </span>
              </div>
              <figcaption className="flex items-center justify-between px-3.5 py-2.5 font-mono text-xs text-[var(--muted-ink)]">
                <span>CHITTAGONG, BANGLADESH</span>
                <span className="font-bold text-[var(--signal-ink)]">SUBJECT RECORD</span>
              </figcaption>
            </figure>
          </div>

          {/* Editorial Prose + Qualifications Column */}
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <div className="space-y-5 text-[var(--ink)]" style={{ fontSize: 'var(--text-body)', lineHeight: 1.7 }}>
              {WORKSHOP_OWNER.aboutNarrative.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Academic Foundation Ledger */}
            <div className="border border-[var(--rule-strong)] bg-[var(--paper-raised)] p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-3 font-mono text-xs">
                <span className="font-bold text-[var(--signal-ink)] uppercase">
                  ACADEMIC FOUNDATION
                </span>
                <span className="tabular font-bold text-[var(--ink)]">
                  {WORKSHOP_OWNER.education.expectedGrad}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[var(--ink)]">
                {WORKSHOP_OWNER.education.degree}
              </h3>
              <p className="mt-1 font-mono text-sm text-[var(--muted-ink)]">
                {WORKSHOP_OWNER.education.institution}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[var(--ink)]">
                {WORKSHOP_OWNER.education.focus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-[var(--signal-ink)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/resume"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithCurtain('/resume', 'CV', 'CURRICULUM VITAE', 'PRINTABLE DOSSIER');
                }}
                className="btn-workshop btn-workshop-primary"
              >
                <span>Open Full Resume</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>

              <a href="#contact" className="btn-workshop btn-workshop-outline">
                <span>Discuss a System</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
