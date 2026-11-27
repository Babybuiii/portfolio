import {
  Database,
  FileCheck2,
  GitBranch,
  Globe,
  Hexagon,
  KeyRound,
  Layers,
  MapPin,
  Network,
  Radio,
  Server,
  Sparkles,
  Triangle,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react';

interface TechIconProps {
  name: string;
}

export function TechIcon({ name }: TechIconProps) {
  const n = name.toLowerCase();

  if (n.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M6.5 11.5H12M9.25 11.5V18M17.5 12.6C17.1 11.9 16.3 11.5 15.3 11.5C14 11.5 13.2 12.2 13.2 13.2C13.2 14.3 14.1 14.7 15.5 15.1C16.9 15.5 17.7 16 17.7 17.1C17.7 18.2 16.7 18.9 15.3 18.9C14.1 18.9 13.3 18.4 12.8 17.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  if (n.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (n.includes('next.js')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M8.5 16.5V7.8L17.5 19M15.5 7.8V13"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  if (n.includes('tailwind')) {
    return <Wind size={16} aria-hidden="true" />;
  }

  if (n.includes('gsap')) {
    return <Zap size={16} aria-hidden="true" />;
  }

  if (n.includes('motion')) {
    return <Sparkles size={16} aria-hidden="true" />;
  }

  if (n.includes('leaflet')) {
    return <MapPin size={16} aria-hidden="true" />;
  }

  if (n.includes('node.js')) {
    return <Hexagon size={16} aria-hidden="true" />;
  }

  if (n.includes('prisma')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M12.3 3L4.5 16.6L11.7 21L19.5 17.3L12.3 3Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M12.2 3.4V20.6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (n.includes('mongoose')) {
    return <Network size={16} aria-hidden="true" />;
  }

  if (n.includes('socket.io')) {
    return <Radio size={16} aria-hidden="true" />;
  }

  if (n.includes('jwt') || n.includes('firebase')) {
    return <KeyRound size={16} aria-hidden="true" />;
  }

  if (n.includes('zod') || n.includes('jspdf')) {
    return <FileCheck2 size={16} aria-hidden="true" />;
  }

  if (n.includes('postgresql')) {
    return <Database size={16} aria-hidden="true" />;
  }

  if (n.includes('dbms')) {
    return <Layers size={16} aria-hidden="true" />;
  }

  if (n.includes('mongodb')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M12 2.5C12 2.5 17.5 7.4 17.5 13C17.5 17.1 14.9 19.7 12 21.5C9.1 19.7 6.5 17.1 6.5 13C6.5 7.4 12 2.5 12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M12 7.5V21" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (n.includes('system analysis')) {
    return <Workflow size={16} aria-hidden="true" />;
  }

  if (n.includes('vercel') || n.includes('nginx')) {
    return <Triangle size={15} aria-hidden="true" />;
  }

  if (n.includes('git')) {
    return <GitBranch size={16} aria-hidden="true" />;
  }

  return <Globe size={16} aria-hidden="true" />;
}

export function ColumnHeaderIcon({ category }: { category: string }) {
  const c = category.toLowerCase();
  if (c.includes('front')) return <Layers size={18} aria-hidden="true" />;
  if (c.includes('back')) return <Server size={18} aria-hidden="true" />;
  return <Database size={18} aria-hidden="true" />;
}
