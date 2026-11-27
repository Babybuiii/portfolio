'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTER_INDEX } from '@/data/workshopData';

gsap.registerPlugin(ScrollTrigger);

interface CurtainState {
  active: boolean;
  code: string;
  label: string;
  sublabel: string;
}

interface WorkshopContextValue {
  activeSection: string;
  scrollPercent: number;
  reduceMotion: boolean;
  toggleReduceMotion: () => void;
  navigateWithCurtain: (href: string, code: string, label: string, sublabel?: string) => void;
}

const WorkshopContext = createContext<WorkshopContextValue | null>(null);

export function useWorkshop(): WorkshopContextValue {
  const ctx = useContext(WorkshopContext);
  if (!ctx) {
    throw new Error('useWorkshop must be used within WorkshopProvider');
  }
  return ctx;
}

export function WorkshopProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [manualReduced, setManualReduced] = useState<boolean>(false);
  const [osReduced, setOsReduced] = useState<boolean>(false);
  const [curtain, setCurtain] = useState<CurtainState>({
    active: false,
    code: '00',
    label: 'THE DIGITAL WORKSHOP',
    sublabel: 'LOADING VIEW',
  });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setOsReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const reduceMotion = manualReduced || osReduced;

  const toggleReduceMotion = useCallback(() => {
    setManualReduced((prev) => {
      const next = !prev;
      document.body.classList.toggle('reduce-motion-manual', next);
      return next;
    });
  }, []);

  // Scroll percentage telemetry + CSS --scroll-progress fallback for older browsers
  useEffect(() => {
    const supportsNative = CSS.supports('animation-timeline', 'scroll()');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setScrollPercent(Math.round(ratio * 100));
      if (!supportsNative) {
        document.documentElement.style.setProperty('--scroll-progress', String(ratio));
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  // Chapter Scrollspy on Home Page
  useEffect(() => {
    if (pathname !== '/') return;
    const sections = CHAPTER_INDEX.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [pathname]);

  // Global Keyboard Shortcuts [1-6] for Sections on Home
  useEffect(() => {
    if (pathname !== '/') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < CHAPTER_INDEX.length) {
        const el = document.getElementById(CHAPTER_INDEX[idx].id);
        el?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pathname, reduceMotion]);

  // Dismiss transition curtain cleanly after route finishes rendering
  useEffect(() => {
    if (!curtain.active) return;
    const dismissTimer = window.setTimeout(() => {
      setCurtain((prev) => ({ ...prev, active: false }));
      const mainEl = document.getElementById('page-heading');
      mainEl?.focus({ preventScroll: true });
    }, 240);
    return () => window.clearTimeout(dismissTimer);
  }, [pathname, curtain.active]);

  const navigateWithCurtain = useCallback(
    (href: string, code: string, label: string, sublabel = 'OPENING CASE STUDY') => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      if (reduceMotion) {
        router.push(href);
        return;
      }
      setCurtain({ active: true, code, label, sublabel });
      timerRef.current = window.setTimeout(() => {
        router.push(href);
      }, 280);
    },
    [reduceMotion, router]
  );

  const value = useMemo(
    () => ({
      activeSection,
      scrollPercent,
      reduceMotion,
      toggleReduceMotion,
      navigateWithCurtain,
    }),
    [activeSection, scrollPercent, reduceMotion, toggleReduceMotion, navigateWithCurtain]
  );

  return (
    <WorkshopContext.Provider value={value}>
      {children}

      {/* Full-Screen Swiss Typographic Transition Overlay */}
      <div
        className={`transition-curtain ${curtain.active ? 'is-active' : ''}`}
        aria-hidden={!curtain.active}
      >
        <div className="w-full max-w-4xl border-y border-[rgba(241,239,232,0.28)] py-8">
          <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--signal-on-dark)] uppercase">
            <span className="status-dot" aria-hidden="true" />
            <span>
              {curtain.code} // {curtain.sublabel}
            </span>
          </div>
          <div
            className="font-bold tracking-tight uppercase"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 6vw, 5.5rem)',
              lineHeight: 0.94,
            }}
          >
            {curtain.label}
          </div>
        </div>
      </div>
    </WorkshopContext.Provider>
  );
}
