'use client';

import type { ProjectCaseStudy } from '@/data/workshopData';

interface ProjectSpecimenProps {
  project: ProjectCaseStudy;
  compact?: boolean;
}

export function ProjectSpecimen({ project, compact = false }: ProjectSpecimenProps) {
  return (
    <div className="flex flex-col border border-[var(--rule-strong)] bg-[var(--paper-raised)] text-[var(--ink)]">
      {/* Top Specimen Bar */}
      <div className="flex items-center justify-between border-b border-[var(--rule)] bg-[var(--concrete)]/55 px-3.5 py-2 font-mono text-xs">
        <span className="tabular font-bold">
          SPEC_{project.number} // {project.status}
        </span>
        <span className="font-bold text-[var(--signal-ink)]">{project.year}</span>
      </div>

      {/* Main Functional System Visual */}
      <div className={compact ? 'p-4' : 'p-5 sm:p-6'}>
        {project.visualType === 'knaf-erp' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--rule)] pb-3">
              <div className="flex items-center gap-3">
                {project.emblemSrc && (
                  <img
                    src={project.emblemSrc}
                    alt={project.emblemAlt ?? project.name}
                    width={96}
                    height={36}
                    className="h-8 w-auto border border-[var(--rule)] bg-white object-contain px-1.5 py-0.5"
                  />
                )}
                <span className="font-mono text-xs font-bold uppercase">
                  22-ENTITY RELATIONAL ERP · ACID BILLING
                </span>
              </div>
              <span className="bg-[var(--ink)] px-2 py-0.5 font-mono text-xs text-[var(--paper)]">
                POSTGRESQL
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-3">
              {['01 LEAD', '02 QUOTE', '03 WORK ORDER', '04 CHALLAN', '05 VAT BILL', '06 RECEIPT'].map(
                (node, idx) => (
                  <div
                    key={node}
                    className="border px-2.5 py-2 font-bold"
                    style={{
                      borderColor: idx === 4 ? 'var(--signal-ink)' : 'var(--rule)',
                      backgroundColor: idx === 4 ? 'var(--signal-ink)' : 'var(--paper)',
                      color: idx === 4 ? 'var(--paper)' : 'var(--ink)',
                    }}
                  >
                    {node}
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {project.visualType === 'uhc-registry' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b border-[var(--rule)] pb-3">
              {project.emblemSrc && (
                <img
                  src={project.emblemSrc}
                  alt={project.emblemAlt ?? project.name}
                  width={64}
                  height={44}
                  className="h-11 w-14 border border-[var(--rule)] object-cover grayscale contrast-125"
                />
              )}
              <div className="font-mono text-xs">
                <strong className="block text-[var(--ink)] uppercase">
                  6 MODULAR SPORTING HUBS
                </strong>
                <span className="text-[var(--muted-ink)]">
                  Leaflet Trial Mapping · Verified Pedigrees
                </span>
              </div>
            </div>

            <svg viewBox="0 0 360 110" className="w-full border border-[var(--rule)] bg-[var(--paper)]" aria-hidden="true">
              <path d="M0 55H360M180 0V110M90 0V110M270 0V110" stroke="#22221F" strokeOpacity="0.14" />
              <polyline
                points="46,72 132,34 224,62 308,28"
                fill="none"
                stroke="#22221F"
                strokeWidth="1.75"
                strokeDasharray="4 3"
              />
              {[
                { cx: 46, cy: 72, tag: 'TRIALS' },
                { cx: 132, cy: 34, tag: 'CLUBS' },
                { cx: 224, cy: 62, tag: 'LINEAGE' },
                { cx: 308, cy: 28, tag: 'RESULTS' },
              ].map((pt, i) => (
                <g key={pt.tag}>
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={i === 1 ? 6 : 4.5}
                    fill={i === 1 ? '#F04432' : '#22221F'}
                  />
                  <text
                    x={pt.cx + 8}
                    y={pt.cy + 4}
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="#22221F"
                  >
                    {pt.tag}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        )}

        {project.visualType === 'ebazar-market' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--rule)] pb-3">
              <div className="flex items-center gap-3">
                {project.emblemSrc && (
                  <img
                    src={project.emblemSrc}
                    alt={project.emblemAlt ?? project.name}
                    width={42}
                    height={42}
                    className="h-10 w-10 border border-[var(--rule)] bg-white object-contain p-0.5"
                  />
                )}
                <div className="font-mono text-xs">
                  <strong className="block text-[var(--ink)] uppercase">
                    cuet-e-bazar.vercel.app
                  </strong>
                  <span className="text-[var(--muted-ink)]">Multi-Role Campus Commerce</span>
                </div>
              </div>
              <span className="bg-[var(--signal-ink)] px-2 py-0.5 font-mono text-xs text-[var(--paper)]">
                LIVE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              {[
                'Marketplace Discovery',
                'Verified Local Shops',
                'Community Giveaways',
                'Direct Buyer Messaging',
              ].map((feature) => (
                <div
                  key={feature}
                  className="border border-[var(--rule)] bg-[var(--paper)] px-2.5 py-2 font-medium"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualType === 'unieats-mern' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--rule)] pb-3 font-mono text-xs">
              <strong className="text-[var(--ink)] uppercase">TWO-SIDED CAMPUS FOOD OPS</strong>
              <span className="border border-[var(--ink)] px-2 py-0.5 font-bold">CONFIDENTIAL</span>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              {[
                { k: '01', v: 'STUDENT STOREFRONT' },
                { k: '02', v: 'MENU & CART SYNC' },
                { k: '03', v: 'MERCHANT DASHBOARD' },
                { k: '04', v: 'LIVE ORDER DISPATCH' },
              ].map((cell) => (
                <div
                  key={cell.k}
                  className="flex items-center gap-2 border border-[var(--rule)] bg-[var(--paper)] px-2.5 py-2"
                >
                  <span className="font-bold text-[var(--signal-ink)]">{cell.k}</span>
                  <span>{cell.v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Functional Capabilities Strip (Zero Code / Schema Excerpts Exposed) */}
      {!compact && (
        <div className="border-t border-[var(--rule)] bg-[var(--ink)] px-3.5 py-3 font-mono text-xs text-[var(--paper)]">
          <div className="mb-2 font-bold text-[var(--signal-on-dark)]">{project.capabilityTitle}</div>
          <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {project.capabilities.map((cap) => (
              <li key={cap} className="text-[var(--concrete)]">
                {cap}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
