'use client';

import Link from 'next/link';
import { ArrowLeft, Printer } from 'lucide-react';
import { PROJECTS, TOOLBOX_COLUMNS, WORKSHOP_OWNER } from '@/data/workshopData';
import { useWorkshop } from './WorkshopProvider';

export function ResumeClient() {
  const { navigateWithCurtain } = useWorkshop();

  return (
    <div className="py-10 sm:py-14">
      <div className="workshop-container max-w-4xl">
        {/* Screen Action Bar (hidden when printing) */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-4">
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateWithCurtain('/', '01', 'THE DIGITAL WORKSHOP', 'RETURNING TO INDEX');
            }}
            className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[var(--ink)] no-underline uppercase hover:text-[var(--signal-ink)]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Workshop</span>
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="btn-workshop btn-workshop-primary"
          >
            <Printer size={15} aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Printable Architectural CV Dossier */}
        <article className="border border-[var(--ink)] bg-[var(--paper-raised)] p-6 sm:p-10">
          <header className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-[var(--ink)] pb-6">
            <div>
              <h1
                id="page-heading"
                tabIndex={-1}
                className="text-3xl font-bold tracking-tight text-[var(--ink)] uppercase sm:text-4xl"
              >
                {WORKSHOP_OWNER.name}
              </h1>
              <p className="mt-1 font-mono text-sm font-bold text-[var(--signal-ink)] uppercase">
                {WORKSHOP_OWNER.role} · CUET CSE &rsquo;22
              </p>
            </div>

            <div className="space-y-0.5 font-mono text-xs text-[var(--ink)] sm:text-right">
              <div>{WORKSHOP_OWNER.email}</div>
              <div className="tabular">{WORKSHOP_OWNER.phone}</div>
              <div>{WORKSHOP_OWNER.location}, {WORKSHOP_OWNER.country}</div>
            </div>
          </header>

          <section className="mt-6 border-b border-[var(--rule)] pb-6">
            <h2 className="mb-2 font-mono text-xs font-bold tracking-widest text-[var(--signal-ink)] uppercase">
              01 // PROFILE SUMMARY
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink)]">
              {WORKSHOP_OWNER.aboutNarrative[0]}
            </p>
          </section>

          <section className="mt-6 border-b border-[var(--rule)] pb-6">
            <h2 className="mb-3 font-mono text-xs font-bold tracking-widest text-[var(--signal-ink)] uppercase">
              02 // EDUCATION
            </h2>
            <div className="flex flex-wrap justify-between gap-2">
              <strong className="text-base">{WORKSHOP_OWNER.education.degree}</strong>
              <span className="font-mono text-xs font-bold">{WORKSHOP_OWNER.education.expectedGrad}</span>
            </div>
            <p className="mt-0.5 text-sm text-[var(--muted-ink)]">
              {WORKSHOP_OWNER.education.institution}
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {WORKSHOP_OWNER.education.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="mt-6 border-b border-[var(--rule)] pb-6">
            <h2 className="mb-4 font-mono text-xs font-bold tracking-widest text-[var(--signal-ink)] uppercase">
              03 // SELECTED ENGINEERING PROJECTS
            </h2>
            <div className="space-y-5">
              {PROJECTS.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-base uppercase">
                      {project.number} · {project.name} — {project.category}
                    </strong>
                    <span className="font-mono text-xs text-[var(--muted-ink)]">
                      {project.stack.slice(0, 5).join(' · ')}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--ink)]">{project.summary}</p>
                  <div className="mt-1 font-mono text-xs text-[var(--muted-ink)]">
                    {project.liveUrl
                      ? `Live: ${project.liveUrl} · Source: Confidential (available for walkthrough)`
                      : 'Source: Confidential / Private Repository'}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-b border-[var(--rule)] pb-6">
            <h2 className="mb-3 font-mono text-xs font-bold tracking-widest text-[var(--signal-ink)] uppercase">
              04 // TECHNICAL STACK
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {TOOLBOX_COLUMNS.map((col) => (
                <div key={col.category}>
                  <strong className="block font-mono text-xs uppercase">{col.category}</strong>
                  <p className="mt-1 text-sm text-[var(--ink)]">
                    {col.technologies.map((t) => t.name).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="mb-2 font-mono text-xs font-bold tracking-widest text-[var(--signal-ink)] uppercase">
              05 // CONTACT &amp; AVAILABILITY
            </h2>
            <div className="space-y-1 font-mono text-xs">
              <div>LinkedIn: {WORKSHOP_OWNER.linkedin}</div>
              <div>Email: {WORKSHOP_OWNER.email} · Phone: {WORKSHOP_OWNER.phone}</div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
