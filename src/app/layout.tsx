import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './fonts.css';
import './globals.css';
import { WorkshopProvider } from '@/components/WorkshopProvider';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: "Sadman Shariare — Digital Workshop · CUET CSE '22",
  description:
    "Independent full-stack developer portfolio of Sadman Shariare (CUET CSE '22): KNAF Industrial ERP, Ultimate Hound Club (UHC), CUET-E-Bazar, and UniEats Hub.",
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/space-grotesk-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ibm-plex-mono-400-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <WorkshopProvider>
          <a href="#main-content" className="skip-link visually-hidden">
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
        </WorkshopProvider>
      </body>
    </html>
  );
}
