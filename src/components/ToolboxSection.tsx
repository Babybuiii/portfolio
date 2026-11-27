'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TOOLBOX_COLUMNS } from '@/data/workshopData';
import { ColumnHeaderIcon, TechIcon } from './TechIcon';
import { useWorkshop } from './WorkshopProvider';

gsap.registerPlugin(ScrollTrigger);

export function ToolboxSection() {
  const { reduceMotion } = useWorkshop();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-toolbox-col]', {
        y: 22,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      id="toolbox"
      ref={sectionRef}
      tabIndex={-1}
      className="border-b border-[var(--rule)] py-20 sm:py-28 lg:py-36"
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
            <span className="mr-3 text-[var(--signal-ink)] tabular">05 /</span>
            PRODUCTION STACK.
          </h2>

          <p className="max-w-md text-base text-[var(--muted-ink)]">
            Zero arbitrary skill bars or fake percentages—only verified tools actively shipped in
            repositories and client systems.
          </p>
        </header>

        <div className="grid grid-cols-1 border-t border-l border-[var(--rule)] md:grid-cols-3">
          {TOOLBOX_COLUMNS.map((column) => (
            <div
              key={column.category}
              data-toolbox-col
              className="border-r border-b border-[var(--rule)] bg-[var(--paper-raised)] p-6 sm:p-8"
            >
              <div className="mb-6 border-b border-[var(--rule)] pb-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold text-[var(--ink)] uppercase">
                    {column.category}
                  </h3>
                  <span className="grid h-8 w-8 shrink-0 place-items-center border border-[var(--ink)] bg-[var(--paper)] text-[var(--signal-ink)]">
                    <ColumnHeaderIcon category={column.category} />
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--muted-ink)]">{column.note}</p>
              </div>

              <ul className="space-y-4">
                {column.technologies.map((tech) => (
                  <li
                    key={tech.name}
                    className="group flex items-start gap-3 border-b border-dashed border-[var(--rule)] pb-2.5 transition-colors last:border-b-0 last:pb-0 hover:border-[var(--signal-ink)]"
                  >
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--signal-ink)] group-hover:bg-[var(--signal-ink)] group-hover:text-[var(--paper)]">
                      <TechIcon name={tech.name} />
                    </span>
                    <div className="min-w-0 transition-transform duration-200 group-hover:translate-x-1">
                      <strong className="block font-mono text-sm font-bold text-[var(--ink)]">
                        {tech.name}
                      </strong>
                      <span className="block text-xs text-[var(--muted-ink)]">{tech.scope}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
