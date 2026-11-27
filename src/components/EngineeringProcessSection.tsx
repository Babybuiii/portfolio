'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Compass, Database, Layers, Rocket, type LucideIcon } from 'lucide-react';
import { useWorkshop } from './WorkshopProvider';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  step: string;
  label: string;
  title: string;
  description: string;
  result: string;
  example: {
    code: string;
    name: string;
    slug: string;
  };
  Icon: LucideIcon;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    label: 'PLAN',
    title: 'Understand the goal',
    description:
      'I map out who will use the app, what actions they need, and where problems could happen before writing any code.',
    result: 'Clear roadmap',
    example: { code: '001', name: 'KNAF.', slug: 'knaf' },
    Icon: Compass,
  },
  {
    step: '02',
    label: 'STRUCTURE',
    title: 'Organize the data',
    description:
      'I set up clean database rules so numbers, accounts, orders, and records stay accurate and never get duplicated.',
    result: 'Reliable records',
    example: { code: '004', name: 'UNIEATS HUB.', slug: 'unieats-hub' },
    Icon: Database,
  },
  {
    step: '03',
    label: 'BUILD',
    title: 'Craft fast screens',
    description:
      'I build clean, responsive pages with smooth motion so everything works quickly and feels natural on phone or desktop.',
    result: 'Easy to use',
    example: { code: '002', name: 'UHC.', slug: 'uhc' },
    Icon: Layers,
  },
  {
    step: '04',
    label: 'SHIP',
    title: 'Test & launch live',
    description:
      'I check edge cases, form behavior, and mobile views, then deploy the finished app ready for real daily traffic.',
    result: 'Production ready',
    example: { code: '003', name: 'CUET-E-BAZAR.', slug: 'cuet-e-bazar' },
    Icon: Rocket,
  },
];

export function EngineeringProcessSection() {
  const { reduceMotion, navigateWithCurtain } = useWorkshop();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-process-rail]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-process-card]', {
        y: 22,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      tabIndex={-1}
      className="border-b border-[var(--rule)] bg-[var(--concrete)]/45 py-20 sm:py-28 lg:py-32"
    >
      <div className="workshop-container">
        <header className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--rule)] pb-8 lg:flex-row lg:items-end">
          <h2
            className="font-bold tracking-tight uppercase"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-section)',
              lineHeight: 0.96,
            }}
          >
            <span className="mr-3 text-[var(--signal-ink)] tabular">04 /</span>
            HOW I ENGINEER SYSTEMS.
          </h2>

          <p className="max-w-md text-base text-[var(--muted-ink)]">
            Four simple steps I follow to take an idea from rough notes to a working, reliable
            product.
          </p>
        </header>

        {/* Visual Step Track */}
        <div className="relative mb-6 hidden lg:block" aria-hidden="true">
          <div className="h-[2px] w-full bg-[var(--rule-strong)]" />
          <div
            data-process-rail
            className="absolute top-0 left-0 h-[2px] w-full bg-[var(--signal)]"
          />
          <div className="-mt-[7px] grid grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="flex items-center">
                <span className="h-3 w-3 rounded-full border-2 border-[var(--ink)] bg-[var(--signal)]" />
              </div>
            ))}
          </div>
        </div>

        {/* Clean 4-Step Overview Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map(({ step, label, title, description, result, example, Icon }) => (
            <article
              key={step}
              data-process-card
              className="group flex flex-col justify-between border border-[var(--rule-strong)] bg-[var(--paper-raised)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ink)] sm:p-6"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-[var(--rule)] pb-3.5">
                  <span className="tabular font-mono text-xs font-bold text-[var(--signal-ink)] uppercase">
                    {step} / {label}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center border border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--ink)] transition-colors duration-200 group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--paper)]">
                    <Icon size={15} strokeWidth={1.85} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-snug text-[var(--ink)]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-ink)]">
                  {description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--rule)] pt-3.5 font-mono text-xs">
                <span className="font-bold text-[var(--ink)] uppercase">{result}</span>
                <Link
                  href={`/work/${example.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithCurtain(
                      `/work/${example.slug}`,
                      `BUILD_${example.code}`,
                      example.name,
                      'CASE STUDY SPREAD'
                    );
                  }}
                  aria-label={`See ${label.toLowerCase()} applied in ${example.name}`}
                  className="inline-flex items-center gap-1 font-bold text-[var(--signal-ink)] no-underline uppercase hover:underline"
                >
                  <span>{example.name}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
