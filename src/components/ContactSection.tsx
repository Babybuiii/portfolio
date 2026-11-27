'use client';

import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import { WORKSHOP_OWNER } from '@/data/workshopData';

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Full-Stack Web Platform');
  const [brief, setBrief] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const handleCopy = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setStatusMessage(`${label} copied cleanly to clipboard.`);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setStatusMessage(`Clipboard unavailable. ${label}: ${value}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const subject = encodeURIComponent(`[Workshop Commission] ${projectType} — ${name}`);
    const body = encodeURIComponent(
      `Hi Sadman,\n\nName: ${name}\nEmail: ${email}\nScope: ${projectType}\n\nProject Brief:\n${brief}\n`
    );

    setDispatched(true);
    setStatusMessage('Commission email prepared in your mail client.');
    window.location.href = `mailto:${WORKSHOP_OWNER.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" tabIndex={-1} className="bg-[var(--ink)] pt-20 pb-12 text-[var(--paper)] sm:pt-28 lg:pt-36">
      <div className="workshop-container">
        <div className="border-b border-[rgba(241,239,232,0.22)] pb-12">
          <h2
            className="max-w-5xl font-bold tracking-[-0.03em] text-[var(--paper)] uppercase"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-hero)',
              lineHeight: 0.94,
            }}
          >
            <span className="mr-3 text-[var(--signal-on-dark)] tabular">06 /</span>
            HAVE A GOOD IDEA? LET&apos;S MAKE IT REAL.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12 lg:gap-14">
          {/* Direct Channels Column */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex flex-col justify-between gap-3 border border-[rgba(241,239,232,0.22)] p-4 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <span className="block font-mono text-xs text-[var(--signal-on-dark)] uppercase">EMAIL</span>
                <a
                  href={`mailto:${WORKSHOP_OWNER.email}`}
                  className="mt-0.5 block font-mono text-sm break-words text-[var(--paper)] no-underline hover:underline"
                >
                  {WORKSHOP_OWNER.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', WORKSHOP_OWNER.email, 'Email address')}
                className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 border border-[rgba(241,239,232,0.35)] px-3 py-1.5 font-mono text-xs text-[var(--paper)] uppercase hover:bg-[var(--paper)] hover:text-[var(--ink)]"
              >
                {copiedKey === 'email' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-col justify-between gap-3 border border-[rgba(241,239,232,0.22)] p-4 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <span className="block font-mono text-xs text-[var(--signal-on-dark)] uppercase">
                  PHONE / WHATSAPP
                </span>
                <a
                  href={WORKSHOP_OWNER.phoneHref}
                  className="tabular mt-0.5 block font-mono text-sm text-[var(--paper)] no-underline hover:underline"
                >
                  {WORKSHOP_OWNER.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', WORKSHOP_OWNER.phone, 'Phone number')}
                className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 border border-[rgba(241,239,232,0.35)] px-3 py-1.5 font-mono text-xs text-[var(--paper)] uppercase hover:bg-[var(--paper)] hover:text-[var(--ink)]"
              >
                {copiedKey === 'phone' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="border border-[rgba(241,239,232,0.22)] p-4">
              <span className="block font-mono text-xs text-[var(--signal-on-dark)] uppercase">
                CONFIDENTIALITY NOTICE
              </span>
              <p className="mt-1 font-mono text-xs leading-relaxed text-[var(--concrete)]">
                Client &amp; production project source code is proprietary and kept confidential.
                Interactive product demos and system walkthroughs are provided directly upon inquiry.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-3 border border-[rgba(241,239,232,0.22)] p-4 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <span className="block font-mono text-xs text-[var(--signal-on-dark)] uppercase">
                  LINKEDIN · FACEBOOK
                </span>
                <a
                  href={WORKSHOP_OWNER.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-0.5 block font-mono text-xs break-words text-[var(--paper)] no-underline hover:underline"
                >
                  linkedin.com/in/sadman-shariare-3964a1354
                </a>
                <span className="mt-1 block font-mono text-xs text-[var(--concrete)]">
                  Facebook: {WORKSHOP_OWNER.facebook}
                </span>
              </div>
              <a
                href={WORKSHOP_OWNER.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Open LinkedIn profile"
                className="inline-flex min-h-10 shrink-0 items-center justify-center border border-[rgba(241,239,232,0.35)] px-3 py-1.5 font-mono text-xs text-[var(--paper)] hover:bg-[var(--paper)] hover:text-[var(--ink)]"
              >
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <div
              role="status"
              aria-live="polite"
              className="min-h-6 font-mono text-xs text-[var(--signal-on-dark)]"
            >
              {statusMessage}
            </div>
          </div>

          {/* Commission Inquiry Form */}
          <div className="min-w-0 border border-[rgba(241,239,232,0.22)] bg-[var(--paper)] p-6 text-[var(--ink)] sm:p-8 lg:col-span-7">
            <h3 className="text-2xl font-bold uppercase">Commission Inquiry</h3>
            <p className="mt-1 text-sm text-[var(--muted-ink)]">
              Outline your project timeline or engineering problem to stage an email directly to{' '}
              {WORKSHOP_OWNER.email}.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ws-name"
                    className="mb-1 block font-mono text-xs font-bold uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="ws-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="min-h-12 w-full rounded-[2px] border border-[var(--ink)] bg-[var(--paper-raised)] px-3 py-2 text-base text-[var(--ink)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ws-email"
                    className="mb-1 block font-mono text-xs font-bold uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="ws-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-12 w-full rounded-[2px] border border-[var(--ink)] bg-[var(--paper-raised)] px-3 py-2 text-base text-[var(--ink)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ws-type"
                  className="mb-1 block font-mono text-xs font-bold uppercase"
                >
                  Engagement Scope
                </label>
                <select
                  id="ws-type"
                  name="scope"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="min-h-12 w-full rounded-[2px] border border-[var(--ink)] bg-[var(--paper-raised)] px-3 py-2 text-base text-[var(--ink)]"
                >
                  <option value="Full-Stack Web Platform">Full-Stack Web Platform</option>
                  <option value="PostgreSQL / Prisma Architecture">
                    PostgreSQL / Prisma Architecture
                  </option>
                  <option value="Interactive Motion & Swiss Frontend">
                    Interactive Motion &amp; Swiss Frontend
                  </option>
                  <option value="Engineering Role / Freelance">
                    Engineering Role / Freelance
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="ws-brief"
                  className="mb-1 block font-mono text-xs font-bold uppercase"
                >
                  Project Brief &amp; Timeline
                </label>
                <textarea
                  id="ws-brief"
                  name="brief"
                  rows={4}
                  required
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  className="w-full rounded-[2px] border border-[var(--ink)] bg-[var(--paper-raised)] px-3 py-2 text-base text-[var(--ink)]"
                />
              </div>

              <button type="submit" className="btn-workshop btn-workshop-signal">
                <Send size={15} aria-hidden="true" />
                <span>Send Project Dispatch</span>
              </button>
            </form>

            {dispatched && (
              <div className="mt-4 border border-[var(--signal-ink)] bg-[var(--concrete)]/45 p-3 font-mono text-xs font-bold text-[var(--ink)]">
                DISPATCH PREPARED // Write directly to {WORKSHOP_OWNER.email} or call{' '}
                {WORKSHOP_OWNER.phone} if your mail app did not open.
              </div>
            )}
          </div>
        </div>

        {/* Minimal Architectural Colophon */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(241,239,232,0.22)] pt-6 font-mono text-xs text-[var(--concrete)]">
          <span>
            &copy; 2026 {WORKSHOP_OWNER.name.toUpperCase()} — {WORKSHOP_OWNER.brand}
          </span>
          <span>SHORTCUTS: [1–6] JUMP SECTION</span>
          <span>CHITTAGONG, BANGLADESH</span>
        </div>
      </div>
    </footer>
  );
}
