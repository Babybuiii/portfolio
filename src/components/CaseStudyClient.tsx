'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lock } from 'lucide-react';
import type { ProjectCaseStudy } from '@/data/workshopData';
import { ProjectSpecimen } from './ProjectSpecimen';
import { useWorkshop } from './WorkshopProvider';

interface CaseStudyClientProps {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}

export function CaseStudyClient({ project, nextProject }: CaseStudyClientProps) {
  const { navigateWithCurtain } = useWorkshop();
  const [activeStage, setActiveStage] = useState(0);

  return (
    <article className="pb-20">
      {/* Header Spread */}
      <header className="border-b border-[var(--rule)] pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="workshop-container">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-4 font-mono text-xs">
            <Link
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigateWithCurtain('/', '01', 'THE DIGITAL WORKSHOP', 'RETURNING TO INDEX');
              }}
              className="inline-flex items-center gap-2 font-bold text-[var(--ink)] no-underline uppercase hover:text-[var(--signal-ink)]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Index</span>
            </Link>

            <span className="tabular font-bold text-[var(--signal-ink)]">
              PROJECT / {project.number} · {project.year} · {project.category}
            </span>
          </div>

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
            {project.name}
          </h1>

          <p className="mt-4 max-w-3xl font-serif text-2xl text-[var(--signal-ink)] italic sm:text-3xl">
            {project.tagline}
          </p>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--muted-ink)]">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-workshop btn-workshop-signal"
              >
                <span>Open Live Deployment</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
            <Link
              id="case-study-primary-cta"
              href="/#contact"
              className="btn-workshop btn-workshop-primary"
            >
              <span>Request Walkthrough</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <span className="inline-flex min-h-11 items-center gap-2 border border-[var(--rule-strong)] bg-[var(--concrete)]/55 px-3.5 py-2 font-mono text-xs font-bold text-[var(--ink)]">
              <Lock size={13} aria-hidden="true" />
              <span>{project.confidentialNote}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Problem & Engineering Process */}
      <section className="border-b border-[var(--rule)] py-14 sm:py-20">
        <div className="workshop-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div>
              <h2 className="text-2xl font-bold uppercase">
                <span className="mr-2 font-mono text-lg text-[var(--signal-ink)] tabular">01 /</span>
                The Problem
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink)]">{project.problem}</p>
            </div>

            <div className="border-t border-[var(--rule)] pt-6">
              <h2 className="text-2xl font-bold uppercase">
                <span className="mr-2 font-mono text-lg text-[var(--signal-ink)] tabular">02 /</span>
                Process &amp; Architecture
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink)]">{project.process}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-ink)]">
                {project.architectureSummary}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ProjectSpecimen project={project} />
          </div>
        </div>
      </section>

      {/* Interactive Stage Flow Breakdown */}
      <section className="border-b border-[var(--rule)] bg-[var(--concrete)]/45 py-14 sm:py-20">
        <div className="workshop-container">
          <h2 className="mb-8 text-3xl font-bold uppercase">
            <span className="mr-2 font-mono text-2xl text-[var(--signal-ink)] tabular">03 /</span>
            Pipeline Inspection
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.stages.map((stage, idx) => {
              const selected = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className="cursor-pointer border p-5 text-left transition-colors"
                  style={{
                    borderColor: selected ? 'var(--signal-ink)' : 'var(--rule-strong)',
                    backgroundColor: selected ? 'var(--ink)' : 'var(--paper)',
                    color: selected ? 'var(--paper)' : 'var(--ink)',
                  }}
                >
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: selected ? 'var(--signal-on-dark)' : 'var(--signal-ink)' }}
                  >
                    STAGE {stage.step} · {stage.module}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold uppercase">{stage.label}</h3>
                  <p
                    className="mt-2 text-sm"
                    style={{ color: selected ? 'var(--concrete)' : 'var(--muted-ink)' }}
                  >
                    {stage.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Verified Deliverables & Technology Matrix */}
      <section className="border-b border-[var(--rule)] py-14 sm:py-20">
        <div className="workshop-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold text-[var(--signal-ink)] uppercase">
              04 // KEY ARCHITECTURAL RESULTS
            </span>
            <ul className="mt-5 space-y-4">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-[var(--rule)] pb-3 text-base"
                >
                  <Check size={18} className="mt-1 shrink-0 text-[var(--signal-ink)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-bold text-[var(--signal-ink)] uppercase">
              STACK INVENTORY
            </span>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-[var(--ink)] bg-[var(--paper-raised)] px-3 py-1.5 font-mono text-xs font-bold uppercase"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next Project Curtain Transition Footer */}
      <section className="pt-14">
        <div className="workshop-container flex flex-wrap items-center justify-between gap-6 border border-[var(--rule-strong)] bg-[var(--paper-raised)] p-6 sm:p-10">
          <div>
            <h2
              className="font-bold uppercase"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-section)',
                lineHeight: 1,
              }}
            >
              <span className="mr-3 font-mono text-xl text-[var(--signal-ink)] tabular">
                NEXT · {nextProject.number} /
              </span>
              {nextProject.name}
            </h2>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigateWithCurtain(
                `/work/${nextProject.slug}`,
                `BUILD_${nextProject.number}`,
                nextProject.name,
                nextProject.category
              );
            }}
            className="btn-workshop btn-workshop-primary"
          >
            <span>Explore Next Project</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
