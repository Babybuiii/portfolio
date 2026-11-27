'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { RefreshCw } from 'lucide-react';
import { useWorkshop } from './WorkshopProvider';

type ModeKey = 'flow' | 'schema' | 'orbit';

const MODE_LABELS: Record<ModeKey, { code: string; title: string; cells: number[] }> = {
  flow: {
    code: 'MATRIX_01',
    title: 'PIPELINE ROUTE',
    cells: [0, 1, 2, 7, 12, 13, 14, 19, 24],
  },
  schema: {
    code: 'MATRIX_02',
    title: 'POSTGRES ACID',
    cells: [1, 2, 3, 6, 8, 11, 13, 16, 17, 18],
  },
  orbit: {
    code: 'MATRIX_03',
    title: 'SWISS VECTOR',
    cells: [0, 4, 6, 8, 12, 16, 18, 20, 24],
  },
};

export function KineticGridArtifact() {
  const { reduceMotion } = useWorkshop();
  const [mode, setMode] = useState<ModeKey>('flow');
  const [seedShift, setSeedShift] = useState(0);
  const ringRef = useRef<SVGGElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const activeSet = MODE_LABELS[mode];

  const triggerCellRipple = () => {
    if (reduceMotion || !gridRef.current) return;
    const cells = gridRef.current.querySelectorAll('[data-matrix-cell]');
    gsap.fromTo(
      cells,
      { scale: 0.86 },
      {
        scale: 1,
        duration: 0.36,
        stagger: { amount: 0.22, from: 'center' },
        ease: 'back.out(1.7)',
        clearProps: 'transform',
        overwrite: 'auto',
      }
    );
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === 'touch' || !boardRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(boardRef.current, {
      rotateY: x * 8,
      rotateX: -y * 8,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
    if (ringRef.current) {
      gsap.to(ringRef.current, {
        rotation: x * 45 + y * 25,
        transformOrigin: '50% 50%',
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handlePointerLeave = () => {
    if (!boardRef.current) return;
    gsap.to(boardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const cycleMatrix = () => {
    setSeedShift((prev) => (prev + 3) % 25);
    const keys: ModeKey[] = ['flow', 'schema', 'orbit'];
    setMode(keys[(keys.indexOf(mode) + 1) % keys.length]);
    triggerCellRipple();
  };

  const selectMode = (nextMode: ModeKey) => {
    setMode(nextMode);
    triggerCellRipple();
  };

  return (
    <div
      className="relative flex flex-col border border-[var(--rule-strong)] bg-[var(--paper-raised)]"
      style={{ perspective: '900px' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Instrument Top Bar */}
      <div className="flex items-center justify-between border-b border-[var(--rule)] px-3.5 py-2.5 font-mono text-xs text-[var(--muted-ink)]">
        <span className="tabular font-bold text-[var(--ink)]">
          FIG.01 // {activeSet.code}
        </span>
        <span>{activeSet.title}</span>
      </div>

      {/* 5x5 Modular Kinetic Composition */}
      <div ref={boardRef} className="relative p-4 sm:p-5">
        <div ref={gridRef} className="grid grid-cols-5 border-t border-l border-[var(--rule)]">
          {Array.from({ length: 25 }).map((_, idx) => {
            const shiftedIdx = (idx + seedShift) % 25;
            const isHighlighted = activeSet.cells.includes(shiftedIdx);
            const isSignalNode = idx === 12 || (isHighlighted && idx % 6 === 0);

            return (
              <button
                key={idx}
                data-matrix-cell
                type="button"
                onClick={cycleMatrix}
                aria-label={`Coordinate cell ${String(idx + 1).padStart(2, '0')} — switch matrix pattern`}
                className="relative flex aspect-square cursor-pointer items-center justify-center border-r border-b border-[var(--rule)] transition-all duration-200 hover:z-10 hover:scale-95 focus-visible:z-10"
                style={{
                  backgroundColor: isSignalNode
                    ? 'var(--signal)'
                    : isHighlighted
                    ? 'var(--ink)'
                    : 'transparent',
                  color: isSignalNode || isHighlighted ? 'var(--paper)' : 'var(--muted-ink)',
                }}
              >
                <span className="font-mono text-xs tabular">
                  {isSignalNode ? '+' : String(idx + 1).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Overlaid Precision Vector Alignment Reticle */}
        <svg
          className="pointer-events-none absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] sm:inset-5 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)]"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <g ref={ringRef}>
            <circle
              cx="100"
              cy="100"
              r="72"
              stroke="#22221F"
              strokeOpacity="0.35"
              strokeDasharray="4 4"
            />
            <line x1="100" y1="10" x2="100" y2="190" stroke="#F04432" strokeOpacity="0.45" />
            <line x1="10" y1="100" x2="190" y2="100" stroke="#F04432" strokeOpacity="0.45" />
          </g>
        </svg>
      </div>

      {/* Mode Switcher Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] bg-[var(--concrete)]/55 px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Diagram presets">
          {(['flow', 'schema', 'orbit'] as ModeKey[]).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => selectMode(key)}
                className="cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-xs font-bold uppercase transition-colors"
                style={{
                  borderColor: 'var(--ink)',
                  backgroundColor: active ? 'var(--ink)' : 'var(--paper)',
                  color: active ? 'var(--paper)' : 'var(--ink)',
                }}
              >
                {key}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={cycleMatrix}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-bold text-[var(--signal-ink)] uppercase hover:underline"
        >
          <RefreshCw size={13} aria-hidden="true" />
          <span>Permute</span>
        </button>
      </div>
    </div>
  );
}
