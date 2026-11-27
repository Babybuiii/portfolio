'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { CHAPTER_INDEX, WORKSHOP_OWNER } from '@/data/workshopData';
import { useWorkshop } from './WorkshopProvider';

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'process', label: 'Process', href: '/#process' },
  { id: 'toolbox', label: 'Toolbox', href: '/#toolbox' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { activeSection, scrollPercent, reduceMotion, toggleReduceMotion, navigateWithCurtain } =
    useWorkshop();
  const activeChapter = CHAPTER_INDEX.find((c) => c.id === activeSection) ?? CHAPTER_INDEX[0];

  return (
    <>
      <div className="workshop-scroll-track" aria-hidden="true">
        <div className="workshop-scroll-bar" />
      </div>

      <header className="workshop-header">
        <div className="workshop-container flex min-h-16 items-center justify-between gap-3 py-2">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname !== '/') {
                e.preventDefault();
                navigateWithCurtain('/', '01', 'THE DIGITAL WORKSHOP', 'RETURNING TO INDEX');
              }
            }}
            className="flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--ink)] no-underline uppercase sm:text-base"
          >
            <span
              className="inline-block h-3 w-3 shrink-0 bg-[var(--ink)]"
              aria-hidden="true"
            />
            <span>{WORKSHOP_OWNER.name}</span>
            <span className="hidden font-mono text-xs font-medium text-[var(--muted-ink)] lg:inline">
              // CUET CSE &rsquo;22 · FOLIO
            </span>
          </Link>

          <nav className="workshop-nav hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isCurrent = pathname === '/' && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={isCurrent ? 'target-current' : undefined}
                  aria-current={isCurrent ? 'true' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {pathname === '/' && (
              <span
                className="tabular hidden items-center gap-1.5 border border-[var(--rule)] bg-[var(--concrete)]/55 px-2.5 py-1.5 font-mono text-xs font-bold text-[var(--ink)] lg:inline-flex"
                aria-label={`Section ${activeChapter.code} ${activeChapter.label}, ${scrollPercent}% scrolled`}
              >
                <span className="text-[var(--signal-ink)]">{activeChapter.code}</span>
                <span>/ {activeChapter.label}</span>
                <span className="text-[var(--muted-ink)]">· {String(scrollPercent).padStart(2, '0')}%</span>
              </span>
            )}

            <span
              className="hidden items-center gap-2 border border-[var(--rule)] bg-[var(--paper-raised)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--ink)] xl:inline-flex"
              title={WORKSHOP_OWNER.availability}
            >
              <span
                className={`status-dot ${!reduceMotion ? 'status-dot--live' : ''}`}
                aria-hidden="true"
              />
              <span>AVAILABLE</span>
            </span>

            <button
              type="button"
              onClick={toggleReduceMotion}
              aria-pressed={reduceMotion}
              aria-label={reduceMotion ? 'Resume animations' : 'Pause animations'}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--rule)] bg-transparent px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--ink)] uppercase transition-colors hover:bg-[var(--concrete)]"
            >
              {reduceMotion ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
              <span className="hidden sm:inline">{reduceMotion ? 'Play' : 'Pause'}</span>
            </button>

            <Link
              href="/#contact"
              className="inline-flex min-h-10 items-center gap-1 rounded-[2px] bg-[var(--ink)] px-3 py-1.5 font-mono text-xs font-bold tracking-wider text-[var(--paper)] no-underline uppercase transition-colors hover:bg-[var(--signal-ink)]"
            >
              <span>Contact</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
