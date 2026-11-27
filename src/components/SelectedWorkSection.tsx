'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '@/data/workshopData';
import { ProjectSpecimen } from './ProjectSpecimen';
import { useWorkshop } from './WorkshopProvider';

gsap.registerPlugin(ScrollTrigger);

export function SelectedWorkSection() {
  const { reduceMotion, navigateWithCurtain } = useWorkshop();
  const [hoveredProject, setHoveredProject] = useState<ProjectCaseStudy | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(PROJECTS[0].slug);
  const [suppressFloating, setSuppressFloating] = useState(false);
  const floatingPreviewRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-triggered staggered row cadence
  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-work-row]').forEach((row) => {
        gsap.from(row, {
          y: 28,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-work-rule]').forEach((rule) => {
        gsap.from(rule, {
          scaleX: 0,
          transformOrigin: '0% 50%',
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: rule,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  // Smooth desktop pointer-following floating preview (flips clear of buttons and hides on control hover)
  const handleSectionPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType === 'touch' || !floatingPreviewRef.current) return;
    const overControl = Boolean(
      (e.target as HTMLElement | null)?.closest('a, button, [data-work-actions]')
    );
    setSuppressFloating(overControl);
    if (overControl) return;

    const previewW = 340;
    const preferRight = e.clientX + 36 + previewW < window.innerWidth - 340;
    const x = preferRight
      ? e.clientX + 36
      : Math.max(24, e.clientX - previewW - 36);
    const y = Math.min(window.innerHeight - 280, Math.max(88, e.clientY - 110));

    gsap.to(floatingPreviewRef.current, {
      x,
      y,
      duration: 0.28,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      tabIndex={-1}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={() => {
        setHoveredProject(null);
        setSuppressFloating(false);
      }}
      className="relative border-b border-[var(--rule)] py-20 sm:py-28 lg:py-36"
    >
      <div className="workshop-container">
        {/* Section Editorial Masthead */}
        <header className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--rule)] pb-8 lg:flex-row lg:items-end">
          <h2
            className="font-bold tracking-tight uppercase"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-section)',
              lineHeight: 0.96,
            }}
          >
            <span className="mr-3 text-[var(--signal-ink)] tabular">02 /</span>
            ARCHITECTED SYSTEMS.
          </h2>

          <p className="max-w-md text-base text-[var(--muted-ink)]">
            Four production builds drawn directly from verified repositories. Select any row to
            inspect the full architecture spread.
          </p>
        </header>

        {/* Brutalist Numbered Project Rows */}
        <div>
          {PROJECTS.map((project) => {
            const isExpanded = expandedSlug === project.slug;
            return (
              <article
                key={project.slug}
                data-work-row
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject((prev) => (prev?.slug === project.slug ? null : prev))}
                className="work-row group relative py-8 sm:py-11"
              >
                <div
                  data-work-rule
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-[var(--ink)] opacity-25 transition-opacity duration-300 group-hover:bg-[var(--signal)] group-hover:opacity-100"
                />
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                  {/* Index Number + Year */}
                  <div className="flex items-baseline justify-between font-mono text-xs transition-transform duration-300 group-hover:translate-x-1 lg:col-span-2 lg:block">
                    <span className="tabular text-sm font-bold text-[var(--signal-ink)]">
                      PROJECT / {project.number}
                    </span>
                    <span className="mt-1 block text-[var(--muted-ink)]">{project.year}</span>
                  </div>

                  {/* Magnetic Title + One-Sentence Proof */}
                  <div className="min-w-0 lg:col-span-6">
                    <h3
                      className="font-bold tracking-tight text-[var(--ink)] uppercase transition-transform duration-300 group-hover:translate-x-2"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'var(--text-project)',
                        lineHeight: 1,
                      }}
                    >
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateWithCurtain(
                            `/work/${project.slug}`,
                            `BUILD_${project.number}`,
                            project.name,
                            project.category
                          );
                        }}
                        className="text-inherit no-underline hover:text-[var(--signal-ink)]"
                      >
                        {project.name}
                      </Link>
                    </h3>

                    <p className="mt-2 font-serif text-lg text-[var(--ink)] italic">
                      {project.tagline}
                    </p>
                    <p className="mt-2 max-w-xl text-base text-[var(--muted-ink)]">
                      {project.summary}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                      {project.stack.slice(0, 6).map((tech) => (
                        <li
                          key={tech}
                          className="border border-[var(--rule)] bg-[var(--paper-raised)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions + Inline Preview Toggle */}
                  <div
                    data-work-actions
                    className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:flex-col lg:items-end lg:justify-between"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateWithCurtain(
                            `/work/${project.slug}`,
                            `BUILD_${project.number}`,
                            project.name,
                            project.category
                          );
                        }}
                        className="btn-workshop btn-workshop-primary"
                      >
                        <span>Explore Project</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-workshop btn-workshop-signal"
                        >
                          <span>Live</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex min-h-11 items-center gap-1.5 border border-[var(--rule)] bg-[var(--paper-raised)] px-3 py-2 font-mono text-xs font-medium text-[var(--muted-ink)] uppercase">
                          <Lock size={13} aria-hidden="true" />
                          <span>Private Code</span>
                        </span>
                      )}
                    </div>

                    {/* Touch & Keyboard Expandable Preview */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSlug((prev) => (prev === project.slug ? null : project.slug))
                      }
                      aria-expanded={isExpanded}
                      className="cursor-pointer font-mono text-xs font-bold text-[var(--muted-ink)] underline underline-offset-4 hover:text-[var(--ink)]"
                    >
                      {isExpanded ? 'Hide Blueprint −' : 'Inspect Blueprint +'}
                    </button>
                  </div>
                </div>

                {/* Expandable Architectural Specimen Panel (ideal on mobile/touch & deep inspection) */}
                {isExpanded && (
                  <div className="mt-6 lg:ml-[16.666667%]">
                    <ProjectSpecimen project={project} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Desktop Pointer-Following Architectural Preview Window */}
      <div
        ref={floatingPreviewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden w-[340px] shadow-2xl transition-opacity duration-150 xl:block"
        style={{
          opacity:
            hoveredProject &&
            !suppressFloating &&
            !reduceMotion &&
            expandedSlug !== hoveredProject.slug
              ? 1
              : 0,
        }}
      >
        {hoveredProject && <ProjectSpecimen project={hoveredProject} compact />}
      </div>
    </section>
  );
}
